{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {SVET,DOMA,MIX,KRAJI,NARAVA,ZABAVA}=ODMEREK;
const NAJVEC=5,VRH=1.18,KLJUC='odmerek:v1',PRVI=Date.UTC(2026,11,22);
const BARVE=['#ffd23f','#ff9466','#7fe3cf','#ff9ecb','#c9bcff'];

/* ---------- dan in uganke ---------- */
const {danes,zamenjava,zapis}=odmerekDan;
const stDne=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round((Date.UTC(y,m-1,d)-PRVI)/864e5)};
const nakljucno=seme=>{let a=seme>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const mod=(a,n)=>(a%n+n)%n;

/* Cilj je vsota štirih znanih odgovorov, zato polna čaša vedno obstaja. */
function casa(sk,rnd){
  const znani=sk.s.filter(x=>x.znan&&x.v>0);
  for(let i=0;;i++){
    const p=[...znani],r=[];
    while(r.length<4)r.push(p.splice(Math.floor(rnd()*p.length),1)[0]);
    const cilj=r.reduce((a,x)=>a+x.v,0),max=Math.max(...r.map(x=>x.v));
    if(i>300||(cilj>=(sk.min||0)&&max<cilj*.8))return {sk,cilj,resitev:r};
  }
}
const NOVO='2026-12-24';
function dnevne(dan){
  const z=zamenjava(dan),r=nakljucno(stDne(dan)*7919+104729+z*65537),n=stDne(dan)+z*8;
  /* od 24. 12. 2026 novi razpored: geografija (vsak tretji dan KRAJI), narava, zabava */
  if(dan>=NOVO){
    const k=stDne(dan)-stDne(NOVO)+z*11,t=Math.floor(k/3),o=mod(k,3),
      geo=o===0?KRAJI[mod(t,KRAJI.length)]:SVET[mod(2*t+o+1,SVET.length)];
    return [geo,NARAVA[mod(k,NARAVA.length)],ZABAVA[mod(k,ZABAVA.length)]].map(s=>casa(s,r));
  }
  return [SVET[mod(n,SVET.length)],DOMA[mod(n,DOMA.length)],MIX[mod(n,MIX.length)]].map(s=>casa(s,r));
}
/* Vaja: po ena skupina iz geografije, narave in zabave, brez današnjih skupin in brez tistih iz zadnje vaje. */
function vaja(){
  const r=Math.random,nedavne=new Set([...dnevne(danes()).map(c=>c.sk.id),...(shramba.vaja||[])]),izbrane=[];
  const iz=a=>{
    const b=a.filter(s=>!nedavne.has(s.id)&&!izbrane.some(x=>x.ime===s.ime));
    izbrane.push(b[Math.floor(r()*b.length)]);
  };
  iz(r()<.35?KRAJI:SVET);iz(NARAVA);iz(ZABAVA);
  shramba.vaja=izbrane.map(s=>s.id);shrani();
  return izbrane.map(s=>casa(s,r));
}

/* ---------- prepoznavanje odgovorov ---------- */
const male=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const gole=s=>male(s).replace(/đ/g,'d').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const imena=x=>[x.ime,...x.tudi];
const VSE=new Set([...SVET,...KRAJI,...NARAVA,...ZABAVA].flatMap(k=>k.s.flatMap(imena).map(gole)));
function razdalja(a,b){
  const d=Array.from({length:a.length+1},(_,i)=>[i]);
  for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
    const c=a[i-1]===b[j-1]?0:1;
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
  }
  return d[a.length][b.length];
}
function najdi(sk,vnos){
  const m=male(vnos),g=gole(vnos);
  const x=sk.s.find(x=>imena(x).some(n=>male(n)===m))||sk.s.find(x=>imena(x).some(n=>gole(n)===g));
  if(x)return {x};
  if(VSE.has(g))return {tuj:true};
  const meja=g.length<4?0:g.length<9?1:2;
  let naj=meja+1,kdo=[];
  for(const y of sk.s){
    const r=Math.min(...imena(y).map(n=>razdalja(g,gole(n))));
    if(r<naj){naj=r;kdo=[y]}else if(r===naj&&r<=meja)kdo.push(y);
  }
  return kdo.length===1?{blizu:kdo[0]}:{};
}

/* ---------- shranjevanje ---------- */
let shramba={dnevi:{}};
try{const s=JSON.parse(localStorage.getItem(KLJUC));if(s&&s.dnevi)shramba=s}catch{}
const shrani=()=>{try{localStorage.setItem(KLJUC,JSON.stringify(shramba))}catch{}};

/* ---------- stanje igre ---------- */
let igra;
const vsota=i=>igra.odg[i].reduce((a,x)=>a+x.v,0);
/* odmik od črte v celih odstotkih, navzgor ali navzdol; točke so 100 minus odmik */
const odmik=i=>Math.ceil(100*Math.abs(vsota(i)-igra.case[i].cilj)/igra.case[i].cilj);
const tocke=i=>Math.max(0,100-odmik(i));
const stran=i=>odmik(i)?`${odmik(i)} % ${prelito(i)?'čez črto':'pod črto'}`:'točno do črte';
const prelito=i=>vsota(i)>igra.case[i].cilj;
const st=(v,sk)=>(v/10**sk.dec).toLocaleString('sl-SI',{minimumFractionDigits:sk.dec,maximumFractionDigits:sk.dec});
const zEnoto=(v,sk)=>st(v,sk)+(sk.kratko?' '+sk.kratko:'');

