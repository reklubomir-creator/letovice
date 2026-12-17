# Letovice – pravidla agenta (revize 2.4)

- Začni docs/NEXT.md, ověř HEAD, pracovní změny a package.json. Stav nasazení ověř jednou. Čti pouze příslušnou etapu docs/ROADMAP.md a relevantní položky docs/CODE_MAP.md. WORK_STATUS.md je historický archiv, ne povinné celé čtení.
- Nejvyšší priorita: plynulost mapy po bezpečném checkpointu; železnice až následně. Aktuální pořadí vždy podle NEXT.md a ROADMAP.md. Zachovej ruční korekce a pravidla revize 2.1.
- Používej rg, cílené rozsahy a symboly; nevracej celé velké soubory, datové archivy ani dlouhé logy. Výpočty a filtrování prováděj lokálně, pokud prostředí umožňuje. Neopakuj stejné čtení bez změny.
- Po uceleném kroku commit, aktualizuj NEXT.md (max. 50 řádků: verze, kódový commit, stav, testy, nasazení, přesný další krok). Aktualizuj ROADMAP při změně plánu, CODE_MAP při změně architektury, CHANGELOG při vydání. Historické checkpointy stručně přidávej do WORK_STATUS.
- Nevynechávej potřebné regresní testy, build ani přejímku. Při docházejícím limitu ulož bezpečný checkpoint. Nepředstírej výsledky testů nebo nasazení.
- Přejímka: https://reklubomir-creator.github.io/letovice/ . Cíl 2.0.0.

- Adventní okna: pouze hromadný import dodaného ZIP podle ROADMAP. Nevytvářet veřejný sběrný formulář, Firebase ani administraci; neplánovat na ně práci. Do dodání ZIP pokračovat v prioritách NEXT.

- Výjimka z pořadí technických priorit: nejbližší nasazení nejprve adventní rozhraní dle NEXT a ROADMAP, bez čekání na ZIP; ihned potom plynulost. Před publikací skutečných podkladů respektovat souhlas a omezení klientského hesla.

- Aktualizované adventní UI: ikonka přímo na mapě, žádný přepínač v nastavení; heslo pouze při otevření před 24.12.2026.



- 17.12.2026: uživatel schválil pokračování po adventní etapě. Dočasné omezení pouze na advent je ukončeno; pokračovat plynulostí (1.9.3), poté dalšími etapami ROADMAP, úsporně a s průběžnými checkpointy před vyčerpáním limitu. Adventní funkce zachovat.

## Přednostní změna 17.12.2026 – pozastavit Letovice Live
Uživatel odmítl filmový přelet 1.9.6 kvůli trhání a nestíhajícímu vykreslování. V nejbližší verzi skrýt/odstranit tlačítko ▶ a deaktivovat automatický filmový režim včetně jeho aktivace jinými cestami. Zachovat běžné animace dopravy, GPS, sledování spojů a ostatní funkce. Kód Live lze ponechat neaktivní pro pozdější návrat, pouze po výslovném schválení uživatele a prokázané plynulosti. Ověřit regresní testy, build a Pages. Nevracet celou verzi 1.9.6. Pokračovat ostatními etapami, plynulost nejvyšší priorita.


## Upřesnění uživatele 17.12.2026 – Sasina a předávání úkolů
- P6812 Sasina: čtvrtá závora bokem je chyba mapy 1.9.8, nikoli skutečná závora. Zachovat tři skutečná ramena pro tři komunikace. Prověřit duplicitní nečíslovaný záznam cca 6,8 m od P6812, odstranit nadbytečné rameno a případný duplicitní výstražník bez narušení topologie a synchronizace. Viz issue #2. Cílené testy a vizuální přejímka v 1.9.9, respektovat STOP.
- 17.12.2026 | 1.9.9 | P6812 má tři ramena a tři výstražníky, obě části jednoho přejezdu se společnou signalizací. Jižní rameno přes celou šířku mapové vozovky podle archivního záběru; polohy a délky zůstávají modelové. | 9ec452bc4aa4ca14ef42749f95b63c4e312ab6b7 | 274/274 testů, build, otevřené a zavřené závory ve 4 natočeních místně, Actions #410 úspěšné, živé Pages 1.9.9 ověřeny v Chrome, šest souborů shodných s buildem | zamítnuto uživatelem 17.12.2026 (IMG_5957.webp): závora na spodním příjezdu stále příliš daleko od kolejí.
- Nové požadavky uživatele zapisovat přímo do AGENTS.md jako vstup pro agenty; samotné issue nestačí. Při zpracování promítnout do NEXT/ROADMAP dle pravidel výše. Jednotný krátký prompt pro Work: „Pokračuj podle AGENTS.md.“


