export const trebetinChapel={
 id:686827972,p:[1097,-1281.75],height:4.15,door:3,
 source:'https://www.ocimaturisty.cz/clanky/kostely--kaple--klastery-a-hrbitovy/kaple-na-morave/letovice---kaple-sv.-jana-nepomuckeho-v-trebetine.html',
}
// Four-sided metal base roof, open timber bell stage and steep square cap.
// Heights are artistic proportions based on detail photographs, not a survey.
export function trebetinChapelRoof(r){
 const x=r.reduce((n,p)=>n+p[0],0)/4,y=r.reduce((n,p)=>n+p[1],0)/4
 const v=[],faces=[]
 const corner=(i,k,z)=>[x+(r[i][0]-x)*k,y+(r[i][1]-y)*k,z]
 const add=(pts)=>{const j=v.length;v.push(...pts);faces.push(pts.map((_,i)=>j+i))}
 for(let i=0;i<4;i++){const j=(i+1)%4;add([corner(i,1.10,0),corner(j,1.10,0),corner(j,.57,.68),corner(i,.57,.68)])}
 const local=(u,w,z)=>[x+(r[1][0]-r[0][0])*u+(r[3][0]-r[0][0])*w,y+(r[1][1]-r[0][1])*u+(r[3][1]-r[0][1])*w,z]
 const prism=(u,w,ru,rw,lo,hi)=>{
  const corners=[[u-ru,w-rw],[u+ru,w-rw],[u+ru,w+rw],[u-ru,w+rw]]
  for(let i=0;i<4;i++){const j=(i+1)%4;add([local(...corners[i],lo),local(...corners[j],lo),local(...corners[j],hi),local(...corners[i],hi)])}
 }
 for(const u of [-.237,.237])for(const w of [-.237,.237])prism(u,w,.032,.032,.65,2.38)
 for(const u of [-.237,.237]){prism(u,0,.03,.24,1.06,1.17);prism(0,u,.24,.03,1.06,1.17)}
 const cap=3.98
 for(let i=0;i<4;i++){const j=(i+1)%4;add([corner(i,.65,2.33),corner(j,.65,2.33),[x,y,cap]])}
 return [v.flatMap(([x,y,z])=>[Math.round(x*10),Math.round(y*10),Math.round(z*10)]),faces]
}
