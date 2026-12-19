# Správa adventu – první připojení

Samostatný Worker `letovice-advent` přihlašuje správce přes GitHub a ukládá adventní okénka do D1. Radar má vlastní konfiguraci a zůstává beze změny.

## 1. Nasazení bez tajných údajů

V účtu s tarifem Workers Free otevři Workers & Pages → Create application → Import a repository. Povol pouze repozitář `reklubomir-creator/letovice`, větev `main`. Název služby `letovice-advent`, kořenová složka `advent-admin`, příkaz pro sestavení nech prázdný, příkaz nasazení `npx wrangler deploy`. Pokud by služba žádala kartu nebo zapnutí fakturace, nepokračuj.

Na veřejné adrese Workeru s cestou `/health` má být text `letovice-advent`. Do nastavení přihlášení vrací ostatní HTTPS cesty 503. Pro další krok stačí sdílet veřejnou adresu workers.dev bez parametrů.

## 2. Po ověření adresy

Pro správu použij samostatnou GitHub OAuth App bez oprávnění k repozitářům. Domovská stránka je kořen Workeru, callback stejná adresa s cestou `/callback`. V Cloudflare nastav u tohoto Workeru v Settings → Variables and Secrets hodnoty `GITHUB_CLIENT_ID` a `GITHUB_CLIENT_SECRET` jako Secret. Neukládej je do chatu, repozitáře ani do mapy. Nepoužívej osobní přístupový token.

Přihlášení na `/login` probíhá přímo na doméně Workeru. Ověřuje číselné ID vlastníka repozitáře, platnost podepsané relace je 15 minut. Odhlášení je POST na `/logout` ze stejného původu. Před připojením mapy vyzkoušet oba účty (správce i cizí) a odhlášení na mobilu.

## Správa okének ve verzi 1.9.14

V nastavení mapy otevři **Přihlásit se do správy adventu** a přihlas se
účtem správce repozitáře. V aplikaci vyber den, vyhledej adresu z katalogu
města a nahraj zvlášť **fotografii okénka** a **obrázek nápovědy** (JPEG, PNG nebo WebP).
Nic nepřepisuješ. Návštěvník uvidí nejprve okénko, potom nápovědu; oba snímky lze otevřít.
Ke zveřejnění jsou potřeba oba snímky. Prohlížeč je převádí na zmenšené JPEG bez původních metadat.

**Uložit návrh** je soukromá akce. Po kontrole náhledů klikni **Zveřejnit
uložený návrh**, pokud máš souhlas se zveřejněním adresy a obou snímků.
Návštěvníkům se projeví po opětovném otevření kalendáře; krátká cache seznamu
může zobrazení zpozdit. **Stáhnout z mapy** smaže veřejnou kopii, návrh zachová.
Statická okénka z původního ZIPu nejsou přepisována; po stažení online verze
se obnoví původní statické okénko, pokud existovalo.

Server nepovoluje zápis bez ověřené relace vlastníka a stejného původu.
D1 databáze v EU se připojuje jako `ADVENT_DB`; tabulku vytváří `schema.sql`.
Sestavení Workeru zkompiluje UI a katalog adres příkazem `node build-ui.mjs`.
OAuth údaje zůstávají jen v tajemstvích Workeru. Není zapotřebí tarif Workers Paid.
