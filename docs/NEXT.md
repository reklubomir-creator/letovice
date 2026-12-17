# Aktuální checkpoint – 17. 12. 2026

- Verze v package.json: 1.9.1 (ověřeno při přípravě dokumentace).
- Výchozí dokumentační commit: 8dfbc815640d9faa10c35cfd5784354c2046027e; skutečný HEAD ověř při startu.
- Dokončeno: příprava úsporného pracovního postupu; žádná změna aplikačního kódu v této etapě.
- Testy/build: pro dokumentační změnu nespouštěny. Aktuální produkční nasazení 1.9.1 neověřeno.
- Nejbližší nasazení: přednostně implementovat a otestovat adventní rozhraní dle ROADMAP (heslo 2026, automatická změna UI 24.12., ikonka a mřížka 24 dní, bez čekání na ZIP). Při aktuální 1.9.1 použít 1.9.2; následující čísla etap posunout podle skutečného HEAD.
- Další krok po adventním nasazení: po bezpečném uložení rozpracované práce realizuj plynulost mapy (etapa plynulosti v ROADMAP, číslo posunout), nejvyšší priorita.
- Začni cílenou diagnostikou šedých rámečků, cache, workeru a vykreslování při posunu, zoomu a rotaci po 5°. Změř výchozí stav a ověř zlepšení.
- Další etapy: komplexní železnice, sledování spoje, Letovice Live, vlastní GPS, plynulost silniční dopravy a vizuální detaily.
- Přejímka pouze GitHub Pages; podrobnosti v ROADMAP.md. Historie v WORK_STATUS.md.

- První skutečný test: den 16, Družstevní 8, Letovice. Uživatel přiloží Adventni_okno_16_test_v1.0.zip (okna.json, 16.jpg, 16-napoveda.jpg). Ověřit přesnou shodu adresy v indexu, import obou snímků, náhled s heslem a přelet. Fotografie okna je provizorní, později ji nahradit. ZIP zatím není v repozitáři; neimprovizovat obrázky.

- Aktualizace 1.9.2: v app.js je přímo viditelná ikonka/zkratka Adventní okna, před 24.12. heslo 2026, od 24.12. bez hesla (Europe/Prague). Žádný přepínač v nastavení. Import ZIP č.16 a ověření testů/Pages stále zbývá; neoznačovat za dokončené.


## Dočasná hranice aktuálního úkolu – pouze adventní okénko 16
Pro tento běh dokončit výhradně adventní kalendář 1.9.2: import dodaného ZIP, obě fotografie bez EXIF, jednoznačná adresa Družstevní 8, přelet, ikonka přímo na mapě (bez přepínače), heslo 2026 před 24.12. a automatické odemčení v Europe/Prague. Ověřit testy, build, Actions a skutečné GitHub Pages; uložit checkpoint a ukončit práci. Pokud je blokátor, uložit stav a skončit. Nepokračovat plynulostí, železnicí ani dalšími etapami bez nového výslovného zadání. Dlouhodobý ROADMAP zůstává zachován. Tato hranice má přednost před staršími pokyny k automatickému pokračování.
