// Pure draft validation; no authentication or publication.
export function validateAdventDraft(input, addresses) {
  const day = Number(input.day);
  const address = String(input.address ?? '').trim();
  const part = String(input.part ?? '').trim();
  const alt = String(input.alt ?? '').trim();
  const errors = {};
  if (!Number.isInteger(day) || day < 1 || day > 24) errors.day = 'Zadejte den 1 až 24.';
  const matches = addresses.filter(p => p.name === address && (!part || p.sub === part));
  if (matches.length !== 1) errors.address = 'Vyberte jednoznačnou adresu.';
  if (!alt || alt.length > 200) errors.alt = 'Zadejte popis fotografie (max. 200 znaků).';
  return Object.keys(errors).length ? {ok:false, errors} : {
    ok:true, draft:{day,address,part:matches[0].sub || part,alt}
  };
}