## Údržba README – pokyn uživatele 17.12.2026
Work má aktualizovat README.md podle skutečného stavu aplikace a package.json (při zadání 1.9.8, README uvádělo 1.9.1). Prověřit zastaralé ovládání, nasazení a popisy funkcí. Při každém vydání udržovat README aktuální spolu s CHANGELOG a checkpointem; neuvádět neověřené funkce jako hotové. Respektovat STOP a pořadí NEXT.


## Lékárny – schválené přednostní nasazení ke kontrole
Uživatel schválil nasazení větve fix/pharmacy-garlands před dokončením 1.9.9. PR #3 sloučen, commit 1fb2acea9244cea0d13ad1bfe417fff8344c76e3. Ověřit výsledek Pages CI a vizuální přejímku; nepovažovat za ověřené před výsledkem. Zachovat železniční úkoly a STOP. Aktualizovat checkpoint a README podle skutečného stavu.


## Magistra – vizuální přejímka uživatele 17.12.2026
Snímek IMG_5909.webp, v1.9.8 po sloučení PR #3: uživatel hodnotí opravu pozitivně, ale v přízemí Magistry (OSM 113988631, průčelí k náměstí) zůstává úzký zbytek automatických dveří mezi výlohou a vraty a část automatického okna napravo od vrat. Lokálně potlačit generické přízemní otvory na této fasádě, zachovat vlastní výlohu, vrata, horní patra, ostatní fasády a řetěz. Ověřit čtyři orientace, den/noc, cílený test, build a Pages. Nejde o potvrzení úplné přejímky; respektovat aktuální pořadí a STOP.


## Přejímka lékáren – druhá korekce
Uživatel schválil průčelí Milosrdných k náměstí; fotografie IMG_5910.webp Mapy.com 29.5.2023 ukazuje říční fasádu bez dveří, dvě zaslepená přízemní okna, dvě okna v patře, nápis LÉKÁRNA MILOSRDNÝCH BRATŘÍ a jedno podkrovní okno. Commit 62032c9e9abc3efdc6ad5f441f7d5520a2817534 potlačuje generické přízemní otvory Magistry a přidává říční fasádu Milosrdných (hrana 4 odvozena z půdorysu, vizuálně nepotvrzena; podkrovní okno zbývá). Uživatel schválil nasazení ke kontrole obou lékáren. Ověřit CI, Pages, všechny orientace, případné překryvy a podkrovní okno; zachovat železniční STOP.

## Štarhová / Magistra – Asia Bistro (17.12.2026)
Podle uživatelem dodané fotografie Mapy.com z 29.5.2023 (IMG_5911(1).webp) doplnit na průčelí k parkovišti/náměstí napravo od obloukového vjezdu Asia Bistro: úzký vstup vlevo, široká výloha vpravo, červeno-oranžové tabule s fotografiemi jídel a žlutý nápis ASIA BISTRO červeným písmem. Vlevo zachovat lékárnu, zelenou markýzu, kříž a nápis; uprostřed zachovat vrata. Potlačit případné kolidující generické otvory pouze lokálně. Zachovat horní patra, střechu, řetěz a korekce Milosrdných. Ověřit čtyři orientace, den/noc, cílené testy, build a Pages; respektovat STOP a checkpoint dle NEXT. Fotografie dokládá stav v roce 2023, nikoli ověřený aktuální provoz. Zařadit do probíhající vizuální přejímky lékáren.

