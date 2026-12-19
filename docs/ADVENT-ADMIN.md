# Správa adventu – první připojení

Samostatný Worker `letovice-advent` je zatím jen pro ověření identity. Nepřijímá zápisy ani fotografie. Radar má vlastní konfiguraci a zůstává beze změny.

## 1. Nasazení bez tajných údajů

V účtu s tarifem Workers Free otevři Workers & Pages → Create application → Import a repository. Povol pouze repozitář `reklubomir-creator/letovice`, větev `main`. Název služby `letovice-advent`, kořenová složka `advent-admin`, příkaz pro sestavení nech prázdný, příkaz nasazení `npx wrangler deploy`. Pokud by služba žádala kartu nebo zapnutí fakturace, nepokračuj.

Na veřejné adrese Workeru s cestou `/health` má být text `letovice-advent`. Do nastavení přihlášení vrací ostatní HTTPS cesty 503. Pro další krok stačí sdílet veřejnou adresu workers.dev bez parametrů.

## 2. Po ověření adresy

Pro správu použij samostatnou GitHub OAuth App bez oprávnění k repozitářům. Domovská stránka je kořen Workeru, callback stejná adresa s cestou `/callback`. V Cloudflare nastav u tohoto Workeru v Settings → Variables and Secrets hodnoty `GITHUB_CLIENT_ID` a `GITHUB_CLIENT_SECRET` jako Secret. Neukládej je do chatu, repozitáře ani do mapy. Nepoužívej osobní přístupový token.

Přihlášení na `/login` probíhá přímo na doméně Workeru. Ověřuje číselné ID vlastníka repozitáře, platnost podepsané relace je 15 minut. Odhlášení je POST na `/logout` ze stejného původu. Před připojením mapy vyzkoušet oba účty (správce i cizí) a odhlášení na mobilu.

## Rozsah

Přihlášení neuděluje právo publikovat. Bezpečné zveřejnění, editace, mazání, mobilní formulář a zpracování fotografií zůstávají dalšími kroky dle AGENTS.md. Pro kontrolu bez nasazení spusť z kořene `node --test tools/advent-admin.test.mjs` a ze složky advent-admin `npx wrangler@4 deploy --dry-run`.

## Mobilní náhled formuláře bez nasazení

Na větvi `advent-mobile-form` spusť z kořene repozitáře `npm run preview:advent`
a otevři [http://127.0.0.1:8765/](http://127.0.0.1:8765/).
V mapě otevři **Nastavení mapy → Adventní okénko · zkušební formulář**.
Tlačítko **Zpět na mapu** zavře formulář, zahodí rozepsaný náhled a vrátí fokus do nastavení.
Volba se zobrazuje jen při tomto místním spuštění, nikoli ve standardním sestavení Pages.
Není to přihlášení správce ani způsob publikace.

Samostatnou stránku lze zkoušet i bez spuštění mapy:

Z kořene repozitáře spusť `python3 -m http.server 8765 --bind 127.0.0.1`
(na Windows lze použít `py -m http.server 8765 --bind 127.0.0.1`) a otevři
[http://127.0.0.1:8765/tools/advent-form/](http://127.0.0.1:8765/tools/advent-form/).
Zadej den 1 až 24, vyhledej například Družstevní 865/8 a adresu potvrď ze seznamu.
Přidej popis a případně až čtyři snímky (JPG, PNG nebo WebP, max. 10 MB na snímek).

Náhled používá stávající veřejné adresy a validaci návrhu. Fotografie pouze
zobrazuje pomocí dočasných místních URL, nic se neodesílá ani neukládá. Obnovení
stránky návrh zahodí. Ve veřejné mapě ani ve Workeru formulář zatím není aktivní.
Zbývá ostré přihlášení, zabezpečený zápis a zpracování fotografií.
