function plant(g,t,selected=-1,yaw=0,zoom=1,fx=0,fy=0){
const pi=Math.PI,cos=Math.cos,sin=Math.sin,teal='#57f4dc',ice='#dbedf7',mid='#8dacc7',black='#102137',steel='#375673',blue='#6baffe',amber='#ffb660';
const theta=.76+yaw+.065*sin(t*.42),tilt=.52+.024*sin(.63*t),c=cos(theta),s=sin(theta),h=sin(tilt),v=cos(tilt);
const P=(x,y,z)=>[480+(x*c-y*s),345+(x*s+y*c)*h-z*v]
const dot=(a,r,color)=>{g.beginPath();g.arc(...a,r,0,pi*2);g.fillStyle=color;g.fill()}
function line(a,b,col,w=1){g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineWidth=w;g.strokeStyle=col;g.stroke()}
function face(q,col,edge='#07172a77',l=.7){g.beginPath();g.moveTo(...q[0]);q.slice(1).forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=col;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=l;g.stroke()}}
function shade(col,n){let m=parseInt(col.slice(1),16);return 'rgb('+[16,8,0].map(p=>Math.min(255,Math.round((m>>p&255)*n))).join(',')+')'}
let x=0,y=0;const p=(i,j,k)=>P(x+i,y+j,k)
function box(i,j,k,w,d,height,col,accent=null){
 let plane=z=>[[i-w/2,j-d/2],[i+w/2,j-d/2],[i+w/2,j+d/2],[i-w/2,j+d/2]].map(([a,b])=>p(a,b,z)),b=plane(k),a=plane(k+height)
 face([b[2],b[3],a[3],a[2]],shade(col,.72));face([b[1],b[2],a[2],a[1]],shade(col,.48));face(a,col,accent||'#d2e9ff52',accent?1.9:.6)
}
function cyl(i,j,k,r,d,col){
 const b=p(i,j,k),a=p(i,j,k+d)
 let grad=g.createLinearGradient(a[0]-r,0,a[0]+r,0);for(let [u,f]of [[0,.5],[.27,.94],[.62,.64],[1,.32]])grad.addColorStop(u,shade(col,f))
 g.fillStyle=grad;g.beginPath();g.ellipse(...b,r,r*h,0,0,pi);g.lineTo(a[0]-r,a[1]);g.ellipse(...a,r,r*h,0,pi,2*pi);g.fill()
 g.beginPath();g.ellipse(...a,r,r*h,0,0,pi*2);g.fillStyle=col;g.fill();g.strokeStyle='#c3f7ff88';g.lineWidth=.7;g.stroke()
}
const pts=[[-124,-124],[-124,124],[124,-124],[124,124]]
g.save();g.translate(480,340);g.scale(zoom,zoom);g.translate(-480-fx,-340-fy);g.lineCap='round'
for(let i=-540;i<=540;i+=31){line(P(i,-550,-40),P(i,550,-40),'#558bc11c');line(P(-550,i,-40),P(550,i,-40),'#558bc11c')}
for(const [i,j] of [[0,1],[0,2],[1,3],[2,3]]){
 const a=P(...pts[i],-5),b=P(...pts[j],-5),col=selected===j||selected===i||selected<0?teal:'#427597'
 for(let w of [19,10,3])line(a,b,w===3?col:col+'21',w)
 for(let n=0;n<4;n++){let u=(t*.32+n/4)%1;dot(a.map((k,z)=>k*(1-u)+b[z]*u),4,'white')}
}
const anchors=[]
for(let n=0;n<4;n++){
 ;[x,y]=pts[n];let on=n===selected||selected<0,accent=on?teal:'#4683bb',a=p(0,0,0)
 g.save();g.shadowColor=on?'#00e8ff8a':'#0b2b45';g.shadowBlur=on?26:8
 box(0,0,-32,177,177,14,'#203b57');g.restore()
 box(0,0,-19,176,176,5,accent);box(0,0,-14,180,180,14,'#2d4962',accent);box(0,0,0,165,165,2,'#172c42')
 for(let q of [-72,72])for(let z of [-72,72])cyl(q,z,2,3,1,accent)
 for(let j=-60;j<=60;j+=20){line(p(-69,j,2),p(69,j,2),'#3c597a66');line(p(j,-69,2),p(j,69,2),'#3c597a66')}
 if(n===0){
 box(0,-24,2,58,37,5,mid);box(0,-30,7,18,10,32,steel)
 box(0,-32,28,120,9,78,ice);box(0,-26,32,112,3,70,black)
 for(let i=0;i<5;i++)line(p(-46,-24,44+i*10),p(-27+(i%3)*6,-24,44+i*10),i===4?teal:mid,1.7)
 for(let r of [11,22]){for(let j=0;j<36;j++){let a=pi*j/18,b=a+pi/18;line(p(16+r*cos(a),-23,67+r*sin(a)),p(16+r*cos(b),-23,67+r*sin(b)),teal,1.6)}}
 for(let z of [0,1])line(p(16-30*z,-23,37+30*z),p(16+30*z,-23,97-30*z),blue)
 box(-6,16,2,83,31,5,mid);for(let i=0;i<4;i++)box(-6,6+i*7,7,74,4,1,steel);box(49,17,2,13,21,7,ice)
 box(-12,49,2,63,23,2,ice);box(-12,49,4,55,1,1,blue)
 }else if(n===1){
 cyl(-36,-20,2,32,9,steel);cyl(-36,-20,11,29,5,accent);cyl(-36,-20,16,26,21,ice)
 let u=p(-36,-20,40),b=p(-58,-13,96+4*sin(t)),d=p(23,-24,126+6*sin(t)),e=p(53,1,80+8*sin(t)),f=p(53,1,59+8*sin(t))
 for(let [a,z,w]of [[u,b,34],[b,d,27],[d,e,21],[e,f,12]]){
 line(a,z,black,w+5);line(a,z,mid,w);line([a[0]-2,a[1]-3],[z[0]-2,z[1]-3],ice,w*.69)
 dot(a,w*.66,mid);dot(a,w*.54,black);dot(a,w*.4,teal);dot(a,w*.32,steel);dot(a,w*.14,ice)
 }
 for(let r of [-1,1]){line(f,[f[0]+r*10,f[1]+7],ice,5);line([f[0]+r*10,f[1]+7],[f[0]+r*8,f[1]+17],mid,4)}
 box(24,32,2,105,40,13,steel);for(let i=0;i<12;i++)box(-24+i*8.5,32,15,6,38,4,mid)
 cyl(17,32,19,19,12,ice);cyl(17,32,31,10,2,black)
 }else if(n===2){
 box(0,0,2,119,109,13,mid);box(0,0,15,108,99,4,steel)
 box(-49,0,19,14,22,82,ice);cyl(0,5,19,28,15,mid);cyl(0,5,34,23,8,ice);cyl(0,5,42,12,1,black)
 box(49,0,19,14,22,82,ice);box(0,0,100,118,24,17,ice);box(0,13,104,108,2,6,steel)
 let i=21*sin(t*1.45);box(i,2,88,22,32,35,steel);box(i,2,79,14,13,9,teal);line(p(i,3,79),p(i,4,44),teal,2)
 g.save();g.shadowColor=teal;g.shadowBlur=13;line(p(i,-14,44),p(i,24,44),teal,3);g.restore()
 box(48,49,3,28,24,42,mid);box(48,55,43,32,7,23,black);box(48,59,47,24,2,14,teal)
 }else{
 box(0,0,15,137,52,12,steel);box(-22,0,27,93,62,61,ice);box(-22,32,35,93,2,12,teal)
 for(let i=-60;i<24;i+=9)box(i,32,50,2,2,34,mid)
 box(48,0,28,42,58,38,teal);box(50,0,47,41,60,20,steel);box(48,0,67,44,62,6,ice);box(69,0,26,5,58,19,mid);box(73,0,31,2,38,7,black)
 for(let i of [-49,-24,49]){let u=p(i,32,17);for(let [r,k]of [[15,black],[9,mid],[5,steel]])dot(u,r,k)}
 for(let i of [-43,-15]){box(i,57,2,24,24,22,'#ebbd88');box(i,57,24,6,24,1,'#fff3d4')}
 }
 anchors.push(a)
}
g.restore();return anchors
}
if(typeof module!=='undefined')module.exports=plant
