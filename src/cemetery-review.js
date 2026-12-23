// Orthophoto ČÚZK: trace collective burial bands / paths, not individual records.
// Axes in local metre grid parallel to the north boundary.
export const cemeteryAt=(u,v)=>[116.1+.9154*u+.4026*v,-331-.4026*u+.9154*v]
export const cemeteryUV=([x,y])=>[.9154*(x-116.1)-.4026*(y+331),.4026*(x-116.1)+.9154*(y+331)]
// Existing OSM centerlines preserved. Widths estimated from imagery, with
// the narrow west grass paths and the wider central/east access distinguished.
export const cemeteryPathWidths=new Map([[513092435,1.8],[513092437,2.0],[513092438,1.8],[513092440,3.0],[513092442,3.2],[513092443,1.6],[513092445,1.65],[513092447,2.1],[513092449,1.3],[513092450,1.5]])
export const cemeteryPavedPaths=new Set([513092435,513092437,513092438,513092440,513092442,513092447,-177001])
// Transverse connection on the south side of the central blocks: the pale
// curved forecourt visibly links the ends of the three north-south aisles.
export const cemeterySouthLink={id:-177001,w:2.5,pts:[[210.2,-248.9],cemeteryAt(58,111.2),cemeteryAt(67,110.5),[231.6,-259.5],cemeteryAt(86,110.7),[248.8,-268]]}
// Broad junction and the curve around the group of trees are paint only.
export const cemeteryJunctions=[
 [[53.6,109.0],[65.1,109.0],[70.0,110.0],[66.1,112.3],[61.5,115.0],[58.1,120.0],[56.5,124.5],[53.4,124.3],[53.4,118.4],[54.8,113.1]],
 [[89.1,109.2],[94.8,109.0],[96.3,112.1],[99.6,115.5],[97.0,117.0],[94.1,113.4],[89.0,112.4]],
].map(r=>r.map(([u,v])=>cemeteryAt(u,v)))
// Low-detail grave symbols grouped only within bands visible in orthophoto.
// West is irregular, the central slabs form regular transverse strips, and
// the eastern half is mainly grass with a small distinct compact grouping.
export const cemeteryBands=[
 {u:[7,24],v:[9,122],row:[9,5.15],density:.79},
 {u:[28,40],v:[11,125],row:[11,5.1],density:.81},
 {u:[54,70],v:[8,107],row:[8.4,5.05],density:.94},
 {u:[73.5,88],v:[9,107],row:[9,4.95],density:.94},
 {u:[100.5,116.5],v:[9,114],row:[9.6,4.6],density:.96},
 {u:[129,143],v:[72,108],row:[73,5.3],density:.95},
 {u:[148.5,162],v:[75,108],row:[76,5.3],density:.92},
]
// Narrow strips of slabs along three long borders between walkways.
export const cemeteryLongBands=[
 {u:44.2,v:[6.5,108.5],step:2.2,density:.9},
 {u:91.9,v:[5.5,112.5],step:2.35,density:.96},
 {u:122.4,v:[8,113],step:2.2,density:.96},
]
// Small, tightly grouped surface markers visible in the open eastern lawn.
// Exact function and individual placements are not established.
export const cemeteryCompactBands=[132,137,143,149,154,158].map(u=>({u,v:[46.5,56],step:1.55,density:.84}))
// Selected crowns discernible in the orthophoto. Heights and types stylized.
export const cemeteryTreesUV=[
 [4,36,7,false],[4,53,8,false],[5,68,8,false],[4,83,8,false],[5,99,7,false],[5,115,8,false],
 [28,14,7,false],[30,42,7,false],[18,60,8,false],[24,72,8,false],[20,88,7,false],
 [42,51,7,false],[41,62,7,false],[40,79,6,false],[57,8,7,false],[57,25,7,false],
 [56,65,8,false],[56,88,6,false],[73,67,7,false],[77,86,7,false],[79,113,8,false],
 [90.5,116,7,false],[109,61,5,true],[116,45,5,true],[115,90,4,true],
 [141,9,7,false],[156,18,8,false],[137,44,7,false],[153,55,7,false],[162,64,7,false],
 [150,21,3,true],[139,24,3,true],[154,32,3,true],[146,34,3,true],[163,24,3,true],
 [141,115,6,false],[158,112,7,false],[166,107,6,false],
 [14,-1,7,false],[33,-2,7,false],[48,-1,7,false],[63,-2,7,false],[83,-1,7,false],
 [101,-1,8,false],[121,-2,8,false],[139,-1,8,false],[160,0,9,false],
 [170,13,9,false],[170,28,8,false],[170,44,9,false],[170,58,8,false],[170,75,8,false],[169,94,8,false],[168,110,7,false],
]
