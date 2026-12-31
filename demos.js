// Shared by index and the case study pages. Each part runs only where its markup exists.
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

if(document.getElementById('role')){
/* Typed line in the hero */
const ROLES=['a bird app for Southern Africa','a tracing app for artists','an Afrikaans online shop','an invoicing system','a Minecraft companion','a family chore app'];
if(!calm){
  let r=0,n=ROLES[0].length,back=true;
  const step=()=>{
    n+=back?-1:1;
    $('role').textContent=ROLES[r].slice(0,n)||'\u200b';
    let wait=back?28:55;
    if(back&&n<=0){back=false;r=(r+1)%ROLES.length;wait=250}
    else if(!back&&n>=ROLES[r].length){back=true;wait=2200}
    setTimeout(step,wait);
  };
  setTimeout(step,2200);
}
}

if(document.getElementById('cv')){
/* Colour picker: a painted Free State sunset */
const cv=$('cv'),g=cv.getContext('2d',{willReadFrequently:true}),W=640;
const fill=(c,f)=>{g.fillStyle=c;g.beginPath();f();g.closePath();g.fill()};
const grad=(y0,y1,...c)=>{const q=g.createLinearGradient(0,y0,0,y1);c.forEach((x,i)=>q.addColorStop(i/(c.length-1),x));return q};
g.fillStyle=grad(0,390,'#34507e','#8c6a8f','#e08a68','#f6c667');g.fillRect(0,0,W,W);
fill('#fbe3a0',()=>g.arc(430,312,44,0,7));
[[60,120,190],[330,84,230],[180,196,170],[470,178,150]].forEach(([x,y,w])=>{for(let k=0;k<5;k++)fill(k%2?'#f0b08a':'#d98a80',()=>g.ellipse(x+k*w/6,y+Math.sin(k*2)*7,w/4,9+k%3*3,0,0,7))});
fill('#7a5a78',()=>{g.moveTo(0,372);g.lineTo(90,330);g.lineTo(210,326);g.lineTo(262,362);g.lineTo(400,356);g.lineTo(470,318);g.lineTo(580,316);g.lineTo(640,350);g.lineTo(640,440);g.lineTo(0,440)});
fill('#54405c',()=>{g.moveTo(0,400);g.bezierCurveTo(130,350,240,410,360,392);g.bezierCurveTo(470,376,560,404,640,384);g.lineTo(640,460);g.lineTo(0,460)});
g.fillStyle=grad(415,640,'#d3a04a','#a8702f','#5d5a2c');g.fillRect(0,415,W,225);
g.lineCap='round';
for(let i=0;i<620;i++){const y=430+((i*73)%210),x=(i*151)%660-10,h=8+(y-420)*.14;g.strokeStyle=['#e7bd62','#b9832f','#7c7434','#8d5a2a'][i%4];g.lineWidth=1.4+(y-420)/110;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+3,y-h*.6,x+7,y-h);g.stroke()}
g.strokeStyle='#3b2b2e';g.lineWidth=12;g.beginPath();g.moveTo(132,470);g.quadraticCurveTo(142,410,128,330);g.stroke();
g.lineWidth=6;[[134,380,82,318],[132,356,186,300],[128,336,118,286]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()});
[[62,300,60,17],[128,276,84,22],[196,292,62,17]].forEach(([x,y,a,b])=>{fill('#2f4238',()=>g.ellipse(x,y,a,b,0,0,7));fill('#556b3f',()=>g.ellipse(x+8,y-6,a*.72,b*.5,0,0,7))});
[[70,574,17],[158,602,21],[262,566,16],[356,606,22],[470,570,18],[566,600,22],[414,540,13],[214,534,12]].forEach(([x,y,r],i)=>{
  g.strokeStyle='#4c5f2e';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+70);g.stroke();
  const c=['#d8508a','#f3d9e2','#b03268'][i%3];
  for(let k=0;k<8;k++){const a=k*Math.PI/4;fill(c,()=>g.ellipse(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.62,r*.56,r*.3,a,0,7))}
  fill('#eab530',()=>g.arc(x,y,r*.3,0,7))});

const PAINT=[['Titanium white','#f7f5ee'],['Cadmium yellow','#f4b810'],['Yellow ochre','#c08a35'],['Cadmium red','#cf3322'],['Alizarin crimson','#8a1a38'],['Ultramarine blue','#26378c'],['Sap green','#4a5f22'],['Burnt umber','#4b3024']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lg=PAINT.map(p=>rgb(p[1]).map(v=>Math.log(v/255)));
const MIXES=[];
const add=m=>{const t=m.reduce((s,x)=>s+x[1],0);MIXES.push([m,[0,1,2].map(c=>255*Math.exp(m.reduce((s,x)=>s+lg[x[0]][c]*x[1],0)/t)),t])};
for(let a=0;a<8;a++){add([[a,1]]);for(let b=a+1;b<8;b++)for(let i=1;i<7;i++)for(let j=1;j<7;j++){if(i%2||j%2)add([[a,i],[b,j]]);for(let c=b+1;c<8;c++)for(let k=1;k<5;k++)add([[a,i],[b,j],[c,k]])}}
let px=430,py=250;
const pick=()=>{
  const c=[...g.getImageData(px,py,1,1).data].slice(0,3);let best,bd=1e9;
  for(const m of MIXES){const d=2*(m[1][0]-c[0])**2+4*(m[1][1]-c[1])**2+3*(m[1][2]-c[2])**2+m[2]*12;if(d<bd){bd=d;best=m}}
  const hex='#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
  $('sw').style.background=$('ring').style.background=hex;$('hex').textContent=hex;
  $('parts').innerHTML=[...best[0]].sort((a,b)=>b[1]-a[1]).map(([p,n])=>`<div class="part"><i style="background:${PAINT[p][1]}"></i>${PAINT[p][0]}<span>${n} ${n===1?'part':'parts'}</span></div>`).join('');
  place();
};
const fit=()=>{const w=cv.clientWidth,h=cv.clientHeight,s=Math.max(w,h)/W;return[s,(w-W*s)/2,(h-W*s)/2]};
const place=()=>{const[s,x,y]=fit();$('ring').style.left=px*s+x+'px';$('ring').style.top=py*s+y+'px'};
const at=e=>{const b=cv.getBoundingClientRect(),[s,x,y]=fit(),k=v=>Math.max(0,Math.min(W-1,Math.round(v)));px=k((e.clientX-b.left-x)/s);py=k((e.clientY-b.top-y)/s);pick()};
$('pic').onpointerdown=at;$('pic').onpointermove=e=>{if(e.buttons)at(e)};
$('pic').onkeydown=e=>{const d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(d){e.preventDefault();px=Math.max(0,Math.min(W-1,px+d[0]));py=Math.max(0,Math.min(W-1,py+d[1]));pick()}};
const sizeWatch=new ResizeObserver(place);sizeWatch.observe(cv);
pick();
}
}

{
/* Back to top: shows after one screen of scrolling */
const b=document.createElement('button');b.type='button';b.className='to-top';b.title='Back to top';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
b.onclick=()=>scrollTo({top:0});document.body.append(b);
const see=()=>b.classList.toggle('on',scrollY>innerHeight*.8);addEventListener('scroll',see,{passive:true});see();
}
