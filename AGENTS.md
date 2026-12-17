# Letovice – pravidla agenta (revize 2.2)

- Začni docs/NEXT.md, ověř HEAD, pracovní změny a package.json. Stav nasazení ověř jednou. Čti pouze příslušnou etapu docs/ROADMAP.md a relevantní položky docs/CODE_MAP.md. WORK_STATUS.md je historický archiv, ne povinné celé čtení.
- Nejvyšší priorita: plynulost mapy po bezpečném checkpointu; železnice až následně. Aktuální pořadí vždy podle NEXT.md a ROADMAP.md. Zachovej ruční korekce a pravidla revize 2.1.
- Používej rg, cílené rozsahy a symboly; nevracej celé velké soubory, datové archivy ani dlouhé logy. Výpočty a filtrování prováděj lokálně, pokud prostředí umožňuje. Neopakuj stejné čtení bez změny.
- Po uceleném kroku commit, aktualizuj NEXT.md (max. 50 řádků: verze, kódový commit, stav, testy, nasazení, přesný další krok). Aktualizuj ROADMAP při změně plánu, CODE_MAP při změně architektury, CHANGELOG při vydání. Historické checkpointy stručně přidávej do WORK_STATUS.
- Nevynechávej potřebné regresní testy, build ani přejímku. Při docházejícím limitu ulož bezpečný checkpoint. Nepředstírej výsledky testů nebo nasazení.
- Přejímka: https://reklubomir-creator.github.io/letovice/ . Cíl 2.0.0.

- Adventní okna: pouze hromadný import dodaného ZIP podle ROADMAP. Nevytvářet veřejný sběrný formulář, Firebase ani administraci; neplánovat na ně práci. Do dodání ZIP pokračovat v prioritách NEXT.

- Výjimka z pořadí technických priorit: nejbližší nasazení nejprve adventní rozhraní dle NEXT a ROADMAP, bez čekání na ZIP; ihned potom plynulost. Před publikací skutečných podkladů respektovat souhlas a omezení klientského hesla.

- Aktualizované adventní UI: ikonka přímo na mapě, žádný přepínač v nastavení; heslo pouze při otevření před 24.12.2026.


## Dočasná hranice aktuálního úkolu – pouze adventní okénko 16
Pro tento běh dokončit výhradně adventní kalendář 1.9.2: import dodaného ZIP, obě fotografie bez EXIF, jednoznačná adresa Družstevní 8, přelet, ikonka přímo na mapě (bez přepínače), heslo 2026 před 24.12. a automatické odemčení v Europe/Prague. Ověřit testy, build, Actions a skutečné GitHub Pages; uložit checkpoint a ukončit práci. Pokud je blokátor, uložit stav a skončit. Nepokračovat plynulostí, železnicí ani dalšími etapami bez nového výslovného zadání. Dlouhodobý ROADMAP zůstává zachován. Tato hranice má přednost před staršími pokyny k automatickému pokračování.
