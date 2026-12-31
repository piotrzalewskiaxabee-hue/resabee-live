// live.resabee.com - motyw: Ferie zimowe 2027, wersja "fala ferii" na jednej mapie świata
(()=>{
// ================= KONFIGURACJA MOTYWU =================
const THEME={
  dataUrl:null,               // produkcja: '/api/state'; null = dane przykładowe
  pollMs:10000,
  pageUrl:'https://piotrzalewskiaxabee-hue.github.io/resabee-live/lp-zima/',
  og:'og-ferie',              // og-ferie-pl.png, og-ferie-en.png ...
  leadDays:0,                 // ile dni przed początkiem ferii też liczyć (2 = weekend tuż przed feriami)
  waveMs:7000,                // ile trwa jeden termin w fali ferii
  waveResumeMs:45000,         // po ilu ms bez kliknięć fala wraca sama
  // terminy ferii według MEN (rok szkolny 2026/2027), daty włącznie
  terms:[
    {from:'2027-01-18',to:'2027-01-31',v:['dolnośląskie','łódzkie','opolskie','podkarpackie','podlaskie','śląskie']},
    {from:'2027-02-01',to:'2027-02-14',v:['lubelskie','mazowieckie','pomorskie','świętokrzyskie']},
    {from:'2027-02-15',to:'2027-02-28',v:['kujawsko-pomorskie','lubuskie','małopolskie','warmińsko-mazurskie','wielkopolskie','zachodniopomorskie']}],
  // lotnisko -> [miasto, województwo]; lotniska spoza listy (zagraniczne) są pomijane
  airports:{WAW:['Warszawa','mazowieckie'],WMI:['Modlin','mazowieckie'],RDO:['Radom','mazowieckie'],GDN:['Gdańsk','pomorskie'],LUZ:['Lublin','lubelskie'],
    KTW:['Katowice','śląskie'],WRO:['Wrocław','dolnośląskie'],RZE:['Rzeszów','podkarpackie'],LCJ:['Łódź','łódzkie'],
    KRK:['Kraków','małopolskie'],POZ:['Poznań','wielkopolskie'],BZG:['Bydgoszcz','kujawsko-pomorskie'],SZZ:['Szczecin','zachodniopomorskie'],SZY:['Olsztyn-Mazury','warmińsko-mazurskie'],IEG:['Zielona Góra','lubuskie']}
};
const TC=['#2A7DD1','#62B5EC','#BFE6F8'];   // kolory terminów (jak --t1..--t3 w CSS)

const $=i=>document.getElementById(i),pad=n=>String(n).padStart(2,'0'),NF=new Intl.NumberFormat(LOC),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const termOfV={};THEME.terms.forEach((t,i)=>t.v.forEach(v=>termOfV[v]=i));
const termOf=c=>THEME.airports[c]?termOfV[THEME.airports[c][1]]:-1;
const iso=d=>{const m=/^(\d\d)\.(\d\d)\.(\d{4})$/.exec(d||'');return m?`${m[3]}-${m[2]}-${m[1]}`:''};
// Reguła ferii: data wylotu musi wypaść w ferie województwa, w którym leży lotnisko.
const inBreak=e=>{const t=THEME.terms[termOf(e.origin)],d=iso(e.dateFrom);if(!t||!d)return false;const a=new Date(t.from+'T12:00Z');a.setUTCDate(a.getUTCDate()-THEME.leadDays);return d>=a.toISOString().slice(0,10)&&d<=t.to};

let sel=-1,wave=!still,waveAt=0,pausedAt=0,state={today:0,top:[],byTerm:null,flt:[]},queue=[],shown=0;

// ================= TEKSTY =================
document.documentElement.lang=LANG;document.title=tt('title');
document.querySelector('meta[name=description]').content=tt('desc');
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tt(e.dataset.t));
document.querySelectorAll('[data-h]').forEach(e=>e.innerHTML=tt(e.dataset.h));
$('img').alt=tt('alt');$('x').ariaLabel=tt('close');$('map').ariaLabel=tt('mapAria');$('board').ariaLabel=tt('boardAria');$('lang').ariaLabel=tt('lang');
$('lang').innerHTML=Object.keys(LANGS).map(k=>`<option value="${k}"${k===LANG?' selected':''}>${{cs:'CZ',uk:'UA'}[k]||k.toUpperCase()}</option>`).join('');
$('lang').onchange=e=>{if(self!==top){try{sessionStorage.lang=e.target.value;location.reload();return}catch(_){}}const u=new URL(location.href);u.searchParams.set('lang',e.target.value);location.href=u};
if(!THEME.dataUrl)$('sample').textContent=tt('sample');
const dm=s=>s.slice(8)+'.'+s.slice(5,7);
$('legend').innerHTML=THEME.terms.map((t,i)=>`<span><i style="background:${TC[i]}"></i>${dm(t.from)} - ${dm(t.to)}</span>`).join('')+`<span><i class="d"></i>${tt('legDest')}</span>`;

// ================= MAPA =================
const G=GEO;$('map').setAttribute('viewBox',`0 0 ${G.w} ${G.h}`);$('map').setAttribute('preserveAspectRatio','xMidYMid meet');
const destXY=k=>{let i=G.pinW.indexOf(k);if(i>=0)return[10,G.yW[Math.min(2,i>>1)]];i=G.pinE.indexOf(k);if(i>=0)return[G.w-10,G.yE[Math.min(2,i>>1)]];return G.d[k]};
const pinSide=k=>G.pinW.includes(k)?'W':G.pinE.includes(k)?'E':'';
const base=`<path class="land" d="${G.land}"/><path class="bd" d="${G.borders}"/>`+G.v.map(v=>`<path class="v v${termOfV[v.n]+1}" data-i="${termOfV[v.n]}" d="${v.d}"><title>${esc(voivN(v.n))}</title></path>`).join('');
function drawMap(){
  const top=currentTop(),hot=new Set(top),k=1/($('map').getScreenCTM()?.a||1),fs=13*k;let h=base;
  for(const n in G.d)if(CITY_KEYS.includes(n)&&!hot.has(n))h+=`<circle class="dst" cx="${G.d[n][0]}" cy="${G.d[n][1]}" r="${2.2*k}"/>`;
  [['W',['Punta Cana','Cancun','Varadero']],['E',['Phuket','Malediwy','Sri Lanka']]].forEach(([s,a])=>a.forEach((n,i)=>{if(top.some(t=>pinSide(t)===s&&G[s==='W'?'pinW':'pinE'].indexOf(t)>>1===i))return;const y=G[s==='W'?'yW':'yE'][i],x=s==='W'?10:G.w-10;
    h+=`<circle class="dst" cx="${x}" cy="${y}" r="${2.2*k}"/><text class="pin" stroke-width="${3*k}" font-size="${12*k}" x="${x+(s==='W'?8:-8)*k}" y="${y+4*k}" text-anchor="${s==='W'?'start':'end'}">${s==='W'?'← ':''}${esc(destN(n))}${s==='E'?' →':''}</text>`}));
  const boxes=[];
  for(const n of top){const p=destXY(n);if(!p)continue;const s=pinSide(n),lab=(s==='W'?'← ':'')+destN(n)+(s==='E'?' →':''),w=lab.length*fs*.6;
    const c=s==='W'?[[8*k,4*k,'start']]:s==='E'?[[-8*k,4*k,'end']]:[[8*k,4*k,'start'],[-8*k,4*k,'end'],[0,-9*k,'middle'],[0,17*k,'middle']];
    const bx=q=>{const x=p[0]+q[0]-(q[2]==='end'?w:q[2]==='middle'?w/2:0);return[x,p[1]+q[1]-fs,x+w,p[1]+q[1]+3*k]};
    const q=c.find(q=>{const b=bx(q);return b[0]>0&&b[2]<G.w&&!boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1])})||c[0];boxes.push(bx(q));
    h+=`<circle class="glow" cx="${p[0]}" cy="${p[1]}" r="${8*k}"/><circle class="hot" cx="${p[0]}" cy="${p[1]}" r="${4*k}"/><text stroke-width="${3*k}" font-size="${fs}" x="${p[0]+q[0]}" y="${p[1]+q[1]}" text-anchor="${q[2]}">${esc(lab)}</text>`}
  $('map').innerHTML=h;dimMap()}
