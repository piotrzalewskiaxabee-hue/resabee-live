// live.resabee.com - motyw: Ferie zimowe 2027
(()=>{
// ================= KONFIGURACJA MOTYWU =================
const THEME={
  dataUrl:null,               // produkcja: '/api/state'; null = dane przykładowe
  pollMs:10000,
  pageUrl:'https://piotrzalewskiaxabee-hue.github.io/resabee-live/lp-zima/',
  og:'og-ferie',              // og-ferie-pl.png, og-ferie-en.png ...
  leadDays:0,                 // ile dni przed początkiem ferii też liczyć (2 = weekend tuż przed feriami)
  // terminy ferii według MEN (rok szkolny 2026/2027), daty włącznie
  terms:[
    {from:'2027-01-18',to:'2027-01-31',v:['dolnośląskie','łódzkie','opolskie','podkarpackie','podlaskie','śląskie']},
    {from:'2027-02-01',to:'2027-02-14',v:['lubelskie','mazowieckie','pomorskie','świętokrzyskie']},
    {from:'2027-02-15',to:'2027-02-28',v:['kujawsko-pomorskie','lubuskie','małopolskie','warmińsko-mazurskie','wielkopolskie','zachodniopomorskie']}],
  // lotnisko -> województwo; lotniska spoza listy (zagraniczne) są pomijane
  airports:{WAW:['Warszawa','mazowieckie'],WMI:['Modlin','mazowieckie'],RDO:['Radom','mazowieckie'],GDN:['Gdańsk','pomorskie'],LUZ:['Lublin','lubelskie'],
    KTW:['Katowice','śląskie'],WRO:['Wrocław','dolnośląskie'],RZE:['Rzeszów','podkarpackie'],LCJ:['Łódź','łódzkie'],
    KRK:['Kraków','małopolskie'],POZ:['Poznań','wielkopolskie'],BZG:['Bydgoszcz','kujawsko-pomorskie'],SZZ:['Szczecin','zachodniopomorskie'],SZY:['Olsztyn-Mazury','warmińsko-mazurskie'],IEG:['Zielona Góra','lubuskie']}
};
const PINS={Dominikana:0,'Punta Cana':0,Meksyk:1,Cancun:1,Kuba:2,Varadero:2};   // Karaiby: poza kadrem, przypięte do lewej krawędzi

const $=i=>document.getElementById(i),pad=n=>String(n).padStart(2,'0'),NF=new Intl.NumberFormat(LOC),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const termOfV={};THEME.terms.forEach((t,i)=>t.v.forEach(v=>termOfV[v]=i));
const termOf=code=>THEME.airports[code]?termOfV[THEME.airports[code][1]]:-1;
const iso=d=>{const m=/^(\d\d)\.(\d\d)\.(\d{4})$/.exec(d||'');return m?`${m[3]}-${m[2]}-${m[1]}`:''};
// Reguła ferii: data wylotu musi wypaść w ferie województwa, w którym leży lotnisko.
const inBreak=e=>{const t=THEME.terms[termOf(e.origin)],d=iso(e.dateFrom);if(!t||!d)return false;const a=new Date(t.from+'T12:00Z');a.setUTCDate(a.getUTCDate()-THEME.leadDays);return d>=a.toISOString().slice(0,10)&&d<=t.to};

let sel=-1,state={today:0,top:[],byTerm:null,flt:[]},queue=[],shown=0;

// ================= TEKSTY =================
document.documentElement.lang=LANG;document.title=tt('title');
document.querySelector('meta[name=description]').content=tt('desc');
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tt(e.dataset.t));
document.querySelectorAll('[data-h]').forEach(e=>e.innerHTML=tt(e.dataset.h));
$('img').alt=tt('alt');$('x').ariaLabel=tt('close');$('pl').ariaLabel=tt('mapPl');$('world').ariaLabel=tt('mapAria');$('board').ariaLabel=tt('boardAria');$('terms').ariaLabel=tt('pick');
$('lang').ariaLabel=tt('lang');
$('lang').innerHTML=Object.keys(LANGS).map(k=>`<option value="${k}"${k===LANG?' selected':''}>${{cs:'CZ',uk:'UA'}[k]||k.toUpperCase()}</option>`).join('');
$('lang').onchange=e=>{if(self!==top){try{sessionStorage.lang=e.target.value;location.reload();return}catch(_){}}const u=new URL(location.href);u.searchParams.set('lang',e.target.value);location.href=u};
if(!THEME.dataUrl)$('sample').textContent=tt('sample');

// ================= MAPY =================
const {P,W}=GEO;
$('pl').setAttribute('viewBox',`0 0 ${P.w} ${P.h}`);$('world').setAttribute('viewBox',`0 0 ${W.w} ${W.h}`);
$('pl').setAttribute('preserveAspectRatio','xMidYMax meet');$('world').setAttribute('preserveAspectRatio','xMaxYMax meet');
const NUDGE={'śląskie':[6,-34],'opolskie':[-6,2],'mazowieckie':[6,-42],'łódzkie':[-2,30],'pomorskie':[-10,14],'małopolskie':[10,8],'wielkopolskie':[-4,38],'dolnośląskie':[-6,-10],'podkarpackie':[2,10],'kujawsko-pomorskie':[8,26],'lubelskie':[2,26],'warmińsko-mazurskie':[0,-10],'zachodniopomorskie':[14,-14],'lubuskie':[-4,-22],'świętokrzyskie':[0,4],'podlaskie':[-4,20]};
$('pl').innerHTML=P.v.map(v=>`<path d="${v.d}" class="t${termOfV[v.n]+1}" data-i="${termOfV[v.n]}"><title>${voivN(v.n)}</title></path>`).join('')
 +P.v.map(v=>{const [dx,dy]=NUDGE[v.n]||[0,0],p=voivN(v.n).split('-');return `<text class="n${termOfV[v.n]+1}" data-i="${termOfV[v.n]}" x="${v.c[0]+dx}" y="${v.c[1]+dy}">${p.map((s,i)=>`<tspan x="${v.c[0]+dx}" dy="${i?13:0}">${s}${i<p.length-1?'-':''}</tspan>`).join('')}</text>`}).join('')
 +Object.keys(THEME.airports).filter(c=>P.a[c]).map(c=>`<circle data-i="${termOf(c)}" cx="${P.a[c][0]}" cy="${P.a[c][1]}" r="4.5"/>`).join('');
$('pl').onclick=e=>{const i=e.target.dataset.i;if(i!=null)pick(+i)};
const destXY=k=>k in PINS?[16,392+PINS[k]*30]:W.d[k];

function drawWorld(){
  const top=currentTop(),small=innerWidth<=860,sc=($('world').getScreenCTM()||{a:.8}).a||.8,fs=(small?12.5:13.5)/sc,boxes=top.map(k=>{const p=destXY(k),r=small?13:7;return p?[p[0]-r,p[1]-r,p[0]+r,p[1]+r]:[0,0,0,0]});let h=`<path d="${W.land}"/>`;
  const seen=new Set(top.map(k=>(destXY(k)||[]).join()));
  if(!small)for(const k in W.d)if(CITY_KEYS.includes(k)&&!seen.has(W.d[k].join()))h+=`<circle cx="${W.d[k][0]}" cy="${W.d[k][1]}" r="2.6"/>`;
  for(const [k,i] of [['Punta Cana',0],['Cancun',1],['Varadero',2]])if(!top.some(t=>PINS[t]===i)&&!small)h+=`<g class="pin"><circle cx="16" cy="${392+i*30}" r="2.6"/><text font-size="${fs}" x="26" y="${397+i*30}">← ${esc(destN(k))}</text></g>`;
  for(const k of top){const p=destXY(k);if(!p)continue;const n=(k in PINS?'← ':'')+destN(k),w=n.length*fs*.63,r=small?11:6;
    const c=[[r+6,fs*.35,'start'],[-r-6,fs*.35,'end'],[0,-r-8,'middle'],[0,r+fs+2,'middle'],[r+6,fs*1.45,'start'],[r+6,-fs*.8,'start'],[-r-6,fs*1.45,'end'],[-r-6,-fs*.8,'end']];
    const box=q=>{const x=p[0]+q[0]-(q[2]==='end'?w:q[2]==='middle'?w/2:0);return[x,p[1]+q[1]-fs,x+w,p[1]+q[1]+4]};
    const q=c.find(q=>{const b=box(q);return b[0]>0&&b[2]<W.w&&!boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1])})||c[0];boxes.push(box(q));
    h+=`<g class="hot"><circle cx="${p[0]}" cy="${p[1]}" r="${r}"/><text font-size="${fs}" x="${p[0]+q[0]}" y="${p[1]+q[1]}" text-anchor="${q[2]}">${esc(n)}</text></g>`}
  $('world').innerHTML=h;
}

