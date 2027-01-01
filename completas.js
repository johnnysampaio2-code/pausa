/* Completas — Pausa do Johnny. Mostra a Oração da Noite (Completas) do Livro de Oração Comum da
   IEAB (LOC 2015), texto sem alterações (completas-dados.js, licença CC BY-NC-ND 4.0).
   Tela escura para a noite, letra ajustável. Sem texto próprio além de títulos e da fonte. */
(function(){
const LS="pz-completas";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>localStorage.setItem(LS,JSON.stringify(o));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CSS=`.cp{position:fixed;inset:0;z-index:10002;background:#12161e;color:#e6dfd0;overflow-y:auto;-webkit-overflow-scrolling:touch}
.cp *{box-sizing:border-box}.cp.claro{background:#f3ead9;color:#2a2320}
.cp>div{max-width:620px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 20px calc(60px + env(safe-area-inset-bottom));font-family:var(--f-display,Georgia,serif)}
.cp .cp-top{display:flex;gap:8px;align-items:center;justify-content:space-between;position:sticky;top:0;background:inherit;padding:8px 0;z-index:2}
.cp .cp-top button{background:none;border:1px solid #4a5263;color:inherit;border-radius:16px;padding:6px 10px;font:700 12px var(--f-mono,monospace);cursor:pointer}
.cp.claro .cp-top button{border-color:#b8a98f}.cp .cp-x{color:#e0a27f!important;border:0!important}.cp.claro .cp-x{color:#b4552f!important}
.cp .cp-t{font-size:30px;font-weight:700;text-align:center;margin:18px 0 6px;line-height:1.2}
.cp .cp-h{font-size:1.25em;margin:1.6em 0 .4em;color:#e0a27f}.cp.claro .cp-h{color:#b4552f}
.cp .cp-s{font-size:.9em;margin:-.2em 0 .5em;opacity:.8}
.cp .cp-r{font-style:italic;font-size:.82em;opacity:.7;margin:.8em 0;line-height:1.45;text-align:right}
.cp .cp-sil{font-style:italic;font-size:.82em;opacity:.6;text-align:right;margin:.6em 0}
.cp .cp-l{margin:0;line-height:1.55}.cp .cp-l.b{font-weight:700}.cp .cp-l.i{padding-left:1.6em}
.cp .cp-sec{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;opacity:.7;margin-top:10px}
.cp details{margin:8px 0;border:1px solid #333b4a;border-radius:10px;padding:8px 12px}.cp.claro details{border-color:#cdbf9f}
.cp summary{font:700 12px var(--f-mono,monospace);cursor:pointer;opacity:.85}
.cp .cp-f{font:12px/1.5 var(--f-mono,monospace);opacity:.65;margin-top:28px;border-top:1px dashed #4a5263;padding-top:10px}
.cp .cp-leg{font:12px/1.5 var(--f-mono,monospace);opacity:.7;margin:4px 0 0}`;
function html(){
 const D=window.completasDados||[];let intro="",corpo="",emIntro=true;
 D.forEach(([k,t,ind])=>{
  if(k==="t"){emIntro=false;corpo+=`<div class="cp-t">${esc(t)}</div>`;return}
  let h;
  if(k==="sec")h=`<div class="cp-sec">${esc(t)}</div>`;
  else if(k==="h")h=`<div class="cp-h">${esc(t)}</div>`;
  else if(k==="s")h=`<div class="cp-s">${esc(t)}</div>`;
  else if(k==="r")h=`<p class="cp-r">${esc(t)}</p>`;
  else if(k==="sil")h=`<p class="cp-sil">${esc(t)}</p>`;
  else h=`<p class="cp-l${k==="b"?" b":""}${ind?" i":""}">${esc(t)}</p>`;
  if(emIntro)intro+=h;else corpo+=h;
 });
 return{intro,corpo};
}
function abrir(){
 if(!document.getElementById("cp-css")){const s=document.createElement("style");s.id="cp-css";s.textContent=CSS;document.head.appendChild(s)}
 const o=ld(),tam=o.tam||19;
 const m=document.createElement("div");m.className="cp"+(o.claro?" claro":"");
 const {intro,corpo}=html();
 m.innerHTML=`<div style="font-size:${tam}px"><div class="cp-top"><button class="cp-x" data-x>FECHAR ✕</button><span><button data-t="-">A−</button> <button data-t="+">A+</button> <button data-c>${o.claro?"Escuro":"Claro"}</button></span></div>
 <p class="cp-leg">Livro de Oração Comum · IEAB 2015 · em negrito, as respostas.</p>
 <details><summary>Sobre as Completas (notas do livro, p. 134)</summary>${intro}</details>
 ${corpo}
 <p class="cp-f">Fonte: Livro de Oração Comum da Igreja Episcopal Anglicana do Brasil (2015, edição eletrônica de 2021), p. 135–147. Texto reproduzido sem alterações sob a licença Creative Commons Atribuição-NãoComercial-SemDerivações 4.0 Internacional (creativecommons.org/licenses/by-nc-nd/4.0).</p></div>`;
 document.body.appendChild(m);
 const box=m.firstElementChild;
 m.querySelector("[data-x]").onclick=()=>m.remove();
 m.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const o=ld();o.tam=Math.max(15,Math.min(28,(o.tam||19)+(b.dataset.t==="+"?2:-2)));sv(o);box.style.fontSize=o.tam+"px"});
 m.querySelector("[data-c]").onclick=e=>{const o=ld();o.claro=!o.claro;sv(o);m.classList.toggle("claro",o.claro);e.target.textContent=o.claro?"Escuro":"Claro"};
}
window.completasAbrir=abrir;
})();
