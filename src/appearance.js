export function normalizeAppearance(config={}){
 return {hand:config.hand==='left'?'left':'right',theme:['system','light','dark'].includes(config.theme)?config.theme:'system'}
}
export function resolveTheme(theme,prefersDark){
 return theme==='light'||theme==='dark'?theme:prefersDark?'dark':'light'
}
export function applyAppearance(root,config,prefersDark,meta){
 const {hand,theme}=normalizeAppearance(config)
 const resolved=resolveTheme(theme,prefersDark)
 root.dataset.hand=hand
 root.dataset.theme=resolved
 if(meta)meta.content=resolved==='dark'?'#12233d':'#f3f7fc'
 return resolved
}
export function watchAppearance(media,callback){
 if(media.addEventListener)media.addEventListener('change',callback)
 else media.addListener?.(callback)
}
