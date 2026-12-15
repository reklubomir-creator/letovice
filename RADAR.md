# Radar Letovice – vlastní prostředník
Veřejný CORS prostředník sdílí limit upstreamu a může vracet 429. Tento Worker není nasazen.
1. V účtu Cloudflare s povolenými Workers a SQLite Durable Objects nasadit z kořene repozitáře: npx wrangler deploy --config wrangler.radar.toml
2. Nastavit const ownRadar v src/air.js na skutečnou HTTPS adresu Workeru s cestou /api/obloha a publikovat mapu.
3. Ověřit CORS, stav HTTP, timestamp a prázdné pole z prohlížeče.
Jeden sdílený objekt omezuje dotazy na nejvýše jeden za 180 sekund, tj. 480 denně. Je to limit aplikace, ne garance poskytovatele. Hlášení starší než 90 sekund nejsou zobrazována jako živá, takže bez vyššího limitu je radar část času nedostupný. Pro nepřetržité čerstvé zobrazení je potřeba vyšší oficiální kvóta. Neposíláme návštěvnickou polohu ani klíč do prohlížeče.
