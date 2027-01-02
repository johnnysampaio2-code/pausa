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

const CSS=`.or{position:fixed;inset:0;z-index:10002;background:#efe5d4;color:#1e1812;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:-apple-system,BlinkMacSystemFont,"Inter","Helvetica Neue","Segoe UI",sans-serif}
.or *{box-sizing:border-box}.or button{font-family:inherit;color:inherit}
.or .w{max-width:620px;margin:0 auto;padding:0 0 calc(96px + env(safe-area-inset-bottom))}
.or .tb{display:flex;justify-content:space-between;align-items:center;padding:calc(14px + env(safe-area-inset-top)) 22px 10px}
.or .tb b{font-size:26px;font-weight:800}.or .tb button{background:none;border:0;font-size:16px;font-weight:600;cursor:pointer;padding:6px 0;color:#6e5a45}
.or .ban{margin:0 16px;border-radius:26px;background:#d9c3a0;height:190px;position:relative;overflow:hidden}
.or .ban .tx{position:absolute;left:20px;top:22px;width:46%;font-weight:700;font-size:21px;line-height:1.2;z-index:1}
.or .ban .bt{position:absolute;left:20px;bottom:20px;background:#1e1812;color:#efe5d4;font-size:14px;font-weight:600;border-radius:12px;padding:9px 15px;border:0;cursor:pointer;z-index:1}
.or .ban svg{position:absolute;right:0;bottom:0;height:100%}
.or h2,.or .obig,.or .tb b,.or .n b{font-family:inherit!important}.or .ocard{text-align:left}
.or h2{font-size:30px;font-weight:800;text-align:center;margin:22px 0 2px}
.or .sub{display:block;width:100%;margin-left:0;margin-right:0;text-align:center!important;font-size:14px;color:#6e5a45;margin-bottom:10px}
.or .tl{position:relative;padding:0 18px}
.or .tl:before{content:"";position:absolute;left:51px;top:34px;bottom:34px;width:3px;background:#a0522d}
.or .it{display:flex;align-items:center;gap:14px;padding:9px 0;position:relative;width:100%;background:none;border:0;text-align:left;cursor:pointer}
.or .md{width:66px;height:66px;border-radius:50%;flex:0 0 auto;border:3px solid #efe5d4;box-shadow:0 0 0 2px #a0522d;overflow:hidden;display:block}
.or .md svg{width:100%;height:100%;display:block}
.or .it .n{flex:1}.or .it .n b{display:block;font-size:18px;font-weight:700}.or .it .n span{font-size:13px;color:#6e5a45}
.or .ch{font-size:18px;color:#6e5a45;transition:transform .2s}.or .it.ab .ch{transform:rotate(180deg)}
.or .op{background:#e3d4bb;margin:0 -18px;padding:2px 18px 2px 98px}
.or .op button{display:flex;justify-content:space-between;width:100%;padding:13px 14px 13px 0;border:0;border-bottom:1px solid #d2bf9f;background:none;font-size:15px;font-weight:600;color:#3d3024;cursor:pointer;text-align:left}
.or .op button:last-child{border:0}
.or .nv{position:fixed;bottom:0;left:0;right:0;background:#efe5d4;border-top:1px solid #dccbb0;display:flex;justify-content:space-around;padding:8px 0 calc(8px + env(safe-area-inset-bottom));z-index:3}
.or .nv button{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:#6e5a45;cursor:pointer;min-width:64px}
.or .nv button svg{width:24px;height:24px}.or .nv button.on{color:#1e1812;font-weight:700}
.or .art{height:300px;position:relative;overflow:hidden}.or .art svg{position:absolute;inset:0;width:100%;height:100%}
.or .bk{position:absolute;top:calc(14px + env(safe-area-inset-top));left:18px;color:#efe5d4;font-size:16px;font-weight:600;z-index:2;background:none;border:0;cursor:pointer;padding:6px 2px}
.or .pad{padding:18px 22px;display:flex;flex-direction:column;gap:12px}
.or .k{font-size:12px;letter-spacing:.16em;color:#a0522d;font-weight:700;text-transform:uppercase}
.or .obig{font-size:32px;font-weight:800;margin:-6px 0 2px;line-height:1.15}
.or .ocard{background:#fbf6ec;border-radius:22px;padding:18px;border:1px solid #e0d0b4;display:flex;flex-direction:column;gap:10px}
.or .tx2{font:18px/1.6 Georgia,"Times New Roman",serif;white-space:pre-wrap}
.or .au{font-size:12px;color:#8a7760}.or .vz{font-size:15px;color:#6e5a45;line-height:1.5}
.or .bs{display:flex;gap:10px}
.or .b1{flex:1;background:#1e1812;color:#efe5d4!important;border:0;border-radius:16px;padding:15px;font-weight:700;font-size:15px;cursor:pointer}
.or .b2{flex:1;background:#d9c3a0;border:0;border-radius:16px;padding:15px;font-weight:700;font-size:15px;cursor:pointer}
.or .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.or .tile{background:#d9c3a0;border:0;border-radius:18px;height:78px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;font-size:16px;cursor:pointer}
.or .tile small{font-size:11px;font-weight:500;color:#6e5a45}
.or.rd{background:#1e1812;color:#efe5d4}
.or.rd .tb button{color:#c9955c}.or.rd .k{color:#c9955c}
.or .strip{height:150px;display:block;width:100%}
.or .vs{font:19px/1.7 Georgia,"Times New Roman",serif;margin:0 0 12px}.or .vs sup{font:700 10px sans-serif;color:#c9955c;margin-right:6px}
.or .cr{font-size:11px;color:#a08b72}
.or textarea,.or input{width:100%;border:1px solid #d2bf9f;border-radius:14px;padding:12px;font:16px/1.5 Georgia,serif;background:#fbf6ec;color:#1e1812}
.or label{font-size:12px;letter-spacing:.14em;color:#a0522d;font-weight:700;text-transform:uppercase}
.or .tm{display:flex;flex-wrap:wrap;gap:8px}.or .tm button{border:0;background:#d9c3a0;border-radius:16px;padding:9px 13px;font-size:14px;font-weight:600;cursor:pointer}
.or .tm button.on{background:#1e1812;color:#efe5d4}
.or .li{display:flex;gap:12px;justify-content:space-between;border-bottom:1px solid #e3d4bb;padding:12px 0}.or .li:last-child{border:0}
.or .li>div:first-child{display:flex;flex-direction:column;gap:6px;flex:1;font-size:15px;line-height:1.45}
.or .li .ac{display:flex;flex-direction:column;gap:8px;align-items:flex-end}.or .li .ac button{background:none;border:0;font-size:13px;font-weight:600;color:#a0522d;cursor:pointer}
.or .tg{display:flex;flex-wrap:wrap;gap:6px}.or .tg span{font-size:12px;background:#e3d4bb;border-radius:10px;padding:3px 9px}
@media (min-width:900px){.or .w{max-width:760px}.or .art{height:360px}.or .ban{height:230px}.or .ban .tx{font-size:26px}.or .tiles{grid-template-columns:repeat(6,1fr)}.or .tx2,.or .vs{font-size:21px}.or .nv{max-width:760px;margin:0 auto;border-radius:20px 20px 0 0;border:1px solid #dccbb0}}`;

