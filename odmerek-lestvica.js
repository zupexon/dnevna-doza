/* Dnevna lestvica igre Odmerek v Cloud Firestore. Pravila dostopa so v firestore.rules.
   PROJEKT je ID projekta Firebase (ni skrivnost). Dokler je prazen, je lestvica skrita. */
{
const PROJEKT='odmerek';
const NASLOV=globalThis.ODMEREK_BAZA||'https://firestore.googleapis.com';
const $=id=>document.getElementById(id);
const pot=`${NASLOV}/v1/projects/${PROJEKT||globalThis.ODMEREK_PROJEKT}/databases/(default)/documents/lestvica/`;
const vklop=!!(PROJEKT||globalThis.ODMEREK_PROJEKT);
const KLJUC='odmerek:igralec';

let jaz={};
try{jaz=JSON.parse(localStorage.getItem(KLJUC))||{}}catch{}
if(!/^[a-f0-9]{32}$/.test(jaz.id)){
  jaz={id:[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join(''),ime:'',oddano:0};
}
const shrani=()=>{try{localStorage.setItem(KLJUC,JSON.stringify(jaz))}catch{}};
const stDneva=k=>{const [y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};

let dan=0,tocke=null,zaporedje=0,zam=0;
/* Po zamenjavi čaš sredi dneva se ID začne z njeno številko: igralec se lahko vpiše znova,
   vpisi za prejšnje čaše tistega dne pa se ne kažejo več. */
const predpona=()=>zam?String(zam).padStart(4,'0'):'';
const mojId=()=>predpona()+jaz.id.slice(predpona().length);
const oznakaDne=()=>dan+zam/10;
const sporoci=t=>{$('lmsg').textContent=t};

async function nalozi(){
  const moj=++zaporedje;
  try{
    const r=await fetch(pot+dan+':runQuery',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'rezultati'}],orderBy:[{field:{fieldPath:'tocke'},direction:'DESCENDING'}],limit:zam?200:20}})});
    if(!r.ok)throw r.status;
    const v=(await r.json()).filter(x=>x.document).map(({document:d})=>({id:d.name.split('/').pop(),ime:d.fields.ime.stringValue,t:+d.fields.tocke.integerValue,cas:d.createTime})).filter(x=>x.id.startsWith(predpona())).slice(0,20);
    if(moj!==zaporedje)return;
    v.sort((a,b)=>b.t-a.t||a.cas.localeCompare(b.cas));
    $('lseznam').replaceChildren(...v.map((x,i)=>{
      const li=document.createElement('li');
      /* enako število točk pomeni enako mesto */
      const mesto=v.findIndex(y=>y.t===x.t)+1;
      for(const [oznaka,b] of [['b',mesto+'.'],['span',x.ime+(x.id===mojId()?' (ti)':'')],['b',x.t]]){const e=document.createElement(oznaka);e.textContent=b;li.append(e)}
      if(x.id===mojId())li.className='jaz';
      return li;
    }));
    $('lprazno').hidden=v.length>0;$('lprazno').textContent='Danes še ni nihče vpisan. Bodi prvo ime na lestvici.';
  }catch{
    if(moj!==zaporedje)return;
    $('lprazno').hidden=false;$('lprazno').textContent='Lestvice trenutno ni mogoče naložiti.';
  }
}
$('lform').addEventListener('submit',async e=>{
  e.preventDefault();
  const ime=$('lime').value.replace(/\s+/g,' ').trim();
  if(!ime)return sporoci('Najprej vpiši ime.');
  if(tocke===null)return;
  const oddanDan=dan,oznaka=oznakaDne();
  $('lgumb').disabled=true;sporoci('Pošiljam …');
  try{
    const r=await fetch(`${pot}${oddanDan}/rezultati?documentId=${mojId()}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{ime:{stringValue:ime},tocke:{integerValue:String(tocke)}}})});
    if(!r.ok&&r.status!==409)throw r.status;
    jaz.ime=ime;jaz.oddano=oznaka;shrani();
    sporoci(r.ok?'Tvoj rezultat je na lestvici.':'Današnji rezultat je že na lestvici.');
    $('lform').hidden=true;nalozi();
  }catch{sporoci('Rezultata ni bilo mogoče poslati. Poskusi še enkrat.')}
  $('lgumb').disabled=false;
});

/* odmerek.js pokliče ob vsakem izrisu: kljuc je današnji datum, t so točke ali null, če dan še ni končan */
globalThis.odmerekLestvica=(kljuc,t)=>{
  if(!vklop)return;
  const nov=stDneva(kljuc);
  if(nov===dan&&t===tocke)return;
  const drugDan=nov!==dan;
  dan=nov;tocke=t;zam=odmerekDan.zamenjava(kljuc);
  $('lestvica').hidden=false;
  $('lform').hidden=t===null||jaz.oddano===oznakaDne();
  $('lnamig').hidden=t!==null;
  if(!$('lime').value)$('lime').value=jaz.ime||'';
  if(drugDan){sporoci('');$('lseznam').replaceChildren();}
  nalozi();
};
}
