# Geometrie města

## Podklady první oblasti

Masarykovo náměstí je první samostatná oblast. [Manifest oblasti](../data/geometry/masarykovo-namesti.json) obsahuje rozsah v S-JTSK / Krovak East North (EPSG:5514), rozměry rastrů, adresy původních dotazů, kontrolní součty a tři ručně odečtené dvojice bodů. Stejné souřadnice v obou výřezech označují stejné místo. Sloupce obrázku rostou k východu a řádky k jihu ve směru os této projekce. Počátek je levý horní roh a odečty odkazují na středy pixelů. Podklady mají krok 0,25 m na pixel. Při opakovaném stažení se obsah živé služby může změnit.

Na dvou koncích severního parapetu a na hraně obrubníku vyšly rozdíly ručního odečtu přibližně 0,25 m, 0,56 m a 0,50 m. Poslední bod kontroluje pouze příčný směr. Výsledky popisují lokální shodu veřejných výřezů, jejich měřítko nezaručuje centimetrovou přesnost. Vrstva ZPS místy zachycuje jen obrys mostu či okraj komunikace. Prázdné místo ve vrstvě nedokládá volnou plochu.

- Ortofoto ČR poskytl Zeměměřický úřad, CC BY 4.0. Přesné datum leteckého snímkování tohoto výřezu zůstává neověřené. [Podmínky poskytnutí](https://portal.gov.cz/sluzby-vs/poskytnuti-udaju-ortofota-ceske-republiky-S47136)
- Veřejná základní prostorová situace DTM Jihomoravského kraje byla použita ke kontrole hranic. Datum zaměření jednotlivých hran WMS není známé. Veřejný portál pro obec Letovice (581917) eviduje měsíční stav 30. 11. 2026. Licence k redistribuci krajských vektorů nebyla doložena. [Výdej dat DMVS](https://cuzk.gov.cz/DMVS/Poskytovani-dat.aspx)
- Stávající osy, budovy a atributy vycházejí z OpenStreetMap pod ODbL 1.0. Úplný výřez má čas 15. 12. 2026 21:21:14 UTC. [Podmínky OSM](https://www.openstreetmap.org/copyright)
- DMR 5G, výška Bpv, je v aplikaci převzorkován na mřížku 5 a 10 m. Kontrolní vzorek v počátku lokální soustavy je 329,289 m. Jednotlivé stupně schodů v převzorkovaném modelu nelze spolehlivě rozlišit. [DMR 5G](https://ags.cuzk.gov.cz/arcgis2/rest/services/dmr5g/ImageServer)

Do herní mapy se délka a šířka přepočítávají stávající funkcí geo. Při digitalizaci se nejprve transformuje EPSG:5514 do WGS84 v pořadí délka, šířka. Výměna zdrojového výřezu vyžaduje novou kontrolu bodů.

## Polygony a ruční korekce

Sestavení čte soubory v data/geometry. V surface-layers.json obsahuje surveyed ověřené hranice a manual chráněné opravy identifikované stabilním id. Ruční zápis stejného id má přednost. Původní obrys náměstí odkazuje na existující souřadnice v data/square.json, takže změna jeho zdroje nemůže vytvořit dvě odlišné kopie. Build odmítá duplicitní identifikátory v jedné vrstvě, neznámou oblast a neplatné souřadnice. Publikuje standardní GeoJSON a manifest zdrojů u konkrétní verze. Kresba stávajícího náměstí v této etapě přebírá stejný polygon jako dříve.