function zacni(dnevna){
  const dan=danes();
  igra={dnevna,dan,case:dnevna?dnevne(dan):vaja(),odg:[[],[],[]],konec:[false,false,false],i:0,konecIgre:false};
  const s=dnevna&&zapis(shramba,dan);
  if(s){
    igra.odg=igra.case.map((c,i)=>(s.odg?.[i]||[]).map(ime=>c.sk.s.find(x=>x.ime===ime)).filter(Boolean));
    igra.konec=igra.konec.map((_,i)=>!!s.konec?.[i]);
    const k=igra.konec.indexOf(false);
    if(k<0){igra.i=2;igra.konecIgre=true}else igra.i=k;
  }
  narisi();
}
function zapisi(){
  if(!igra.dnevna)return;
  const vse=igra.konec.every(Boolean);
  shramba.dnevi[igra.dan]={odg:igra.odg.map(a=>a.map(x=>x.ime)),konec:igra.konec,tocke:vse?[0,1,2].reduce((a,i)=>a+tocke(i),0):null,z:zamenjava(igra.dan)};
  shrani();
}

/* ---------- risanje ---------- */
function steklo(i,nov,oznake){
  const c=igra.case[i],o=igra.odg[i],vrh=c.cilj*VRH,crez=prelito(i);
  const plasti=o.map((x,k)=>{const h=x.v/vrh*100;return `<i class="${nov&&k===o.length-1?'new':''}" style="height:${h.toFixed(2)}%;background:${BARVE[k]}">${oznake&&h>7?`<span>${esc(x.ime)}</span><span>${st(x.v,c.sk)}</span>`:''}</i>`}).join('');
  const b=BARVE[Math.max(0,o.length-1)];
  const kaplje=crez?[[-3.5,46],[98,62]].map(([l,h])=>`<div class="drip" style="left:${l}%;height:${h}%;background:${b}"></div>`).join(''):'';
  /* ob prelitju plast zapolni čašo do roba */
  return `<div class="glass" role="img" aria-label="V čaši je ${zEnoto(vsota(i),c.sk)}, cilj je ${zEnoto(c.cilj,c.sk)}"><div class="liq"${crez?` style="background:${b}"`:''}>${plasti}</div><div class="mark" style="bottom:${100/VRH}%">${oznake?`<b>${st(c.cilj,c.sk)}</b>`:''}</div>${kaplje}</div>`;
}
function narisi(nov){
  const i=igra.i,c=igra.case[i],o=igra.odg[i],sk=c.sk;
  $('steps').innerHTML=igra.case.map((_,k)=>`<li class="${k===i&&!igra.konecIgre?'on':igra.konec[k]?'ok':''}">Čaša ${k+1}${igra.konec[k]?': '+tocke(k):''}</li>`).join('');
  $('play').hidden=igra.konecIgre;$('end').hidden=!igra.konecIgre;
  statistika();
  const d=danes();globalThis.odmerekLestvica?.(d,zapis(shramba,d)?.tocke??null);
  if(igra.konecIgre)return konec();
  $('cat').textContent=sk.ime;
  $('goal').innerHTML=`${st(c.cilj,sk)}${sk.enota?` <small>${esc(sk.enota)}</small>`:''}`;
  $('meta').textContent=`${/^(naslovi|zmage|zlate|vse) /.test(sk.kaj)?'Štejejo':'Šteje'} ${sk.kaj}. ${sk.primer}${sk.odprt?` Na seznamu: ${sk.s.length} ${sk.odprt}.`:''}`;
  $('vessel').className='vessel'+(prelito(i)?' over':'');
  $('vessel').innerHTML=steklo(i,nov,true)+`<p class="sum"><span>V čaši: ${zEnoto(vsota(i),sk)}</span><span>${prelito(i)?'Čez: '+zEnoto(vsota(i)-c.cilj,sk):'Do črte: '+zEnoto(c.cilj-vsota(i),sk)}</span></p>
    <ul class="list">${o.map((x,k)=>`<li style="--c:${BARVE[k]}"><span>${esc(x.ime)}</span><b>${zEnoto(x.v,sk)}</b></li>`).join('')}</ul>`;
  $('ask').hidden=igra.konec[i];$('res').hidden=!igra.konec[i];
  const n=NAJVEC-o.length;
  $('left').textContent=n===1?'Še 1 odgovor':n===2?'Še 2 odgovora':n<5?`Še ${n} odgovori`:'5 odgovorov';
  $('stop').disabled=!o.length;
  if(!o.length&&!$('msg').textContent)sporoci('Približaj se črti s petimi odgovori, pod ali čez.');
  if(igra.konec[i]){
    const t=tocke(i);
    $('res').innerHTML=`<div class="n">${odmik(i)?odmik(i)+' % '+(prelito(i)?'čez':'premalo'):'Točno!'}</div>
      <p>${prelito(i)?`Čez črto za ${zEnoto(vsota(i)-c.cilj,sk).replace(/\.$/,'')}.`:t===100?'Natančneje ne gre.':`Pod črto za ${zEnoto(c.cilj-vsota(i),sk).replace(/\.$/,'')}.`} Točke: ${t} od 100. Polna bi bila na primer takole: ${c.resitev.map(x=>`${esc(x.ime)} (${st(x.v,sk)})`).join(', ')}.</p>
      <button type="button" id="next">${i<2?'Naslednja čaša':'Pokaži rezultat'}</button>`;
    $('next').onclick=()=>{
      if(i<2){igra.i++;$('inp').value='';sporoci('');narisi();$('inp').focus({preventScroll:true});scrollTo(0,0)}
      else{igra.konecIgre=true;narisi();scrollTo(0,0);$('endh').focus({preventScroll:true})}
    };
  }
}
const skupaj=()=>[0,1,2].reduce((a,i)=>a+tocke(i),0);
function konec(){
  const t=skupaj();
  $('endh').textContent=igra.dnevna?`Današnji odmerek, št. ${stDne(igra.dan)+1}`:'Vaja';
  $('total').innerHTML=`${t}<small>od 300 točk</small>`;
  $('trio').innerHTML=igra.case.map((c,i)=>`<div class="${prelito(i)?'over':''}">${steklo(i,false,false)}<p><b>${tocke(i)}</b>${stran(i)}<br>${esc(c.sk.ime)}</p></div>`).join('');
  $('share').hidden=!igra.dnevna;
  $('again').textContent=igra.dnevna?'Vadi s tremi novimi':'Še tri nove za vajo';
  $('smsg').textContent=igra.dnevna?'Nove čaše pridejo zjutraj ob 7.50.':'Vaja ne šteje za lestvico in statistiko.';
}
function statistika(){
  const d=Object.entries(shramba.dnevi).filter(([,x])=>typeof x.tocke==='number').map(([k,x])=>[stDne(k),x.tocke]).sort((a,b)=>b[0]-a[0]);
  let niz=0;const n=stDne(danes());
  if(d.length&&n-d[0][0]<=1)while(d[niz]&&d[niz][0]===d[0][0]-niz)niz++;
  const pov=d.length?Math.round(d.reduce((a,x)=>a+x[1],0)/d.length):'–';
  $('stats').innerHTML=[['Odigranih dni',d.length],['Dni zapored',niz],['Povprečje',pov],['Najboljši dan',d.length?Math.max(...d.map(x=>x[1])):'–']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
}

/* ---------- dejanja ---------- */
function sporoci(t,zavrni){
  $('msg').textContent=t;
  if(zavrni){const f=$('form');f.classList.remove('no');void f.offsetWidth;f.classList.add('no')}
}
function zakljuci(nov){
  igra.konec[igra.i]=true;zapisi();sporoci('');narisi(nov);
  $('res').focus({preventScroll:true});
}
$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const i=igra.i,vnos=$('inp').value.trim();
  if(!vnos||igra.konec[i])return;
  const {x,tuj,blizu}=najdi(igra.case[i].sk,vnos);
  if(blizu){$('inp').value=blizu.ime;return sporoci(`Najbližje je ${blizu.ime}. Če drži, še enkrat pritisni Dodaj.`)}
  if(!x)return sporoci(tuj?`${vnos} ne spada v to skupino. Odgovor ne šteje.`:`Tega odgovora ni na seznamu: ${vnos}. Ne šteje.`,true);
  if(igra.odg[i].includes(x))return sporoci(`${x.ime} je že v čaši.`,true);
  igra.odg[i].push(x);$('inp').value='';
  if(vsota(i)>=igra.case[i].cilj||igra.odg[i].length===NAJVEC)return zakljuci(true);
  zapisi();sporoci(`${x.ime}: ${zEnoto(x.v,igra.case[i].sk)}`);narisi(true);$('inp').focus();
});
$('stop').addEventListener('click',()=>zakljuci());
$('again').addEventListener('click',()=>{sporoci('');$('inp').value='';zacni(false);scrollTo(0,0)});
$('share').addEventListener('click',async()=>{
  const vrsta=i=>'🟨'.repeat(Math.round(tocke(i)/20))+'⬜'.repeat(5-Math.round(tocke(i)/20))+' '+tocke(i)+(tocke(i)===100?' 🎯':prelito(i)?' 💦':'');
  const text=`Odmerek št. ${stDne(igra.dan)+1}: ${skupaj()} od 300\n${[0,1,2].map(vrsta).join('\n')}\nhttp://dnevnadoza.site/odmerek`;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
    try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
  }
  try{
    if(navigator.clipboard)await navigator.clipboard.writeText(text);
    else{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw 0}
    $('smsg').textContent='Rezultat je kopiran.';
  }catch{$('smsg').textContent='Kopiranje ni uspelo.'}
});
/* stran, odprta čez jutranjo menjavo, dobi nove čaše */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&igra.dnevna&&igra.dan!==danes())zacni(true)});
zacni(true);
}
