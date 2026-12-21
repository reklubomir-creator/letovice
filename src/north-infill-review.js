// Orthophoto-derived, display-only ground details; all road axes are unchanged.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const northInfillReview=[
 section('Nad Jevíčskou · od odbočky severním stoupáním',[259324932],{
  trees:[[529,-2381,8,false],[530,-2393,9,false],[534,-2408,8,false],[535,-2421,8,false],
   [537,-2433,9,false],[539,-2448,8,false],[541,-2464,9,false],[542,-2475,8,false],
   [544,-2489,8,false],[547,-2503,8,false]],
  planting:[{kind:'grass',ring:[[555,-2456],[557,-2470],[559,-2475],[559,-2460],[557,-2451]]}],
 }),
 section('Nad Jevíčskou · oblouk k lesní odbočce',[259324932,267325394],{
  trees:[[538,-2531,8,false],[554,-2550,7,false],
   [512,-2560,8,false],[511,-2576,7,false],[451,-2608,8,false]],
  surfaces:[{id:-173033,k:'paved',joinRoads:[259324932,267325394],ring:[[475,-2578.6],[482,-2576.1],[480.7,-2572.3],[475.2,-2569.4],[472.7,-2570.3],[472.3,-2573.8]]}],
 }),
 section('Nad Jevíčskou · od lesní odbočky k polní cestě',[259324932,267325391],{
  trees:[[445,-2624,8,false],[432,-2645,8,false],[426,-2661,9,false],[425,-2685,8,false],
   [402,-2661,7,false],[396,-2664,8,false],[440,-2593,7,false],[460,-2575,8,false]],
  planting:[{kind:'grass',ring:[[397,-2647],[404,-2647],[409,-2643],[408,-2637],[401,-2637]]}],
 }),
 section('Nad Jevíčskou · západní lesní cesta',[267325394],{
  roofTones:[[394959845,'#787066']],
  trees:[[438,-2558,8,false],[443,-2538,8,false],
   [424,-2545,8,false],[414,-2516,8,false],[406,-2539,8,false],[392,-2503,8,false],
   [388,-2517,8,false]],
  surfaces:[{id:-173034,k:'paved',joinRoads:[267325394],ring:[[459,-2552],[465,-2558.2],[468,-2561],[468.0,-2555],[465,-2550],[460,-2549]]}],
  lightRoadSpans:[{roadId:267325394,from:23,to:234}],
 }),
 section('Nad Jevíčskou · východní odbočka mezi poli',[260971232],{
  trees:[[571,-2360,6,false],
   [706,-2327,7,false]],
  planting:[{kind:'grass',ring:[[656,-2338],[668,-2334],[679,-2331],[678,-2326],[666,-2328],[655,-2332]]}],
  hedges:[
   {pts:[[552,-2371],[559,-2365],[568,-2360],[575,-2358]],width:1.75,height:1.4},
   {pts:[[584,-2355],[594,-2351],[608,-2347]],width:1.7,height:1.2},
   {pts:[[616,-2345],[628,-2342],[642,-2338]],width:1.9,height:1.45},
   {pts:[[674,-2333],[688,-2330],[697,-2328]],width:1.7,height:1.15},
  ],
  lightRoadSpans:[{roadId:260971232,from:734,to:950}],
 }),
]