// ================= TERMINY =================
const dm=s=>s.slice(8)+'.'+s.slice(5,7);
function status(t){const n=new Date(),a=new Date(t.from+'T00:00'),b=new Date(t.to+'T23:59:59');
  if(n>b)return tt('end');if(n>=a)return tt('now');
  return new Intl.RelativeTimeFormat(LOC).format(Math.round((a-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5),'day')}
$('terms').innerHTML=THEME.terms.map((t,i)=>`<button type="button" id="term${i}" aria-pressed="false" style="--c:var(--t${i+1})"><b>${dm(t.from)} - ${dm(t.to)}</b><em>${status(t)}</em><span>${t.v.map(voivN).join(', ')}</span></button>`).join('');
THEME.terms.forEach((t,i)=>$('term'+i).onclick=()=>pick(i));
function pick(i){sel=sel===i?-1:i;
  $('terms').classList.toggle('sel',sel>=0);THEME.terms.forEach((t,j)=>$('term'+j).setAttribute('aria-pressed',String(sel===j)));
  $('pl').querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('off',sel>=0&&+e.dataset.i!==sel));
  $('board').innerHTML='';A.fly=null;A.next=0;lastRow=0;panels();fillBoard()}
const currentTop=()=>(sel>=0&&state.byTerm&&state.byTerm[sel+1]||state.top).slice(0,5);
function panels(){
  $('scope').textContent=sel<0?tt('all'):`${dm(THEME.terms[sel].from)} - ${dm(THEME.terms[sel].to)}`;
  $('top').innerHTML=currentTop().map((k,i)=>{const c=CITY_CTRY[k];return `<li><i>${i+1}</i><span>${esc(destN(k))}${c&&c!==k?` <small>${esc(ctryX(c))}</small>`:''}</span></li>`}).join('');
  $('flt').innerHTML=state.flt.slice(0,7).map(f=>`<li>${esc(fltN(f))}</li>`).join('');drawWorld()}
