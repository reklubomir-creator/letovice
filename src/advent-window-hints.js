// Artwork for Advent windows, not the playable paper card. Keep unpublished
// images outside this public repository until their approved release.
export const windowHintImages=Object.freeze({
 1:'./card-clues/1.webp',
 2:'./card-clues/2.webp',
 3:'./card-clues/3.webp',
 4:'./card-clues/4.webp',
 5:'./card-clues/5.webp',
 6:'./card-clues/6.webp',
 7:'./card-clues/7.webp',
 8:'./card-clues/8.webp',
 9:'./card-clues/9.webp',
 10:'./card-clues/10.webp',
 11:'./card-clues/11.webp',
 12:'./card-clues/12.webp',
 13:'./card-clues/13.webp',
 14:'./card-clues/14.webp',
 15:'./card-clues/15.webp',
 17:'./card-clues/17.webp',
 18:'./card-clues/18.webp',
 19:'./card-clues/19.webp',
 20:'./card-clues/20.webp',
})
export const windowHintImage=(day,item)=>windowHintImages[day]??item?.hintUrl??(item?.hint?'./okna/'+item.hint:null)
