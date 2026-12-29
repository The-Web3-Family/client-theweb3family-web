import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,FPS=30;
const C={forest:0x0b4a36,orange:0xfc4d00,cream:0xf5ebe1,ink:0x181c1b,deep:0xe6d5c3};
const env=await (await fetch('env.json')).json();
await document.fonts.load('800 80px PS');
const logo=new Image();logo.src='logo.svg';await logo.decode();
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.setClearColor(C.cream);
const seed={value:0};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const pop=(a,x)=>{let u=clamp((x-a)/.35);return u<=0?0:1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2)};
const inkMat=k=>new T.ShaderMaterial({side:T.BackSide,uniforms:{seed,k:{value:k}},vertexShader:`uniform float seed,k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);float w=.75+.35*sin(position.x*9.+position.y*7.+position.z*5.+seed*2.4);m.xyz+=n*k*w*-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`void main(){gl_FragColor=vec4(.07,.09,.085,1.);}`});
const INK=inkMat(.0034),INKT=inkMat(.002);
const cache={};
function mat(c,hatch=1){const key=c+'_'+hatch;return cache[key]??=new T.ShaderMaterial({uniforms:{seed,c:{value:new T.Color(c).convertLinearToSRGB()},h:{value:hatch}},vertexShader:`varying vec3 n;void main(){n=normalize(mat3(modelMatrix[0].xyz/dot(modelMatrix[0].xyz,modelMatrix[0].xyz),modelMatrix[1].xyz/dot(modelMatrix[1].xyz,modelMatrix[1].xyz),modelMatrix[2].xyz/dot(modelMatrix[2].xyz,modelMatrix[2].xyz))*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`uniform vec3 c;uniform float h,seed;varying vec3 n;float line(vec2 p,float a,float s){vec2 d=vec2(cos(a),sin(a));float v=dot(p,d)+2.5*sin(dot(p,vec2(-d.y,d.x))*.022+seed*1.7);return smoothstep(.62,.78,abs(fract(v/s)-.5)*2.);}
void main(){float l=dot(normalize(n),normalize(vec3(-.55,.75,.65)));vec3 o=c;o=mix(o,o*1.12+.03,smoothstep(.55,.8,l));float a=smoothstep(.22,.05,l)*line(gl_FragCoord.xy,.8,15.);a=max(a,smoothstep(-.2,-.4,l)*line(gl_FragCoord.xy,2.2,15.));o=mix(o*mix(1.,.86,smoothstep(.25,.1,l)),vec3(.07,.09,.085),a*.5*h);gl_FragColor=vec4(o,1.);}`})}
const SPH=new T.SphereGeometry(1,40,28),CYL=new T.CylinderGeometry(1,1,1,28,1),HEMI=new T.SphereGeometry(1,40,20,0,7,0,1.75);
function add(p,g,c,pos=[0,0,0],s=[1,1,1],r=[0,0,0],o={}){const q=new T.Group();const m=new T.Mesh(g,mat(c,o.h??1));q.add(m);if(o.ink!==0)q.add(new T.Mesh(g,o.ink==='t'?INKT:INK));q.position.set(...pos);q.scale.set(...s);q.rotation.set(...r);p.add(q);return q}
const box=(w,h,d,r=.05)=>new RoundedBoxGeometry(w,h,d,5,r);
const up=new T.Vector3(0,1,0);
function limb(p,c,r,o={}){const m=add(p,CYL,c,[0,0,0],[1,1,1],[0,0,0],o);return(a,b)=>{const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.set(r,d.length(),r);m.quaternion.setFromUnitVectors(up,d.normalize())}}
function ball(p,c,r,o){const m=add(p,SPH,c,[0,0,0],[r,r,r],[0,0,0],o);return v=>m.position.copy(v)}
const V=(x,y,z)=>new T.Vector3(x,y,z);
function hand(p,skin,fingers){const g=new T.Group();p.add(g);add(g,box(.27,.3,.12,.055),skin,[0,.14,0]);
 [-.1,-.033,.033,.1].forEach((x,i)=>{const on=fingers[i];if(on){add(g,new T.CapsuleGeometry(.036,.2,6,14),skin,[x*1.12,.4,0],[1,1,1],[0,0,-x*1.6],{ink:'t'})}else add(g,new T.CapsuleGeometry(.038,.09,6,14),skin,[x,.25,.075],[1,1,1],[1.2,0,0],{ink:'t'})});
 const th=add(g,new T.CapsuleGeometry(.042,.14,6,14),skin,fingers[4]?[.19,.18,.03]:[.05,.14,.1],[1,1,1],[0,0,fingers[4]?-.7:1.1],{ink:'t'});return g}
function person(sc,o){const g=new T.Group();sc.add(g);
 add(g,SPH,o.top,[0,.1,0],[.68,.98,.4]);add(g,SPH,o.top,[0,.62,0],[.62,.3,.34],[0,0,0],{ink:0});
 add(g,CYL,o.skin,[0,.98,.02],[.17,.34,.17]);
 if(o.shirt){for(const s of[-1,1])add(g,box(.26,.13,.05,.02),o.shirt,[s*.12,.83,.27],[1,1,1],[-.5,0,s*.62],{ink:'t'});}
 const hd=new T.Group();hd.position.set(0,1.55,.04);g.add(hd);
 add(hd,SPH,o.skin,[0,0,0],[.44,.54,.44]);add(hd,SPH,o.skin,[0,-.25,.06],[.33,.32,.33],[0,0,0],{ink:0});
 for(const s of[-1,1])add(hd,SPH,o.skin,[s*.44,-.03,0],[.075,.13,.09]);
 add(hd,SPH,o.skin,[0,-.06,.45],[.07,.1,.09],[0,0,0],{ink:'t'});
 if(o.hair==='short'){add(hd,HEMI,o.hairc,[0,.07,-.045],[.475,.53,.48],[-.8,0,0]);}
 else{add(hd,HEMI,o.hairc,[0,.05,-.04],[.49,.57,.5],[-.72,0,0]);add(hd,SPH,o.hairc,[0,.66,-.12],[.24,.22,.24]);for(const s of[-1,1])add(hd,SPH,C.orange,[s*.47,-.24,.02],[.045,.045,.045],[0,0,0],{ink:'t'})}
 if(o.beard){add(hd,SPH,o.hairc,[0,-.37,.13],[.3,.24,.29]);for(const s of[-1,1])add(hd,SPH,o.hairc,[s*.115,-.2,.4],[.13,.045,.07],[0,0,s*-.22],{ink:'t'})}
 const eyes=[],pup=[],brow=[];for(const s of[-1,1]){eyes.push(add(hd,SPH,0xffffff,[s*.16,.06,.385],[.082,.09,.05],[0,0,0],{ink:'t',h:0}));pup.push(add(hd,SPH,C.ink,[s*.16,.06,.428],[.038,.045,.02],[0,0,0],{ink:0,h:0}));brow.push(add(hd,new T.CapsuleGeometry(.022,.12,6,10),o.browc??o.hairc,[s*.165,.215,.41],[1,1,1],[0,0,1.57+s*.12],{ink:0,h:0}));
  if(o.glasses){const t=new T.Mesh(new T.TorusGeometry(.128,.014,10,40),mat(C.ink,0));t.position.set(s*.165,.05,.46);hd.add(t);const a=limb(hd,C.ink,.011,{ink:0,h:0});a(V(s*.29,.07,.45),V(s*.44,.05,.02))}}
 if(o.glasses){const b=limb(hd,C.ink,.012,{ink:0,h:0});b(V(-.04,.07,.47),V(.04,.07,.47))}
 const mouth=add(hd,SPH,0x5c1f1a,[0,-.27,.425],[.1,.02,.035],[0,0,0],{ink:'t',h:0});const teeth=add(hd,SPH,0xffffff,[0,-.25,.45],[.07,.015,.02],[0,0,0],{ink:0,h:0});
 const arms=[-1,1].map(s=>{const u=limb(g,o.top,.145),f=limb(g,o.top,.12),b=ball(g,o.top,.145,{ink:0}),sh=ball(g,o.top,.168),sk=limb(g,o.skin,.085),h=hand(g,o.skin,s>0?o.rf:o.lf);
  return(wr,rot,vis=true)=>{const S=V(s*.55,.6,.02),L1=.62,L2=.6;let d=wr.clone().sub(S),D=Math.min(d.length(),L1+L2-.01);d.normalize();const W2=S.clone().addScaledVector(d,D),a=(L1*L1-L2*L2+D*D)/(2*D),hh=Math.sqrt(Math.max(0,L1*L1-a*a));let hint=V(s*.7,-1,-.15);hint.addScaledVector(d,-hint.dot(d)).normalize();const E=S.clone().addScaledVector(d,a).addScaledVector(hint,hh);u(S,E);sh(S);b(E);const cuff=E.clone().lerp(W2,.82);f(E,cuff);sk(cuff,W2);h.position.copy(W2);h.rotation.set(...rot)}});
 return{g,hd,arms,face(t,open,look=[0,0],bl=0,br=0){const c=(t+bl)%3.1,k=c<.13?.12:1;eyes.forEach(e=>e.scale.y=.09*k);pup.forEach((p,i)=>{p.scale.y=.045*k;p.position.x=(i?1:-1)*.16+look[0]*.03;p.position.y=.06+look[1]*.035});brow.forEach((b,i)=>b.position.y=.215+br);mouth.scale.set(.1-.02*open,.018+.085*open,.035);mouth.position.y=-.27-.02*open;teeth.visible=open>.25;teeth.position.y=-.245+.02*open}}}
function phoneBody(p,s=1){const g=new T.Group();g.scale.setScalar(s);p.add(g);add(g,box(1.56,3.1,.16,.075),C.ink);return g}
/* phone screen */
const pc=document.createElement('canvas');pc.width=720;pc.height=1440;const P=pc.getContext('2d');const tex=new T.CanvasTexture(pc);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function wrap(x,t,w){const o=[];let l='';for(const k of t.split(' ')){const n=l?l+' '+k:k;if(x.measureText(n).width>w){o.push(l);l=k}else l=n}o.push(l);return o}
function screen(t){const f='#003223',o='#fc4d00',i='#181C1B',g='#d9cdc0';P.fillStyle='#fffaf4';P.fillRect(0,0,720,1440);
 P.fillStyle=f;P.fillRect(0,0,720,150);P.fillStyle='#f5ebe1';P.font='800 44px PS';P.fillText('Elm Street Pantry',44,98);P.font='600 28px PS';P.textAlign='right';P.fillText('Example site',676,96);P.textAlign='left';
 const a=ss(7.25,9.2,t);P.font='800 66px PS';if(a<=0){P.fillStyle=g;for(let k=0;k<3;k++){rr(P,44,205+k*84,[600,540,380][k],46,14);P.fill()}}else{const s='We feed 40 families every Friday.';const L=wrap(P,s,630);let n=Math.ceil(a*s.length);P.fillStyle=i;L.forEach((l,k)=>{P.fillText(l.slice(0,Math.max(0,n)),44,260+k*82);n-=l.length+1})}
 const b=ss(10.3,12.4,t);P.save();rr(P,44,520,632,500,22);P.clip();P.fillStyle=b>0?'#cfe3d6':g;P.fillRect(44,520,632,500);
 if(b>0){P.fillStyle='#e9c9a0';P.fillRect(44,890,632,130);P.lineWidth=7;P.strokeStyle=i;P.lineJoin='round';const q=k=>clamp(b*6-k);
  const blob=(x,y,rx,ry,c,k)=>{const v=q(k);if(v<=0)return;P.beginPath();P.ellipse(x,y,rx*v,ry*v,0,0,7);P.fillStyle=c;P.fill();P.stroke()};
  blob(250,700,62,70,'#8a5a3c',0);blob(470,690,62,70,'#d9a47c',.6);
  if(q(1)>0){P.fillStyle=o;rr(P,165,765,170,210*q(1),40);P.fill();P.stroke();P.fillStyle=f;rr(P,385,758,170,210*q(1),40);P.fill();P.stroke()}
  if(q(2)>0)for(const[x,y]of[[250,700],[470,690]]){P.beginPath();P.arc(x,y+14,24,.3,2.84);P.stroke();P.fillStyle=i;for(const s of[-20,20]){P.beginPath();P.arc(x+s,y-8,6,0,7);P.fill()}}
  blob(300,850,44,40,'#e5482d',3);blob(372,838,46,46,'#7fae3f',3.4);blob(440,850,42,38,'#f2b632',3.8);
  if(q(2.6)>0){P.fillStyle='#c78f56';rr(P,215,865,300,125*q(2.6),10);P.fill();P.stroke();P.beginPath();P.moveTo(215,915);P.lineTo(515,915);P.stroke()}}
 P.restore();P.lineWidth=6;P.strokeStyle=b>0?i:g;rr(P,44,520,632,500,22);P.stroke();
 P.font='700 40px PS';if(b>.8){P.fillStyle=i;P.fillText('Last Friday: 40 boxes, packed',44,1085)}else{P.fillStyle=g;rr(P,44,1052,460,36,12);P.fill()}
 const c=pop(13.65,t),press=t>15.3&&t<15.5?.95:1;if(c>0){P.save();P.translate(360,1245);P.scale(c*press,c*press);P.fillStyle=o;rr(P,-316,-80,632,160,24);P.fill();P.lineWidth=8;P.strokeStyle=f;P.stroke();P.fillStyle=i;P.font='800 74px PS';P.textAlign='center';P.fillText(t>15.45?'Thank you!':'Donate',0,26);P.restore()}else{P.setLineDash([18,14]);P.strokeStyle=g;rr(P,44,1165,632,160,24);P.stroke();P.setLineDash([])}
 const rp=clamp((t-15.35)/.5);if(rp>0&&rp<1){P.strokeStyle=`rgba(0,50,35,${1-rp})`;P.lineWidth=12;P.beginPath();P.arc(575,1275,60+230*rp,0,7);P.stroke()}
 tex.needsUpdate=true}
const scr=(p,z=.082)=>{const m=new T.Mesh(new T.PlaneGeometry(1.42,2.84),new T.MeshBasicMaterial({map:tex,toneMapped:false}));m.position.z=z;p.add(m);return m};
/* sets */
const S1=new T.Scene(),S2=new T.Scene(),S3=new T.Scene();
const host=person(S1,{skin:0x9a6646,top:C.forest,shirt:0xffffff,hair:'short',hairc:0xb9b6b0,browc:0x8c8983,beard:1,glasses:1,rf:[1,1,1,0,0],lf:[0,0,0,0,1]});
add(S1,box(9,.12,1.2,.05),0xc98f5b,[0,-.75,1.0]);
add(S1,box(2.2,.1,.4,.04),0xc98f5b,[-1.5,1.9,-1.7],[1,1,1],[0,0,0],{ink:'t'});[[-2.2,0xe8a13a,.62],[-2.0,0x2f7d62,.74],[-1.8,0xc9543a,.56],[-1.6,0xefe0cd,.68],[-1.38,0x2f7d62,.6]].forEach(([x,c,h])=>add(S1,box(.17,h,.3,.03),c,[x,1.96+h/2,-1.7],[1,1,1],[0,0,0],{ink:'t'}));
add(S1,CYL,0xd9774f,[1.55,.45,-1.6],[.28,.5,.28]);[[1.55,1.2,0],[1.3,1.0,.5],[1.8,1.02,-.5],[1.42,1.5,.2],[1.7,1.48,-.2]].forEach(([x,y,r])=>add(S1,SPH,0x3f8f6b,[x,y,-1.6],[.12,.38,.06],[0,0,r],{ink:'t'}));add(S1,box(1.1,.1,.6,.04),0xc98f5b,[1.6,.17,-1.6]);
const donor=person(S2,{skin:0xd39a75,top:0xe9a23b,hair:'bun',hairc:0x4a2f26,rf:[0,0,0,0,1],lf:[0,0,0,0,0]});
add(S2,CYL,0x9b6a45,[-1.5,.3,-2.4],[.13,2.6,.13]);[[-1.5,2.1,.85],[-2.1,1.75,.6],[-.95,1.8,.6]].forEach(([x,y,r])=>add(S2,SPH,0x5da57f,[x,y,-2.4],[r,r*.85,r*.8]));
add(S2,box(1.9,3.2,.6,.05),0xeed9c0,[1.9,.6,-3]);[[1.5,1.5],[2.3,1.5],[1.5,.6],[2.3,.6]].forEach(([x,y])=>add(S2,box(.45,.6,.1,.03),0xa9cfd6,[x,y,-2.68],[1,1,1],[0,0,0],{ink:'t'}));add(S2,box(12,.1,8,.03),0xe6d5c3,[0,-1.05,-1]);
const dp=phoneBody(donor.g,.3);const gl=new T.Mesh(new T.PlaneGeometry(1.4,2.8),new T.MeshBasicMaterial({color:0xfff6e0}));gl.position.z=.085;dp.add(gl);
const hp=phoneBody(host.g,.36);scr(hp);
const bigP=phoneBody(S3,1);scr(bigP);const skin3=0xd39a75;
[[-.55,.3],[-.14,.25],[.27,.2],[.66,.12]].forEach(([y,r],i)=>add(S3,new T.CapsuleGeometry(.145,.42,8,18),skin3,[-.84,-.75+y*.98,.0],[1,1,1],[0,.35,1.45+r*.2]));
add(S3,box(1.5,1.9,.5,.24),skin3,[.12,-1.35,-.35],[1,1,1],[0,0,.1]);add(S3,CYL,0xe9a23b,[.5,-3.0,-.45],[.62,1.9,.5],[0,0,.18]);
const tb=limb(S3,skin3,.19),tt=ball(S3,skin3,.19),tm=ball(S3,skin3,.215),t1=limb(S3,skin3,.215),nail=add(S3,SPH,0xf1c7ab,[0,0,0],[.1,.13,.03],[0,0,0],{ink:'t',h:0});
/* overlay */
const out=document.createElement('canvas');out.width=W;out.height=H;const X=out.getContext('2d');
function card(x,y,w,h,fill='#fffaf4',st='#003223',lw=7){X.fillStyle='#003223';rr(X,x+10,y+12,w,h,14);X.fill();X.fillStyle=fill;rr(X,x,y,w,h,14);X.fill();X.lineWidth=lw;X.strokeStyle=st;X.stroke()}
function badge(n,x,y,r,s=1){X.save();X.translate(x,y);X.scale(s,s);X.beginPath();X.arc(0,0,r,0,7);X.fillStyle='#fc4d00';X.fill();X.lineWidth=7;X.strokeStyle='#003223';X.stroke();X.fillStyle='#181C1B';X.font=`800 ${r*1.25}px PS`;X.textAlign='center';X.fillText(n,0,r*.44);X.restore()}
const CAP=[['Somebody',3.2],['just',3.76],['heard',4.0],['about',4.24],['you,',4.56],['|',0],['and',4.76],["they're",4.88],['pulling',5.12],['out',5.36],['their',5.52],['phone.',5.68]];
function title(t){card(60,215,890,430);const L=[['Your nonprofit',88,'#003223'],['website needs',88,'#003223'],['these 3 things',104,'#003223']];X.textAlign='left';let y=332;L.forEach(([s,z,c],i)=>{X.font=`800 ${z}px PS`;if(i==2){X.fillStyle='#fc4d00';const w=X.measureText('these 3 things').width;X.fillRect(104,y+34,w*ss(1.7,2.5,t),16)}X.fillStyle=c;X.fillText(s,104,y+(i==2?14:0));y+=i==0?104:122})}
function caps(t){const pg=t<4.74?CAP.slice(0,5):CAP.slice(6);X.font='800 84px PS';X.textAlign='left';const rows=[pg.slice(0,3),pg.slice(3)];let y=330;rows.forEach(r=>{const w=r.reduce((a,k)=>a+X.measureText(k[0]+' ').width,0);let x=505-w/2;r.forEach(([s,a],i)=>{const m=X.measureText(s+' ').width;if(t>=a-.05){const nx=CAP[CAP.findIndex(q=>q[0]===s)+1];X.lineWidth=20;X.lineJoin='round';X.strokeStyle='#f5ebe1';X.strokeText(s,x,y);X.fillStyle='#003223';X.fillText(s,x,y)}x+=m});y+=104})}
const IT=[[6.56,'What you do,','in one sentence'],[9.68,'One real thing','with a picture'],[13.12,'A donate button','their thumb can find']];
function label(t){let k=0;IT.forEach((q,i)=>{if(t>=q[0]-.08)k=i});const q=IT[k],a=pop(q[0]-.1,t);X.save();X.translate(505,320);X.scale(mix(.9,1,a),mix(.9,1,a));X.translate(-505,-320);card(60,215,890,225);badge(k+1,172,328,72,Math.max(.6,a));X.textAlign='left';X.fillStyle='#003223';X.font='800 72px PS';X.fillText(q[1],282,312);X.font='700 58px PS';X.fillText(q[2],282,388);X.restore();}
function finale(t){card(60,215,890,560);X.textAlign='left';X.fillStyle='#003223';X.font='800 70px PS';X.fillText(t<17.25?'Now pull up your site':'How many do you have?',100,318);[['What you do, in one sentence'],['One real thing, with a picture'],['A donate button they can find']].forEach(([s],i)=>{const y=392+i*98;X.lineWidth=7;X.strokeStyle='#003223';X.fillStyle='#f5ebe1';rr(X,104,y-32,64,64,10);X.fill();X.stroke();X.fillStyle='#181C1B';X.font='700 50px PS';X.fillText(s,204,y+20)});if(t>18.5){const a=pop(18.5,t);X.save();X.translate(505,698);X.scale(a,a);card(-385,-54,770,104,'#fc4d00');X.fillStyle='#181C1B';X.font='800 62px PS';X.textAlign='center';X.fillText('Comment 0, 1, 2 or 3',0,20);X.restore()}if(t>19.3){X.globalAlpha=ss(19.3,19.7,t);card(60,1410,330,120,'#f5ebe1','#003223',5);const w=290;X.drawImage(logo,80,1410+60-w*logo.height/logo.width/2,w,w*logo.height/logo.width);X.globalAlpha=1}}
const cam=new T.PerspectiveCamera(30,W/H,.1,60);
function shoot(sc,p,l){cam.position.set(...p);cam.lookAt(...l);R.render(sc,cam)}
window.DUR=21.6;
window.frame=i=>{const t=i/FPS;seed.value=Math.floor(i/4)%7;const e=(env[i]??0)*.6+(env[i+1]??0)*.4,op=clamp((e-.12)*1.25);screen(t);
 if(t<3.1){hp.visible=false;const b=Math.sin(t*4.2)*.02;host.hd.rotation.set(.02+op*.05,-.06+.07*Math.sin(t*1.9),.05*Math.sin(t*1.4));host.g.position.y=b*.4;host.face(t,op,[.1,.1],1.2,.02+.03*ss(1.6,2.1,t));
  const k=ss(-.4,.25,t),w=.05*Math.sin(t*7);host.arms[1](V(.92,1.08+.06*k+.03*Math.sin(t*5),.55),[-.1,-.15,-.12+w]);host.arms[0](V(-.66,-.95,.3),[0,.4,3]);const z=mix(7.9,7.1,ss(0,3.1,t));shoot(S1,[.25,1.35,z],[.1,1.42,0]);title(t)}
 else if(t<6.4){const u=t-3.1,k=ss(1.55,2.5,u);dp.visible=true;const wr=V(mix(.62,.34,k),mix(-.55,.12,k),mix(.25,.95,k));donor.arms[1](wr,[mix(-.2,-.55,k),mix(0,-.5,k),mix(-2.6,.15,k)]);donor.arms[0](V(-.72,-.52,.2),[0,0,3]);dp.position.set(wr.x-.02,wr.y+.34,wr.z+.02);dp.rotation.set(-.55*k,Math.PI-.35,.08);dp.scale.setScalar(.3);if(k<.02)dp.visible=false;
  donor.hd.rotation.set(mix(-.03,.3,k),mix(-.55,.05,ss(.9,1.7,u)),mix(.14,0,k));donor.face(t,.05,[mix(-.8,0,k),mix(.3,-1,k)],.6,.045*ss(.5,1,u));const a=mix(-.5,-.34,ss(0,3.3,u));const d=mix(7.6,6.6,ss(0,3.3,u));shoot(S2,[Math.sin(a)*d,1.5,Math.cos(a)*d],[0,1.5,.1]);caps(t)}
 else if(t<16.1){const u=t;const f2=ss(9.5,10.2,u),f3=ss(12.95,13.6,u),in0=ss(6.4,7.1,u);const y=mix(mix(.55,.2,f2),-.28,f3),d=mix(9.2,mix(7.6,7.3,f3),in0),a=mix(mix(-.3,.16,ss(6.4,9.6,u)),mix(.16,-.14,ss(9.6,16,u)),f2)*.9;
  bigP.rotation.z=.02*Math.sin(u*1.3);const k=ss(14.5,15.25,u),pr=u>15.28&&u<15.5?1:0,re=ss(15.55,15.95,u)*.5;const A=V(1.0,-1.75,-.1),M=V(mix(1.05,.72,k),mix(-1.05,-1.32,k),.3),B=V(mix(1.0,.45,k-re*.6),mix(-.55,-1.12,k-re*.3),mix(.42,.3-.05*pr,k));t1(A,M);tm(M);tb(M,B);tt(B);nail.position.copy(B).add(V(-.03,.05,.175));nail.rotation.set(-.25,0,mix(.1,.9,k));
  shoot(S3,[Math.sin(a)*d,y+.15,Math.cos(a)*d],[.0,y+.42,0]);label(t)}
 else{hp.visible=true;const u=t-16.1,k=ss(0,.45,u);const wr=V(.62,mix(.2,.42,k),.95);host.arms[1](wr,[-.1,-.2,.05]);hp.position.set(wr.x-.03,wr.y+.52,wr.z+.2);hp.rotation.set(-.05,-.12,.03+.02*Math.sin(t*3));host.arms[0](V(mix(-.62,-.68,k),mix(-.45,.35,ss(1,1.6,u)),.85),[mix(-.9,-.3,ss(1,1.6,u)),.3,.25]);const nod=ss(2.4,2.7,u)*Math.exp(-Math.max(0,u-2.7)*2)*.12*Math.sin((u-2.4)*9);host.hd.rotation.set(.02+op*.05+nod,.05*Math.sin(t*1.7),.09*ss(1,1.6,u));host.face(t,op,[u<1.1?.5*(1-ss(.7,1.1,u)):0,u<1?-.5:.1],2.2,.06*ss(1,1.5,u));const z=mix(7.6,7.0,ss(0,5.5,u));shoot(S1,[-.15,1.3,z],[.08,1.98,0])
 ;finale(t)}
 };
window.go=(i,q=.93)=>{X.clearRect(0,0,W,H);const o=X;const keep=window.frame;/* draw 3d first */
 const cmds=[];const real=R.render.bind(R);R.render=(a,b)=>{real(a,b);X.drawImage(R.domElement,0,0,W,H)};frame(i);R.render=real;return out.toDataURL('image/jpeg',q)};
window.ready=1;
