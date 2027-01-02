/* Orações por tema — Pausa do Johnny.
   Abre pelo botão "Estou sem ideia de oração" no cronômetro de Oração.
   Duas fontes, nunca texto escrito pelo app:
   1) orações da história da igreja que o Johnny cola, guardadas só no aparelho (localStorage pz-oracoes,
      [{t:texto, a:autor/fonte, d:data, tm:[temas]}]);
   2) salmos por tema (oracoes-salmos.js, Bíblia Livre, CC BY 3.0 BR). */
(function(){
const K="pz-oracoes",KU="pz-oracoes-ui";
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TM=()=>window.oracoesTemas||[];
const SL=()=>window.oracoesSalmos||{};
const hoje=()=>{const x=new Date(Date.now()-4*3600e3);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const nomeT=id=>(TM().find(t=>t.id===id)||{}).n||id;

const CSS=`.or{position:fixed;inset:0;z-index:10002;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);overflow-y:auto;-webkit-overflow-scrolling:touch}
.or *{box-sizing:border-box}
.or>div{max-width:600px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(48px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.or h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}
.or h3{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;color:#6d5f50;margin:8px 0 0}
.or p{margin:0;font-size:14px;line-height:1.5;color:#4f4439}
.or .or-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.or .or-ch{display:flex;flex-wrap:wrap;gap:8px}
.or .or-ch button{border:1px solid #c9bba4;background:#f6efe1;border-radius:18px;padding:9px 13px;font:700 13px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.or .or-ch button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border-color:var(--ink,#2a2320)}
.or .or-ch button i{font-style:normal;opacity:.6;margin-left:4px}
.or .or-card{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}
.or .or-tx{font:17px/1.6 var(--f-display,Georgia,serif);white-space:pre-wrap;color:var(--ink,#2a2320)}
.or .or-au{font:700 12px var(--f-mono,monospace);color:#6d5f50}
.or .or-tg{display:flex;flex-wrap:wrap;gap:4px}.or .or-tg span{font:700 10px var(--f-mono,monospace);background:#f6efe1;border:1px solid #c9bba4;border-radius:10px;padding:2px 7px;color:#6d5f50}
.or .or-ac{display:flex;flex-wrap:wrap;gap:8px}
.or .or-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:11px 14px;font:700 13px var(--f-mono,monospace);cursor:pointer}
.or .or-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:10px 13px;font:700 12px var(--f-mono,monospace);cursor:pointer}
.or .or-vz{font-size:14px;color:#6d5f50;font-style:italic}
.or .or-sl{display:flex;flex-wrap:wrap;gap:8px}.or .or-sl button{border:1px solid #c9bba4;background:#f6efe1;border-radius:12px;padding:10px 12px;font:700 13px var(--f-mono,monospace);cursor:pointer;color:var(--ink,#2a2320)}
.or .or-vs{font:17px/1.6 var(--f-display,Georgia,serif);margin:0;color:var(--ink,#2a2320);white-space:pre-wrap}.or .or-vs sup{font:700 10px var(--f-mono,monospace);color:#8a7a68;margin-right:4px}
.or .or-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px}
.or textarea,.or input{width:100%;border:1px solid #c9bba4;border-radius:10px;padding:10px;font:15px/1.5 var(--f-display,Georgia,serif);background:#fbf6ea;color:var(--ink,#2a2320)}
.or label{font:700 11px var(--f-mono,monospace);letter-spacing:.06em;color:#6d5f50}
.or .or-li{display:flex;gap:10px;justify-content:space-between;align-items:flex-start;border-top:1px solid #d6c8b0;padding-top:10px}
.or .or-li>div{display:flex;flex-direction:column;gap:4px;flex:1;font-size:14px;line-height:1.45}
.or .or-li button{background:none;border:0;font:700 11px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:2px}
@media (min-width:900px){.or>div{max-width:820px}.or .or-tx,.or .or-vs{font-size:19px}}`;

function abrir(){
 if(!document.getElementById("or-css")){const s=document.createElement("style");s.id="or-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="or";m.innerHTML=`<div></div>`;document.body.appendChild(m);
 const c=m.firstElementChild;let at=-1;
 const ui=get(KU,{}),st={tema:ui.tema||null,tela:"tema"};
 const lista=()=>get(K,[]);
 const daTema=L=>st.tema?L.filter(o=>(o.tm||[]).includes(st.tema)):L;
 const chips=()=>{const L=lista();return`<div class="or-ch">${TM().map(t=>{const n=L.filter(o=>(o.tm||[]).includes(t.id)).length;return`<button data-t="${t.id}" class="${st.tema===t.id?"on":""}">${esc(t.n)}${n?`<i>${n}</i>`:""}</button>`}).join("")}<button data-t="" class="${st.tema?"":"on"}">Todas<i>${L.length||""}</i></button></div>`};
 function telaTema(){
  const L=daTema(lista()),t=TM().find(x=>x.id===st.tema);
  let card;
  if(!L.length)card=`<div class="or-card"><p class="or-vz">${st.tema?`Nenhuma oração guardada em ${esc(t.n)} ainda.`:"Você ainda não guardou nenhuma oração."} Cole uma oração da história da igreja e marque o tema.</p><div class="or-ac"><button class="or-b" data-a="add">+ Adicionar oração</button></div></div>`;
  else{if(L.length>1){let n;do n=Math.floor(Math.random()*L.length);while(n===at);at=n}else at=0;const o=L[at];
   card=`<div class="or-card"><div class="or-tx">${esc(o.t)}</div>${o.a?`<div class="or-au">${esc(o.a)}</div>`:""}${(o.tm||[]).length?`<div class="or-tg">${o.tm.map(x=>`<span>${esc(nomeT(x))}</span>`).join("")}</div>`:""}<div class="or-ac">${L.length>1?'<button class="or-b" data-a="outra">Outra</button>':""}<button class="or-b2" data-a="add">+ Adicionar</button><button class="or-b2" data-a="lista">Minhas orações (${lista().length})</button></div></div>`}
  const sl=t?t.sl:[];
  c.innerHTML=`<button class="or-x" data-x>FECHAR ✕</button><h2>Orações</h2><p>O que você identifica agora?</p>${chips()}
   <h3>ORAÇÕES DA HISTÓRIA DA IGREJA${t?" · "+esc(t.n).toUpperCase():""}</h3>${card}
   ${t?`<h3>SALMOS · ${esc(t.n).toUpperCase()}</h3><div class="or-sl">${sl.map(n=>`<button data-s="${n}">Salmo ${n}</button>`).join("")}</div>`:`<p class="or-vz">Escolha um tema para ver também os salmos dele.</p>`}`;
 }
 function telaSalmo(n){
  const V=SL()[n]||[];
  c.innerHTML=`<button class="or-x" data-v>← Voltar</button><h2>Salmo ${n}</h2>${st.tema?`<p>${esc(nomeT(st.tema))}</p>`:""}<div class="or-card">${V.map(([v,t])=>`<p class="or-vs"><sup>${v}</sup>${esc(t)}</p>`).join("")}</div><p class="or-f">Bíblia Livre (Textus Receptus, 2018), licença CC BY 3.0 BR. O texto não foi alterado.</p>`;
  m.scrollTo(0,0);
 }
 function telaNova(idx){
  const L=lista(),o=idx!=null?L[idx]:{t:"",a:"",tm:st.tema?[st.tema]:[]};
  c.innerHTML=`<button class="or-x" data-v>← Voltar</button><h2>${idx!=null?"Temas da oração":"Adicionar oração"}</h2>
   ${idx!=null?`<div class="or-card"><div class="or-tx">${esc(o.t.length>300?o.t.slice(0,300)+"…":o.t)}</div></div>`:`<p>Cole o texto como está na fonte. Fica guardada só neste aparelho.</p>
   <label>ORAÇÃO</label><textarea data-f="t" rows="9" placeholder="Cole aqui o texto da oração"></textarea>
   <label>AUTOR OU FONTE</label><input data-f="a" maxlength="160" placeholder="ex.: Agostinho, Confissões, livro X, p. 00">`}
   <label>TEMAS (pode marcar mais de um)</label><div class="or-ch" data-tms>${TM().map(t=>`<button data-m="${t.id}" class="${(o.tm||[]).includes(t.id)?"on":""}">${esc(t.n)}</button>`).join("")}</div>
   <div class="or-ac"><button class="or-b" data-g="${idx!=null?idx:""}">Guardar</button></div>`;
  c.querySelector("[data-tms]").onclick=e=>{const b=e.target.closest("[data-m]");if(b)b.classList.toggle("on")};
  m.scrollTo(0,0);
 }
 function telaLista(){
  const L=lista();
  c.innerHTML=`<button class="or-x" data-v>← Voltar</button><h2>Minhas orações</h2><p>${L.length} guardada${L.length===1?"":"s"} neste aparelho.</p>
   <div class="or-card">${L.length?L.map((o,i)=>`<div class="or-li"><div>${esc(o.t.length>140?o.t.slice(0,140)+"…":o.t)}${o.a?`<span class="or-au">${esc(o.a)}</span>`:""}<div class="or-tg">${(o.tm||[]).length?o.tm.map(x=>`<span>${esc(nomeT(x))}</span>`).join(""):"<span>sem tema</span>"}</div></div><div style="display:flex;flex-direction:column;gap:6px;flex:0 0 auto"><button data-e="${i}">temas</button><button data-d="${i}">apagar</button></div></div>`).join(""):`<p class="or-vz">Nenhuma ainda.</p>`}</div>
   <div class="or-ac"><button class="or-b" data-a="add">+ Adicionar</button></div>`;
  m.scrollTo(0,0);
 }
 const vai=t=>{st.tela=t;if(t==="tema")telaTema();else if(t==="lista")telaLista()};
 m.onclick=e=>{
  const q=s=>e.target.closest(s);let b;
  if(q("[data-x]"))return m.remove();
  if(q("[data-v]"))return vai(st.tela==="lista2"?"lista":"tema");
  if((b=q("[data-t]"))&&st.tela==="tema"){st.tema=b.dataset.t||null;at=-1;set(KU,{tema:st.tema});return telaTema()}
  if((b=q("[data-s]"))){st.tela="salmo";return telaSalmo(+b.dataset.s)}
  if((b=q("[data-a]"))){const a=b.dataset.a;if(a==="outra")return telaTema();if(a==="add"){st.tela=st.tela==="lista"?"lista2":"nova";return telaNova(null)}if(a==="lista")return vai("lista")}
  if((b=q("[data-e]"))){st.tela="lista2";return telaNova(+b.dataset.e)}
  if((b=q("[data-d]"))){const L=lista(),i=+b.dataset.d;if(!confirm("Apagar esta oração?"))return;L.splice(i,1);set(K,L);return telaLista()}
  if((b=q("[data-g]"))){const tms=[...c.querySelectorAll("[data-m].on")].map(x=>x.dataset.m),L=lista();
   if(b.dataset.g!==""){const o=L[+b.dataset.g];if(o){o.tm=tms;set(K,L)}return vai("lista")}
   const t=c.querySelector('[data-f="t"]').value.trim();if(!t){c.querySelector('[data-f="t"]').focus();return}
   L.push({t,a:c.querySelector('[data-f="a"]').value.trim(),d:hoje(),tm:tms});set(K,L);
   if(st.tela==="lista2")return vai("lista");if(tms.length&&!tms.includes(st.tema)){st.tema=tms[0];set(KU,{tema:st.tema})}at=-1;return vai("tema")}
 };
 vai("tema");
}
window.oracoesAbrir=abrir;
})();
