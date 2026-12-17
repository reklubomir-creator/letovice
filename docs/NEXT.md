# Aktuální checkpoint – 17. 12. 2026

- 1.9.4: národní železniční výřez CZPTT/JrUtil, zdroj 16. 12. 2026; 49 variant, pro 17. 12. 22 doplněných jízd rj/RJ (20 bez zastávky). Deduplikace podle čísla a kalendářního dne, explicitní druh dopravy, typové soupravy a vlastní zdroj v detailu. Viz RAIL-1.9.4.md.
- Testy 250/250 a místní build; desktop/mobil Chromium: spoj rj 251, detail, zastávky, deklarovaný plán bez GPS a přelet prošly. Kódový commit bd686a34ba7f8f3848591e75e47b53508551b189, Actions #339 (50008713728) success; živé Pages mobil: rj 251, detail, zdroj a přelet OK, šest souborů bajtově shodných včetně traffic.json.
- Předchozí bezpečný checkpoint 1.9.3: kódový commit 9fcc1e0bbd13a1d6f4b355d697a664f8ea13fde3, Actions #338 úspěch a živé Pages; Družstevní 865/4 ↔ 865/8, 6 beze změny, advent 16 u 766.3, 165.5 m. Měření plynulosti PERFORMANCE-1.9.3.md.
- Otevřené: skutečné řazení, přidělená kolej, živá GPS SŽ a úplné pokrytí všech vlaků nejsou ověřené. Doplňková data nejsou živě aktualizována.
- Další: sledování spoje veřejné dopravy (1.9.5), podle ROADMAP; zachovat plynulost jako nejvyšší technickou prioritu.
