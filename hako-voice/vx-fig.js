/* 箱ひげ図GAMBA：図の場面とボタンのつけ先（ページの boxSVG・histSVG・stats・expand をそのまま使う） */
(function(){
const U=()=>window.VXU,RED='#e03131',BLU='#1971c2',ORG='#e8590c',GRN='#2f9e44',INK='#343a40',W=460;
const XX=(f)=>v=>40+(v-f.lo)/(f.hi-f.lo)*(W-64);
const arrow=(x1,x2,y,c,s)=>{const {L,T}=U();return L(x1,y,x2,y,c,3)+L(x1,y-6,x1,y+6,c,3)+L(x2,y-6,x2,y+6,c,3)+T((x1+x2)/2,y+20,s,c,15)};
const G=(f)=>({lo:f.lo,hi:f.hi,major:f.maj||1,minor:f.min||1,five:f.five,w:W});
window.VXFG={
 kai(f,t){const {svg,T,L,ez}=U();const X=v=>40+(v-f.a)/(f.b-f.a)*360,m=(f.a+f.b)/2,u=ez(t);let b=L(20,90,424,90,INK,2)+T(X(f.a),122,f.a,INK,18)+T(X(f.b),122,f.b,INK,18)+`<rect x="40" y="60" width="360" height="30" fill="#d0ebff" stroke="${BLU}" stroke-width="2"/>`+T(220,40,f.a+f.u+'以上 '+f.b+f.u+'未満',BLU,16);
  [[f.a,1],[f.b,-1]].forEach(([a,s])=>{b+=L(X(a),90,X(a+(m-a)*u),90,ORG,5)});if(t>.85)b+=L(X(m),52,X(m),98,RED,4)+T(X(m),126,f.q?'？':m,RED,22);return svg(440,140,b)},
 /* 箱ひげ図をかいていく：from→to（1●点 2箱 3中央値の線 4ひげ） */
 kaku(f,t){const n=f.to-f.from,s=n?Math.min(f.to,f.from+Math.floor(t*(n+.6))):f.to;const X=XX(f);let ex='';
  if(f.to===1){const k=Math.min(5,Math.floor(t*6));const {T}=U();f.five.forEach((v,i)=>{if(i<k)ex+=`<circle cx="${X(v)}" cy="90" r="7" fill="${COL[i]}"/>`+T(X(v),70-(i%2)*18,FN[i]+' '+v,COL[i],13)});return boxSVG(Object.assign(G(f),{stage:0,label:false,extra:ex}))}
  if(f.nm&&t>.8){const {T}=U();ex=T((X(f.five[1])+X(f.five[3]))/2,140,'箱',ORG,17)+(f.to>=4?T((X(f.five[0])+X(f.five[1]))/2,140,'ひげ',BLU,15)+T((X(f.five[3])+X(f.five[4]))/2,140,'ひげ',BLU,15):'')}
  return boxSVG(Object.assign(G(f),{stage:s,label:true,extra:ex,extraH:f.nm?26:0}))},
 /* 読みとる：hi＝光らせる数(0〜4)、sp＝[[i,j,文字],…]＝間の長さ、q4＝4つに分ける */
 yomu(f,t){const {T,L}=U(),X=XX(f);let ex='';(f.hi5||[]).forEach((i,k,a)=>{if(t>=(k+.4)/(a.length+.4)){const x=X(f.five[i]);ex+=L(x,20,x,90,COL[i],3,'5 4')+`<circle cx="${x}" cy="90" r="7" fill="${COL[i]}"/>`+T(x,14,FN[i]+' '+(f.q?'？':f.five[i]),COL[i],14)}});
  (f.sp||[]).forEach(([i,j,s],k)=>{if(t>(k+.3)/(f.sp.length+.3))ex+=arrow(X(f.five[i]),X(f.five[j]),134+k*34,k?GRN:RED,s)});
  if(f.q4){const c=['#a5d8ff','#ffd8a8','#ffec99','#b2f2bb'];for(let i=0;i<4;i++)if(t>(i+.2)/4.4){const a=X(f.five[i]),b=X(f.five[i+1]);ex+=`<rect x="${a}" y="124" width="${b-a}" height="30" fill="${c[i]}" stroke="${INK}"/>`+T((a+b)/2,144,'25%',INK,b-a<44?11:14)}ex+=T(W/2,176,'どこも 約25%（30人なら 7〜8人）',RED,15)}
  if(f.half){const u=Math.min(1,t*1.5);ex+=`<rect x="${X(f.five[1])}" y="124" width="${(X(f.five[3])-X(f.five[1]))*u}" height="30" fill="#ffe066" stroke="${ORG}" stroke-width="2"/>`+(u===1?T((X(f.five[1])+X(f.five[3]))/2,144,'約50%（約15人）',RED,15):'')}
  return boxSVG(Object.assign(G(f),{label:false,extra:ex,extraH:f.q4?64:f.half?44:(f.sp||[]).length*34+(f.sp?4:0)}))},
 /* 3つくらべる：m='iqr'|'range' */
 san(f,t){const {T,L}=U();return ['A','B','C'].map((n,i)=>{const v=f.v[i],X=XX(f);let ex='';if(f.m&&t>(i+.3)/3.4){const a=f.m==='iqr'?1:0,b=f.m==='iqr'?3:4,on=f.win===i&&t>.95;ex=arrow(X(v[a]),X(v[b]),124,on?RED:BLU,(v[b]-v[a])+(on?'　←いちばん長い':''))}
  return boxSVG(Object.assign(G(f),{five:v,name:n,label:!f.m,extra:ex,extraH:f.m?26:0}))}).join('')},
 /* ヒストグラムと箱ひげ図を上下にならべる */
 hb(f,t){const {ez}=U(),a=FQ[f.a],b=FQ[f.b||f.a],u=ez(t),mx=Math.max(...a,...b);const q=a.map((v,i)=>v+(b[i]-v)*u);return two(q,stats(expand(f.b&&u>.5?b:a)).five,mx,f)},
 hbs:{ctl:[{k:'m',lab:'山の位置',min:1,max:9,step:1},{k:'w',lab:'散らばり',min:1,max:4,step:1,nv:1}],draw(f,t,v){const q=[];for(let i=0;i<=10;i++)q.push(Math.round(10*Math.exp(-((i-v.m)**2)/(2*(v.w*.9)**2))));const S=stats(expand(q));return two(q,S.five,10,{})+`<div style="font-weight:700">箱の長さ（四分位範囲）＝ <span style="color:${RED}">${fmt(S.iqr)}</span></div>`}},
 kumi(f,t){return ['sym','wide','left','right'].slice(0,0).join('')}
};
/* 目もりの位置がそろうように、棒の真ん中を数直線の数に合わせてかく */
function two(q,five,mx,f){const {svg,T,L}=U(),X=v=>40+v/10*380,bw=36;let b='';q.forEach((v,i)=>{const h=v/mx*100;b+=`<rect x="${X(i)-bw/2}" y="${120-h}" width="${bw}" height="${h}" fill="#74b9ff" stroke="${BLU}"/>`});
 b+=L(16,120,444,120,INK,2);for(let i=0;i<=10;i++)b+=T(X(i),136,i,INK,12)+L(X(i),216,X(i),222,INK,1.5);b+=L(30,216,430,216,INK,2);for(let i=0;i<=10;i+=2)b+=T(X(i),238,i,INK,12);
 const cy=178;b+=L(X(five[0]),cy,X(five[1]),cy,INK,2)+L(X(five[3]),cy,X(five[4]),cy,INK,2)+L(X(five[0]),cy-9,X(five[0]),cy+9,INK,2)+L(X(five[4]),cy-9,X(five[4]),cy+9,INK,2)+`<rect x="${X(five[1])}" y="${cy-18}" width="${X(five[3])-X(five[1])}" height="36" fill="#ffeaa7" stroke="${INK}" stroke-width="2"/>`+L(X(five[2]),cy-18,X(five[2]),cy+18,RED,4);
 return svg(460,244,b)}
delete window.VXFG.kumi;
window.VXHOOK=function(add){
 const E=[...document.querySelectorAll('.ex')],id=['e1a','e1b','w4','e2','e3','e4','e5','e6','e7'],want=['（1）9個','（2）12個','体重を測定','例題2','例題3','箱ひげ図をかけ','例題5','例題6','例題7'];
 id.forEach((k,i)=>{const c=E[i];if(!c||c.querySelector('.ttl').textContent.indexOf(want[i])<0){console.warn('vx: 例題がちがう',k);return}
  add(k,c,'end',()=>{let n=c.nextElementSibling;while(n&&n.classList.contains('ex'))n=n.nextElementSibling;(n||c).scrollIntoView({behavior:'smooth',block:'start'})})})};
})();
