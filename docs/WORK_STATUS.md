# Stav práce podle revize 2.1

Cílová verze 1.8.6 · WIP · 16. 12. 2026

Výchozí main 271d96811e857773bc932cb6cae5115c9699a309, package.json 1.8.5, produkční workflow #279 úspěšné. Push pracovní větve nespouští Pages. Nezávislé ověření veřejné stránky je otevřené (pracovní síť vrátila HTTP 503).

Změněn pouze docs/WORK_STATUS.md. Zdroj zadání: přiložený plán, strany 2, 5 a 6. Testy této etapy dosud nespuštěny. Další krok: prověřit geometrii všech závěsů, výšku vozidel a pořadí kreslení, uložit opravu před testy.

Checkpoint implementace. Veřejný GitHub Pages vrátil HTTP 200 a app.js?v=1.8.5, vlastní doména zatím HTTP 503. Vybrány stávající lampy podle vzdálenosti v metrech, spojení již nezávisí na rotaci či ořezu. Kotvení 6,4 m a průvěs 0,85 m jsou návrhové hodnoty. Hloubkové masky používají jednotlivé úseky a žárovky. Fasádní řetězy už nezapisují lokální souřadnice do celomapové animace. Změny v src/street-garlands.js, topology.js, ground.js, render.js a winter.js. Další krok: cílené testy, plná sada, build a vizuální kontrola.

Přidán tools/street-garlands.test.mjs pro kotvení, přerušení řady, průvěs, hloubkové masky, osm směrů a tři měřítka. Připraven místní existující výřez OSM pro kontrolu sestavení. Následuje npm test a npm run build.

234/234 testů prošlo, sestavení včetně kontroly OSM prošlo. Místní Chromium 158, 1366 × 768, běžný vstup mapy, simulovaný den. Doplněny package.json a CHANGELOG.md. DNS vlastní domény ukazuje na 185.8.237.22, HTTP vrací parkování WEDOS, HTTPS z pracovní sítě 503. Další krok: zopakovat testy a build se skutečným číslem vydání, ověřit vizuální výsledek a produkční běh.
