# Křížení železnice v mapě 1.9.12.7

Soupis z 18. 12. 2026 vychází z geometrie aplikace a 443 záznamů výškových úrovní z Pages. Jde o kontrolu dat. Skutečné provedení, průjezdný profil a vzhled v jednotlivých natočeních je třeba ověřit po objektech.

## Kontrola živých dat 19. 12. 2026 – 1.9.14.101

Znovu spuštěn `tools/rail-inventory.mjs` nad [daty nasazené verze](https://letovice.lubarek.cz/data/1.9.14.101/building-attributes.json.gz), zdrojový výřez Geofabrik 15. 12. 2026 21:21 UTC, 491 záznamů výškových úrovní. Výsledek souhlasí s předchozím inventářem: 11 číslovaných přejezdů P6812–P6822 a samostatná větev v Sasině, 15 skupin mostovek, dva krátké úseky na okraji a dva dříve doložené podzemní vodní průchody. Žádné nové nevysvětlené křížení linií. Jde o geometrickou kontrolu, ne ověření konstrukcí na místě.

## Stvolová: most 2275 v 1.9.14.102
[Boční snímek Google Street View z dubna 2026](https://www.google.com/maps/@?api=1&map_action=pano&pano=2N1Jk_5lyphq_sYlkPtUSA&heading=235&pitch=-5) od silnice I/43 ukazuje u vjezdu do Stvolové nízký pravoúhlý otvor, betonový nosník a světlé vodorovné zábradlí na východní hraně. Září 2026 i ortofoto mají otvor zakrytý vegetací. Snímek neprokazuje vodní tok ani sjízdný podjezd; [ZABAGED](https://ags.cuzk.cz/arcgis/rest/services/ZABAGED_POLOHOPIS/MapServer/73/2275) vede přemosťovaný předmět jako neznámý. Doplněna doložená strana zábradlí a betonový odstín čela. Výška zábradlí a rozteče jsou vizuální odhad; koleje, jejich elevace, tvar otvoru, terén a dopravní logika zůstávají beze změny. Pasport se nevyžadoval.


## Co zbývá prověřit

1. Svitava (102310647 a 277218800) – opraveno v 1.9.12.8, čeká na ruční přejímku. [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.55632,49.57694,16.55722,49.57750&bboxSR=4326&imageSR=3857&size=510,490&format=jpg&f=image). Křetínka opravena v 1.9.12.9, čeká na ruční přejímku.
2. Most u [340440972](https://www.openstreetmap.org/way/340440972) a [340441004](https://www.openstreetmap.org/way/340441004) potvrzen 19. 12. 2026 také v [ZABAGED – Most](https://ags.cuzk.cz/arcgis/rest/services/ZABAGED_POLOHOPIS/MapServer/73/2275): objekt 2275, trať C00216, úroveň +1, délka zakreslené osy cca 12,8 m (nikoli průjezdný profil). Přemosťovaný předmět je v evidenci neznámý. V okolí středu nebyl v ZABAGED nalezen podjezd, propustek, cesta ani vodní tok; I/43 vede přibližně 34 m vedle. [Ortofoto ČÚZK](https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/export?bbox=16.54095,49.59072,16.54176,49.59127&bboxSR=4326&imageSR=3857&size=720,720&format=jpg&f=image) otvor nerozlišuje. Geometrie zachována; výše uvedený boční snímek upřesnil vzhled, nikoli funkci. K určení funkce pomůže [pasport Správy železnic](https://geoportal.gov.cz/php/micka/record/basic/4d6cc67f-4994-479b-b064-6e63c0a80138) (na vyžádání).
3. Dva potoky mimo mostovky byly 19. 12. 2026 ověřeny v ZABAGED. Severní tok [1282706904](https://www.openstreetmap.org/way/1282706904) u 49.60144, 16.53256 prochází přesně linií [propustku 3507](https://ags.cuzk.cz/arcgis/rest/services/ZABAGED_POLOHOPIS/MapServer/78/3507), přibližně 16 m. U jižního toku [81926043](https://www.openstreetmap.org/way/81926043) křížení leží na [podzemním úseku 324892](https://ags.cuzk.cz/arcgis/rest/services/ZABAGED_POLOHOPIS/MapServer/93/324892). Propustek 31251 je asi 18 m mimo osu tohoto křížení a nepřiřazuje se mu. Na ortofotu není vidět profil otvorů. Verze 1.9.14.2 potlačuje povrchovou vodu v doložených úsecích; nenahrazuje geometrii kolejí, nevymýšlí most ani výšku portálu.

## Mostovky od jihu k severu

Z 34 železničních úseků označených jako most je 32 ve 14 skupinách v src/bridge-axes.js a jednom samostatném objektu v src/bridge.js (Česká). Dva zbytky na severním okraji výřezu, 183538354 a 277218770, měří jen 1,53 a 0,41 m. Generátor vynechává délky pod 3 m.

Šest skupin kříží komunikaci, osm vodu a jedna nemá průsečík. Stejná cesta 258574698 i potok 81919782 protínají trať na dvou různých místech. Odkazy vedou na střed modelu.

| Poloha | Koleje OSM | Křížené linie OSM |
|---|---|---|
| [49.51617, 16.58501](https://www.openstreetmap.org/#map=19/49.51617/16.58501) | 258618213/273610409 | 1035813510 potok |
| [49.51716, 16.58500](https://www.openstreetmap.org/#map=19/49.51716/16.58500) | 273610420/273610404 | 806814127 účelová cesta |
| [49.52299, 16.58187](https://www.openstreetmap.org/#map=19/49.52299/16.58187) | 273610411/273610408 | 258574698 účelová cesta |
| [49.52696, 16.57985](https://www.openstreetmap.org/#map=19/49.52696/16.57985) | 273610419/273610414 | 81905745 potok |
| [49.53394, 16.57810](https://www.openstreetmap.org/#map=19/49.53394/16.57810) | 273610407/273610412 | 258574698 účelová cesta |
| [49.53633, 16.57600](https://www.openstreetmap.org/#map=19/49.53633/16.57600) | 113988902/273610405 | 699055560 řeka Křetínka |
| [49.54718, 16.57134](https://www.openstreetmap.org/#map=19/49.54718/16.57134) | 266546731/273610421 | 133610016 silnice |
| [49.55833, 16.57023](https://www.openstreetmap.org/#map=19/49.55833/16.57023) | 273611464/27846047/273611459/273611456 | 225167191 silnice |
| [49.56660, 16.56466](https://www.openstreetmap.org/#map=19/49.56660/16.56466) | 113997678/277218792 | 81896641 potok |
| [49.57722, 16.55677](https://www.openstreetmap.org/#map=19/49.57722/16.55677) | 102310647/277218800 | 90000119 řeka Svitava |
| [49.57879, 16.55300](https://www.openstreetmap.org/#map=19/49.57879/16.55300) | 27465697/277218777 | 225167184 silnice, 1132327945 pěší cesta, 225167182 silnice |
| [49.59098, 16.54135](https://www.openstreetmap.org/#map=19/49.59098/16.54135) | 340440972/340441004 | bez průsečíku |
| [49.60546, 16.53082](https://www.openstreetmap.org/#map=19/49.60546/16.53082) | 364339112/364339111 | 81919782 potok |
| [49.60974, 16.53150](https://www.openstreetmap.org/#map=19/49.60974/16.53150) | 277218794/277218765 | 81919782 potok |
| [49.61156, 16.53184](https://www.openstreetmap.org/#map=19/49.61156/16.53184) | 277218789/277218754 | 81901447 potok |

## Přejezdy a opakování kontroly

Dvanáct záznamů sdílí jedenáct čísel P6812–P6822. Nečíslovaná větev silnice 147025594 patří k P6812 v Sasině přes signalOwner. Samostatný nečíslovaný přejezd nalezen nebyl.

Z kořene repozitáře spusť příkazy níže. Skript seskupuje průsečíky mimo mostovky a přejezdy do 20 m od prvního bodu téže linie. Při změně geometrie zkontroluj i výstup generátoru tools/bridge-axes.mjs.

```sh
curl -fsSL https://reklubomir-creator.github.io/letovice/data/building-attributes.json -o /tmp/letovice-attributes.json
node tools/rail-inventory.mjs /tmp/letovice-attributes.json
```
