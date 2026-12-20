// Artwork for Advent windows, not the playable paper card. Keep unpublished
// images outside this public repository until their approved release.
export const windowHintImages=Object.freeze({
 20:'./card-clues/20.webp',
})
export const windowHintImage=(day,item)=>windowHintImages[day]??item?.hintUrl??(item?.hint?'./okna/'+item.hint:null)