const CITY_CTRY={};'Hurghada,Marsa Alam,Sharm el-Sheikh:Egipt;Antalya,Alanya,Bodrum:Turcja;Teneryfa,Gran Canaria,Fuerteventura,Majorka,Costa del Sol:Hiszpania;Kreta,Rodos,Korfu,Zakynthos:Grecja;Djerba,Monastir:Tunezja;Larnaka:Cypr;Złote Piaski:Bułgaria;Durres:Albania;Agadir:Maroko;Madera:Portugalia;Sal:Wyspy Zielonego Przylądka;Dubaj:ZEA;Salalah:Oman;Zanzibar:Tanzania;Punta Cana:Dominikana;Cancun:Meksyk;Varadero:Kuba;Phuket:Tajlandia'.split(';').forEach(g=>{const [a,c]=g.split(':');a.split(',').forEach(k=>CITY_CTRY[k]=c)});

// ================= DANE =================
const pickR=a=>a[Math.random()*a.length|0];
const MOCK={top:['Hurghada','Teneryfa','Dubaj','Zanzibar','Phuket'],byTerm:{1:['Hurghada','Zanzibar','Teneryfa','Dubaj','Punta Cana'],2:['Teneryfa','Dubaj','Hurghada','Phuket','Madera'],3:['Marsa Alam','Gran Canaria','Dubaj','Włochy','Zanzibar']},
  flt:['All inclusive','Dla rodzin z dziećmi','Hotel 4*','Last minute','Przy plaży','Aquapark','Dwa posiłki'],
  dest:['Hurghada','Marsa Alam','Sharm el-Sheikh','Teneryfa','Gran Canaria','Fuerteventura','Dubaj','Zanzibar','Phuket','Madera','Sal','Punta Cana','Włochy','Austria','Agadir','Malediwy','Sri Lanka']};
function mockEvent(){const origin=pickR(Object.keys(THEME.airports)),t=THEME.terms[termOf(origin)],d=new Date(+new Date(t.from+'T12:00')+(Math.random()*14|0)*864e5);
  return{origin,destCity:pickR(MOCK.dest),dateFrom:`${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()}`}}
async function load(){
  if(!THEME.dataUrl){const n=new Date();state={today:Math.round((n.getHours()*60+n.getMinutes())*31/100)*100+1200,top:MOCK.top,byTerm:MOCK.byTerm,flt:MOCK.flt};queue=Array.from({length:60},mockEvent);panels();return}
  try{const j=await(await fetch(THEME.dataUrl,{cache:'no-store'})).json();state={today:j.searchesToday,top:j.top,byTerm:j.topByTerm||null,flt:j.flt};queue=j.sample.filter(inBreak);panels()}catch(e){}
}

