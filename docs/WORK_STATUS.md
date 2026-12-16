# Stav práce podle revize 2.1

## 1.8.6 – připraveno k nasazení

- Výchozí main `271d96811e857773bc932cb6cae5115c9699a309` (1.8.5), úspěšný běh #279. Veřejný GitHub Pages před úpravou HTTP 200 s app.js?v=1.8.5.
- Zdroj zadání: plán revize 2.1, str. 2, 5 a 6. Geometrie používá existující modelové lampy a výškopis mapy. Úchyt 6,4 m a průvěs 0,85 m jsou návrhové.
- Soubory: src/street-garlands.js, src/topology.js, src/ground.js, src/winter.js, src/render.js, tools/street-garlands.test.mjs, CHANGELOG.md, package.json, tato evidence.
- Checkpointy: 6efb83d (výchozí stav), a792834 (geometrie), dfa42ed (testy), 36438f7 (číslo verze a changelog).
- npm test s verzí 1.8.6: 234/234, 0 přeskočených. npm run build s kontrolou existujícího úplného výřezu OSM z 15. 12. 2026 úspěšný. ZIP prošel kontrolou a HTML odkazuje na app.js?v=1.8.6.
- Vizuální kontrola: Chromium 158, 1366 × 768, animovaný den, Masarykovo náměstí. Čtyři otočení ve dvou měřítkách (3 a 8), osm snímků, nula výjimek stránky. Numerické testy osmi orientací a tří měřítek.
- Vlastní doména: HTTP vrací parkování WEDOS, HTTPS z pracovního prostředí HTTP 503. Provoz domény po nasazení ověřit zvlášť. Skutečná výška světel nebyla změřena.
- Další krok: nasadit tento stav na main. Ověřit číslo workflow, výsledek deploye a verzi vrácenou veřejným serverem. Etapa 1.8.7 následuje po přijetí produkční kontroly.
