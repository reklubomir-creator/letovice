// Merge the curated supplement only at build time (never download a nationwide
// feed in the browser). Preserve IDS JMK identity and its timetable expansion.
export function mergeNationalRail(data,supplement){
 if(supplement.start!==data.start||supplement.end<data.end||
  supplement.services.length!==supplement.timetables.trips.length)throw Error('Invalid national rail supplement')
 const width=(Date.parse(supplement.end)-Date.parse(data.start))/86400000+1
 const pathOffset=data.paths.length,patternOffset=data.timetables.patterns.length
 for(const [key,bits] of Object.entries(data.days))data.days[key]=bits.padEnd(width,'0')
 data.end=supplement.end
 for(const [key,bits] of Object.entries(supplement.days)){
  if(bits.length!==width||!/^[01]+$/.test(bits))throw Error('Invalid national rail calendar')
  data.days['national:'+key]=bits
 }
 data.paths.push(...supplement.paths)
 for(const trip of supplement.services){
  const [line,num,dest,service,path,...rest]=trip
  if(trip[11]?.mode!=='rail'||!supplement.days[service]||!supplement.paths[path]||!num)throw Error('Invalid national rail service')
  data.services.push([line,num,dest,'national:'+service,pathOffset+path,...rest])
 }
 Object.assign(data.stops,supplement.timetables.names)
 data.timetables.patterns.push(...supplement.timetables.patterns)
 data.timetables.trips.push(...supplement.timetables.trips.map(([id,start,first])=>[id+patternOffset,start,first]))
 data.nationalRail={source:supplement.source,feedDate:supplement.feedDate,variants:supplement.services.length,estimatedPassage:true}
 return data
}