// ================= TABLICA =================
const AZ='ABCDEFGHIJKLMNOPRSTUWZ0123456789';let lastRow=0;
function flap(el,txt){if(still){el.textContent=txt;return}let f=0;const iv=setInterval(()=>{f++;el.textContent=[...txt].map((c,i)=>c===' '||f>2+i?c:AZ[Math.random()*AZ.length|0]).join('');if(f>2+txt.length)clearInterval(iv)},45)}
function take(){for(let n=queue.length;n--;){const e=queue.shift();queue.push(e);if(sel<0||termOf(e.origin)===sel)return e}return null}
function addRow(e,quiet,t=new Date()){
  const li=document.createElement('li');li.className='row';const s=[0,1,2,3].map(()=>li.appendChild(document.createElement('span')));
  const k=e.destCity||e.destCountry,v=[`${pad(t.getHours())}:${pad(t.getMinutes())}:${pad(t.getSeconds())}`,e.origin,destN(k).toLocaleUpperCase(LOC),e.dateFrom.replace(/20(\d\d)$/,'$1')];
  const c=s[1].appendChild(document.createElement('span')),city=s[1].appendChild(document.createElement('small'));city.textContent=aptN(THEME.airports[e.origin][0]);
  [s[0],c,s[2],s[3]].forEach((el,i)=>quiet?el.textContent=v[i]:flap(el,v[i]));
  $('board').prepend(li);while($('board').children.length>5)$('board').lastChild.remove()}
function fillBoard(){for(let i=4;i>=0;i--){const e=take();if(e)addRow(e,true,new Date(Date.now()-(i+1)*2400))}}

// ================= LOTY =================
// Jeden samolot naraz: 3,4 s spokojnego lotu, ślad ze śniegu zamienia się w słońce.
const A={fly:null,next:0},cv=$('fx'),g=cv.getContext('2d');let R=null;
function measure(){const h=$('hero').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=h.width*d;cv.height=h.height*d;g.setTransform(d,0,0,d,0,0);
  const box=(id,o)=>{const m=$(id).getScreenCTM();return p=>[m.a*p[0]+m.e-h.left,m.d*p[1]+m.f-h.top]};$('pl').classList.toggle('mini',$('pl').getScreenCTM().a<.8);
  R={pl:box('pl'),w:box('world'),W:h.width,H:h.height};
  if(innerWidth<=860){const y=R.w([0,0])[1];$('hero').style.setProperty('--cut',(y/h.height*100+3).toFixed(1)+'%')}}
function launch(e,now){const a=P.a[e.origin],b=destXY(e.destCity||e.destCountry);if(!a||!b||!R)return;const p=R.pl(a),q=R.w(b),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),wide=Math.abs(dx)>Math.abs(dy);
  const c=wide?[(p[0]+q[0])/2,Math.max(20,Math.min(p[1],q[1])-L*.16)]:[(p[0]+q[0])/2+(dx<0?-1:1)*L*.14,(p[1]+q[1])/2];
  A.fly={p,q,c,t:now,s:[],ls:0,txt:e.origin+' → '+destN(e.destCity||e.destCountry)}}
const at=(o,t)=>{const u=1-t;return[u*u*o.p[0]+2*u*t*o.c[0]+t*t*o.q[0],u*u*o.p[1]+2*u*t*o.c[1]+t*t*o.q[1]]};
const flakes=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.2,v:.02+Math.random()*.035,s:Math.random()*6}));
function snow(now,dt){g.fillStyle='#fff';const m=innerWidth<=860;for(const f of flakes){f.y+=f.v*dt/1000;if(f.y>1)f.y=0;const x=(f.x+Math.sin(now/2600+f.s)*.012),y=f.y;
  // śnieg pada tylko po zimowej stronie i topnieje przy granicy
  const edge=m?(parseFloat($('hero').style.getPropertyValue('--cut'))/100-.09*x-y)*6:((.47-.12*y)-x*.5)*9;const X=(m?x:x*.5)*R.W;const a=Math.min(1,edge);if(a<=0)continue;g.globalAlpha=a*.95;g.beginPath();g.arc(X,y*R.H,f.r,0,7);g.fill()}g.globalAlpha=1}
function plane(x,y,an,k){g.save();g.translate(x,y);g.rotate(an);g.scale(k,k);g.fillStyle='#F31C2A';g.strokeStyle='#fff';g.lineWidth=1.6;g.lineJoin='round';
  g.beginPath();g.moveTo(15,0);g.quadraticCurveTo(13,-2.6,8,-2.6);g.lineTo(3,-2.6);g.lineTo(-4,-13);g.lineTo(-7.5,-13);g.lineTo(-4,-2.4);g.lineTo(-10,-2);g.lineTo(-13,-6);g.lineTo(-15.5,-6);g.lineTo(-14,0);
  g.lineTo(-15.5,6);g.lineTo(-13,6);g.lineTo(-10,2);g.lineTo(-4,2.4);g.lineTo(-7.5,13);g.lineTo(-4,13);g.lineTo(3,2.6);g.lineTo(8,2.6);g.quadraticCurveTo(13,2.6,15,0);g.closePath();g.stroke();g.fill();g.restore()}