### Doplnění fotografií IMG_5912.webp a IMG_5913.webp
Pohled z parkoviště potvrzuje vizuální hranici: Asia Bistro končí u červeného svodu před růžovým sousedním domem. Hnědé průčelí má v každém ze dvou horních pater tři okna nad lékárnou/vraty a dvě nad bistrem. Růžový dům má samostatné průčelí a nárožní balkon s kruhovým podkrovním oknem; použít jako orientační referenci, neměnit jej mimo rozsah úkolu. Ověřit OSM hranici, neodvozovat ji pouze z barvy omítky. Uživatel výslovně schválil nasazení lékárny a bistra k vlastní vizuální kontrole; dokončit pouze tuto korekci, testy, build, Pages a checkpoint, potom STOP.

## Přímé drobné opravy bez profesionálního prostředí
Pro malé lokální vizuální korekce není nutné profesionální vývojové prostředí. Použít dostupný GitHub konektor, cíleně přečíst zdroj a geometrii, provést malý commit, využít GitHub Actions pro testy/build/nasazení a ověřit výsledek CI. Pokud uživatel výslovně přebírá vizuální přejímku, označit ji jako čekající na uživatele, nikoli jako provedenou. Nezastavovat práci pouze kvůli nedostupnosti lokálního vývojového prostředí; skutečné blokátory zaznamenat. Zachovat STOP, checkpoint a ostatní pravidla.

## Ruční přejímka uživatele – závazné pravidlo (17.12.2026)
- Každé výslovné ruční schválení uživatelem ihned zaznamenat do AGENTS.md: datum, rozsah, verzi a commit, pokud jsou ověřené. Rozlišovat schválení vzhledu, souhlas s nasazením a technické ověření. Schválené korekce zachovat při dalších změnách; znovu je neotevírat bez nového požadavku nebo doložené regrese.
- 17.12.2026: uživatel výslovně schválil vzhled posledního nasazení lékárny Milosrdných, lékárny Štarhová/Magistra a Asia Bistra. Vizuální přejímka těchto korekcí je uzavřena. Verze package.json při zápisu: 1.9.8; toto samo nepotvrzuje verzi nasazenou na Pages ani výsledky CI. Zachovat schválený vzhled a respektovat STOP a NEXT.

## Česká pošta a městská policie – 17.12.2026
Nový přednostní vizuální požadavek uživatele, fotografie IMG_5920–5926.webp (Mapy.com, 29.5.2023). Upravit skutečný půdorys budovy po ověření OSM: světle růžová fasáda, přízemí a dvě patra, pravidelná vysoká členěná okna, hnědý sokl, červené svody, zvýšené zkosené nároží s dalším podlažím a obíhajícím balkonem s červenohnědým zábradlím. Vstup České pošty výhradně na zkoseném rohu, schody, oblouková stříška, žluté logo a modré označení. V ulici Tyršova zachovat další vstupy a bankomat podle fotografie; vstup městské policie až poslední dřevěné dveře, dva schody, prosklený nadsvětlík, modrobílá tabulka MĚSTSKÁ POLICIE LETOVICE vpravo, tabulka městského klubu důchodců vlevo. Potlačit kolidující generické otvory, zachovat orientaci při rotaci, ověřit den/noc, testy, build a Pages. Schválené lékárny a bistro neměnit. Fotografie dokládají vzhled 2023; aktuální stav neověřen. Po nasazení čekat na ruční přejímku a zaznamenat ji. Respektovat NEXT a STOP.

## Priorita aktuálního pokynu uživatele
Aktuální výslovné zadání uživatele má přednost před dřívějším plánem a STOP se vztahuje na dokončení tohoto zadání. Provést skutečnou implementaci dostupnými nástroji, nikoli pouze zápis požadavku. Pokud uživatel schválí přímé nasazení a převezme vizuální kontrolu, nevyžadovat další souhlas; zachovat technické testy a pravdivé hlášení výsledků. 17.12.2026 uživatel schválil přímé nasazení budovy České pošty a městské policie, vizuální přejímku provede sám.

