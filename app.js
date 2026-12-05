(()=>{
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});
const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
if(app||localStorage.getItem("tg_nobanner"))return;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let prompt=null;
const st=document.createElement("style");
st.textContent=`.tgb{position:fixed;left:12px;right:12px;bottom:12px;z-index:99;max-width:520px;margin:0 auto;background:#1c1016;color:#fff;border-radius:16px;padding:14px 16px;display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:12px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.35);font:15px/1.4 Figtree,system-ui,sans-serif}
.tgb img{width:48px;height:48px;border-radius:11px}.tgb b{display:block;font-size:16px}.tgb p{margin:2px 0 0;color:#e8d6df}
.tgb .x{background:none;border:0;color:#fff;font-size:22px;min-height:44px;min-width:44px;cursor:pointer}
.tgb .ok{grid-column:2/-1;justify-self:start;background:#d6006f;color:#fff;border:0;border-radius:10px;font:inherit;font-weight:800;min-height:44px;padding:0 18px;cursor:pointer}`;
document.head.appendChild(st);
const show=()=>{
  if(document.querySelector(".tgb"))return;
  const b=document.createElement("div");b.className="tgb";b.setAttribute("role","dialog");b.setAttribute("aria-label","Installa Travel Guido");
  const testo=ios?'Tocca <b style="display:inline">Condividi</b> <span aria-hidden="true">⎙</span> in basso e poi <b style="display:inline">Aggiungi alla schermata Home</b>.':(prompt?"Mettila sulla schermata Home: si apre come un'app.":'Apri il menu <b style="display:inline">⋮</b> e scegli <b style="display:inline">Aggiungi a schermata Home</b>.');
  b.innerHTML=`<img src="/icone/icon-192.png" alt=""><div><b>Installa Travel Guido</b><p>${testo}</p></div><button class="x" type="button" aria-label="Chiudi">×</button>${prompt?'<button class="ok" type="button">Installa</button>':""}`;
  document.body.appendChild(b);
  b.querySelector(".x").onclick=()=>{localStorage.setItem("tg_nobanner","1");b.remove()};
  const ok=b.querySelector(".ok");
  if(ok)ok.onclick=async()=>{prompt.prompt();await prompt.userChoice;prompt=null;b.remove()};
};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;document.querySelector(".tgb")?.remove();show()});
setTimeout(show,2500);
})();
