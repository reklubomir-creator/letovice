// Explicit GTFS mode for new imports, exact known IDS JMK legacy lines only.
export const isRailTrip=trip=>trip[11]?.mode?trip[11].mode==='rail':['S2','S22','R19'].includes(trip[0])
// Typological approximations, never actual consists; preserve legacy counts.
export function trainComposition(run){
 if(run.line==='R19')return 5
 if(run.line==='S2')return 4
 if(run.line==='S22')return 2
 const category=run.category||run.line
 if(category==='rj')return 7
 if(category==='RJ')return 6
 if(category==='LE')return 5
 if(['EC','IC','Ex','EN','NJ'].includes(category))return 7
 if(category==='R')return 5
 if(category==='Os'||category==='Sp')return 3
 return 4
}