/* ilustrações próprias, chapadas, em silhueta de nanquim */
const INK="#1e1812",PAP="#efe5d4",SUN="#c9955c";
const COR={exalt:"#d9a441",grat:"#b98a4a",sofr:"#7d6b9e",forca:"#c0473a",medo:"#4f6f9a",conf:"#8a6a4f",dir:"#3f7f7a",noite:"#1f2740"};
const MED={
 exalt:`<circle cx="33" cy="38" r="12" fill="${INK}"/><path d="M33 8v10M12 20l7 7M54 20l-7 7M6 38h10M50 38h10" stroke="${INK}" stroke-width="3"/><rect y="50" width="66" height="16" fill="${INK}"/>`,
 grat:`<path d="M33 64V22" stroke="${INK}" stroke-width="3"/>${[24,32,40].map(y=>`<ellipse cx="27" cy="${y}" rx="6" ry="3" transform="rotate(-35 27 ${y})" fill="${INK}"/><ellipse cx="39" cy="${y}" rx="6" ry="3" transform="rotate(35 39 ${y})" fill="${INK}"/>`).join("")}<ellipse cx="33" cy="16" rx="3" ry="6" fill="${INK}"/><rect y="56" width="66" height="10" fill="${INK}"/>`,
 sofr:`<path d="M33 66V36M33 40l-10-10M33 46l12-12" stroke="${INK}" stroke-width="4" fill="none"/><path d="M14 8l-3 8M26 6l-3 8M40 8l-3 8M52 6l-3 8M20 20l-3 8M46 20l-3 8" stroke="${PAP}" stroke-width="2"/>`,
 forca:`<path d="M0 66L24 24L36 40L46 28L66 60V66Z" fill="${INK}"/><path d="M24 24l5 9l-5-2l-4 3z" fill="${PAP}"/>`,
 medo:`<rect x="26" y="26" width="14" height="22" rx="3" fill="${SUN}"/><path d="M33 30c-3 4-3 8 0 11c3-3 3-7 0-11z" fill="#f6d27a"/><path d="M24 26h18M28 22h10M33 14v8M24 48h18" stroke="${PAP}" stroke-width="3"/><rect y="56" width="66" height="10" fill="${INK}"/>`,
 conf:`<path d="M18 66V30a15 15 0 0 1 30 0V66z" fill="${INK}"/><path d="M24 66V32a9 9 0 0 1 18 0V66z" fill="#f6d27a"/><path d="M33 40l-10 26h20z" fill="#e8c27c" opacity=".7"/>`,
 dir:`<path d="M20 66Q40 50 30 40Q22 32 36 24" stroke="${PAP}" stroke-width="6" fill="none"/><rect y="54" width="66" height="12" fill="${INK}" opacity=".0"/><path d="M0 40L14 30L26 38L40 26L66 38V66H0z" fill="${INK}" opacity=".85"/><path d="M20 66Q40 50 30 40" stroke="${PAP}" stroke-width="5" fill="none"/><path d="M46 10l2 5l5 1l-4 3l1 5l-4-3l-4 3l1-5l-4-3l5-1z" fill="${PAP}"/>`,
 noite:`<circle cx="40" cy="20" r="9" fill="${PAP}"/><circle cx="44" cy="17" r="8" fill="#1f2740"/><path d="M14 66V44l14-10l14 10v22z" fill="${SUN}"/><rect x="24" y="48" width="8" height="8" fill="#f6d27a"/>`
};
const med=id=>`<span class="md" style="background:${COR[id]||"#d9c3a0"}"><svg viewBox="0 0 66 66" aria-hidden="true">${MED[id]||""}</svg></span>`;
const arvore=(x,y,s,c)=>`<g fill="${c}"><rect x="${x-s*.12}" y="${y-s*1.1}" width="${s*.24}" height="${s*1.1}"/><circle cx="${x}" cy="${y-s*1.35}" r="${s*.6}"/><circle cx="${x-s*.5}" cy="${y-s*1.05}" r="${s*.4}"/><circle cx="${x+s*.55}" cy="${y-s*1.08}" r="${s*.44}"/></g>`;
const andante=(x,y,c)=>`<g fill="${c}"><circle cx="${x}" cy="${y-30}" r="6"/><path d="M${x-6} ${y-23}h12l4 24h-20z"/><path d="M${x-4} ${y}l-5 14M${x+4} ${y}l5 14" stroke="${c}" stroke-width="3"/></g>`;
const banner=()=>`<svg viewBox="0 0 230 190" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><circle cx="150" cy="70" r="46" fill="${SUN}"/><path d="M0 190L0 150Q60 120 110 138Q160 110 230 128L230 190Z" fill="${INK}"/>${arvore(60,146,40,INK)}${andante(168,128,INK)}</svg>`;
function cena(id){
 const esc_=["noite","sofr","medo"].includes(id);
 const c1=esc_?"#1c2030":"#3a2a1e",c2=esc_?"#252a3e":"#4a3526",mt=esc_?"#3a3f5a":"#6b4a32",ac=COR[id]||SUN;
 const astro=id==="noite"||id==="medo"?`<circle cx="290" cy="110" r="34" fill="${PAP}"/><circle cx="304" cy="100" r="30" fill="${c2}"/>${[[60,50],[140,30],[220,70],[340,40],[100,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="${PAP}"/>`).join("")}`
  :id==="sofr"?`<g stroke="${PAP}" stroke-width="2" opacity=".6">${[40,90,140,190,240,290,340].map((x,i)=>`<path d="M${x} ${40+i%3*20}l-6 18"/>`).join("")}</g>`
  :`<circle cx="290" cy="120" r="52" fill="${SUN}"/>`;
 return`<svg viewBox="0 0 396 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="396" height="300" fill="${c1}"/><rect y="60" width="396" height="90" fill="${c2}"/>${astro}
 <path d="M0 220L90 140L160 190L250 120L396 210V300H0Z" fill="${mt}"/><path d="M150 180L250 120L330 170L300 175L250 140Z" fill="${ac}" opacity=".5"/><path d="M0 260Q120 220 220 242Q310 218 396 236V300H0Z" fill="${INK}"/>
 ${arvore(60,262,44,INK)}${andante(230,246,PAP)}</svg>`;
}
const faixa=()=>`<svg class="strip" viewBox="0 0 396 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="300" cy="50" r="26" fill="${SUN}"/><path d="M0 150L80 70L130 110L210 40L300 120L396 80V150Z" fill="#3a2a1e"/><path d="M0 150Q150 120 396 140V150Z" fill="#6b4a32"/></svg>`;
const IC={temas:`<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M12 6h9M12 18h9"/>`,minhas:`<path d="M6 3h12v18l-6-4-6 4z"/>`,salmos:`<path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/>`,add:`<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

function abrir(){
 if(!document.getElementById("or-css")){const s=document.createElement("style");s.id="or-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="or";document.body.appendChild(m);
 const ui=get(KU,{});let at=-1;
 const st={tela:"inicio",tema:null,aberto:ui.tema||null,volta:null,fs:ui.fs||19};
 const lista=()=>get(K,[]);
 const doTema=id=>lista().filter(o=>(o.tm||[]).includes(id));
 const guardaUI=()=>set(KU,{tema:st.aberto,fs:st.fs});
 const nav=on=>`<div class="nv">${[["temas","Temas"],["minhas","Minhas"],["salmos","Salmos"],["add","Adicionar"]].map(([k,n])=>`<button data-nv="${k}" class="${on===k?"on":""}">${ico(k)}${n}</button>`).join("")}</div>`;
 const pinta=(h,rd)=>{m.classList.toggle("rd",!!rd);m.innerHTML=h;m.scrollTo(0,0)};
 function inicio(){
  st.tela="inicio";const L=lista();
  const linhas=TM().map(t=>{const n=doTema(t.id).length,ab=st.aberto===t.id;
   return`<button class="it${ab?" ab":""}" data-ab="${t.id}">${med(t.id)}<span class="n"><b>${esc(t.n)}</b><span>${t.sl.length} salmos${n?` · ${n} ${n===1?"oração":"orações"}`:""}</span></span><span class="ch">⌄</span></button>
   ${ab?`<div class="op"><button data-t="${t.id}">${n?"Orações guardadas":"Abrir o tema"}<span>›</span></button>${t.sl.map(s=>`<button data-s="${s}" data-st="${t.id}">Salmo ${s}<span>›</span></button>`).join("")}</div>`:""}`}).join("");
  pinta(`<div class="w"><div class="tb"><b>Orações</b><button data-x>Fechar ✕</button></div>
   <div class="ban"><div class="tx">O que você identifica agora?</div>${L.length?'<button class="bt" data-sorte>Sortear uma</button>':'<button class="bt" data-nv="add">+ Adicionar oração</button>'}${banner()}</div>
   <h2>Temas</h2><div class="sub">toque para abrir</div><div class="tl">${linhas}</div></div>${nav("temas")}`);
 }
 function tema(id){
  st.tela="tema";st.tema=id;st.aberto=id;guardaUI();
  const T=TM(),i=T.findIndex(x=>x.id===id),t=T[i],L=doTema(id);let card;
  if(!L.length)card=`<div class="ocard"><div class="vz">Nenhuma oração guardada em ${esc(t.n)} ainda. Cole uma oração da história da igreja e marque este tema.</div></div><div class="bs"><button class="b1" data-nv="add">+ Adicionar oração</button></div>`;
  else{if(at<0||at>=L.length){if(L.length>1){let n;do n=Math.floor(Math.random()*L.length);while(n===st.ult);at=n}else at=0}st.ult=at;const o=L[at];
   card=`<div class="ocard"><div class="tx2">${esc(o.t)}</div>${o.a?`<div class="au">${esc(o.a)}</div>`:""}</div><div class="bs">${L.length>1?'<button class="b1" data-outra>Outra oração</button>':""}<button class="b2" data-nv="add">+ Adicionar</button></div>`}
  pinta(`<div class="w" style="padding-top:0"><div class="art">${cena(id)}<button class="bk" data-volta>‹ Temas</button></div>
   <div class="pad"><div class="k">Tema · ${i+1} de ${T.length}</div><div class="obig">${esc(t.n)}</div>${card}
   <div class="k" style="margin-top:8px">Salmos</div><div class="tiles">${t.sl.map(s=>`<button class="tile" data-s="${s}" data-st="${id}">${s}<small>${(SL()[s]||[]).length} vers.</small></button>`).join("")}</div></div></div>${nav("")}`);
 }
 function salmo(n,tid){
  st.volta={tela:st.tela,tema:st.tema};st.tela="salmo";if(tid)st.tema=tid;
  const V=SL()[n]||[],t=TM().find(x=>x.id===st.tema);
  pinta(`<div class="w"><div class="tb"><button data-volta>‹ ${t&&st.volta.tela!=="salmos"?esc(t.n):"Voltar"}</button><button data-fs>Aa</button></div>${faixa()}
   <div class="pad"><div class="k">Salmo</div><div class="obig">Salmo ${n}</div><div style="font-size:${st.fs}px">${V.map(([v,x])=>`<p class="vs" style="font-size:inherit"><sup>${v}</sup>${esc(x)}</p>`).join("")}</div>
   <p class="cr">Bíblia Livre (Textus Receptus, 2018), licença CC BY 3.0 BR. O texto não foi alterado.</p></div></div>`,true);
 }
 function salmos(){
  st.tela="salmos";
  pinta(`<div class="w"><div class="tb"><b>Salmos</b><button data-x>Fechar ✕</button></div><div class="pad">${TM().map(t=>`<div class="k">${esc(t.n)}</div><div class="tiles">${t.sl.map(s=>`<button class="tile" data-s="${s}" data-st="${t.id}">${s}<small>${(SL()[s]||[]).length} vers.</small></button>`).join("")}</div>`).join("")}</div></div>${nav("salmos")}`);
 }
 function nova(idx){
  st.volta={tela:st.tela,tema:st.tema};st.tela="nova";
  const L=lista(),o=idx!=null?L[idx]:{t:"",a:"",tm:st.volta.tela==="tema"&&st.tema?[st.tema]:[]};
  pinta(`<div class="w"><div class="tb"><button data-volta>‹ Voltar</button><span></span></div><div class="pad"><div class="k">${idx!=null?"Temas":"Nova oração"}</div><div class="obig">${idx!=null?"Em que temas ela entra?":"Adicionar oração"}</div>
   ${idx!=null?`<div class="ocard"><div class="tx2">${esc(o.t.length>300?o.t.slice(0,300)+"…":o.t)}</div></div>`:`<div class="vz">Cole o texto como está na fonte. Fica guardada só neste aparelho.</div>
   <label>Oração</label><textarea data-f="t" rows="8" placeholder="Cole aqui o texto da oração"></textarea><label>Autor ou fonte</label><input data-f="a" maxlength="160" placeholder="ex.: Agostinho, Confissões, livro X">`}
   <label>Temas</label><div class="tm" data-tms>${TM().map(t=>`<button data-m="${t.id}" class="${(o.tm||[]).includes(t.id)?"on":""}">${esc(t.n)}</button>`).join("")}</div>
   <div class="bs"><button class="b1" data-g="${idx!=null?idx:""}">Guardar</button></div></div></div>${nav(idx!=null?"minhas":"add")}`);
  m.querySelector("[data-tms]").onclick=e=>{const b=e.target.closest("[data-m]");if(b)b.classList.toggle("on")};
 }
 function minhas(){
  st.tela="minhas";const L=lista();
  pinta(`<div class="w"><div class="tb"><b>Minhas orações</b><button data-x>Fechar ✕</button></div><div class="pad"><div class="k">Guardadas neste aparelho · ${L.length}</div>
   <div class="ocard">${L.length?L.map((o,i)=>`<div class="li"><div>${esc(o.t.length>140?o.t.slice(0,140)+"…":o.t)}${o.a?`<span class="au">${esc(o.a)}</span>`:""}<div class="tg">${(o.tm||[]).length?o.tm.map(x=>`<span>${esc(nomeT(x))}</span>`).join(""):"<span>sem tema</span>"}</div></div><div class="ac"><button data-e="${i}">temas</button><button data-d="${i}">apagar</button></div></div>`).join(""):`<div class="vz">Nenhuma ainda.</div>`}</div>
   <div class="bs"><button class="b1" data-nv="add">+ Adicionar oração</button></div></div></div>${nav("minhas")}`);
 }
 const vai=(tela,tm)=>tela==="tema"&&tm?tema(tm):tela==="minhas"?minhas():tela==="salmos"?salmos():inicio();
 const voltar=()=>{const t=st.tela;if(t==="tema")return inicio();if((t==="salmo"||t==="nova")&&st.volta)return vai(st.volta.tela,st.volta.tema);inicio()};
 m.onclick=e=>{
  const q=s=>e.target.closest(s);let b;
  if(q("[data-x]"))return m.remove();
  if(q("[data-volta]"))return voltar();
  if((b=q("[data-nv]"))){const k=b.dataset.nv;return k==="temas"?inicio():k==="minhas"?minhas():k==="salmos"?salmos():nova(null)}
  if((b=q("[data-ab]"))){const id=b.dataset.ab;st.aberto=st.aberto===id?null:id;guardaUI();const y=m.scrollTop;inicio();m.scrollTop=y;return}
  if((b=q("[data-t]"))){at=-1;return tema(b.dataset.t)}
  if(q("[data-sorte]")){const L=lista().filter(o=>(o.tm||[]).length);if(!L.length)return minhas();const o=L[Math.floor(Math.random()*L.length)];const id=o.tm[Math.floor(Math.random()*o.tm.length)];at=doTema(id).indexOf(o);return tema(id)}
  if(q("[data-outra]")){const n=doTema(st.tema).length;let k;do k=Math.floor(Math.random()*n);while(k===at&&n>1);at=k;return tema(st.tema)}
  if((b=q("[data-s]")))return salmo(+b.dataset.s,b.dataset.st);
  if(q("[data-fs]")){st.fs=st.fs>=25?17:st.fs+2;guardaUI();const y=m.scrollTop,v=st.volta;salmo(+m.querySelector(".obig").textContent.replace(/\D/g,""));st.volta=v;m.scrollTop=y;return}
  if((b=q("[data-e]")))return nova(+b.dataset.e);
  if((b=q("[data-d]"))){const L=lista(),i=+b.dataset.d;if(!confirm("Apagar esta oração?"))return;L.splice(i,1);set(K,L);return minhas()}
  if((b=q("[data-g]"))){const tms=[...m.querySelectorAll("[data-m].on")].map(x=>x.dataset.m),L=lista();
   if(b.dataset.g!==""){const o=L[+b.dataset.g];if(o){o.tm=tms;set(K,L)}return minhas()}
   const f=m.querySelector('[data-f="t"]'),t=f.value.trim();if(!t){f.focus();return}
   L.push({t,a:m.querySelector('[data-f="a"]').value.trim(),d:hoje(),tm:tms});set(K,L);
   if(!tms.length)return minhas();const id=tms.includes(st.volta&&st.volta.tema)?st.volta.tema:tms[0];at=doTema(id).length-1;return tema(id)}
 };
 inicio();
}
window.oracoesAbrir=abrir;
})();
