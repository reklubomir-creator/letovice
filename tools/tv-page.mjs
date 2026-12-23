// Feed social/link-preview crawlers a real, distinct HTML document, not JS-only
// title changes on a query string. Both HTML pages load identical versioned code.
export function makeTvPage(html){
 return html
  .replace('<title>Vánoční Letovice</title>','<title>Vánoční Letovice – TV režim</title>')
  .replace('<meta property="og:title" content="Vánoční Letovice">','<meta property="og:title" content="Vánoční Letovice – TV režim">')
  .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Vánoční mapa Letovic pro televizi – posouvej, přibližuj a otáčej mapu dálkovým ovladačem.">')
  .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="Vánoční mapa Letovic pro Smart TV, ovládání šipkami dálkového ovladače.">\n<meta name="map-tv-mode" content="1">')
}
