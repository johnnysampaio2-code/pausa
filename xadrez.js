/* ===== Aba Xadrez: jogar contra o computador com um treinador que explica cada lance =====
   Depende de xadrez-engine.js (window.Chess) e de $ / store do index.html. */
(function(){
const C=window.Chess;if(!C)return;
const st=document.createElement("style");
st.textContent=`
.xz-board{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);aspect-ratio:1;width:100%;border-radius:10px;overflow:hidden;border:1px solid var(--line);touch-action:manipulation;user-select:none;-webkit-user-select:none}
.xz-sq{position:relative;border:0;padding:0;margin:0;min-width:0;min-height:0;overflow:hidden;display:grid;place-items:center;cursor:pointer;font-family:"Apple Symbols","Segoe UI Symbol","DejaVu Sans","Noto Sans Symbols 2",serif;font-size:min(9.6vw,52px);line-height:1;-webkit-tap-highlight-color:transparent}
.xz-sq.l{background:#e6d2b2}.xz-sq.d{background:#a4744b}
.xz-sq.last.l{background:#e2c58a}.xz-sq.last.d{background:#b98c4c}
.xz-sq.sel{box-shadow:inset 0 0 0 3px #f2b866}
.xz-sq.hint{box-shadow:inset 0 0 0 3px #8fae7a}
.xz-sq.chk{background:radial-gradient(circle,#e0634a 0,#c4433a 45%,transparent 75%)}
.xz-sq.can::after{content:"";position:absolute;width:28%;height:28%;border-radius:50%;background:rgba(27,19,12,.35)}
.xz-sq.can.cap::after{width:86%;height:86%;background:transparent;border:4px solid rgba(27,19,12,.35);box-sizing:border-box}
.xz-p{position:relative;z-index:1;transform:translateY(-3%)}
.xz-p.w{color:#fbf3e4;-webkit-text-stroke:1.2px #2a1d12;text-shadow:0 1px 1px rgba(0,0,0,.35)}
.xz-p.b{color:#1b130c;text-shadow:0 1px 0 rgba(255,255,255,.12)}
.xz-c{position:absolute;font-family:var(--f-mono);font-size:9px;line-height:1;opacity:.75;pointer-events:none}
.xz-c.f{right:2px;bottom:2px}.xz-c.r{left:2px;top:2px}
.xz-sq.l .xz-c{color:#8a5f3a}.xz-sq.d .xz-c{color:#f0dfc4}
.xz-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13.5px}
.xz-bar b{font-weight:600}
.xz-caps{font-family:"Apple Symbols","Segoe UI Symbol","DejaVu Sans",serif;font-size:17px;letter-spacing:-1px;color:var(--muted);min-height:20px}
.xz-coach{background:var(--surface2);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;font-size:14px;min-height:64px}
.xz-coach .who{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);font-weight:600;display:flex;gap:8px;align-items:center}
.xz-coach p{margin:0}
.xz-g{font-size:11px;padding:1px 8px;border-radius:999px;border:1px solid currentColor;letter-spacing:.02em;text-transform:none}
.g-otimo,.g-bom{color:var(--good)}.g-ok{color:var(--fg)}.g-imp{color:var(--warn)}.g-erro{color:var(--weak)}
.xz-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.xz-btns .btn{padding:10px 4px;font-size:14px}
.xz-lv{display:flex;flex-direction:column}
.xz-lv button{display:grid;grid-template-columns:1fr auto;gap:2px 10px;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:11px 2px;color:inherit;font:inherit;cursor:pointer}
.xz-lv button[aria-pressed="true"] .t{color:var(--accent)}
.xz-lv .t{font-weight:600;font-size:14.5px}.xz-lv .d{font-size:12.5px;color:var(--muted);grid-column:1}
.xz-lv .s{font-family:var(--f-mono);font-size:12px;color:var(--muted);grid-row:1/3;grid-column:2;align-self:center;text-align:right}
.xz-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.xz-seg button{font:inherit;font-size:14px;padding:9px 4px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--muted);cursor:pointer}
.xz-seg button[aria-pressed="true"]{border-color:var(--accent);color:var(--fg)}
.xz-moves{display:flex;flex-direction:column;gap:8px;font-size:13.5px}
.xz-moves .mv{display:grid;grid-template-columns:44px 1fr;gap:2px 8px;border-top:1px solid var(--line);padding-top:8px}
.xz-moves .n{font-family:var(--f-mono);color:var(--muted);font-size:12px}
.xz-moves .san{font-family:var(--f-mono);font-weight:500}
.xz-moves .c{grid-column:2;color:var(--muted)}
.xz-end{text-align:center;display:flex;flex-direction:column;gap:6px}
.xz-end .big{font-family:var(--f-display);font-size:22px}
`;
document.head.appendChild(st);

const P=document.getElementById("p-xadrez");
P.innerHTML=`
 <section class="bike-start" aria-label="Partida">
  <div class="xz-bar"><span id="xzOpp"></span><span class="xz-caps" id="xzCapTop"></span></div>
  <div class="xz-board" id="xzBoard" role="grid" aria-label="Tabuleiro"></div>
  <div class="xz-bar"><span id="xzMe"></span><span class="xz-caps" id="xzCapBot"></span></div>
  <div class="xz-coach" id="xzCoach" aria-live="polite"></div>
  <div class="xz-btns"><button class="btn" id="xzHint">Dica</button><button class="btn" id="xzUndo">Voltar lance</button><button class="btn" id="xzNewBtn">Nova partida</button></div>
 </section>
 <section class="bike-start" id="xzNew" hidden aria-label="Nova partida">
  <div class="today-top"><h2>Nova partida</h2><button class="btn ghost" id="xzNewX">Fechar</button></div>
  <p class="muted" style="font-size:13px">Comece onde você ganha às vezes e perde às vezes. Ganhou 2 partidas num nível? Suba para o próximo.</p>
  <div class="xz-lv" id="xzLv"></div>
  <div><p style="font-size:14px;font-weight:600;margin-bottom:6px">Suas peças</p><div class="xz-seg" id="xzCor"><button data-v="w">Brancas</button><button data-v="b">Pretas</button><button data-v="r">Sorteio</button></div></div>
  <div class="opts"><label><input type="checkbox" id="xzExplain" checked> Explicar cada lance</label></div>
  <button class="btn primary" id="xzGo">Começar</button>
 </section>
 <details class="fold"><summary><h3>Lances da partida</h3><span>›</span></summary><div class="fold-body"><div class="xz-moves" id="xzMoves"></div></div></details>
 <details class="fold"><summary><h3>Como pensar antes de cada lance</h3><span>›</span></summary><div class="fold-body">
  <p>Quatro perguntas, sempre nesta ordem. Com o tempo ficam automáticas.</p>
  <ul><li><b>O que o adversário quer?</b> Olhe o último lance dele. O que ele ataca agora?</li>
  <li><b>Xeques, capturas e ameaças.</b> Primeiro as suas, depois as dele.</li>
  <li><b>Alguma peça minha está solta?</b> Peça atacada e sem proteção é peça perdida.</li>
  <li><b>Só então, o melhor lance.</b> Achou um bom? Procure um melhor antes de mexer.</li></ul>
  <h4>Quanto vale cada peça</h4>
  <p>Peão 1 · Cavalo 3 · Bispo 3 · Torre 5 · Dama 9. O rei não tem preço: perdeu, acabou. Trocar cavalo por torre é bom negócio. Dar a dama por um bispo, não.</p>
  <h4>Começo da partida</h4>
  <ul><li>Peões do centro (e d) andam primeiro.</li><li>Tire cavalos e bispos de casa antes de atacar.</li><li>Faça o roque cedo: rei seguro, torre em jogo.</li><li>Não saia com a dama cedo, nem mexa a mesma peça duas vezes sem motivo.</li></ul>
  <h4>Golpes que mais aparecem</h4>
  <ul><li><b>Garfo:</b> uma peça ataca duas ao mesmo tempo. O cavalo é o rei do garfo.</li>
  <li><b>Cravada:</b> a peça atacada não pode sair porque atrás dela tem uma mais valiosa.</li>
  <li><b>Ataque descoberto:</b> você move uma peça e libera o ataque de outra que estava atrás.</li>
  <li><b>Mate no corredor:</b> rei preso atrás dos próprios peões, torre ou dama entra na última fileira.</li></ul>
  <h4>Notação</h4>
  <p>Os lances aparecem em português: R rei, D dama, T torre, B bispo, C cavalo. Peão não tem letra. "x" é captura, "+" é xeque, "#" é xeque-mate, O-O é roque pequeno. Ex.: Cf3 = cavalo para f3.</p>
  <div class="study"><h4>O que a pesquisa diz</h4>
  <p>Xadrez melhora o próprio xadrez. A ideia de que ele deixa a pessoa mais inteligente em geral (memória, matemática) tem evidência fraca: em estudos bem feitos, o efeito some (Sala e Gobet, 2016 e 2017, meta-análises). Jogue pelo prazer, pelo foco e pelo descanso da mente do trabalho.</p>
  <p>Partida tensa perto de dormir ativa o corpo. Depois das 22h, prefira o nível mais leve ou deixe para a manhã.</p></div>
 </div></details>`;

/* ---------- estado salvo ---------- */
const X=store.get("pz-xz",null)||{lvl:1,cor:"w",explain:true,stats:{},g:null};
X.stats=X.stats||{};
const save=()=>store.set("pz-xz",X);
const GL={otimo:"Ótimo",bom:"Bom",ok:"Ok",imp:"Impreciso",erro:"Erro"};
const nome=p=>C.PT_NOME[p.toLowerCase()];
const pts={p:1,n:3,b:3,r:5,q:9,k:0};
const art=p=>"kbp".includes(p.toLowerCase())?"o":"a"; // o rei, o bispo, o peão / a dama, a torre... cavalo é "o"
const o_a=p=>p.toLowerCase()==="n"?"o":art(p);
const sideName=w=>w?"brancas":"pretas";

function newGame(){
 const meW=X.cor==="r"?Math.random()<.5:X.cor==="w";
 X.g={meW,lvl:X.lvl,fens:[C.toFEN(C.start())],moves:[],over:null,recorded:false};
 save();sel=-1;hint=null;
 coach=[{who:"Treinador",t:[meW?"Você joga de brancas e começa. Toque numa peça e depois na casa para onde quer levar.":"Você joga de pretas. O computador começa."]}];
 render();
 if(!meW)setTimeout(compMove,500);
}
let sel=-1,hint=null,coach=[],thinking=false;
const cur=()=>C.fromFEN(X.g.fens[X.g.fens.length-1]);
const myTurn=()=>!X.g.over&&!thinking&&cur().w===X.g.meW;

/* ---------- desenho ---------- */
const GLY={k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟\uFE0E"};
function render(){
 const g=X.g,s=cur(),flip=!g.meW;
 const lastM=g.moves[g.moves.length-1];
 const legal=sel>=0?C.legal(s).filter(m=>m.from===sel):[];
 const chk=C.inCheck(s)?s.b.indexOf(s.w?"K":"k"):-1;
 let h="";
 for(let vi=0;vi<64;vi++){
  const i=flip?63-vi:vi,r=i>>3,f=i&7,p=s.b[i];
  const cls=["xz-sq",(r+f)%2?"d":"l"];
  if(lastM&&(lastM.from===i||lastM.to===i))cls.push("last");
  if(i===sel)cls.push("sel");
  if(hint&&(hint.from===i||hint.to===i))cls.push("hint");
  if(i===chk)cls.push("chk");
  const lm=legal.find(m=>m.to===i);if(lm){cls.push("can");if(lm.cap)cls.push("cap")}
  const vr=vi>>3,vf=vi&7;
  let lab="";if(vr===7)lab+=`<span class="xz-c f">${"abcdefgh"[f]}</span>`;if(vf===0)lab+=`<span class="xz-c r">${8-r}</span>`;
  const desc=C.sqName(i)+(p?", "+nome(p)+" "+(C.isW(p)?"branco":"preto"):"");
  h+=`<button class="${cls.join(" ")}" data-i="${i}" aria-label="${desc}">${p?`<span class="xz-p ${C.isW(p)?"w":"b"}">${GLY[p.toLowerCase()]}</span>`:""}${lab}</button>`;
 }
 $("#xzBoard").innerHTML=h;
 // peças capturadas
 const count=w=>{const init={p:8,n:2,b:2,r:2,q:1};const have={p:0,n:0,b:0,r:0,q:0};s.b.forEach(p=>{if(p&&C.isW(p)===w&&p.toLowerCase()!=="k")have[p.toLowerCase()]++});
  return "qrbnp".split("").map(t=>GLY[t].repeat(Math.max(0,init[t]-have[t]))).join("")};
 const lostMe=count(g.meW),lostOpp=count(!g.meW);
 $("#xzCapBot").textContent=lostOpp;$("#xzCapTop").textContent=lostMe;
 const L=C.LEVELS[g.lvl];
 $("#xzOpp").innerHTML=`<b>Computador</b> · ${L.n.split(" · ")[0]}${thinking?" · pensando…":""}`;
 $("#xzMe").innerHTML=`<b>Você</b> · ${sideName(g.meW)}${myTurn()?" · sua vez":""}`;
 renderCoach();renderMoves();
 $("#xzUndo").disabled=g.moves.length<1||thinking;
 $("#xzHint").disabled=!myTurn();
}
function renderCoach(){
 const box=$("#xzCoach");
 if(X.g.over){const o=X.g.over;
  box.innerHTML=`<div class="xz-end"><span class="big">${o.title}</span><p>${o.text}</p></div>`+coach.map(c=>`<div class="who">${c.who}${c.g?` <span class="xz-g g-${c.g}">${GL[c.g]}</span>`:""}</div>${c.t.map(x=>`<p>${x}</p>`).join("")}`).join("");
  return}
 box.innerHTML=coach.map(c=>`<div class="who">${c.who}${c.g?` <span class="xz-g g-${c.g}">${GL[c.g]}</span>`:""}</div>${c.t.map(x=>`<p>${x}</p>`).join("")}`).join("");
}
function renderMoves(){
 const mv=X.g.moves;
 $("#xzMoves").innerHTML=mv.length?mv.map((m,k)=>`<div class="mv"><span class="n">${m.n}${m.w?".":"…"}</span><span class="san">${m.san}${m.mine&&m.g?` <span class="xz-g g-${m.g}">${GL[m.g]}</span>`:""}</span>${m.c?`<span class="c">${m.c}</span>`:""}</div>`).join(""):`<p class="muted">Nenhum lance ainda.</p>`;
}

/* ---------- toque no tabuleiro ---------- */
$("#xzBoard").addEventListener("click",e=>{
 const b=e.target.closest(".xz-sq");if(!b||!myTurn())return;
 const i=+b.dataset.i,s=cur(),p=s.b[i];
 if(sel>=0){
  const ms=C.legal(s).filter(m=>m.from===sel&&m.to===i);
  if(ms.length){const m=ms.find(x=>!x.promo||x.promo.toLowerCase()==="q");sel=-1;hint=null;playMine(m);return}
 }
 if(p&&C.isW(p)===s.w){sel=sel===i?-1:i;
  if(sel>=0&&!C.legal(s).some(m=>m.from===sel)){coach=[{who:"Treinador",t:[`${o_a(p).toUpperCase()} ${nome(p)} em ${C.sqName(i)} não tem lance agora.`+(C.inCheck(s)?" Você está em xeque: primeiro tire o rei do xeque.":"")]}];}
 }else sel=-1;
 render();
});

/* ---------- treinador ---------- */
function why(s,m){
 const n=C.make(s,m);const t=m.piece.toLowerCase();
 if(C.status(n)&&C.status(n).end==="mate")return "é xeque-mate";
 if(m.cap)return `ganha ${o_a(m.cap)} ${nome(m.cap)}`;
 if(C.inCheck(n))return "dá xeque e força a resposta";
 if(m.castle)return "deixa o rei seguro e a torre em jogo";
 if((t==="n"||t==="b")&&((m.from>>3)===7||(m.from>>3)===0))return "desenvolve uma peça";
 if(t==="p"&&[27,28,35,36].includes(m.to))return "toma o centro";
 // ataca algo?
 const tgt=n.b.map((p,i)=>p&&C.isW(p)!==C.isW(m.piece)&&p.toLowerCase()!=="k"&&C.attackers(n.b,i,C.isW(m.piece)).includes(m.to)?i:-1).filter(i=>i>=0);
 if(tgt.length)return `ataca ${o_a(n.b[tgt[0]])} ${nome(n.b[tgt[0]])} em ${C.sqName(tgt[0])}`;
 return "melhora a posição das peças";
}
function grade(loss,isBest){if(isBest||loss<=15)return "otimo";if(loss<=50)return "bom";if(loss<=110)return "ok";if(loss<=260)return "imp";return "erro"}

function analyzeMine(s,m,sanStr){
 const me=s.w,res=C.scoreMoves(s,2,true);
 const pl=res.find(x=>x.m.from===m.from&&x.m.to===m.to&&(x.m.promo||"")===(m.promo||""));
 const best=res[0],loss=best.v-pl.v,isBest=best.m.from===m.from&&best.m.to===m.to;
 const n=C.make(s,m),stn=C.status(n),fm=s.fm,t=m.piece.toLowerCase();
 const out=[];let g=grade(loss,isBest);
 const M=C.MATE-100;
 if(stn&&stn.end==="mate")return {g:"otimo",t:["Xeque-mate! O rei não tem para onde ir."]};
 if(best.v>M&&pl.v<M){g=loss>260?"erro":"imp";out.push(`Tinha xeque-mate: <b>${C.san(s,best.m)}</b>. Quando o rei adversário estiver acuado, procure xeques primeiro.`)}
 else if(pl.v<-M){g="erro";out.push("Esse lance deixa o adversário dar xeque-mate.")}
 // o que foi bom
 if(m.cap)out.push(`Capturou ${o_a(m.cap)} ${nome(m.cap)} (vale ${pts[m.cap.toLowerCase()]}).`);
 if(m.promo)out.push("Peão chegou ao fim e virou dama.");
 if(C.inCheck(n)&&!(stn&&stn.end))out.push("Xeque!");
 if(m.castle)out.push("Roque feito: rei protegido e torre pronta para entrar no jogo.");
 // garfo
 if(!m.castle&&t!=="k"){
  const vt=C.VAL[t]||100;
  const tg=n.b.map((p,i)=>p&&C.isW(p)!==me&&C.attackers(n.b,i,me).includes(m.to)&&(p.toLowerCase()==="k"||C.VAL[p.toLowerCase()]>vt||!C.attackers(n.b,i,!me).length)?i:-1).filter(i=>i>=0);
  if(tg.length>=2&&loss<=50)out.push(`Garfo: ${o_a(m.piece)} ${nome(m.piece)} ataca ${tg.slice(0,2).map(i=>`${o_a(n.b[i])} ${nome(n.b[i])}`).join(" e ")} ao mesmo tempo.`);
 }
 // problemas
 if(loss>110&&!(best.v>M&&pl.v<M)){
  const rep=C.scoreMoves(n,2,true);const r=rep&&rep[0];
  if(r&&r.v>C.MATE-100)out.push(`Cuidado: agora o adversário tem xeque-mate com ${C.san(n,r.m)}.`);
  else if(r&&r.m.cap&&C.isW(r.m.cap)===me){
   if(r.m.to===m.to)out.push(`${o_a(m.piece).toUpperCase()} ${nome(m.piece)} em ${C.sqName(m.to)} ficou desprotegid${o_a(m.piece)}: ${o_a(r.m.piece)} ${nome(r.m.piece)} adversári${o_a(r.m.piece)} pode capturar.`);
   else out.push(`Esse lance deixa ${o_a(r.m.cap)} ${nome(r.m.cap)} em ${C.sqName(r.m.to)} sem defesa: o adversário pode capturar com ${o_a(r.m.piece)} ${nome(r.m.piece)}.`);
  }else if(best.m.cap)out.push(`Você deixou passar uma captura: ${o_a(best.m.cap)} ${nome(best.m.cap)} em ${C.sqName(best.m.to)}.`);
 }
 if(loss>50&&!isBest&&!(best.v>M&&pl.v<M))out.push(`Melhor era <b>${C.san(s,best.m)}</b>: ${why(s,best.m)}.`);
 // princípios de abertura (só nos 10 primeiros lances, sem erro grave)
 if(fm<=10&&loss<=110&&!m.cap){
  const back=me?7:0,fr=m.from>>3;
  if((t==="n"||t==="b")&&fr===back)out.push(`Boa: desenvolveu ${o_a(m.piece)} ${nome(m.piece)}. No começo, tire cavalos e bispos de casa antes de atacar.`);
  else if((t==="n"||t==="b")&&fm<=6)out.push("Mexer a mesma peça duas vezes no começo atrasa as outras. Prefira trazer uma peça nova.");
  else if(t==="q"&&fm<=6)out.push("Dama cedo vira alvo: o adversário ganha tempo atacando ela enquanto desenvolve.");
  else if(t==="k"&&!m.castle)out.push("Mexer o rei sem fazer roque tira o direito ao roque.");
  else if(t==="p"&&[3,4].includes(m.from&7)&&fm<=4)out.push("Peão no centro: abre caminho para bispo e dama.");
  else if(t==="p"&&[0,1,6,7].includes(m.from&7)&&fm<=5)out.push("Peões da borda no começo ajudam pouco. Prefira o centro e as peças.");
 }
 if(!out.length)out.push(g==="otimo"?"Ótimo lance.":g==="bom"?"Bom lance.":"Lance aceitável.");
 return {g,t:out};
}
function describeOpp(s,m,n){
 const me=!s.w,out=[];
 out.push(`As ${sideName(s.w)} jogaram <b>${C.san(s,m)}</b>${m.castle?" (roque)":`: ${o_a(m.piece)} ${nome(m.piece)} foi para ${C.sqName(m.to)}`}${m.cap?` e capturou ${o_a(m.cap)} ${nome(m.cap)}`:""}.`);
 if(C.inCheck(n)&&!C.status(n))out.push("Você está em xeque. Três saídas: mover o rei, colocar uma peça na frente ou capturar quem dá o xeque.");
 // ameaças contra mim
 const th=[];
 n.b.forEach((p,i)=>{if(!p||C.isW(p)!==me||p.toLowerCase()==="k")return;const at=C.attackers(n.b,i,!me);if(!at.length)return;
  const def=C.attackers(n.b,i,me).length,minA=Math.min(...at.map(a=>C.VAL[n.b[a].toLowerCase()]||0));
  if(!def||minA<C.VAL[p.toLowerCase()])th.push({i,p,a:at.find(a=>(C.VAL[n.b[a].toLowerCase()]||0)===minA)})});
 th.sort((a,b)=>C.VAL[b.p.toLowerCase()]-C.VAL[a.p.toLowerCase()]);
 th.slice(0,2).forEach(x=>out.push(`Ameaça: ${o_a(x.p)} ${nome(x.p)} em ${C.sqName(x.i)} está atacad${o_a(x.p)} por ${o_a(n.b[x.a])} ${nome(n.b[x.a])} e ${C.attackers(n.b,x.i,me).length?"vale mais que o atacante":"está sem proteção"}.`));
 return out;
}

function pushMove(s,m,extra){
 const sanStr=C.san(s,m),n=C.make(s,m);
 X.g.fens.push(C.toFEN(n));
 X.g.moves.push(Object.assign({from:m.from,to:m.to,san:sanStr,n:s.fm,w:s.w},extra));
 return n;
}
function playMine(m){
 const s=cur(),a=X.explain?analyzeMine(s,m):null;
 const n=pushMove(s,m,{mine:true,g:a&&a.g,c:a?a.t.join(" ").replace(/<[^>]+>/g,""):""});
 coach=a?[{who:"Seu lance",g:a.g,t:a.t}]:[];
 if(!checkEnd(n)){thinking=true;render();save();setTimeout(compMove,350)}else{render();save()}
}
function compMove(){
 const s=cur();if(X.g.over){thinking=false;return}
 thinking=true;render();
 setTimeout(()=>{
  const m=C.bestMove(s,X.g.lvl);thinking=false;if(!m){checkEnd(s);render();return}
  const n=C.make(s,m);
  const d=describeOpp(s,m,n);
  pushMove(s,m,{mine:false,c:d.join(" ").replace(/<[^>]+>/g,"")});
  coach=(coach.length&&coach[0].who==="Seu lance"?[coach[0]]:[]).concat([{who:"Computador",t:X.explain?d:[d[0]]}]);
  checkEnd(n);render();save();
 },60);
}
function checkEnd(s){
 const r=C.status(s);if(!r)return false;
 const g=X.g;let title,text,res;
 if(r.end==="mate"){res=r.winnerW===g.meW?"w":"l";title=res==="w"?"Você venceu!":"Xeque-mate. Fim de partida.";}
 else{res="d";title="Empate";}
 const why={afogado:"Afogamento: quem joga não está em xeque, mas não tem lance. Conta como empate.",material:"Não sobrou peça suficiente para dar mate.","50":"50 lances sem captura nem lance de peão."}[r.end]||"";
 const mine=g.moves.filter(m=>m.mine);const cnt=k=>mine.filter(m=>m.g===k).length;
 const good=cnt("otimo")+cnt("bom"),bad=cnt("erro");
 text=(why?why+" ":"")+`Seus lances: bons ${good} · imprecisos ${cnt("imp")} · erros ${bad}.`;
 if(!g.recorded){const k=g.lvl;X.stats[k]=X.stats[k]||{w:0,d:0,l:0};X.stats[k][res]++;g.recorded=true;
  if(res==="w"&&X.stats[k].w>=2&&k<C.LEVELS.length-1)text+=` Já são ${X.stats[k].w} vitórias neste nível: hora de tentar o ${C.LEVELS[k+1].n.split(" · ")[0]}.`;
  if(res==="l")text+=" Abra “Lances da partida” e veja onde virou. Perder e revisar é como se aprende.";}
 g.over={title,text,res};
 return true;
}

/* ---------- botões ---------- */
$("#xzHint").onclick=()=>{
 if(!myTurn())return;const s=cur();
 const res=C.scoreMoves(s,3,true,2500)||C.scoreMoves(s,2,true);const b=res[0].m;
 hint={from:b.from,to:b.to};sel=-1;
 coach=[{who:"Dica",t:[`Olhe ${o_a(b.piece)} ${nome(b.piece)} em ${C.sqName(b.from)}. Levar para ${C.sqName(b.to)} ${why(s,b)}.`]}];
 render();
};
$("#xzUndo").onclick=()=>{
 const g=X.g;if(thinking||!g.moves.length)return;
 if(g.over&&g.recorded){const k=g.lvl,r=g.over.res;if(X.stats[k]&&X.stats[k][r]>0)X.stats[k][r]--}
 g.over=null;g.recorded=false;
 // volta até desfazer o seu último lance
 let popped;do{popped=g.moves.pop();g.fens.pop()}while(g.moves.length&&!(popped.mine&&cur().w===g.meW));
 sel=-1;hint=null;
 coach=[{who:"Treinador",t:["Lance desfeito. Tente de novo com calma: o que o adversário quer?"]}];
 save();render();
 if(cur().w!==g.meW)setTimeout(compMove,300);
};
function renderLv(){
 $("#xzLv").innerHTML=C.LEVELS.map((L,k)=>{const s=X.stats[k]||{w:0,d:0,l:0};
  return `<button data-k="${k}" aria-pressed="${k===X.lvl}"><span class="t">${L.n}</span><span class="d">${L.desc}</span><span class="s">${s.w} vitória${s.w===1?"":"s"}<br>${s.l} derrota${s.l===1?"":"s"}</span></button>`}).join("");
 $("#xzLv").querySelectorAll("button").forEach(b=>b.onclick=()=>{X.lvl=+b.dataset.k;save();renderLv()});
 $("#xzCor").querySelectorAll("button").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.v===X.cor);b.onclick=()=>{X.cor=b.dataset.v;save();renderLv()}});
 $("#xzExplain").checked=X.explain!==false;
}
$("#xzNewBtn").onclick=()=>{renderLv();$("#xzNew").hidden=false;$("#xzNew").scrollIntoView({behavior:"smooth",block:"start"})};
$("#xzNewX").onclick=()=>{$("#xzNew").hidden=true};
$("#xzExplain").onchange=e=>{X.explain=e.target.checked;save()};
$("#xzGo").onclick=()=>{$("#xzNew").hidden=true;newGame();window.scrollTo({top:0,behavior:"smooth"})};

/* ---------- abrir ---------- */
if(!X.g)newGame();
else{
 coach=X.g.over?[]:[{who:"Treinador",t:[X.g.moves.length?"Partida retomada de onde parou.":"Partida nova. Boa partida!"]}];
 render();
 if(!X.g.over&&cur().w!==X.g.meW)setTimeout(compMove,400);
}
})();
