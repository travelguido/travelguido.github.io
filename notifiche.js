(()=>{
const KEY="BKCYHioRTQGIz7YV5TTMw2Ih8qcpRVN8s--cHbfwlnxnyiWOnQkL5fjmyHHSJpYbHkCJxWp3TdTjbhp_XEeTaxU";
const box=document.getElementById("notif");if(!box)return;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const ok="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const say=(t,btn)=>{box.innerHTML=`<p>${t}</p>`+(btn?`<button type="button" class="nbtn">${btn}</button>`:"");const b=box.querySelector(".nbtn");if(b)b.onclick=attiva};
const b64=s=>{const p="=".repeat((4-s.length%4)%4);const r=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
const id=()=>{let x=localStorage.getItem("tg_me");if(!x){x=Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem("tg_me",x)}return x};
const salva=async sub=>{
  for(let k=0;k<3;k++){
    try{
      const r=await fetch("https://ntfy.sh/tg-isc-8f3k2q9x",{method:"POST",body:JSON.stringify({id:id(),sub:sub.toJSON()})});
      if(r.ok){localStorage.setItem("tg_saved",sub.endpoint);return true}
    }catch(_){}
    await new Promise(o=>setTimeout(o,1500));
  }
  return false;
};
async function attiva(){
  try{
    const perm=await Notification.requestPermission();
    if(perm!=="granted"){say("Le notifiche sono bloccate. Si riattivano dalle impostazioni del telefono, alla voce Travel Guido.");return}
    say("Un attimo…");
    const reg=await navigator.serviceWorker.ready;
    let sub=await reg.pushManager.getSubscription();
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(KEY)});
    if(await salva(sub)){localStorage.setItem("tg_push","1");say("Notifiche attive ✓ Riceverai gli avvisi del gruppo su questo telefono.")}
    else say("Non sono riuscito a salvare l'iscrizione, riprova tra poco.","Riprova");
  }catch(e){say("Non sono riuscito ad attivare le notifiche, riprova tra poco.","Riprova")}
}
if(!ok&&!(ios&&!app)){say("Questo browser non supporta le notifiche.");return}
if(ios&&!app){say("Per ricevere gli avvisi su iPhone aggiungi prima Travel Guido alla schermata Home (Condividi → Aggiungi alla schermata Home), poi aprila dall'icona e torna qui.");return}
if(Notification.permission==="granted"&&localStorage.getItem("tg_push")){
  navigator.serviceWorker.ready.then(r=>r.pushManager.getSubscription()).then(s=>{if(s){say("Notifiche attive ✓");if(localStorage.getItem("tg_saved")!==s.endpoint)salva(s).catch(()=>{})}else say("Ricevi gli avvisi del gruppo, come l'orario di ritrovo.","Attiva le notifiche")});
  return;
}
say("Ricevi gli avvisi del gruppo, come l'orario di ritrovo.","Attiva le notifiche");
})();
