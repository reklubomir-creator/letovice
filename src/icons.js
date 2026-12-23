const shapes={
 plane:'<path d="M12 2c1 0 1.5 1.6 1.5 3.4V9l8 5v2l-8-2.4v4l2.5 2V22l-4-1.3L8 22v-2.4l2.5-2v-4l-8 2.4v-2l8-5V5.4C10.5 3.6 11 2 12 2Z"/>',
 cloud:'<path d="M5 18a4.5 4.5 0 0 1 .5-9A6.2 6.2 0 0 1 17.4 8a5 5 0 0 1 .5 10Z"/>',
 rain:'<path d="M5 15a4.4 4.4 0 0 1 .5-8A6 6 0 0 1 17 6a4.6 4.6 0 0 1 1 9M9 14l-2 5m6-4-2 6m6-6-2 4"/>',
 bus:'<rect x="5" y="2" width="14" height="17" rx="3"/><path d="M5 12h14M5 6h14M8 16h1m6 0h1M7 19v3m10-3v3"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 minus:'<path d="M5 12h14"/>',
 share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v10h14V10h-2"/>',
 tv:'<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 17v3m-5 0h10"/>',
 full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 settings:'<path d="M3 6h3m4 0h11M3 12h11m4 0h3M3 18h5m4 0h9"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
 pin:'<path d="M19.5 10c0 5-7.5 11-7.5 11S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20 14A8.5 8.5 0 0 1 10 4 8.5 8.5 0 1 0 20 14Z"/><path d="M17 3v5m-2.5-2.5h5"/>',
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10l2.9-.94L6.8 6M4 14l2.9.94L6.8 18M20 10l-2.9-.94.1-3.06M20 14l-2.9.94.1 3.06"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-4v.4"/>',
 tip:'<path d="M8.5 16v-1c0-2-3-3-3-6.5a6.5 6.5 0 0 1 13 0c0 3.5-3 4.5-3 6.5v1ZM10 20h4"/>',
 heart:'<path fill="currentColor" stroke="none" d="M12 21S2 14.5 2 7.8C2 2 9.2 1.2 12 6c2.8-4.8 10-4 10 1.8C22 14.5 12 21 12 21Z"/>',
 feedback:'<path d="M3 5h18v12H9l-6 4V5ZM8 9h8m-8 4h6"/>',
 flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
 target:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/><circle cx="12" cy="12" r="2"/>'
}
export const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[k]+'</svg>'
const art={
 boxes:[
 '...............','..WWWWWWWWWWW..','..ACCCCCCCCCA..','..AAAAAAAAAAA..','..AWWAWWAWWAA..','..AWWAWWAWOAA..','..AAAAAAAAAAA..','..AWWAWWACCAA..','..AWYAWWACCAA..','..AAAAAAAAAAA..','..AWWAWWAWWAA..','..AWWAWWAWWAA..','..AAAAAAAAAAA..','..TTTTTTTTTTT..'],
 window:[
 '...............','..WWWWWWWWWWW..','..BBBBBBBBBBB..','..BEYYBYOYYEB..','..BEYYBYOYYEB..','..BEYYBYOYYEB..','..BBBBBBBBBBB..','..BEYYBYOYYEB..','..BEYYBYOYYEB..','..BEYYBYOYYEB..','..BBBBBBBBBBB..','.TTTTTTTTTTTTT.','.WWWWWWWWWWWWW.'],
 tree:[
 '.......Y.......','.....YYYYY.....','......YWY......','.....Y.G.Y.....','......NWG......','.....NWWGG.....','....NGGGRGG....','...WGRGYGGGN...','.....GNNWW.....','....NWYGGRG....','...WGGGRGGYG...','..WWRGGGYGGGN..','...NGNWWGGNN...','..WWGGGRGGGYG..','.WGYGGRGGYYGGG.','WGRGGYGGYGGGRGN','..NNNGGGGNNNN..','......BTB......','.....WWWWW.....'],
 zam:[
 '.......R.......','.......RRR.....','.......B.......','..W...WRR...W..','.WRR.WRRRR.WRR.','WRRRRWWWWWWRRRR','EWWEETRRTTEEWEW','EYEYEWWWWWEEYWY','EEEEEYYEYYEEEEE','EYEYEEEEEEYEYEY','EEEEEEDBDEEEEEE','WTTTTTDBDTTTTTW','WWWWWWWBWWWWWWW'],
 kost:[
 '....Y..........','...YYY.........','....B..........','....G..........','...GNG.........','...GNN.........','..GGGNN........','..WWWWW...W....','..EYYET..WRR...','..EYYET.WRRRR..','..EEEETWRRRRRR.','..EBBETWWWWWWWW','..EBBEETYETYETT','..EEEETEEEEEEEE','..EBDDTYETYETYE','.WEBDDTETTETTET','WWWWWWWWWWWWWWW'],
 rail:[
 '....WWWWWWW....','...WWWWWWWWW...','..RRRRYWYRRRR..','..RWWWWWWWWWR..','..RWAAAWAAAWR..','..RWAACWAACWR..','..RWWWWWWWWWR..','..LLLLLLLLLLL..','..LYYLDDDLYYL..','..RRRRRRRRRRR..','...BDDDDDDDB...','..TTTTTTTTTTT..','.WWBBWWWWWBBWW.'],
 lake:[
 '.....W.........','....WWW....W...','...WWWWW..WWW..','..WWCAACWWWCAA.','..GCAAACWWAAAC.','.GGGAAACCACACCC','..G..N.AAAAAAAA','.NGGNNN..WWWWWA','NGGGGNNNWWWWWWW','WWWWWWWWWCCCCCC','CCCCWWCCCCCCWWW','AAACCCCCWWWCCCC','CCCCCWWCCCCCCAA']
}
const colors={Y:'#ffcc49',W:'#fff8de',N:'#196453',G:'#3fa872',B:'#62393b',T:'#b87a50',R:'#c63439',L:'#ff6151',D:'#801f33',O:'#e99530',E:'#f6cd93',A:'#4973a0',C:'#8dcdf2'}
export function pixel(id){
 let rows=art[id],p=''
 rows.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')p+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[ch]+'"/>'}))
 return '<svg class="pixel" aria-hidden="true" viewBox="0 0 15 '+rows.length+'" shape-rendering="crispEdges">'+p+'</svg>'
}
