(()=>{
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{});
const q=new URLSearchParams(location.search);
if(q.get("app")==="1"){sessionStorage.setItem("tg_app","1");localStorage.setItem("tg_nobanner","1");history.replaceState(null,"",location.pathname+location.hash)}
const app=["standalone","fullscreen","minimal-ui","window-controls-overlay"].some(m=>matchMedia(`(display-mode: ${m})`).matches)||navigator.standalone===true||document.referrer.startsWith("android-app://")||sessionStorage.getItem("tg_app")==="1";
if(app){localStorage.setItem("tg_nobanner","1");return}
if(localStorage.getItem("tg_nobanner"))return;
addEventListener("appinstalled",()=>{localStorage.setItem("tg_nobanner","1");document.querySelector(".tgb")?.remove()});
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
  localStorage.setItem("tg_nobanner","1");
  b.querySelector(".x").onclick=()=>{localStorage.setItem("tg_nobanner","1");b.remove()};
  const ok=b.querySelector(".ok");
  if(ok)ok.onclick=async()=>{prompt.prompt();await prompt.userChoice;prompt=null;b.remove()};
};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;document.querySelector(".tgb")?.remove();show()});
setTimeout(show,2500);
})();
