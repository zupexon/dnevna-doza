/* Dan igre Odmerek. Uporabljata ga igra in naslovnica.
   Nove čaše pridejo ob 7.50 po slovenskem času, ko je objavljena tudi nova številka. */
{
const MENJAVA=7*60+50;
/* Dnevi, ko so bile čaše med dnevom zamenjane: datum in številka zamenjave. */
const ZAMENJAVE={'2026-12-23':1};
const ura=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Ljubljana',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const danes=()=>{
  const d=Object.fromEntries(ura.formatToParts(new Date()).map(p=>[p.type,p.value]));
  const pred=+d.hour*60+ +d.minute<MENJAVA?1:0;
  return new Date(Date.UTC(+d.year,d.month-1,d.day-pred)).toISOString().slice(0,10);
};
const zamenjava=dan=>ZAMENJAVE[dan]||0;
/* shranjen dan velja le za čaše, s katerimi je bil odigran */
const zapis=(shramba,dan)=>{const s=shramba?.dnevi?.[dan];return s&&(s.z||0)===zamenjava(dan)?s:null};
globalThis.odmerekDan={danes,zamenjava,zapis};
}
