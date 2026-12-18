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