const active=()=>sel;
function dimMap(){$('map').querySelectorAll('.v').forEach(e=>e.classList.toggle('off',active()>=0&&+e.dataset.i!==active()))}
$('map').onclick=e=>{const i=e.target.dataset.i;if(i!=null)pick(+i,true)};

// ================= TERMINY I FALA =================
function status(t){const n=new Date(),a=new Date(t.from+'T00:00'),b=new Date(t.to+'T23:59:59');
  if(n>b)return tt('end');if(n>=a)return tt('now');return new Intl.RelativeTimeFormat(LOC).format(Math.round((a-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5),'day')}
$('terms').innerHTML=THEME.terms.map((t,i)=>`<button type="button" id="term${i}" aria-pressed="false" style="--c:${TC[i]};--d:${THEME.waveMs}ms"><span></span><span><b>${dm(t.from)} - ${dm(t.to)}</b><em>${status(t)}</em></span><span></span><small>${t.v.map(voivN).join(', ')}</small><i class="bar"></i></button>`).join('');
THEME.terms.forEach((t,i)=>$('term'+i).onclick=()=>pick(i,true));
function setWave(on){wave=on&&!still;$('wave').setAttribute('aria-pressed',String(wave));$('waveT').textContent=tt(wave?'pause':'wave');if(!wave)THEME.terms.forEach((t,j)=>$('term'+j).classList.remove('run'))}
$('wave').onclick=()=>{if(wave){setWave(false);pausedAt=performance.now()}else{setWave(true);waveAt=0}};
function pick(i,user){
  if(user){setWave(false);pausedAt=performance.now();sel=sel===i?-1:i;$('board').innerHTML='';fillBoard()}else sel=i;
  $('terms').classList.toggle('sel',sel>=0);THEME.terms.forEach((t,j)=>{const b=$('term'+j);b.setAttribute('aria-pressed',String(sel===j));b.classList.remove('run');if(!user&&j===sel){void b.offsetWidth;b.classList.add('run')}});
  dimMap();panels();lastRow=0}
const currentTop=()=>(sel>=0&&state.byTerm&&state.byTerm[sel+1]||state.top).slice(0,5);
const CITY_CTRY={};'Hurghada,Marsa Alam,Sharm el-Sheikh:Egipt;Antalya,Alanya,Bodrum:Turcja;Teneryfa,Gran Canaria,Fuerteventura,Majorka,Costa del Sol:Hiszpania;Kreta,Rodos,Korfu,Zakynthos:Grecja;Djerba,Monastir:Tunezja;Larnaka:Cypr;Złote Piaski:Bułgaria;Durres:Albania;Agadir:Maroko;Madera:Portugalia;Sal:Wyspy Zielonego Przylądka;Dubaj:ZEA;Salalah:Oman;Zanzibar:Tanzania;Punta Cana:Dominikana;Cancun:Meksyk;Varadero:Kuba;Phuket:Tajlandia'.split(';').forEach(g=>{const [a,c]=g.split(':');a.split(',').forEach(k=>CITY_CTRY[k]=c)});
function panels(){
  $('scope').textContent=sel<0?tt('all'):`${dm(THEME.terms[sel].from)} - ${dm(THEME.terms[sel].to)}`;
  $('top').innerHTML=currentTop().map((k,i)=>{const c=CITY_CTRY[k];return `<li><i>${i+1}</i><span>${esc(destN(k))}${c&&c!==k?` <small>${esc(ctryX(c))}</small>`:''}</span></li>`}).join('');
  $('flt').innerHTML=state.flt.slice(0,7).map(f=>`<li>${esc(fltN(f))}</li>`).join('');drawMap()}

// ================= DANE =================
const pickR=a=>a[Math.random()*a.length|0];
const MOCK={top:['Hurghada','Teneryfa','Dubaj','Zanzibar','Phuket'],byTerm:{1:['Hurghada','Zanzibar','Teneryfa','Dubaj','Punta Cana'],2:['Teneryfa','Dubaj','Hurghada','Phuket','Madera'],3:['Marsa Alam','Gran Canaria','Dubaj','Włochy','Zanzibar']},
  flt:['All inclusive','Dla rodzin z dziećmi','Hotel 4*','Last minute','Przy plaży','Aquapark','Dwa posiłki'],
  dest:['Hurghada','Marsa Alam','Sharm el-Sheikh','Teneryfa','Gran Canaria','Fuerteventura','Dubaj','Zanzibar','Phuket','Madera','Sal','Punta Cana','Włochy','Austria','Agadir','Malediwy','Sri Lanka','Antalya','Majorka','Kreta']};
function mockEvent(){const origin=pickR(Object.keys(THEME.airports)),t=THEME.terms[termOf(origin)],d=new Date(+new Date(t.from+'T12:00')+(Math.random()*14|0)*864e5);
  return{origin,destCity:pickR(MOCK.dest),dateFrom:`${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()}`}}
async function load(){
  if(!THEME.dataUrl){const n=new Date();state={today:Math.round((n.getHours()*60+n.getMinutes())*31/100)*100+1200,top:MOCK.top,byTerm:MOCK.byTerm,flt:MOCK.flt};queue=Array.from({length:90},mockEvent);panels();return}
  try{const j=await(await fetch(THEME.dataUrl,{cache:'no-store'})).json();state={today:j.searchesToday,top:j.top,byTerm:j.topByTerm||null,flt:j.flt};queue=j.sample.filter(inBreak);panels()}catch(e){}
}

// ================= TABLICA =================
const AZ='ABCDEFGHIJKLMNOPRSTUWZ0123456789';let lastRow=0;
function flap(el,txt){if(still){el.textContent=txt;return}let f=0;const iv=setInterval(()=>{f++;el.textContent=[...txt].map((c,i)=>c===' '||f>2+i?c:AZ[Math.random()*AZ.length|0]).join('');if(f>2+txt.length)clearInterval(iv)},45)}
function take(){for(let n=queue.length;n--;){const e=queue.shift();queue.push(e);if(sel<0||termOf(e.origin)===sel)return e}return null}
function addRow(e,quiet,t=new Date()){
  const li=document.createElement('li');li.className='row';const s=[0,1,2,3].map(()=>li.appendChild(document.createElement('span')));
  const k=e.destCity||e.destCountry,v=[`${pad(t.getHours())}:${pad(t.getMinutes())}:${pad(t.getSeconds())}`,e.origin,destN(k).toLocaleUpperCase(LOC),e.dateFrom.replace(/20(\d\d)$/,'$1')];
  const dot=s[1].appendChild(document.createElement('i'));dot.style.background=TC[termOf(e.origin)];
  const c=s[1].appendChild(document.createElement('span')),city=s[1].appendChild(document.createElement('small'));city.textContent=aptN(THEME.airports[e.origin][0]);
  [s[0],c,s[2],s[3]].forEach((el,i)=>quiet?el.textContent=v[i]:flap(el,v[i]));
  $('board').prepend(li);while($('board').children.length>5)$('board').lastChild.remove()}
function fillBoard(){for(let i=4;i>=0;i--){const e=take();if(e)addRow(e,true,new Date(Date.now()-(i+1)*2400))}}

// ================= ANIMACJE =================
// Trasy w kolorze terminu ferii. Jeden wyróżniony samolot naraz (czerwony), reszta to delikatne łuki.
const cv=$('fx'),g=cv.getContext('2d');let M=null;const arcs=[];let fly=null,flyNext=0,lastArc=0;
function measure(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;g.setTransform(d,0,0,d,0,0);
  const m=$('map').getScreenCTM();if(!m)return;M={f:p=>[m.a*p[0]+m.e-r.left,m.d*p[1]+m.f-r.top],k:m.a,W:r.width,H:r.height}}
function route(e){const a=G.a[e.origin],b=destXY(e.destCity||e.destCountry);if(!a||!b||!M)return null;const p=M.f(a),q=M.f(b),L=Math.hypot(q[0]-p[0],q[1]-p[1]);
  const dx=q[0]-p[0],dy=q[1]-p[1];   // łuk wygięty w lewo od kierunku lotu: trasy na zachód idą nad Afryką, nie pod kartą
  return{p,q,c:[(p[0]+q[0])/2+dy*.2,(p[1]+q[1])/2-dx*.2],col:TC[termOf(e.origin)],txt:e.origin+' → '+destN(e.destCity||e.destCountry)}}
const at=(o,t)=>{const u=1-t;return[u*u*o.p[0]+2*u*t*o.c[0]+t*t*o.q[0],u*u*o.p[1]+2*u*t*o.c[1]+t*t*o.q[1]]};
function plane(x,y,an,k){g.save();g.translate(x,y);g.rotate(an);g.scale(k,k);g.fillStyle='#F31C2A';g.strokeStyle='#fff';g.lineWidth=1.4;g.lineJoin='round';
  g.fill(PL);g.stroke(PL);g.restore()}
const PL=new Path2D('M15 0Q13-2.6 8-2.6L3-2.6L-4-13L-7.5-13L-4-2.4L-10-2L-13-6L-15.5-6L-14 0L-15.5 6L-13 6L-10 2L-4 2.4L-7.5 13L-4 13L3 2.6L8 2.6Q13 2.6 15 0Z');
const flakes=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:.8+Math.random()*1.8,v:.018+Math.random()*.03,s:Math.random()*6}));
function draw(now,dt){
  g.clearRect(0,0,M.W,M.H);
  g.fillStyle='#fff';for(const f of flakes){f.y+=f.v*dt/1000;if(f.y>1)f.y=0;g.globalAlpha=.35*(1-f.y*.6);g.beginPath();g.arc((f.x+Math.sin(now/2600+f.s)*.01)*M.W,f.y*M.H,f.r,0,7);g.fill()}
  // lotniska aktywnego terminu pulsują
  for(const c in THEME.airports){const t=termOf(c);if(!G.a[c])continue;const [x,y]=M.f(G.a[c]),on=active()<0||t===active();
    g.globalAlpha=on?1:.25;g.fillStyle='#fff';g.beginPath();g.arc(x,y,2.2,0,7);g.fill();
    if(on&&active()>=0){const q=(now/1400+x*.01)%1;g.globalAlpha=1-q;g.strokeStyle=TC[t];g.lineWidth=1.4;g.beginPath();g.arc(x,y,3+q*12,0,7);g.stroke()}}
  // delikatne łuki
  for(let i=arcs.length;i--;){const o=arcs[i],T=(now-o.t)/1800;if(T>=1){arcs.splice(i,1);continue}
    const a=Math.max(0,T-.45),b=Math.min(1,T*1.4);g.globalAlpha=.75*(1-T);g.strokeStyle=o.col;g.lineWidth=1.3;g.beginPath();for(let j=0;j<=18;j++){const [x,y]=at(o,a+(b-a)*j/18);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
    if(T>.55){const r=(T-.55)/.45;g.globalAlpha=(1-r)*.9;g.strokeStyle='#FFC93C';g.lineWidth=1.2;g.beginPath();g.arc(o.q[0],o.q[1],3+r*12,0,7);g.stroke()}}
  // wyróżniony lot
  if(fly){const o=fly,D=3400,T=now-o.t,p=Math.min(1,T/D),e=p*p*(3-2*p),out=T>D+900?Math.max(0,1-(T-D-900)/500):1;
    if(T>D+1400){fly=null;flyNext=now+600}else{
      g.globalAlpha=out;g.strokeStyle='#F31C2A';g.lineWidth=2.2;g.lineCap='round';g.beginPath();for(let j=0;j<=40;j++){const [x,y]=at(o,e*j/40);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
      g.fillStyle='#F31C2A';g.beginPath();g.arc(o.p[0],o.p[1],3.6,0,7);g.fill();
      if(p>.55){g.globalAlpha=Math.min(1,(p-.55)*6)*out;g.font='600 13px Poppins, Montserrat, Arial';const w=g.measureText(o.txt).width+20;let x=Math.max(6,Math.min(M.W-w-6,o.q[0]+12));const y=Math.max(6,o.q[1]-36);
        g.fillStyle='rgba(35,31,32,.94)';g.strokeStyle='rgba(243,28,42,.9)';g.lineWidth=1;g.beginPath();g.roundRect?g.roundRect(x,y,w,26,8):g.rect(x,y,w,26);g.fill();g.stroke();g.fillStyle='#fff';g.textBaseline='middle';g.fillText(o.txt,x+10,y+14)}
      if(p<1){g.globalAlpha=out;const [x,y]=at(o,e),[u,v]=at(o,Math.min(1,e+.01)),[a,b]=at(o,Math.max(0,e-.01));plane(x,y,Math.atan2(v-b,u-a),M.W<600?.6:.85)}}}
  g.globalAlpha=1}
let prev=0;
function frame(now){const dt=Math.min(60,now-prev);prev=now;
  if(M&&!document.hidden){
    if(!wave&&pausedAt&&now-pausedAt>THEME.waveResumeMs){pausedAt=0;setWave(true);waveAt=0}
    if(wave&&now-waveAt>THEME.waveMs){waveAt=now;pick((sel+1)%THEME.terms.length,false)}
    if(now-lastArc>420){lastArc=now;const e=take();const o=e&&route(e);if(o){o.t=now;arcs.push(o)}}
    if(now-lastRow>2400){lastRow=now;const e=take();if(e){addRow(e);if(!fly&&now>flyNext){const o=route(e);if(o){o.t=now;fly=o}}}}
    draw(now,dt);shown+=(state.today-shown)*Math.min(1,dt/500);$('n').textContent=NF.format(Math.round(shown))}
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
setWave(wave);waveAt=performance.now()-THEME.waveMs+1500;
load().then(()=>{fillBoard();measure();drawMap();
  if(still){setInterval(()=>{const e=take();if(e)addRow(e,true)},4000);$('n').textContent=NF.format(state.today)}else requestAnimationFrame(frame)});
if(THEME.dataUrl)setInterval(load,THEME.pollMs);else setInterval(()=>{state.today+=100},9000);
let rz=0;const onRz=()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{measure();drawMap();arcs.length=0;fly=null})};
addEventListener('resize',onRz);new ResizeObserver(onRz).observe($('mapwrap'));if(document.fonts)document.fonts.ready.then(onRz);
})();
