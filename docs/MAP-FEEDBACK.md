# Podněty k mapě

Návštěvník otevře vlaječku v nástrojích mapy, tlačítko v Nastavení/O mapě nebo v kartě místa. Tlačítko v nástrojích se na nízkých mobilních displejích schová; Nastavení zůstává dostupné. Hlásí chybu pomocí popisu (10–700 znaků) a bodu vybraného z mapy; nepoužívá geolokaci zařízení. Podněty nejsou veřejné, neposílají se do GitHub Issues ani nesbírají účty, IP, e-mail či cookie. Návštěvník je vyzván, aby nevkládal osobní údaje. Veškerý text zůstává v D1 a v administraci se zobrazuje pouze jako text.

V existující správě adventu se stejným owner-only GitHub OAuth přihlášením je oddíl Podněty k mapě: nevyřešené, vyřešené, 50 položek na stránku, odkazy přímo do mapy a možnost označit vyřešené, znovu otevřít nebo trvale smazat po samostatném potvrzení. Podnět mapu nemění automaticky.

## Nasazení

Součást stávajícího Workeru letovice-advent, stejné D1 ADVENT_DB, rozsah CORS pouze https://letovice.lubarek.cz a https://reklubomir-creator.github.io; veřejný endpoint pouze POST/OPTIONS. Schéma idempotentně vytvoří první validní veřejný zápis nebo první autentizované otevření seznamu. Alternativní explicitní migrace: `cd advent-admin && npx wrangler d1 execute letovice-advent --remote --file=schema.sql` (nic nemaže). Stávající build Workeru `node build-ui.mjs` vygeneruje správu; `npx wrangler deploy` import z main podle ADVENT-ADMIN.md. Nevyžaduje nové tajemství, databázi, účet, fakturaci ani placenou službu.

Před veřejným označením funkce za živou ověř Worker OPTIONS s přesným Origin a odmítnutí cizího Origin, GET /admin/feedback bez session vrací 401, neplatný testovací POST vrací 400 bez uložení, vlastník po přihlášení vidí seznam. Neodesílat reálný podnět bez výslovného souhlasu; end-to-end ověření zápisu proběhlo proti lokální SQLite implementaci D1.

Ochrana zneužití: maximálně 4096 B vstupu, 700 znaků, pevné mapové hranice, honeypot, stejný normalizovaný text + bod a období se během 24 h neukládají dvakrát, atomický globální limit 60/h a 300/den. Origin je ochrana prohlížeče, nikoli neprolomitelná CAPTCHA; úmyslný bot může vyčerpat globální limit. Žádné IP identifikátory, žádné cookies pro návštěvníky. D1 ukládá text, čas, stav a mapové souřadnice. Bez veřejné čtecí cesty. Další správu retence a případnou ochranu proti cílenému zneužití řešit až podle skutečné potřeby.

Nasazení schváleno 22. 12. 2026 ve 14:30, verze 1.10.4.

## Výřez přímo v administraci (schváleno 22.12.2026)
Po otevření „Zobrazit místo“ se vloží jediný statický výřez aktuální mapy z veřejné stránky `map-preview.html` s vyznačeným bodem, bez spuštění dopravy, GPS, animací či analytiky. Zavření nebo otevření jiného podnětu rám uvolní. Původní seznam a jeho pozice zůstávají zachovány; úplnou mapu lze otevřít zvláštním odkazem.
## Oznámení vlastníka

V Nastavení zvol **Přihlásit správce mapy**; přihlášení vlastníka probíhá přes stávající OAuth v hlavním okně prohlížeče, takže funguje i při blokování cookies třetích stran. Po návratu se zobrazí červený počet nevyřešených podnětů na ozubeném kolečku a v soukromé položce Podněty k mapě. Nulový počet ani běžný veřejný režim červenou značku nezobrazují. Kliknutí na položku otevře správu. Odpojit oznámení odstraní oprávnění z mapy; běžné odhlášení ve správě odvolá všechna oznámení vydaná pro danou relaci.

Mapě se přes krátce použitý fragment URL předá výhradně podepsaná, časově omezená a odvolatelná čtecí známka pro počet podnětů, nikoli správcovská cookie či GitHub token. Fragment se bezprostředně odstraní před načtením dalších zdrojů; známka zůstává pouze v sessionStorage příslušné karty, na kartě správce se vůbec nenačítá analytický skript. Server ověřuje přesný původ, typ, podpis, platnost a aktivní registr známky. Po vypršení relace (nejvýše 15 minut) značka zmizí. Počet se aktualizuje jednou za minutu, při otevření Nastavení a při návratu do aplikace. Endpoint neposkytuje text ani seznam a veřejný POST formulář se nemění.
