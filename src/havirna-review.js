// Confirmed orthophoto details in metres. Painted surfaces are not routable.
const section=(name,roadIds,details)=>({name,roadIds,walks:[],surfaces:[],sheds:[],hedges:[],planting:[],trees:[],roofTones:[],...details})
export const havirnaReview=[
 section('Havírna · od Jevíčské k rozcestí',[47198393,503949229],{
  roofTones:[[394959570,'#a56b51'],[394959737,'#886858'],[394959547,'#6f695e']],
  trees:[[276,-1728,7,false],[288,-1718,8,false],[316,-1746,7,false],[313,-1687,6,false],[357,-1732,6,false]],
  planting:[{kind:'grass',ring:[[287,-1701],[301,-1708],[312,-1712],[316,-1704],[309,-1697],[294,-1695]]}],
 }),
 section('Havírna · od rozcestí k západní odbočce',[47198393,503949226],{
  roofTones:[[394959461,'#92664f'],[394959778,'#825548'],[394959813,'#a06a51'],[394959775,'#873f38'],[394959464,'#8e7a69'],[394959627,'#666764']],
  sheds:[{id:-172003,ring:[[193.5,-1778],[200.4,-1778],[200.4,-1770],[193.5,-1770]],height:2.55,ridge:0.65,wall:'#b7ab98',tiles:'#88594a'}],
  hedges:[{pts:[[170,-1743.1],[178,-1743.2],[184,-1743.8]],width:1,height:1.05}],
  trees:[[164,-1726,6,false],[178,-1728,7,false],[186,-1721,6,false],[178,-1773,5,false]],
 }),
 section('Havírna · od rozcestí k severní odbočce',[47198395,503949226],{
  roofTones:[[394959781,'#736d66'],[394959482,'#90614c'],[394959833,'#706159']],
  // Whole apron, not a separate patch between the two road strokes.
  surfaces:[{id:-172001,k:'paved',joinRoads:[47198395,503949226],ring:[[209.2,-1797],[211.8,-1802],[218.6,-1801.4],[225,-1799.5],[228.4,-1797.6],[230.3,-1794.3],[225.6,-1788],[221.2,-1779.5],[218.7,-1773],[215,-1776],[209.1,-1780],[208.6,-1784]]}],
  trees:[[199,-1800,7,false],[194,-1789,8,false],[201,-1792,6,false],[217,-1808,6,false],[249,-1773,7,false]],
 }),
 section('Havírna · dolní oblouk k Havírenské',[47198395,503949228],{
  roofTones:[[394959714,'#827c71'],[394959734,'#444a55'],[394959685,'#8b634e']],
  trees:[[230,-1719,8,false],[235,-1709,8,false],[243,-1701,7,false],[248,-1713,8,false],[239,-1728,7,false],[212,-1700,7,false],[216,-1688,6,false]],
  planting:[{kind:'grass',ring:[[197,-1714],[208,-1714],[212,-1705],[217,-1699],[206,-1700],[194,-1705]]}],
 }),
 section('Havírenská · slepá odbočka pod restaurací',[503949228],{
  roofTones:[[260571527,'#3f4755'],[1330868158,'#9a583f'],[260571562,'#d0ccc7'],[260571806,'#d0ccc7']],
  flatRoofs:[260571562,260571806],
  surfaces:[{id:-172002,k:'paved',ring:[[224.2,-1621],[226,-1622],[225.6,-1618],[222.9,-1615.5],[218.9,-1614],[219,-1617.5]]}],
  trees:[[244,-1661,6,false],[247,-1655,7,false],[242,-1644,6,false],[212,-1633,5,false],[246,-1617,5,false],[226,-1601,6,false]],
 }),
]