## Korekce vstupu MP – 17.12.2026 13:22
Podle uživatelského snímku v1.9.8 přesunout vstup MP na označenou pozici v pravé části fasády Tyršova. Commit 6a6b51265f3a2647e614093884f223a2abafc712 přesouvá dveře a tabulku na okenní osu přibližně 78 % délky hrany 13 a obnovuje okno na původní pozici. Poloha je odhad ze snímku, čeká na vizuální přejímku; CI a Pages neověřeny. Poštu a ostatní vstupy zachovat.

## Odkazy na commity – 17.12.2026
V každé zprávě o provedené změně uvádět klikací přímý odkaz na příslušný GitHub commit, verzi a ověřený stav CI/nasazení. U korekce MP byly push workflow pro 6a6b512 a b0eb035 dokončeny úspěšně; vizuální přejímka čeká na uživatele.

## Opakovaná přejímka MP – 17.12.2026
Uživatel stále vidí dveře a cedulku na původním místě. Zdroj obsahuje přesun, ale build verzoval moduly stále 1.9.8. Commit ee305a407d7b83eff66f4cfb3631cf5d89446aa3 mění verzi na 1.9.8-mp.1 pro invalidaci cache; příčina zatím nepotvrzena. Pokud regrese přetrvá, ověřit vykreslenou hranu 13 a skutečnou polohu podle snímku. Při vizuálních opravách měnit identifikátor cache. CI neověřeno; 17.12.2026 uživatel následně potvrdil vzhled vstupu MP.

## Mikroverze a stručné zápisy – 17.12.2026 (přednostní pravidlo)
- Drobné lokální vizuální korekce označovat zobrazovanou mikroverzí X.Y.Z.N (např. 1.9.8.1, 1.9.8.2). V package.json používat platný SemVer X.Y.Z; mikroverzi a jedinečný identifikátor cache řešit odděleně, ověřit jejich promítnutí do buildu. Nepoužívat názvy typu -mp.1 jako zobrazovanou verzi. Čísla již použitých mikroverzí neopakovat ani po revertu. Hlavní plánované etapy zachovat (např. 1.9.9).
- U mikrooprav vést v AGENTS.md jediný stručný záznam na změnu: datum | mikroverze | rozsah | kódový commit | CI/nasazení | přejímka (čeká/schváleno/zamítnuto/zrušeno). Při přejímce aktualizovat existující záznam, nevytvářet další dlouhé sekce. NEXT aktualizovat stručně; README/CHANGELOG při řádném vydání nebo pokud se mění jejich věcný obsah. Technické kontroly zachovat.
- Uživatel 17.12.2026 oznámil zrušení posledního commitu; přesný revert SHA není ověřen. Před další implementací ověřit HEAD a skutečný stav; historicky nebyla korekce MP schválena; později uživatel potvrdil její vzhled, zachovat aktuální schválený stav. Zachovat dříve schválené lékárny a bistro.

## ZUŠ – další vizuální korekce
- 17.12.2026 | 1.9.8.1 | ZUŠ dle IMG_5932.jpeg a IMG_5933.jpeg: průčelí k náměstí krémové, červená sedlová střecha se střešními okny, tmavě červené rámy, deset os oken, obloukové přízemní otvory, vstup přibližně v sedmé ose zleva při pohledu z náměstí, krajní trojúhelníkové štíty a střední obloukový štít, římsy a bosáž. Tyršova: jednoduchá zadní fasáda s nízkým křídlem a malými okny, barevnost sjednotit s krémovým průčelím, nikoli žlutou z fotografie. Ověřit OSM ID a orientaci hran před implementací. | kód ac3fee4f02f02aa54f534088b91970c81321f625; release d322b4e726fd9d43bdb9721547bf32351391f557 | uživatelský snímek potvrzuje dostupnost 1.9.8.1, CI samostatně neověřeno | přejímka neuzavřena. Implementována barevnost a okna, štíty a přesná geometrie zadního křídla zbývají; orientace průčelí převzata z existující civicFrontEdge (8).

