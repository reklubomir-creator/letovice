// Local ICAO designator labels; unknown codes are preserved.
const types={B77W:'Boeing 777-300ER',B772:'Boeing 777-200',B773:'Boeing 777-300',B77L:'Boeing 777-200LR / 777F',B778:'Boeing 777-8',B779:'Boeing 777-9',B788:'Boeing 787-8',B789:'Boeing 787-9',B78X:'Boeing 787-10',B738:'Boeing 737-800',B737:'Boeing 737-700',B736:'Boeing 737-600',B739:'Boeing 737-900',B38M:'Boeing 737 MAX 8',B39M:'Boeing 737 MAX 9',B37M:'Boeing 737 MAX 7',B3XM:'Boeing 737 MAX 10',B744:'Boeing 747-400',B748:'Boeing 747-8',B752:'Boeing 757-200',B753:'Boeing 757-300',B763:'Boeing 767-300',B764:'Boeing 767-400ER',A318:'Airbus A318',A319:'Airbus A319',A320:'Airbus A320',A321:'Airbus A321',A19N:'Airbus A319neo',A20N:'Airbus A320neo',A21N:'Airbus A321neo',A332:'Airbus A330-200',A333:'Airbus A330-300',A338:'Airbus A330-800neo',A339:'Airbus A330-900neo',A342:'Airbus A340-200',A343:'Airbus A340-300',A345:'Airbus A340-500',A346:'Airbus A340-600',A359:'Airbus A350-900',A35K:'Airbus A350-1000',A388:'Airbus A380-800',BCS1:'Airbus A220-100',BCS3:'Airbus A220-300',E170:'Embraer 170',E175:'Embraer 175',E190:'Embraer 190',E195:'Embraer 195',E290:'Embraer E190-E2',E295:'Embraer E195-E2',CRJ2:'Bombardier CRJ200',CRJ7:'Bombardier CRJ700',CRJ9:'Bombardier CRJ900',CRJX:'Bombardier CRJ1000',AT72:'ATR 72',AT76:'ATR 72-600',AT45:'ATR 42-500',DH8D:'De Havilland Dash 8 Q400',C172:'Cessna 172',C152:'Cessna 152',C208:'Cessna 208 Caravan',PC12:'Pilatus PC-12',PC24:'Pilatus PC-24',DA40:'Diamond DA40',DA42:'Diamond DA42',SR22:'Cirrus SR22'}
const airlines={THY:'Turkish Airlines',RYR:'Ryanair',RYS:'Buzz',WZZ:'Wizz Air',WMT:'Wizz Air Malta',WUK:'Wizz Air UK',DLH:'Lufthansa',AUA:'Austrian Airlines',SWR:'Swiss',LOT:'LOT Polish Airlines',TVS:'Smartwings',EZY:'easyJet',EJU:'easyJet Europe',EZS:'easyJet Switzerland',KLM:'KLM',AFR:'Air France',BAW:'British Airways',FIN:'Finnair',SAS:'SAS',UAE:'Emirates',QTR:'Qatar Airways',ETD:'Etihad Airways',PGT:'Pegasus Airlines',SXS:'SunExpress',EIN:'Aer Lingus',TRA:'Transavia',TAP:'TAP Air Portugal',IBE:'Iberia',VLG:'Vueling',EOK:'Aer Lingus UK',AEE:'Aegean Airlines',BEL:'Brussels Airlines',EWG:'Eurowings',GWI:'Germanwings',SIA:'Singapore Airlines',CPA:'Cathay Pacific',ANA:'All Nippon Airways',JAL:'Japan Airlines',UAL:'United Airlines',DAL:'Delta Air Lines',AAL:'American Airlines',ACA:'Air Canada',FDX:'FedEx Express',UPS:'UPS Airlines',CLX:'Cargolux',BOX:'AeroLogic',BCS:'European Air Transport',DHK:'DHL Air UK'}
export const aircraftName=f=>types[f.model]||f.description||f.model||'Neznámý typ'
export const airlineName=f=>airlines[(f.name||'').slice(0,3)]||''
export const textField=v=>typeof v==='string'?v.trim().replace(/[\x00-\x1f\x7f]/g,'').slice(0,100):''
export function routeInfo(raw,call){
 if(raw?.callsign!==call||!Array.isArray(raw._airports)||raw._airports.length<2)return null
 const codes=String(raw.airport_codes||'').split('-')
 const airports=raw._airports
 // A missing airport at either end must not turn a stopover into a destination.
 if(codes[0]!==airports[0]?.icao||codes.at(-1)!==airports.at(-1)?.icao)return null
 const label=a=>[textField(a.location)||textField(a.name),textField(a.iata)||textField(a.icao)].filter(Boolean).join(' · ')
 const origin=label(airports[0]),destination=label(airports.at(-1))
 return origin&&destination?{origin,destination,via:airports.slice(1,-1).map(label).filter(Boolean)}:null
}
export function routeLookup(fetcher=fetch){
 const cache=new Map(),queue=[]
 let active=0
 function pump(){
  while(active<2&&queue.length){
   const {call,done}=queue.shift();active++
   Promise.resolve().then(async()=>{
    const r=await fetcher('https://vrs-standing-data.adsb.lol/routes/'+call.slice(0,2)+'/'+call+'.json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)})
    if(!r.ok)return {value:null,ttl:r.status===404?3600000:180000}
    return {value:routeInfo(await r.json(),call),ttl:3600000}
   }).catch(()=>({value:null,ttl:180000})).then(({value,ttl})=>{
    cache.set(call,{value,until:Date.now()+ttl});done();active--;pump()
   })
  }
 }
 return (call,done)=>{
  if(!/^[A-Z0-9]{3,10}$/.test(call))return {value:null}
  const old=cache.get(call)
  if(old&&(old.pending||old.until>Date.now()))return old
  if(queue.length>=20)return {value:null}
  cache.set(call,{pending:true});queue.push({call,done});pump()
  return {pending:true}
 }
}
