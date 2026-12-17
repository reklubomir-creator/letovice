"""Public source archive with an explicit allowlist. No hosting or Git metadata."""
import json, zipfile
from pathlib import Path
v=json.loads(Path('package.json').read_text())['version']
paths=[Path(n) for n in ('package.json','.gitignore','.github/workflows/pages.yml','README.md','CHANGELOG.md','ULICE.md','NAMESTI.md','ARCHITEKTURA.md')]
for folder,extensions in [('data',['.bin','.json']),('src',['.js','.css','.html','.svg']),('tools',['.mjs','.py','.txt','.sh'])]:
    paths.extend(sorted(p for p in Path(folder).iterdir() if p.suffix in extensions and p.is_file()))
paths.extend(sorted(p for p in Path('src/okna').glob('*') if p.suffix.lower() in ['.jpg','.png','.webp']))
paths.extend(sorted(Path('data/geometry').glob('*.json')))
with zipfile.ZipFile('dist/letovice-'+v+'.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for p in paths:
        assert not p.is_symlink()
        z.write(p,'letovice/'+p.as_posix())