- 17.12.2026 | 1.9.8.2 | odstraněny hodiny ZUŠ, střední štít změněn na obloukový se stylizovaným znakem | 2455a6d535bd3e69e3fc7497130306506c9ac1ae; release a2a1d4102b81ebe51e8f2ebd157a32cac2918f1f | CI úspěšné, Pages 1.9.8.2 ověřeny | čeká.
- 17.12.2026 | 1.9.8.3 | ZUŠ, krajní štíty, římsy, bosáž, plochá střešní okna, vstup v 7. ose a nízká dvorní přístavba s odhadnutými rozměry | 6b1076ea3cca9d5ec190a15e7e8038c6ffd030f1 | 271/271 testů, build, den/noc ve 4 orientacích v místním rendereru, Actions #406 úspěšné, živé Pages 1.9.8.3 ověřeny v Chrome a čtyři soubory shodné s buildem | vzhled schválen uživatelem 17.12.2026.

## Nejbližší navazující vizuální aktualizace – Václav Havel
- 17.12.2026 | 1.9.8.4 | bronzová busta Václava Havla na kamenném podstavci, červené srdce, kamenné desky, hledání a klikací karta s autorem, datem a zdroji. Poloha dle katalogu ÚSD AV ČR, rozměry a natočení stylizované podle fotografií. | a7ea6835965a1f1aec8749a2000510460d3f05b3 | 273/273 testů, build, den/noc ve 4 orientacích v místním rendereru, Actions #407 úspěšné, kliknutí na bustu a GPS příjem na živých Pages ověřeny v Chrome, šest souborů shodných s buildem | čeká na ruční přejímku.

- 17.12.2026 | 1.9.8.4–1.9.8.5 | vykreslovací odstup GPS spojů IDS JMK 8 → 20 s a popisek panelu odvozený ze stejné hodnoty, přechod mezi měřeními a návrat k jízdnímu řádu ověřeny synteticky; reálná plynulost spojů čeká na uživatelskou kontrolu. | a7ea6835965a1f1aec8749a2000510460d3f05b3; popisek e941a778b38bd712226fbd09c2be1584d989c0bd | 273/273 testů, build, Actions #408 úspěšné, živé Pages 1.9.8.5 v Chrome: karta busty, panel s 20 s a živá GPS ověřeny, šest souborů shodných s buildem | čeká.
- 17.12.2026 | 1.9.8.6 | listnatý strom za bustou a mírně vpravo podle panoramatu IMG_5942.webp a zobrazení 1.9.8.5 na IMG_5943.webp. Poloha a výška odhadnuté z fotografie. | 2fd694aee5757665938520024e338961f0b8b04d | 273/273 testů, build, místní den/noc ve 4 natočeních při šířce 390 px, Actions #409 úspěšné, živé Pages 1.9.8.6 ověřeny v Chrome včetně kliknutí na bustu, čtyři soubory shodné s buildem | čeká na ruční přejímku.

- 17.12.2026 | plán 1.9.9.1 | P6812: podle IMG_5957.webp přesunout závoru na spodním příjezdu bezprostředně k přejezdu při zachování bezpečného odstupu od kolejí; prověřit skutečnou osu vozovky, polohu výstražníku a bod zastavení vozidel. Zachovat tři ramena a společnou signalizaci. Přednost před P6814/P6815; testy, build, Pages a STOP pro přejímku. | čeká na implementaci.

- Podklad pro 1.9.9.1: uživatelský ortofotosnímek Mapy.com z 17.12.2026 15:20:59 (datum pořízení ortofota neznámé), měřítko 18 m. Západní rameno těsně podél kolejí u širokého příjezdu, severovýchodní na úzké souběžné komunikaci, jihovýchodní na šikmém příjezdu. Odvodit čepy, směry a délky z ortofota a registrovat vůči OSM geometrii; nepoužívat univerzální offset. Ověřit podklad v Mapy.com, pokud příloha není v novém vlákně dostupná. Zachovat společnou signalizaci a STOP. Předchozí popis spodního příjezdu upřesnit podle ortofota, nikoli podle natočení obrazovky.

