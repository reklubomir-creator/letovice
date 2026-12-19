// North side of Masarykovo náměstí from the Českobratrská junction to the Svitava.
// Facade coordinates start at the western end of each public-facing edge.
export const northSquareRow=new Map([
 [113988451,{address:'151/14',front:2,side:0,levels:2,H:8.10,wall:'#e4dfda',roof:'#814d3f',scale:.70,doors:[.176],style:'corner'}],
 [113989411,{address:'152/16',front:0,levels:3,H:10.80,wall:'#cf9c74',roof:'#695049',scale:.57,doors:[.51,.867],style:'elprum'}],
 [113989882,{address:'153/18',front:0,levels:2,H:7.00,wall:'#dcdedf',roof:'#757c80',scale:.57,doors:[.20,.52,.73],style:'shops'}],
 [113989395,{address:'154/20',front:2,levels:1,H:3.85,wall:'#d8c49c',roof:'#a25c44',scale:.73,doors:[.48],style:'gate'}],
 [113989625,{address:'155/22',front:0,levels:2,H:6.95,wall:'#c19462',roof:'#a15e47',scale:.78,doors:[.25,.70],style:'photo'}],
 [113990265,{address:'156/26',front:5,levels:2,H:7.18,wall:'#c2d0b9',roof:'#a85d43',scale:.80,doors:[.397,.64],style:'arches'}],
 [113990282,{address:'157/28',front:4,levels:2,H:6.28,wall:'#dcc474',roof:'#a55c44',scale:.91,doors:[.71],style:'astra'}],
])

// Measured from the sidewalk strip on the orthophoto, not the parking apron.
export const northSquareWalk={id:-151157,w:1.05,pts:[
 [-54.77,-41.15],[-45.86,-39.94],[-27.06,-37.32],[-13.96,-35.63],[-.36,-33.93],
 [17.94,-31.63],[32.64,-29.83],[48.93,-27.75],[49.65,-27.89]
]}

// ČÚZK shows one angled row. Separate islands and the eastern crossing
// stay clear. Only visible positions are modelled; not a legal inventory.
export const northSquareParking={id:1168440504,
 ring:[[39.1,-16.50],[40.18,-24.00],[-37.54,-34.30],[-38.64,-27.02]],
 bays:[
  [-33.55,-28.75],[-24.65,-27.77],[-21.35,-27.35],[-7.10,-26.18],[-3.95,-25.68],
  [-.86,-25.19],[2.12,-24.76],[5.16,-24.37],[8.49,-23.95],
  [15.73,-23.11],[22.48,-22.16],[25.56,-21.76],[29,-21.31],[32.62,-20.88],[36.24,-20.40],
 ].map(([x,y])=>[x,y-1.10,-1.13])
}