function flight(now){const o=A.fly;if(!o)return;const D=3400,T=now-o.t,p=Math.min(1,T/D),e=p*p*(3-2*p),out=T>D+900?Math.max(0,1-(T-D-900)/500):1;
  if(T>D+1400){A.fly=null;A.next=now+500;return}
  g.globalAlpha=out;g.strokeStyle='#F31C2A';g.lineWidth=2.4;g.lineCap='round';g.beginPath();for(let i=0;i<=40;i++){const [x,y]=at(o,e*i/40);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  g.fillStyle='#F31C2A';g.beginPath();g.arc(o.p[0],o.p[1],5,0,7);g.fill();
  if(p>=1){const r=Math.min(1,(T-D)/700);g.globalAlpha=(1-r)*out;g.beginPath();g.arc(o.q[0],o.q[1],6+r*22,0,7);g.lineWidth=2;g.stroke();g.globalAlpha=out}
  if(p>.55){g.globalAlpha=Math.min(1,(p-.55)*6)*out;g.font='600 14px Poppins, Montserrat, Arial';const w=g.measureText(o.txt).width+24;let x=Math.min(R.W-w-8,o.q[0]+14);x=Math.max(8,x);const y=Math.max(8,o.q[1]-44);
    g.fillStyle='#231F20';g.beginPath();g.roundRect?g.roundRect(x,y,w,30,15):g.rect(x,y,w,30);g.fill();g.fillStyle='#fff';g.textBaseline='middle';g.fillText(o.txt,x+12,y+16);g.globalAlpha=out}
  if(p<1){const [x,y]=at(o,e),[u,v]=at(o,Math.min(1,e+.01)),[a,b]=at(o,Math.max(0,e-.01));plane(x,y,Math.atan2(v-b,u-a),innerWidth<=860?.85:1.15)}
  g.globalAlpha=1}
let prev=0;
function frame(now){const dt=Math.min(60,now-prev);prev=now;
  if(R&&!document.hidden){g.clearRect(0,0,R.W,R.H);snow(now,dt);flight(now);
    if(now-lastRow>2400){lastRow=now;const e=take();if(e){addRow(e);if(!A.fly&&now>A.next)launch(e,now)}}
    shown+=(state.today-shown)*Math.min(1,dt/500);$('n').textContent=NF.format(Math.round(shown))}
  requestAnimationFrame(frame)}

// ================= UDOSTĘPNIANIE =================
const post=()=>I18N[LANG].post(THEME.pageUrl),mobile=matchMedia('(pointer:coarse)').matches&&/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
const copy=()=>{try{navigator.clipboard.writeText(post()).catch(()=>{})}catch(e){}};
$('share').onclick=()=>{$('toast').textContent='';$('img').src=`${THEME.og}-${LANG}.png`;$('dlg').showModal()};
$('x').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('li').onclick=()=>{copy();
  if(mobile&&navigator.share){navigator.share({title:document.title,text:post()}).catch(()=>{});$('toast').textContent=tt('toastShare');return}
  if(mobile){location.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(THEME.pageUrl);return}
  window.open('https://www.linkedin.com/feed/?shareActive=true&text='+encodeURIComponent(post()),'_blank','noopener');$('toast').textContent=tt('toastClip')};
$('nat').onclick=async()=>{try{const b=await(await fetch(`${THEME.og}-${LANG}.png`)).blob(),f=new File([b],`resabee-ferie-2027-${LANG}.png`,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:document.title,text:post()});return}}catch(e){if(e.name==='AbortError')return}copy();$('toast').textContent=tt('toastClip')};

// ================= START =================
load().then(()=>{fillBoard();measure();drawWorld();
  if(still){setInterval(()=>{const e=take();if(e)addRow(e,true);$('n').textContent=NF.format(state.today)},4000);$('n').textContent=NF.format(state.today)}else requestAnimationFrame(frame)});
if(THEME.dataUrl)setInterval(load,THEME.pollMs);else setInterval(()=>{state.today+=100},9000);
addEventListener('resize',()=>{measure();drawWorld();A.fly=null});if(document.fonts)document.fonts.ready.then(measure);
new ResizeObserver(measure).observe($('hero'));
})();