- 1.9.9.1: P6812 – GPS paty západ 49.5143142,16.5850317 (výstražník stejně), SV 49.5146608,16.5852342 (výstražník 49.5146650,16.5851806), JV 49.5142489,16.5852692 (výstražník stejně). Kód 6c4c92bf; délky odhadnuty dle šířky vozovky. STOP: ověřit CI a uživatelskou vizuální kontrolu, včetně zastavování.

- 1.9.9.1: CI #415 odhalilo dvě stop čáry stejného přejezdu; slučovat dle průsečíků kolejí, ne vzdálenosti závor. Ověřit CI před další úpravou.
- 1.9.9.2 (po schválení P6812): tablet/iPad mapa přes dostupný viewport, menší logo, vyhledávání, počasí a ovládání; sekundární nástroje a spodní navigace sbalitelné do bubliny. Orientace na výšku i šířku, respektovat safe area, mobil a desktop beze změny. Podklad IMG_5959.jpeg, 17.12.2026. Vizuální kontrola uživatelem.

- 1.9.9.1 uživatel potvrdil nasazení, nikoli úplné schválení P6812: severní výstražník otočen špatně (snímek 17.12.2026 15:38:56). 1.9.9.2 otočení čela o 180° bez změny GPS či ramene, commit c82743c. STOP vizuální kontrola. Tablet přesunout na 1.9.9.3.

- 1.9.9.3: uživatel požaduje severní závoru P6812 na okraji vykreslené širší silnice. Zachovat podélnou GPS polohu, příčný odstup nejméně polovina šířky + 0.35 m, výstražník beze změny. STOP vizuální kontrola a CI. Tablet přesunout na 1.9.9.4.

- UI 1.9.9.4 (spolu s tabletem): zkrátit patičku a její informační obsah na aktuální verzi, stav GPS/OSM, povinné atribuce a nejvýše stručnou poslední změnu. Nevypisovat dlouhou historii změn; zachovat ji v repozitáři.
- V každé odpovědi o změnách uvádět verzi, krátké SHA každého commitu, popis, klikací odkaz a ověřený stav nasazení.

- Upřesnění uživatele pro 1.9.9.4: samotná stávající patička je schválena a má zůstat beze změny. Zkrátit výhradně informační dialog po kliknutí na ikonu info: stručně účel mapy, aktuální verze, zdroje, případně poslední změna. Bez dlouhého changelogu. Výslovně zachovat stávající informace o možnosti finanční podpory včetně existujících platebních údajů/odkazů. Toto upřesnění nahrazuje předchozí požadavek na změnu samotné patičky.

- 1.9.9.4: dle snímku 15:44:25 posunout severní závoru i výstražník P6812 příčně do zeleného pásu, odstup 0.85 m od vykreslené hrany, zachovat podélnou polohu a orientaci. Vizuální přejímka severní závory a výstražníku schválena uživatelem 17.12.2026 (kód ba64939). Tablet a zkrácení info dialogu následují v 1.9.9.5.

- Další železniční etapa po 1.9.9.5: v přehledu spojů zobrazovat také vlaky mimo IDS JMK (dálkové, ostatní osobní a nákladní, pokud existuje dostupný ověřený zdroj). Uvést číslo/druh vlaku, dopravce pokud známý, směr, plánovaný čas průjezdu nebo zastavení v Letovicích, zpoždění a živou polohu pouze pokud dostupné. Rozlišit průjezd od zastavení, plán od živých dat; deduplikovat IDS JMK a další zdroje, kliknutí na spoj přesune mapu na vozidlo pokud má polohu. Neodhadovat neznámé jízdní řády nákladních vlaků. Prověřit zdroje SŽ a jejich dostupnost/licenci před implementací.

- 17.12.2026 | 1.9.9.5 | kompaktní tabletové UI (701–1400 px, min. výška 600 px, coarse pointer), rozbalovací nástroje a místa, stručné info s podporou a původní patičkou | 23ffcc1, 15c666b, 2db24d0, 0eedf6b | CI a vizuální přejímka čekají. STOP; po schválení železniční přehled 1.9.10.

