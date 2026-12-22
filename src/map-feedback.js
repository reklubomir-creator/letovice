// Coordinates are taken only from the map center or explicitly selected map feature.
export function feedbackPoint([lon,lat],future=false,source='center'){
 return {lon:+lon.toFixed(5),lat:+lat.toFixed(5),era:future?'future':'now',source}
}
export function mountFeedback(panel,point,endpoint,send=fetch){
 const add=(parent,tag,text='',cls='')=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;parent.append(el);return el}
 const form=add(panel,'form','','map-feedback')
 const box=add(form,'div','','feedback-location')
 add(box,'strong',point.source==='selected'?'Vybrané místo':'Střed mapy při otevření')
 add(box,'small',`${point.lat.toFixed(5)}° N, ${point.lon.toFixed(5)}° E · ${point.era==='future'?'Budoucnost':'Současnost'}`)
 add(form,'small','Přikládá se pouze poloha na mapě, nikoli poloha tvého zařízení. Chceš jiné místo? Zavři formulář a posuň mapu nebo vyber objekt.')
 const label=add(form,'label','Co je v mapě špatně?');label.htmlFor='feedbackText'
 const message=add(form,'textarea');message.id='feedbackText';message.required=true;message.minLength=10;message.maxLength=700;message.placeholder='Např. Tady chybí chodník nebo je špatná výška domu.'
 add(form,'small','Piš pouze o mapě, bez jmen, kontaktů či jiných osobních údajů. Podnět není veřejný; přečte si ho správce.')
 const honey=add(form,'div','','feedback-honey');honey.setAttribute('aria-hidden','true');const hp=add(honey,'input');hp.tabIndex=-1;hp.autocomplete='off';hp.name='website'
 const button=add(form,'button','Odeslat podnět','btn main');button.type='submit'
 const status=add(form,'p');status.setAttribute('role','status')
 let busy=false
 form.onsubmit=async event=>{
  event.preventDefault();if(busy)return
  if(message.value.trim().length<10){status.textContent='Napiš alespoň 10 znaků.';return}
  busy=true;button.disabled=true;status.textContent='Odesílám…'
  try{
   const response=await send(endpoint,{method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({...point,message:message.value.trim(),website:hp.value})})
   if(!response.ok){status.textContent=response.status===429?'Teď je podnětů příliš mnoho. Zkus to později.':response.status===400?'Zkontroluj prosím popis a místo.':'Podnět se nepodařilo odeslat, zkus to znovu.';return}
   message.value='';message.disabled=true;button.textContent='✓ Odesláno';status.textContent='Děkujeme! Správce podnět zkontroluje.'
  }catch{status.textContent='Podnět se nepodařilo odeslat. Zkontroluj připojení a zkus to znovu.'}
  finally{busy=false;button.disabled=message.disabled}
 }
 return form
}
