# Přechod mezi rozměry skládacího displeje

- K aktivaci stačí výrazná změna šířky a poměru stran při převážně stejné výšce na dotykovém zařízení. Nevyžaduje rozpoznání výrobce ani experimentální API pro zjištění polohy pantu. Otočení běžného telefonu na šířku, změna výšky adresního řádku, desktop a systémový režim omezeného pohybu efekt nevyvolají.
- Do připravení správného podkladu zůstane krátce vidět předchozí záběr. Při rozložení se nový obraz postupně odkryje i po stranách; při složení se plynule vymění podklad v užším výřezu. Přechod proběhne za 270 ms po vykreslení správné scény. Vrstva nemá žádné ovládací prvky, mizí i při vstupu uživatele a při nedokončeném podkladu má časový limit.
- Zeměpisný střed, zoom a natočení se kvůli efektu nemění. Zachováno dotykové ovládání, volba omezeného pohybu a původní vykreslování na běžných displejích. Fyzický skládací telefon ani Safari na iPhonu nebyly k dispozici; technická kontrola používá změnu rozměrů mobilního Chromium.
