# Aktuální checkpoint – 17. 12. 2026

- Verze 1.9.3; výchozí HEAD 524469bb5875ff797421e1a3b911e46450e2857f.
- Družstevní 865/4 ↔ 865/8 opraveno podle majitele (6 beze změny). Den 16 nyní Družstevní 865/8: 766.3, 165.5 m, budova OSM 282549742. Platí pro vyhledávání a volbu domu, bez úpravy původního datového zdroje.
- Plynulost: strict coverage bez šedých výplní, úsporné náhledy, poslední úplný snímek, animace desktopových 5° kroků a zoomu, omezení nadbytečných kreslicích volání. Měření viz PERFORMANCE-1.9.3.md – 14→0 a 21→0 šedých výplní; rAF FPS 22→28 a 26→30 v emulaci. Při rychlém posunu může krátce zůstat poslední úplný snímek; 60 FPS neprokázáno.
- Testy 248/248, místní build. Přejímka GitHub Pages této verze po nasazení.
- Dále: dokončit přejímku 1.9.3 a vyhodnotit zbývající krátké prodlevy při rychlém pohybu, potom komplexní železniční doprava 1.9.4 dle ROADMAP (nejprve reálná data, ne vymyšlené spoje). Plynulost zůstává hlavní technickou prioritou; další etapy podle ROADMAP.
