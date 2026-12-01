// Original stylized architectural interpretations; dimensions are estimates.
export function architecture(T,scene,box,mat,glass,stone,brick,roof,height,inst){
const cream=mat(0xd2c7b1), granite=mat(0xb9b7ae), metal=mat(0xbfc7c8), black=mat(0x30383d), red=mat(0x8b4535), white=mat(0xe1ded4);
const profiles=[[/belltower|bell tower/i,'bell'],[/hunt library/i,'hunt'],[/talley/i,'talley'],[/fitts.woolard/i,'fitts'],[/reynolds coliseum/i,'reynolds'],[/hill.*library/i,'hill'],[/holladay/i,'holladay'],[/gregg museum/i,'gregg'],[/state capitol/i,'capitol'],[/engineering building/i,'engineering']];
function decorate(name,pts,h){const type=profiles.find(([r])=>r.test(name))?.[1];if(!type)return false;let xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2,w=Math.max(...xs)-Math.min(...xs),d=Math.max(...zs)-Math.min(...zs),y=height(...pts[0]);
const B=(a,b,c,W,H,D,m)=>box(x+a,y+b,z+c,W,H,D,m);const edge=(m,offset,level,thick)=>{for(let i=1;i<pts.length;i++){let [a,b]=pts[i-1],[c,f]=pts[i],l=Math.hypot(c-a,f-b);if(l<.1)continue;inst(m,(a+c)/2,y+level,(b+f)/2,l,thick,offset,Math.atan2(b-f,c-a))}};
if(type==='bell'){B(0,1,0,9,2,9,granite);B(0,4,0,7,5,7,granite);B(0,18,0,5.5,25,5.5,granite);for(let s of [-1,1]){B(s*2.65,18,0,.35,25,5.7,cream);B(0,18,s*2.65,5.7,25,.35,cream);B(0,30,s*2.81,1.4,4,.12,black);B(s*2.81,30,0,.12,4,1.4,black)}for(let j=0;j<4;j++)B(0,31+j*1.1,0,6.4-j*.7,1.1,6.4-j*.7,granite);B(0,35.6,0,2.7,2.4,2.7,granite);return true;}
const modern=['hunt','talley','fitts','engineering'].includes(type);edge(modern?metal:cream,.5,h-.2,.6);edge(modern?black:stone,.4,.5,.8);
for(let i=1;i<pts.length;i++){let [a,b]=pts[i-1],[c,f]=pts[i],l=Math.hypot(c-a,f-b),rot=Math.atan2(b-f,c-a);if(l<2)continue;const put=(j,Y,W,H,D,m)=>inst(m,a+(c-a)*j/l,y+Y,b+(f-b)*j/l,W,H,D,rot);let step=type==='hunt'?2.2:modern?3.1:4.2;for(let j=step/2;j<l-.5;j+=step){for(let Y=2.3;Y<h-1;Y+=3.6){put(j,Y,modern?step*.86:1.45,modern?2.8:2.05,.36,glass);if(!modern)put(j,Y-1.1,1.8,.18,.6,cream);}if(type==='hunt')put(j,h/2,.22,h,.9,metal);if(type==='reynolds')put(j,h/2,.55,h,.65,red);if(type==='hill')put(j,h/2,.45,h,.55,cream);}}
if(type==='hunt'){// Angled aluminum sunshade fins and recessed-looking glass bands.
for(let i=1;i<pts.length;i++){let [a,b]=pts[i-1],[c,f]=pts[i],l=Math.hypot(c-a,f-b);if(l<8)continue;for(let j=1;j<l;j+=2.5){let o=box(a+(c-a)*j/l,y+h*.58,b+(f-b)*j/l,.22,h*.76,1.2,metal);o.rotation.y=Math.atan2(b-f,c-a);o.rotation.z=-.12;}}}
if(type==='talley'){edge(white,1.1,4.1,.45);edge(white,.7,h*.55,.55);}
if(type==='fitts'||type==='engineering'){edge(red,.55,h*.33,.7);edge(metal,.6,h*.67,.45);}
if(type==='reynolds'){edge(cream,1.1,h-.8,1.1);}
if(type==='holladay'||type==='gregg'){let g=new T.CylinderGeometry(0,1,1,4);let o=new T.Mesh(g,roof);o.rotation.y=Math.PI/4;o.scale.set(w*.72,Math.min(w,d)*.24,d*.72);o.position.set(x,y+h+Math.min(w,d)*.12,z);scene.add(o);}
if(type==='capitol'){B(0,h+1,0,w*.42,2,d*.42,granite);let o=new T.Mesh(new T.CylinderGeometry(w*.13,w*.2,4,24),metal);o.position.set(x,y+h+4,z);scene.add(o);let dome=new T.Mesh(new T.SphereGeometry(w*.13,24,12,0,Math.PI*2,0,Math.PI/2),metal);dome.position.set(x,y+h+6,z);scene.add(dome);}
return true;}
return {decorate,profiles};}
