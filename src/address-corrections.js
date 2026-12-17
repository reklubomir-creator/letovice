// Reviewed by the resident, 17 Dec 2026. Preserve original address IDs
// and use their corrected entrance positions only for this one building.
const druzstevni={
 '865/4':{original:[7663,1655],corrected:[7953,1611]},
 '865/8':{original:[7953,1611],corrected:[7663,1655]}
}
export function correctedAddresses(addresses){
 return addresses.map(row=>{
  const [street,no,part,x,y]=row
  if(street!=='Družstevní'||part!=='Letovice'||!Object.hasOwn(druzstevni,no))return row
  const {original,corrected}=druzstevni[no]
  // Never apply again to a source that already contains the corrected point,
  // or silently overwrite a later surveyed position.
  return x===original[0]&&y===original[1]?[street,no,part,...corrected]:row
 })
}
