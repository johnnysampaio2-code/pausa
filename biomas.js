/* Biomas — Pausa do Johnny.
   Aprender (quase decorar) os biomas do Brasil: plantas, quais se comem e como, e os fatos de cada bioma.
   Cartões com revisão espaçada + quiz com foto. Tudo abre sem internet (textos em biomas-dados.js; fotos do Wikimedia guardadas no aparelho pelo sw.js na 1ª abertura com internet).
   Progresso em localStorage pz-bio. Funciona no iPhone e em tela larga (PC). */
(function(){
const LS="pz-bio";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>{try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const D=()=>window.BIOMAS_DADOS;
const FOT=()=>window.BIOMAS_FOTOS||{};
const hoje=()=>{const d=new Date();if(d.getHours()<4)d.setDate(d.getDate()-1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const maisDias=(s,n)=>{const d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const INTERV=[1,2,4,8,16,32,64,120];
const NOVOS_DIA=8, MAX_REV=30;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const planta=id=>D().P.find(p=>p.id===id);
const curtaParte=p=>p.c?p.c.p.split(/[.(]/)[0].trim():"";
const foto=(p,cls)=>FOT()[p.id]?`<img class="${cls||"bi-img"}" src="${esc(FOT()[p.id][3])}" alt="${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:this.className+' bi-semfoto',textContent:'${D().B[p.b].ic}',style:'background:${D().B[p.b].cor}'}))">`:`<div class="${cls||"bi-img"} bi-semfoto" style="background:${D().B[p.b].cor}">${D().B[p.b].ic}</div>`;

/* ---------- baralho ---------- */
function baralho(){
 const {P,B,GERAL}=D();
 const por={cerrado:[],mata:[],amazonia:[]};P.forEach(p=>por[p.b].push(p));
 // intercalar biomas, comestíveis primeiro dentro de cada bioma
 Object.keys(por).forEach(k=>por[k].sort((a,b)=>(b.c?1:0)-(a.c?1:0)));
 const ordem=[];const mx=Math.max(...Object.values(por).map(a=>a.length));
 for(let i=0;i<mx;i++)["cerrado","mata","amazonia"].forEach(k=>{if(por[k][i])ordem.push(por[k][i])});
 const fatos=[];const fk=Object.keys(B);const fm=Math.max(...fk.map(k=>B[k].fatos.length));
 GERAL.forEach((f,i)=>fatos.push("x:geral:"+i));
 for(let i=0;i<fm;i++)fk.forEach(k=>{if(B[k].fatos[i])fatos.push("x:"+k+":"+i)});
 const L=[];let fi=0;
 ordem.forEach((p,i)=>{L.push("f:"+p.id,"c:"+p.id);if(i%2===1&&fatos[fi])L.push(fatos[fi++])});
 while(fi<fatos.length)L.push(fatos[fi++]);
 ordem.forEach(p=>L.push("r:"+p.id));
 ordem.forEach(p=>L.push("s:"+p.id));
 return L;
}
function fato(id){const [,b,i]=id.split(":");const {B,GERAL}=D();return b==="geral"?{b:null,q:GERAL[+i][0],a:GERAL[+i][1]}:{b,q:B[b].fatos[+i][0],a:B[b].fatos[+i][1]}}

/* ---------- pergunta de múltipla escolha ---------- */
function montar(id){
 const [tipo,pid]=id.split(":");
 if(tipo==="x")return {tipo,fato:fato(id)};
 const p=planta(pid);const {P}=D();
 const mesmo=shuf(P.filter(x=>x.id!==p.id&&x.b===p.b));const outros=shuf(P.filter(x=>x.id!==p.id&&x.b!==p.b));
 const viz=mesmo.concat(outros);
 if(tipo==="f"&&!FOT()[p.id])return montar("r:"+pid);
 if(tipo==="f")return {tipo,p,perg:"Que planta é esta?",ops:shuf([p.n,...viz.slice(0,3).map(x=>x.n)]),certo:p.n};
 if(tipo==="s")return {tipo,p,perg:`Qual o nome científico de <b>${esc(p.n)}</b>?`,ops:shuf([p.s,...viz.slice(0,3).map(x=>x.s)]),certo:p.s};
 if(tipo==="r")return {tipo,p,perg:`Que planta tem estas marcas?<ul>${p.r.map(t=>`<li>${t}</li>`).join("")}</ul>`,ops:shuf([p.n,...viz.slice(0,3).map(x=>x.n)]),certo:p.n};
 if(tipo==="c"){
  const NAO=p.tox?"Não: é tóxica / não comer":"Não: não é alimento";
  const partes=shuf(P.filter(x=>x.c&&x.id!==p.id).map(curtaParte).filter((v,i,a)=>a.indexOf(v)===i&&v!==curtaParte(p)));
  let ops,certo;
  if(p.c){certo="Sim: "+curtaParte(p);ops=[certo,"Não: não é alimento","Sim: "+partes[0]]}
  else{certo=NAO;ops=[certo,"Sim: "+partes[0],"Sim: "+partes[1]]}
  return {tipo,p,perg:`<b>${esc(p.n)}</b> se come? O quê?`,ops:shuf(ops),certo};
 }
}

/* ---------- ficha da planta ---------- */
function ficha(p,curta,semFoto){
 const {B}=D();const fc=FOT()[p.id];
 let h=`<div class="bi-ficha">${semFoto?"":foto(p,"bi-fimg")}<div class="bi-fc"><div class="bi-tag" style="background:${B[p.b].cor}">${B[p.b].ic} ${esc(B[p.b].n)}</div>
 <h3 class="bi-nome">${esc(p.n)}</h3><p class="bi-sci"><i>${esc(p.s)}</i> · ${esc(p.fam)} · ${esc(p.t)}</p>`;
 if(p.c)h+=`<div class="bi-come"><b>🍽 Comestível:</b> ${p.c.p}<br><b>Como:</b> ${p.c.prep}<br><b>⚠ Cuidado:</b> ${p.c.cuid}${curta?"":`<br><b>Não confundir:</b> ${p.c.par}`}</div>`;
 else if(p.tox)h+=`<div class="bi-tox">☠ ${p.tx}</div>`;
 else h+=`<div class="bi-neu">Não está na lista de comestíveis do app.</div>`;
 h+=`<h4>Como reconhecer</h4><ul>${p.r.map(t=>`<li>${t}</li>`).join("")}</ul>`;
 if(!curta)h+=`<h4>Vale saber</h4><p>${p.u}</p><p class="bi-f">Fonte: ${esc(p.fo)}${fc?`<br>Foto: ${esc(fc[0])} · ${esc(fc[1])} · <a href="${esc(fc[2])}" target="_blank" rel="noopener">Wikimedia Commons</a>`:""}</p>`;
 else h+=`<p>${p.u}</p>`;
 return h+`</div></div>`;
}

/* ---------- ABA ESTUDAR ---------- */
function estado(){const o=ld();o.c=o.c||{};o.nov=o.nov||{};o.dias=o.dias||{};return o}
function sessao(){
 const o=estado(),t=hoje(),L=baralho();
 const dev=L.filter(id=>o.c[id]&&o.c[id].d<=t).sort((a,b)=>o.c[a].d<o.c[b].d?-1:1).slice(0,MAX_REV);
 const jaNovos=o.nov[t]||0;
 const novos=L.filter(id=>!o.c[id]).slice(0,Math.max(0,NOVOS_DIA-jaNovos));
 return {fila:dev.concat(novos),novos:new Set(novos),dev:dev.length};
}
function resumo(){
 const o=estado(),{P,B}=D(),t=hoje();const L=baralho();
 const sabe=id=>o.c[id]&&o.c[id].b>=3;
 const porB=Object.keys(B).map(k=>{const ps=P.filter(p=>p.b===k);const ok=ps.filter(p=>sabe("f:"+p.id)&&sabe("c:"+p.id)).length;return {k,ok,tot:ps.length}});
 let seq=0;for(let d=t;o.dias[d];d=maisDias(d,-1))seq++;
 const vistos=L.filter(id=>o.c[id]).length;
 return {porB,seq,vistos,tot:L.length,devHoje:L.filter(id=>o.c[id]&&o.c[id].d<=t).length,novHoje:Math.max(0,NOVOS_DIA-(o.nov[t]||0))};
}
function abaEstudar(el){
 const {B}=D();const r=resumo();
 el.innerHTML=`<div class="bi-card"><h3 class="bi-h">Hoje</h3>
 <p>${r.devHoje?`<b>${r.devHoje}</b> cartões para revisar`:"Nada para revisar"} e <b>${Math.min(r.novHoje,r.tot-r.vistos)}</b> novos. Uns 5 a 10 minutos.</p>
 <button class="bi-b" data-go>▶ Começar</button>
 <p class="bi-n">${r.seq?`🔥 ${r.seq} ${r.seq>1?"dias seguidos":"dia"} estudando · `:""}${r.vistos} de ${r.tot} cartões já vistos</p></div>
 <div class="bi-prog">${r.porB.map(x=>`<div class="bi-card"><b>${B[x.k].ic} ${esc(B[x.k].n)}</b><div class="bi-bar"><i style="width:${Math.round(100*x.ok/x.tot)}%;background:${B[x.k].cor}"></i></div><span class="bi-n">${x.ok} de ${x.tot} plantas que você já sabe (foto e se come)</span></div>`).join("")}</div>
 <div class="bi-card"><h3 class="bi-h">Como funciona</h3><ul><li>Cada dia entram até ${NOVOS_DIA} cartões novos: foto da planta, se ela se come e o quê, as marcas para reconhecer, o nome científico e fatos de cada bioma.</li><li>Acertou: o cartão volta daqui a 1, 2, 4, 8, 16 dias… Errou: volta na mesma sessão e amanhã de novo.</li><li>É a revisão espaçada: o jeito com mais evidência para guardar na memória de longo prazo (Cepeda et al., 2006; Dunlosky et al., 2013).</li></ul></div>`;
 el.querySelector("[data-go]").onclick=()=>rodar(el);
}
function rodar(el){
 const {B}=D();const s=sessao();
 if(!s.fila.length){el.innerHTML=`<div class="bi-card"><h3 class="bi-h">Tudo em dia ✓</h3><p>Sem cartões para hoje. Quer folhear as plantas na aba Plantas?</p><button class="bi-b2" data-v>Voltar</button></div>`;el.querySelector("[data-v]").onclick=()=>abaEstudar(el);return}
 const fila=s.fila.slice();const errouHoje=new Set();let ok=0,err=0,total=fila.length;
 const marca=(id,acertou)=>{
  const o=estado(),t=hoje();const c=o.c[id]||{b:0,n:0,e:0};
  if(!o.c[id]){o.nov[t]=(o.nov[t]||0)+1}
  c.n++;
  if(acertou&&!errouHoje.has(id)){c.d=maisDias(t,INTERV[Math.min(c.b,INTERV.length-1)]);c.b=Math.min(c.b+1,INTERV.length)}
  else if(acertou){c.d=maisDias(t,1)}
  else{c.b=0;c.e++;c.d=t}
  o.c[id]=c;o.dias[t]=o.dias[t]||{ok:0,err:0};o.dias[t][acertou?"ok":"err"]++;sv(o);
 };
 const prox=()=>{
  if(!fila.length){el.innerHTML=`<div class="bi-card"><h3 class="bi-h">Sessão feita ✓</h3><p>${ok} acertos e ${err} erros. Os que você errou voltam amanhã.</p><button class="bi-b" data-v>Ver meu progresso</button></div>`;el.querySelector("[data-v]").onclick=()=>abaEstudar(el);return}
  const id=fila.shift();const q=montar(id);const feitos=total-fila.length-1;
  const topo=`<div class="bi-top"><span class="bi-n">${feitos+1} de ${total}${s.novos.has(id)&&!errouHoje.has(id)?" · novo":""}</span><button class="bi-lk" data-sair>Parar</button></div>`;
  if(q.tipo==="x"){
   const f=q.fato;
   el.innerHTML=`${topo}<div class="bi-card bi-q"><div class="bi-tag" style="background:${f.b?B[f.b].cor:"#5b4a3a"}">${f.b?B[f.b].ic+" "+esc(B[f.b].n):"🇧🇷 Biomas do Brasil"}</div><p class="bi-pq">${esc(f.q)}</p><div data-ans hidden class="bi-ans">${esc(f.a)}</div><button class="bi-b" data-show>Mostrar resposta</button><div class="bi-self" hidden><button class="bi-b2 bi-no" data-r="0">Errei</button><button class="bi-b bi-yes" data-r="1">Acertei</button></div></div>`;
   el.querySelector("[data-show]").onclick=e=>{el.querySelector("[data-ans]").hidden=false;e.target.hidden=true;el.querySelector(".bi-self").hidden=false};
   el.querySelector(".bi-self").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;const a=b.dataset.r==="1";marca(id,a);if(a)ok++;else{err++;if(!errouHoje.has(id)){errouHoje.add(id);fila.push(id)}}prox()};
  }else{
   const p=q.p;const mostraFoto=(q.tipo==="f"||q.tipo==="c")&&!!FOT()[p.id];
   el.innerHTML=`${topo}<div class="bi-card bi-q">${mostraFoto?foto(p,"bi-qimg"):""}<div class="bi-pq">${q.perg}</div><div class="bi-ops">${q.ops.map((x,i)=>`<button class="bi-op" data-i="${i}">${esc(x)}</button>`).join("")}</div><div data-fb></div></div>`;
   el.querySelector(".bi-ops").onclick=e=>{const b=e.target.closest("[data-i]");if(!b||el.querySelector(".bi-ops").dataset.feito)return;el.querySelector(".bi-ops").dataset.feito=1;
    const esc_=q.ops[+b.dataset.i];const a=esc_===q.certo;
    el.querySelectorAll(".bi-op").forEach(x=>{const v=q.ops[+x.dataset.i];if(v===q.certo)x.classList.add("ok");else if(x===b)x.classList.add("no")});
    marca(id,a);if(a)ok++;else{err++;if(!errouHoje.has(id)){errouHoje.add(id);fila.push(id)}}
    const fb=el.querySelector("[data-fb]");fb.innerHTML=`<p class="${a?"bi-okt":"bi-not"}">${a?"✓ Isso!":"✗ Era: "+esc(q.certo)}</p>${ficha(p,true,mostraFoto&&FOT()[p.id])}<button class="bi-b" data-nx>Próxima →</button>`;
    fb.querySelector("[data-nx]").onclick=()=>{prox();el.closest(".bi").scrollTo(0,0)};
    fb.scrollIntoView({behavior:"smooth",block:"start"});
   };
  }
  el.querySelector("[data-sair]").onclick=()=>abaEstudar(el);
 };
 prox();
}

/* ---------- ABA PLANTAS ---------- */
function abaPlantas(el){
 const {P,B}=D();const o=ld();let filtro=o.filtro||"todos";
 const draw=()=>{
  const lista=P.filter(p=>filtro==="todos"||p.b===filtro||(filtro==="come"&&p.c)||(filtro==="tox"&&p.tox));
  el.innerHTML=`<div class="bi-chips">${[["todos","Todas"],["cerrado","🌾 Cerrado"],["mata","🌳 Mata Atlântica"],["amazonia","🌿 Amazônia"],["come","🍽 Comestíveis"],["tox","☠ Não comer"]].map(([k,n])=>`<button data-f="${k}" class="${k===filtro?"on":""}">${n}</button>`).join("")}</div>
  <p class="bi-n">${lista.length} plantas. Toque para ver a ficha.</p>
  <div class="bi-grid">${lista.map(p=>`<button class="bi-mini" data-p="${p.id}">${foto(p,"bi-mimg")}<span><b>${esc(p.n)}</b><br><i>${esc(p.s)}</i><br><span class="bi-n">${B[p.b].ic} ${esc(B[p.b].n)}${p.c?" · 🍽":""}${p.tox?" · ☠":""}</span></span></button>`).join("")}</div>`;
 };
 draw();
 el.onclick=e=>{const f=e.target.closest("[data-f]");if(f){filtro=f.dataset.f;const s=ld();s.filtro=filtro;sv(s);draw();return}
  const b=e.target.closest("[data-p]");if(b){const p=planta(b.dataset.p);el.innerHTML=`<button class="bi-lk" data-back>← Voltar às plantas</button>${ficha(p,false)}`;el.closest(".bi").scrollTo(0,0);return}
  if(e.target.closest("[data-back]"))draw();};
}

/* ---------- ABA BIOMAS ---------- */
function abaBiomas(el){
 const {B,P}=D();
 el.innerHTML=`<div class="bi-card"><p>O Brasil tem <b>6 biomas</b> (IBGE): Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal. Por enquanto o app estuda os 3 primeiros. Caatinga, Pampa e Pantanal entram depois.</p></div>
 <div class="bi-bg">${Object.keys(B).map(k=>`<div class="bi-card" style="border-top:6px solid ${B[k].cor}"><h3 class="bi-h">${B[k].ic} ${esc(B[k].n)}</h3>${B[k].resumo}<p class="bi-n">${P.filter(p=>p.b===k).length} plantas no app, ${P.filter(p=>p.b===k&&p.c).length} comestíveis.</p></div>`).join("")}</div>`;
}

/* ---------- ABA SEGURANÇA ---------- */
function abaSeg(el){
 el.innerHTML=`<div class="bi-card bi-alerta"><h3 class="bi-h">☠ Antes de comer qualquer planta do mato</h3>
 <ul><li><b>Foto, desenho ou descrição não bastam</b>, nem as deste app. Elas servem para aprender e reconhecer, não para liberar a comida.</li>
 <li><b>Só coma o que você reconhece com 100% de certeza</b>: todas as marcas da planta batem (folha, casca, flor, fruto, lugar) e, de preferência, alguém que conhece a planta na região confirmou.</li>
 <li><b>A parte certa, do jeito certo.</b> Muitas plantas têm uma parte que se come e outra tóxica (semente do araticum, castanha crua do caju, fruto cru da pupunha, mandioca-brava).</li>
 <li><b>Primeira vez: pouca quantidade</b> e espere algumas horas.</li>
 <li><b>“O bicho come” não quer dizer nada.</b> Aves, macacos e o lobo-guará comem frutos tóxicos para pessoas.</li>
 <li>Desconfie de <b>látex</b> (seiva leitosa), cheiro de amêndoa amarga, gosto muito amargo ou que queima. Mangaba e bacuri têm látex e são comidas: são exceções que só valem com a espécie confirmada.</li>
 <li><b>Nunca coma cogumelo do mato.</b></li>
 <li>Açaí, bacaba e juçara batidos: só com <b>branqueamento</b> (água quente), por causa da doença de Chagas.</li></ul></div>
 <div class="bi-card"><h3 class="bi-h">Se alguém comer algo suspeito</h3><ul><li><b>CIATox (Disque-Intoxicação): 0800 722 6001</b>, 24 horas, grátis.</li><li>SAMU 192.</li><li>Guarde um pedaço da planta ou uma foto para mostrar.</li><li>Não provoque vômito sem orientação.</li></ul></div>
 <div class="bi-card"><p class="bi-n">Estas regras são as mesmas do tópico “O que comer numa emergência” da Biblioteca de preparo.</p>${window.bibliotecaPreparo?`<button class="bi-b2" data-bib>Abrir a Biblioteca de preparo</button>`:""}</div>`;
 const b=el.querySelector("[data-bib]");if(b)b.onclick=()=>{document.querySelector(".bi")&&document.querySelector(".bi").remove();window.bibliotecaPreparo()};
}

/* ---------- ABA FONTES ---------- */
function abaFontes(el){
 const {FONTES}=D();
 el.innerHTML=`<div class="bi-card"><h3 class="bi-h">Fontes</h3><p class="bi-n">Textos escritos para o app a partir destas fontes (resumos próprios, sem copiar os livros).</p><ul>${FONTES.map(([t,u])=>`<li>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)}</li>`).join("")}</ul></div>
 <div class="bi-card"><h3 class="bi-h">Fotos</h3><p class="bi-n">Fotos do Wikimedia Commons com licença aberta (CC BY, CC BY-SA, CC0 ou domínio público). O autor e a licença de cada uma estão no fim da ficha da planta.</p></div>
 <div class="bi-card"><h3 class="bi-h">Seus PDFs (guias de campo, Plantas da Amazônia…)</h3><p>Os livros em PDF não podem ir para o app, que é público. Mas você pode guardá-los <b>só no seu aparelho</b>, abrindo sem internet, em <b>Meus manuais</b> (no fim da aba Lições do Céu).</p>${window.ceuAbrir?`<button class="bi-b2" data-man>Abrir Meus manuais</button>`:""}</div>`;
 const b=el.querySelector("[data-man]");if(b)b.onclick=()=>{document.querySelector(".bi")&&document.querySelector(".bi").remove();window.ceuAbrir("licoes");setTimeout(()=>{const m=document.querySelector(".cu [data-mp]");if(m)m.scrollIntoView({block:"center"})},300)};
}

const CSS=`
.bi{position:fixed;inset:0;z-index:9999;background:var(--paper,#efe6d6);overflow-y:auto;-webkit-overflow-scrolling:touch;color:var(--ink,#2a2320)}
.bi>div{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.bi h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}
.bi .bi-h{font:700 13px var(--f-mono,monospace);letter-spacing:.06em;margin:0;color:var(--ink,#2a2320)}
.bi h4{font:700 12px var(--f-mono,monospace);margin:8px 0 2px;color:var(--rust,#b4552f);letter-spacing:.05em;text-transform:uppercase}
.bi p,.bi li{font-size:14px;line-height:1.45;color:#4f4439}.bi p{margin:0}
.bi ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px}
.bi a{color:var(--rust,#b4552f)}
.bi .bi-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.bi .bi-card{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
.bi .bi-tabs{display:flex;gap:6px;overflow-x:auto;position:sticky;top:0;background:var(--paper,#efe6d6);padding:6px 0;z-index:2}
.bi .bi-tabs button,.bi .bi-chips button{flex:0 0 auto;border:1px solid #c9bba4;background:transparent;border-radius:20px;padding:7px 12px;font:700 12px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.bi .bi-tabs button.on,.bi .bi-chips button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.bi .bi-chips{display:flex;gap:6px;flex-wrap:wrap}
.bi .bi-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer;width:100%}
.bi .bi-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:10px;font:700 12px var(--f-mono,monospace);cursor:pointer;width:100%}
.bi .bi-lk{background:none;border:0;color:var(--rust,#b4552f);font:700 12px var(--f-mono,monospace);cursor:pointer;padding:4px 0;text-align:left}
.bi .bi-n{font-size:12px;color:#6d5f50}
.bi .bi-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px}
.bi .bi-bar{height:8px;background:#d3c4ab;border-radius:6px;overflow:hidden}.bi .bi-bar i{display:block;height:100%}
.bi .bi-prog,.bi .bi-bg{display:flex;flex-direction:column;gap:10px}
.bi .bi-top{display:flex;justify-content:space-between;align-items:center}
.bi .bi-tag{align-self:flex-start;color:#fff;font:700 11px var(--f-mono,monospace);padding:3px 8px;border-radius:10px}
.bi .bi-pq{font-size:17px;line-height:1.4;color:var(--ink,#2a2320)}.bi .bi-pq li{font-size:15px}
.bi .bi-ans{font-size:16px;background:#f6efe2;border-radius:10px;padding:10px;line-height:1.45}
.bi .bi-self{display:flex;gap:8px}
.bi .bi-ops{display:flex;flex-direction:column;gap:8px}
.bi .bi-op{background:#f6efe2;border:1px solid #c9bba4;border-radius:12px;padding:12px;font-size:15px;text-align:left;cursor:pointer;color:var(--ink,#2a2320)}
.bi .bi-op.ok{background:#cfe3c6;border-color:#4d7f3c}.bi .bi-op.no{background:#efc9bd;border-color:#a2452c}
.bi .bi-okt{color:#3c6b2d;font-weight:700}.bi .bi-not{color:#a2452c;font-weight:700}
.bi .bi-img,.bi .bi-qimg{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:#d3c4ab}
.bi .bi-fimg{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:#d3c4ab}
.bi .bi-semfoto{display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff}
.bi .bi-ficha{display:flex;flex-direction:column;gap:8px}.bi .bi-fc{display:flex;flex-direction:column;gap:6px}
.bi .bi-nome{font-family:var(--f-display,Georgia,serif);font-size:22px;margin:0}
.bi .bi-sci{font-size:13px;color:#6d5f50}
.bi .bi-come{background:#dfe9d3;border:1px solid #9bb68a;border-radius:10px;padding:10px;font-size:14px;line-height:1.5}
.bi .bi-tox{background:#f0d2c8;border:1px solid #c07a63;border-radius:10px;padding:10px;font-size:14px;line-height:1.5}
.bi .bi-neu{background:#ece3d2;border-radius:10px;padding:8px 10px;font-size:13px;color:#6d5f50}
.bi .bi-alerta{border:2px solid #a2452c}
.bi .bi-grid{display:grid;grid-template-columns:1fr;gap:8px}
.bi .bi-mini{display:flex;gap:10px;align-items:center;text-align:left;background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:12px;padding:8px;cursor:pointer;color:var(--ink,#2a2320);font-size:14px;line-height:1.3}
.bi .bi-mimg{width:72px;height:72px;flex:0 0 72px;object-fit:cover;border-radius:10px;font-size:28px}
@media (min-width:900px){
 .bi>div{max-width:1100px;padding-left:32px;padding-right:32px}
 .bi .bi-grid{grid-template-columns:repeat(3,1fr)}
 .bi .bi-prog,.bi .bi-bg{display:grid;grid-template-columns:repeat(3,1fr);align-items:start}
 .bi .bi-ficha{flex-direction:row;align-items:flex-start;gap:20px}.bi .bi-ficha>.bi-fimg{width:45%;flex:0 0 45%}
 .bi .bi-q{max-width:720px;margin:0 auto;width:100%;box-sizing:border-box}
 .bi .bi-top{max-width:720px;margin:0 auto;width:100%}
 .bi .bi-ops{display:grid;grid-template-columns:1fr 1fr}
 .bi .bi-qimg{max-height:420px}
}
@media (min-width:1300px){.bi .bi-grid{grid-template-columns:repeat(4,1fr)}}
`;

function abrir(aba){
 if(!D())return alert("Conteúdo dos biomas não carregou.");
 if(!document.getElementById("bi-css")){const s=document.createElement("style");s.id="bi-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="bi";
 m.innerHTML=`<div><button class="bi-x" data-x>FECHAR ✕</button><h2>Biomas do Brasil</h2><p>Conhecer as plantas do Cerrado, da Mata Atlântica e da Amazônia, quais se comem e como, e guardar tudo na memória aos poucos. Abre sem internet.</p>
 <div class="bi-tabs"><button data-a="estudar">Estudar</button><button data-a="plantas">Plantas</button><button data-a="biomas">Biomas</button><button data-a="seg">Segurança</button><button data-a="fontes">Fontes e PDFs</button></div><div data-c style="display:flex;flex-direction:column;gap:12px"></div></div>`;
 document.body.appendChild(m);
 const c=m.querySelector("[data-c]");
 const vai=a=>{m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a===a));c.onclick=null;
  ({estudar:abaEstudar,plantas:abaPlantas,biomas:abaBiomas,seg:abaSeg,fontes:abaFontes}[a])(c);const o=ld();o.aba=a;sv(o)};
 m.querySelector(".bi-tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(b){vai(b.dataset.a);m.scrollTo(0,0)}};
 m.querySelector("[data-x]").onclick=()=>m.remove();
 vai(aba||"estudar");
}
window.biomasAbrir=abrir;
window.biomasTeste={baralho,montar,sessao,resumo}; // para testes
})();