- 17.12.2026 | 1.9.9.6 | uživatel zamítl ovládání 1.9.9.5: sbalování pouze v celé obrazovce, běžný režim viditelný; hlásí samovolné ukončení při pohybu, příčina neověřena. Stav fullscreen propojen s CSS, zachován výstup z režimu. | 83c0178, a4bdf67, d1a7677 | CI a vizuální přejímka čekají, STOP.

- 17.12.2026 | 1.9.9.7 | P6812: uživatel hlásí kolizi zavřeného ramene s vlakem. Kontrola celé délky proti koleji, korekce úhlu a případné zkrácení, paty a výstražníky zachovány. Odstup modelový min. 1.9 m od osy. | 5681e45, ca13f6d | Actions #445 úspěšné, Pages 1.9.9.7 ověřeny; západní rameno po natočení nedosahovalo 0,42 m k protější hraně modelované vozovky.
- 17.12.2026 | 1.9.9.8 | P6812: po natočení západního ramene dopočítána délka přes celou šířku mapové vozovky. Ověřen odstup všech tří ramen od vykreslených kolejí a obrysu projíždějícího vlaku. | 434d63180cfaf7098d9086a9266f791a9bdc53f5 | 274/274 testů, build, místní otevřený a zavřený stav ve čtyřech natočeních, Actions #446 úspěšné, živé Pages 1.9.9.8 ověřeny v Chrome, čtyři soubory shodné s buildem | čeká na ruční přejímku. STOP.
- 17.12.2026 | 1.9.9.9 | P6814 U Zastávky: dvě závory na společných stožárech, projektové délky 5,5 m a 6 m, přiřazení a polohy odhadnuty z panoramatu a mapové geometrie. P6815 Tyršova: dvojice kratších ramen u mostu, jedno delší na protějším příjezdu, sdružené výstražníky, dvojice hlav směrem k Tyršově a Halasově. Polohy a délky P6815 jsou modelové, červené svítilny na ramenech zachovány. Doprava zastavuje před závorami z obou směrů. | 4c0f5f5de5b1ba3fdc4eabb9e58ac21f2c33de4b | 275/275 testů, build, místní otevřený a zavřený stav obou přejezdů ve čtyřech natočeních, Actions #447 úspěšné, oba přejezdy na Pages ověřeny v Chrome, pět souborů shodných s buildem | čeká na ruční přejímku. STOP. Pokyn „Pokračuj“ otevřel práci na P6814/P6815, ruční přejímka P6812 1.9.9.8 zůstává otevřená.

- 17.12.2026 | 1.9.10 | Panel Vlaky a autobusy → Vlaky mimo IDS JMK: příštích 24 h pro železniční stanici Letovice, plánované příjezdy/odjezdy, odhad průjezdů z jízdního řádu, číslo, kategorie, směr a dopravce. Detail vykresleného spoje zároveň posune mapu k poloze podle plánu. Stávající deduplikace a kalendář CZPTT/IDS JMK, 20 s u GPS IDS JMK. Bez ověřeného veřejného zdroje jízd nákladních vlaků a bez integrace GRAPP. | bed0167b4ee6cb1f5b3fb0733efe9d71da044a7c | 276/276 testů, build, Actions #448 úspěšné, šest souborů na Pages shodných s buildem. Chrome na Pages: seznam, odhad průjezdu RJ 1049, přesun mapy na vykreslený RJ 1049 při otevřeném detailu, návrat do filtru, příjezd a odjezd RJ 1053 bez mapové polohy před vjezdem. | čeká na ruční přejímku. STOP. Přejímky přejezdů zůstávají otevřené.

