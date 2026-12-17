// v1.0 – frontend; activate only after backend and rules are verified.
const $=id=>document.getElementById(id);
for(let n=1;n<=24;n++)$('day').add(new Option(n+'. prosince',n));
let previewUrl;
$('photo').addEventListener('change',()=>{if(previewUrl)URL.revokeObjectURL(previewUrl);const f=$('photo').files[0];$('preview').hidden=!f;if(f){previewUrl=URL.createObjectURL(f);$('preview').src=previewUrl}});
$('form').addEventListener('submit',e=>{e.preventDefault();$('status').textContent='Úložiště zatím není připojeno. Fotografie nebyla odeslána.'});
