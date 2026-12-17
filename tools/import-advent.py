"""Check or apply one local ZIP with the Advent windows table and photos."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import tempfile
import unicodedata
import zipfile


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "src/advent-windows.js"
ALBUM = ROOT / "src/okna"
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"}
COLUMNS = {
    "den": "day", "adresa": "address", "cast": "part", "fotka": "photo",
    "napoveda": "hint", "popis": "alt",
}


def normalized(value):
    letters = unicodedata.normalize("NFKD", str(value or "").strip().casefold())
    return " ".join("".join(c for c in letters if not unicodedata.combining(c)).split())


def address_key(value):
    return re.sub(r"\s*/\s*", "/", normalized(value))


def map_data():
    script = """
import {readFileSync} from 'node:fs'
import {cityData} from './src/geo.js'
import {makeSearch} from './src/places.js'
import {windows} from './src/advent-windows.js'
const read=name=>JSON.parse(readFileSync('data/'+name+'.json','utf8'))
const map=makeSearch(cityData(read('city'),read('square')),read('search'))
process.stdout.write(JSON.stringify({windows,addresses:map.addrs.map(({name,sub})=>[name,sub])}))
"""
    result = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        cwd=ROOT, check=True, capture_output=True, encoding="utf-8",
    )
    return json.loads(result.stdout)


def entries(archive):
    files = {}
    for info in archive.infolist():
        name = unicodedata.normalize("NFC", info.filename.replace("\\", "/"))
        path = PurePosixPath(name)
        if path.is_absolute() or ".." in path.parts or re.match(r"^[A-Za-z]:", name):
            raise ValueError(f"Neplatná cesta v ZIPu: {name}")
        if info.is_dir() or any(part.startswith(".") or part == "__MACOSX" for part in path.parts):
            continue
        key = str(path).casefold()
        if key in files:
            raise ValueError(f"Duplicitní název v ZIPu: {name}")
        files[key] = info
    return files


def read_member(archive, info, limit):
    if info.file_size > limit:
        raise ValueError(f"Soubor je příliš velký: {PurePosixPath(info.filename).name}")
    return archive.read(info)


def read_table(archive, files):
    tables = [info for name, info in files.items() if PurePosixPath(name).suffix in {".csv", ".xlsx"}]
    if len(tables) != 1:
        raise ValueError("ZIP má obsahovat jednu tabulku CSV nebo XLSX.")
    info = tables[0]
    data = read_member(archive, info, 2_000_000)
    if PurePosixPath(info.filename).suffix.casefold() == ".xlsx":
        try:
            from openpyxl import load_workbook
        except ImportError as err:
            raise ValueError("Pro tabulku XLSX doinstaluj openpyxl (python -m pip install openpyxl).") from err
        with zipfile.ZipFile(io.BytesIO(data)) as container:
            if sum(member.file_size for member in container.infolist()) > 32_000_000:
                raise ValueError("Rozbalená tabulka XLSX je příliš velká.")
        try:
            workbook = load_workbook(io.BytesIO(data), read_only=True, data_only=True, keep_links=False)
        except (KeyError, OSError, TypeError, ValueError) as err:
            raise ValueError("Tabulku XLSX se nepodařilo otevřít.") from err
        try:
            values = [(i, row) for i, row in enumerate(workbook.active.values, 1)
                      if any(v is not None and str(v).strip() for v in row)]
        finally:
            workbook.close()
    else:
        try:
            text = data.decode("utf-8-sig")
        except UnicodeDecodeError:
            text = data.decode("cp1250")
        sample = next((line for line in text.splitlines() if line.strip()), "")
        delimiter = next((c for c in (";", "\t", ",") if c in sample), ";")
        values = [(i, row) for i, row in enumerate(csv.reader(io.StringIO(text), delimiter=delimiter, strict=True), 1)
                  if any(v.strip() for v in row)]
    if not values:
        raise ValueError("Tabulka je prázdná.")
    _, headers = values[0]
    fields = [COLUMNS.get(normalized(header), normalized(header)) for header in headers]
    used = [field for field in fields if field in COLUMNS.values()]
    if "day" not in used or "address" not in used or len(set(used)) != len(used):
        raise ValueError("Tabulka potřebuje jedinečné sloupce den a adresa.")
    return [(line, dict(zip(fields, row))) for line, row in values[1:]]


def find_image(files, requested, day, hint=False):
    name = unicodedata.normalize("NFC", str(requested or "").strip()).casefold()
    if name:
        name = name.replace("\\", "/")
        matches = [files[name]] if "/" in name and name in files else [
            info for path, info in files.items() if PurePosixPath(path).name == name
        ]
    else:
        suffix = "-napoveda" if hint else ""
        names = {str(day) + suffix, f"{day:02d}" + suffix}
        matches = [info for path, info in files.items()
                   if PurePosixPath(path).suffix in IMAGE_EXTENSIONS
                   and normalized(PurePosixPath(path).stem) in names]
    label = name or f"{day}{'-napoveda' if hint else ''}"
    if len(matches) > 1:
        raise ValueError(f"Fotografie {label} není jednoznačná. Uveď cestu v ZIPu nebo použij jedinečný název.")
    if not matches and (name or not hint):
        raise ValueError(f"Chybí fotografie {label}.")
    return matches[0] if matches else None


def optimized_image(archive, info):
    try:
        from PIL import Image, ImageOps
    except ImportError as err:
        raise ValueError("Pro zpracování fotografií doinstaluj Pillow (python -m pip install Pillow).") from err
    extension = PurePosixPath(info.filename).suffix.casefold()
    if extension not in IMAGE_EXTENSIONS:
        raise ValueError("Fotografie musí být JPG, PNG, WebP nebo HEIC/HEIF.")
    if extension in {".heic", ".heif"}:
        try:
            from pillow_heif import register_heif_opener
        except ImportError as err:
            raise ValueError("Pro fotku HEIC doinstaluj pillow-heif (python -m pip install pillow-heif).") from err
        register_heif_opener()
    raw = read_member(archive, info, 40_000_000)
    try:
        original = Image.open(io.BytesIO(raw))
    except Image.DecompressionBombError as err:
        raise ValueError("Rozlišení fotografie přesahuje 64 megapixelů.") from err
    with original:
        if original.width * original.height > 64_000_000:
            raise ValueError("Rozlišení fotografie přesahuje 64 megapixelů.")
        image = ImageOps.exif_transpose(original)
        image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
        rgba = image.convert("RGBA")
        clean = Image.new("RGB", image.size, "white")
        clean.paste(rgba, mask=rgba.getchannel("A"))
        output = io.BytesIO()
        clean.save(output, "JPEG", quality=86, optimize=True)
        return output.getvalue()


def checked_import(archive, addresses):
    files = entries(archive)
    rows = read_table(archive, files)
    if not rows:
        raise ValueError("Tabulka neobsahuje žádné okénko.")
    imported, photos, errors, seen = {}, {}, [], set()
    for line, row in rows:
        raw_day = str(row.get("day") or "").strip()
        try:
            if not re.fullmatch(r"[0-9]{1,2}", raw_day) or not 1 <= int(raw_day) <= 24:
                raise ValueError("Den musí být celé číslo od 1 do 24.")
            day = int(raw_day)
            if day in seen:
                raise ValueError(f"Den {day} je v tabulce víckrát.")
            seen.add(day)
            address, part = address_key(row.get("address")), normalized(row.get("part"))
            matches = [(name, sub) for name, sub in addresses if address_key(name) == address
                       and (not part or part in {normalized(sub), normalized(sub.split(" · ")[-1])})]
            if len(matches) != 1:
                raise ValueError(f"Adresa není v mapě jednoznačná: {row.get('address') or 'bez adresy'}. Zkontroluj číslo domu a část města.")
            name, sub = matches[0]
            item = {"day": day, "address": name, "part": sub,
                    "alt": str(row.get("alt") or "").strip() or f"Adventní okénko číslo {day}"}
            for role in ("photo", "hint"):
                media = find_image(files, row.get(role), day, hint=role == "hint")
                if media:
                    image = optimized_image(archive, media)
                    checksum = hashlib.sha256(image).hexdigest()[:16]
                    suffix = "-napoveda" if role == "hint" else ""
                    filename = f"{day:02d}{suffix}-{checksum}.jpg"
                    item[role] = filename
                    photos[filename] = image
            imported[day] = item
        except (ValueError, OSError, RuntimeError, zipfile.BadZipFile) as err:
            errors.append(f"Řádek {line}" + (f", den {raw_day}" if raw_day else "") + f": {err}")
    if errors:
        raise ValueError("\n".join(errors))
    return imported, photos


def atomic_write(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as file:
        temp = Path(file.name)
    try:
        temp.write_bytes(data)
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


def apply_import(before, windows, photos):
    ALBUM.mkdir(exist_ok=True)
    lock = ALBUM / ".import-lock"
    try:
        lock.mkdir()
    except FileExistsError as err:
        raise ValueError("Jiný import okének právě zapisuje data.") from err
    try:
        if MANIFEST.read_bytes() != before:
            raise ValueError("Kalendář se během ověřování změnil. Spusť import znovu.")
        for name, image in photos.items():
            path = ALBUM / name
            if not path.exists():
                atomic_write(path, image)
            elif path.read_bytes() != image:
                raise ValueError(f"Existující soubor {name} obsahuje jiná data.")
        source = "// Vygenerováno importem okének. Fotografie publikovat až po souhlasu.\nexport const windows="
        source += json.dumps(windows, ensure_ascii=False, indent=1) + "\n"
        atomic_write(MANIFEST, source.encode("utf-8"))
    finally:
        lock.rmdir()


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("zip", type=Path, help="ZIP s tabulkou a fotografiemi")
    cli.add_argument("--apply", action="store_true", help="zapíše ověřená data do místní kopie mapy")
    args = cli.parse_args()
    try:
        before = MANIFEST.read_bytes()
        data = map_data()
        with zipfile.ZipFile(args.zip) as archive:
            imported, photos = checked_import(archive, data["addresses"])
        existing = {item["day"]: item for item in data["windows"]}
        for day, item in imported.items():
            saved = existing.get(day, {})
            if "hint" not in item and saved.get("hint") and (item["address"], item["part"]) == (saved.get("address"), saved.get("part")):
                item["hint"] = saved["hint"]
        combined = existing | imported
        for day, item in sorted(imported.items()):
            action = "aktualizace" if day in existing else "nové"
            hint = " + nápověda" if "hint" in item else ""
            print(f"{day:02d}. prosince — {item['address']} ({item['part']}) · {action} · foto{hint}")
        print(f"ZIP obsahuje {len(imported)} okének. Kalendář po importu: {len(combined)} z 24.")
        if args.apply:
            apply_import(before, [combined[day] for day in sorted(combined)], photos)
            print("Okénka jsou zapsaná v místní kopii mapy.")
        else:
            print("Kontrola prošla. Pro místní zápis přidej --apply.")
        return 0
    except (ValueError, OSError, csv.Error, RuntimeError, zipfile.BadZipFile, subprocess.CalledProcessError) as err:
        print(f"Import okének se nepodařil:\n{err}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