- 17.12.2026 | plán 2027 | Nákladní vlaky zařazeny na rok 2027 dle pokynu uživatele. Před publikací ověřit dostupný zdroj s možností zveřejnění a odlišit plán, hlášenou polohu a simulaci.
- 17.12.2026 | 1.9.11 | GPS spojů IDS JMK: historie hlášení pro 20sekundový odstup, výběr dvojice podle vykreslovaného času, omezení šumu a skoků podle směru a rychlosti. Syntetický scénář nepravidelných hlášení při stání: největší odchylka na vzorcích po 0,25 s 100,5 m → 0 m. Ověřen plynulý přechod při výpadku, omezená historie a výměna vozidla. Čas a zpoždění hlášení beze změny. | c4ac56845e21b3a8fad441c7df999f324527037c | 279/279 testů a build. Actions #449 nasadily aplikaci, první volitelná mobilní kontrola skončila na očekávaném odstínu tmavého režimu. Opravný commit kontroly 35a2bed0c20168b5f8512aacef094f535d83c15f ověřuje oba motivy, Actions #450 úspěšné včetně mobilní kontroly v Chrome (353 × 628, živý příjem GPS, jízdní řád bez přetečení). Živé Pages 1.9.11 v Chrome: příjem IDS JMK, údaj 20 s a posun mapy, čtyři soubory shodné s buildem. Při ručním ověření nebyla poloha přiřazena ke zobrazenému spoji, pohyb konkrétního spoje na iPhonu čeká na přejímku. | čeká na uživatelskou přejímku. STOP. Přejímky železničních korekcí a přehledu spojů zůstávají otevřené.

- 17.12.2026 | 1.9.12 | Import bez Work: jeden ZIP s CSV nebo XLSX a fotkami, stačí sloupce den/adresa a názvy podle čísla dne. npm run import:okna -- okna.zip provede kontrolu a vypíše souhrn, --apply zapisuje místní data. Ověření jednoznačné adresy proti mapě, otočení a zmenšení fotek na 1600 px, odstranění metadat, zachování nedodaných dnů a dřívější nápovědy u téže adresy. Ověřeno na zkušebních datech, produkční vstup zůstává jediný publikovaný den 16. | 0c270ba7a2bb5972c99ffb94e55d1e546b5cbb6a | 279/279 testů a build, Actions #451 úspěšné. Místní end-to-end ověření: čtení CSV/XLSX, JPEG/PNG/HEIC, kontrola bez zápisu, import v izolované kopii, odmítnutí chybějících fotografií, duplicitního dne, nesprávné adresy a nebezpečné cesty; EXIF odstraněn a nepoužité soubory vyloučeny z Pages i zdrojového ZIPu. V Chrome zobrazen vstup do kalendáře, pět souborů nasazené verze 1.9.12 včetně fotky a nápovědy dne 16 shodných s buildem. | další skutečný import až po dodání ZIPu a schválení zveřejnění. STOP. Navazující technický úkol P6816.

- 17.12.2026 | audit 1.9.12 | P6816 U Kolářova mlýna – lehký audit na 1.9.12 (Pages #451 úspěšné). Mapa má dvě ramena po 2,25 m na oddělených sloupcích. Projekt SŽ PS 03 popisuje společné stožáry a břevna 6,0 a 6,5 m bez svítilen; záběr z 2. 4. 2026 dokládá výstražníky AŽD LED PV. Pouhé prodloužení v dnešních mapových polohách dává při výpočtu nejmenší odstup 1,67–1,86 m od osy koleje, pod kontrolní mezí mapy 1,9 m. Další krok: z podkladů ověřit strany 6/6,5 m, polohy stožárů a upravit geometrii s regresní kontrolou průjezdu a uzavření. Technický stav skutečného přejezdu z tohoto výpočtu neplyne. [Dokumentace SŽ, §4.6.3](https://smlouvy.gov.cz/smlouva/soubor/30540527/2149_2023_ZTP.pdf#page=15) · [Záběr P6816](https://www.youtube.com/watch?v=RmR0ckAkvkI). Lehké pokračování dle uživatele, kód a nasazení zůstaly ve verzi 1.9.12.

- 17.12.2026 | Uživatelský pokyn pro závěr běhu: aktualizace dokumentace a uložení plánu. Obnovit práci z NEXT.md. Nejbližší úkol po dodání podkladů je kontrola adventního ZIPu, nejbližší technická úprava P6816. Nasazená verze 1.9.12.
