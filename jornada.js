(function(){const st=document.createElement('style');st.textContent="/* Jornada */\n.jr-hero{background:linear-gradient(160deg,var(--surface2),var(--surface));border:1px solid var(--line);border-radius:16px;padding:16px;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center}\n.jr-hero svg{grid-row:span 3}\n.jr-stage{font-family:var(--f-display);font-size:22px}\n.jr-xpbar{grid-column:1/-1;height:8px;border-radius:999px;background:var(--bg);overflow:hidden}\n.jr-xpbar i{display:block;height:100%;background:linear-gradient(90deg,var(--leather),var(--accent))}\n.jr-stats{grid-column:1/-1;display:flex;justify-content:space-between;font-family:var(--f-mono);font-size:12px;color:var(--muted)}\n.jr-stats b{color:var(--fg);font-weight:500}\n.jr-sleep{display:grid;grid-template-columns:1fr 84px;gap:2px 10px;align-items:center}\n.jr-sleep label{font-size:14px;font-weight:600}\n.jr-sleep input{font:inherit;font-family:var(--f-mono);background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:10px;padding:8px;text-align:center;width:100%;box-sizing:border-box;grid-row:span 2}\n.jr-sleep small{font-size:12px}\n.jr-missions{display:flex;flex-direction:column}\n.jr-m{display:grid;grid-template-columns:28px 1fr auto;gap:4px 10px;align-items:start;padding:11px 0;border-top:1px solid var(--line);background:none;border-left:0;border-right:0;border-bottom:0;color:inherit;font:inherit;text-align:left;cursor:pointer;width:100%}\n.jr-m .box{width:24px;height:24px;border-radius:7px;border:1.5px solid var(--line);display:grid;place-items:center;font-size:14px;color:#1b130c}\n.jr-m.on .box{background:var(--accent);border-color:var(--accent)}\n.jr-m.on .t{color:var(--muted);text-decoration:line-through;text-decoration-color:var(--line)}\n.jr-m .t{font-size:14.5px;font-weight:500}\n.jr-m .a{font-size:12px;color:var(--muted);grid-column:2}\n.jr-m .x{font-family:var(--f-mono);font-size:12px;color:var(--accent);white-space:nowrap}\n.jr-areas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.jr-area{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}\n.jr-area-top{display:flex;justify-content:space-between;align-items:baseline;gap:6px}\n.jr-area-top b{font-weight:600;font-size:14px}\n.jr-area-top span{font-family:var(--f-mono);font-size:12px;color:var(--accent)}\n.jr-bar{height:5px;border-radius:999px;background:var(--bg);overflow:hidden}\n.jr-bar i{display:block;height:100%;background:var(--accent)}\n.jr-area small{font-size:11.5px;color:var(--muted);font-family:var(--f-mono)}\n.jr-chal{display:flex;flex-direction:column;gap:8px}\n.jr-c{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:7px}\n.jr-c.won{border-color:var(--good)}\n.jr-c-top{display:flex;justify-content:space-between;gap:10px;align-items:baseline}\n.jr-c-top b{font-family:var(--f-display);font-weight:600;font-size:16px}\n.jr-c-top span{font-family:var(--f-mono);font-size:13px;color:var(--accent);white-space:nowrap}\n.jr-c.won .jr-c-top span{color:var(--good)}\n.jr-c p{font-size:13px;color:var(--muted)}\n.jr-dots{display:flex;gap:5px}\n.jr-dots i{flex:1;height:8px;border-radius:3px;background:var(--bg);border:1px solid var(--line)}\n.jr-dots i.y{background:var(--accent);border-color:var(--accent)}\n.jr-c.won .jr-dots i.y{background:var(--good);border-color:var(--good)}\n.jr-chart svg{width:100%;height:auto;display:block}\n.jr-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--muted)}\n.jr-legend span{display:flex;align-items:center;gap:5px}\n.jr-legend i{width:10px;height:10px;border-radius:3px;display:inline-block}\n.jr-mentor p{font-size:15px;line-height:1.55}\n.jr-mentor .mv{font-family:var(--f-display);font-size:16px;color:var(--fg)}\n.jr-medals{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.jr-md{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;opacity:.42}\n.jr-md.on{opacity:1;border-color:var(--leather)}\n.jr-md svg{width:34px;height:34px}\n.jr-md b{font-size:12px;font-weight:600;line-height:1.2}\n.jr-md small{font-size:10.5px;color:var(--muted);line-height:1.2}\n.jr-rw{display:grid;grid-template-columns:1fr auto auto;gap:8px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}\n.jr-rw b{font-weight:500;font-size:14.5px;display:block}\n.jr-rw small{font-family:var(--f-mono);font-size:12px;color:var(--muted)}\n.jr-rw .btn{padding:7px 14px;font-size:13px}\n.jr-rw .btn[disabled]{opacity:.45;cursor:default}\n.jr-rw .del{background:none;border:0;color:var(--muted);font-size:18px;cursor:pointer;padding:4px 6px}\n.jr-add{display:grid;grid-template-columns:1fr 76px auto;gap:6px}\n.jr-add input{font:inherit;font-size:14px;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:10px;padding:8px 10px;min-width:0}\n.jr-seg{display:flex;flex-wrap:wrap;gap:6px}\n.jr-seg button{font:inherit;font-size:13.5px;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--fg);cursor:pointer}\n.jr-seg button[aria-pressed=\"true\"]{border-color:var(--accent);color:var(--accent);background:rgba(201,138,79,.08)}\n.jr-step{display:flex;align-items:center;gap:14px}\n.jr-step button{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;font-size:20px;cursor:pointer}\n.jr-step output{font-family:var(--f-mono);font-size:24px;min-width:2ch;text-align:center;color:var(--accent)}\n.jr-gain{font-family:var(--f-mono);font-size:44px;color:var(--accent)}\n.tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:18px}\n.jr-limit{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--line);padding-top:12px;font-size:14px}\n";document.head.appendChild(st);document.getElementById('p-jornada').innerHTML="\n    <section class=\"jr-hero\" id=\"jrHero\"></section>\n    <div id=\"jrAlert\"></div>\n    <section class=\"bike-start\" aria-label=\"Miss\u00f5es de hoje\">\n      <div class=\"today-top\"><h2>Miss\u00f5es de hoje</h2><span class=\"count\" id=\"jrMCount\"></span></div>\n      <div class=\"jr-sleep\"><label for=\"jrSono\">Como dormiu esta noite?</label><input id=\"jrSono\" inputmode=\"decimal\" placeholder=\"5h45\"><small class=\"muted\">horas (do Garmin)</small></div>\n      <div id=\"jrMissions\" class=\"jr-missions\"></div>\n      <button class=\"btn primary\" id=\"jrCheckBtn\">Check-in da noite</button>\n      <p class=\"muted\" style=\"font-size:12.5px\" id=\"jrCheckNote\"></p>\n    </section>\n    <section aria-label=\"\u00c1reas\"><h2 style=\"margin-bottom:10px\">Suas \u00e1reas</h2><div class=\"jr-areas\" id=\"jrAreas\"></div></section>\n    <section aria-label=\"Desafios da semana\"><div class=\"today-top\" style=\"margin-bottom:10px\"><h2>Desafios da semana</h2><span class=\"muted\" style=\"font-size:13px\" id=\"jrWeekLbl\"></span></div><div id=\"jrChal\" class=\"jr-chal\"></div></section>\n    <section class=\"bike-start\" aria-label=\"Gr\u00e1fico\"><div class=\"today-top\"><h2>Sono e dia, 14 dias</h2></div><div id=\"jrChart\"></div></section>\n    <section class=\"bike-start jr-mentor\" aria-label=\"Palavra da semana\" id=\"jrMentor\"></section>\n    <section aria-label=\"Medalhas\"><h2 style=\"margin-bottom:10px\">Medalhas</h2><div class=\"jr-medals\" id=\"jrMedals\"></div></section>\n    <section class=\"bike-start\" aria-label=\"Loja\"><div class=\"today-top\"><h2>Recompensas</h2><span class=\"count\" id=\"jrCoins\"></span></div><div id=\"jrShop\"></div>\n      <div class=\"jr-add\"><input id=\"jrRwName\" placeholder=\"Nova recompensa\"><input id=\"jrRwCost\" inputmode=\"numeric\" placeholder=\"moedas\"><button class=\"btn ghost\" id=\"jrRwAdd\">P\u00f4r</button></div>\n      <p class=\"muted\" style=\"font-size:12.5px\">1 moeda a cada 10 pontos. Escolha pr\u00eamios que te fazem bem, n\u00e3o que te puxam de volta pro h\u00e1bito.</p></section>\n    <details class=\"fold\"><summary><h3>Como funciona e a ci\u00eancia</h3><span>\u203a</span></summary><div class=\"fold-body\">\n      <p>Cada a\u00e7\u00e3o vira pontos na \u00e1rea dela. A \u00e1rea sobe de n\u00edvel. A soma leva o peregrino pela trilha: Base, Trilha, Subida, Serra, Cume.</p>\n      <ul><li><b>Pontos v\u00e3o para a\u00e7\u00f5es, n\u00e3o para sentimentos.</b> Ansiedade alta n\u00e3o tira ponto. Registrar ela d\u00e1 ponto. Na linha da ACT: voc\u00ea n\u00e3o controla o que sente, controla para onde anda.</li>\n      <li><b>Garmin:</b> o app n\u00e3o l\u00ea o Garmin sozinho. Voc\u00ea digita o sono e o treino. Leva uns 30 segundos.</li>\n      <li><b>Depois da meia-noite</b> o check-in conta para o dia anterior (at\u00e9 as 4h).</li>\n      <li><b>Dormiu menos de 6h ou ansiedade 7+:</b> o app sugere trocar treino forte por leve. Sono curto pesa mais que treino perdido.</li>\n      <li><b>Cigarro:</b> o limite do desafio \u00e9 seu. Comece perto do que fuma hoje e des\u00e7a devagar. Para parar de vez, converse com seu psiquiatra: h\u00e1 rem\u00e9dios com boa evid\u00eancia, e ele v\u00ea as intera\u00e7\u00f5es.</li></ul>\n      <div class=\"study\"><h4>O que a pesquisa diz</h4>\n      <p>Gamifica\u00e7\u00e3o aumenta atividade f\u00edsica, mas o efeito \u00e9 pequeno a moderado e cai com o tempo (Maz\u00e9as e cols., JMIR 2022, meta-an\u00e1lise). Evid\u00eancia moderada.</p>\n      <p>Recompensas ligadas a n\u00e3o fumar ajudam a parar e o efeito dura depois que o pr\u00eamio acaba (Cochrane, Notley e cols. 2019). Evid\u00eancia boa.</p>\n      <p>Anotar o pr\u00f3prio comportamento todo dia (automonitoramento) \u00e9 um dos ingredientes mais consistentes de mudan\u00e7a de h\u00e1bito. Evid\u00eancia boa.</p>\n      <p class=\"cite\">Pontos s\u00e3o andaime, n\u00e3o o pr\u00e9dio. O que sustenta \u00e9 saber por que voc\u00ea faz.</p></div>\n      <div class=\"jr-limit\"><span>Limite do desafio da fuma\u00e7a (cigarros por dia)</span><div class=\"jr-step\"><button type=\"button\" id=\"jrLm\" aria-label=\"menos\">\u2212</button><output id=\"jrLv\">5</output><button type=\"button\" id=\"jrLp\" aria-label=\"mais\">+</button></div></div>\n    </div></details>\n  ";})();
/* ===== Jornada: missões, check-in, níveis, desafios, medalhas, loja, mentor =====
   Tudo é recalculado a partir dos dias salvos: editar um check-in corrige os pontos. */
(function(){
const J=store.get("pz-jor",null)||{days:{},spent:0,limit:5,rewards:[
 {n:"Café especial na padaria",c:40},{n:"Tarde livre, sem agenda",c:120},{n:"Livro novo",c:150},{n:"Acessório de corrida",c:400}],log:[]};
J.days=J.days||{};J.log=J.log||[];if(J.limit==null)J.limit=5;
const save=()=>store.set("pz-jor",J);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
/* depois da meia-noite, até 4h, ainda é "ontem" */
const jDate=()=>{const d=new Date();if(d.getHours()<4)d.setDate(d.getDate()-1);d.setHours(12,0,0,0);return d};
const day=k=>J.days[k]||(J.days[k]={m:[]});
const fromIso=k=>{const [y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d,12)};

const AREAS={sono:"Sono",corpo:"Corpo",mente:"Mente",trabalho:"Trabalho",fe:"Fé",liberdade:"Liberdade"};
/* Plano semanal aprovado (0=Dom) */
const PLANO=["Longão de domingo, bem leve","Corrida leve + Força A","Corrida leve","Força B + corrida leve","Treino forte (bike ou tiros)","Corrida leve ou descanso ativo","Mobilidade, 15 min"];
const MP={
 sono:[["Luz do dia nos olhos, 10 min, até as 8h","Acerta o relógio do corpo"],["Café só até as 14h","Cafeína dura 6 a 8 horas no sangue"],["Tela longe nos últimos 20 min antes de deitar","Celular fora do alcance da cama"]],
 mente:[["1 pausa de respiração entre clientes","Aba Pausas. Marca sozinha"],["Hora da preocupação: 15 min, escreva e feche","Preocupação tem hora; fora dela, anote e adie"],["Lançar âncora 1 vez quando a mente travar","Notar, firmar os pés, voltar ao valor"]],
 trabalho:[["Escolha a tarefa nº 1 do dia antes das 9h","Uma só. O resto vem depois"],["1 bloco de 25 min sem celular","Notificações fora, uma tarefa"],["Feche o dia: 3 pendências no papel","Tira o trabalho da cabeça antes de casa"]],
 liberdade:[["Adie o 1º cigarro em 30 min","Quando a vontade vier, observe ela subir e descer"],["Antes de acender: 3 respirações e \"pra quê?\"","Curiosidade, não briga. Fumar continua permitido"],["Um cigarro a menos que ontem","Passo pequeno, repetido"]]
};
function missions(k){
 const d=fromIso(k),w=d.getDay(),n=Math.floor(d.getTime()/864e5);
 const pick=a=>MP[a][(n+a.length)%MP[a].length];
 const L=[
  {id:"corpo",a:"corpo",x:20,t:PLANO[w],s:"Glúteo doendo? Faça só mobilidade e marque igual.",go:"treinos"},
  {id:"fe",a:"fe",x:20,t:w===0?"30 min com Deus + descanso do dia do Senhor":"30 min com Deus: Bíblia e oração",s:"Ler, ruminar, responder. Pode ser em dois blocos."},
  {id:"sono",a:"sono",x:15,t:pick("sono")[0],s:pick("sono")[1]},
  {id:"mente",a:"mente",x:15,t:pick("mente")[0],s:pick("mente")[1],go:pick("mente")[0].startsWith("1 pausa")?"pausas":null},
  {id:"trabalho",a:"trabalho",x:15,t:pick("trabalho")[0],s:pick("trabalho")[1]},
  {id:"liberdade",a:"liberdade",x:15,t:pick("liberdade")[0],s:pick("liberdade")[1]}];
 return L;
}
/* marcações automáticas: pausa feita hoje e treino registrado hoje */
function autoMarks(k){
 const dd=day(k);
 try{const dt=fromIso(k);const pk=dt.getFullYear()+"-"+(dt.getMonth()+1)+"-"+dt.getDate();
  const ms=missions(k).find(m=>m.id==="mente");if(ms.go==="pausas"&&store.get("pz-done-"+pk,0)>0&&!dd.m.includes("mente"))dd.m.push("mente")}catch(e){}
 try{const L=(typeof logs!=="undefined"&&logs.length?logs:store.get("pz-logs",[]));
  if(L.some(r=>r.ts&&iso(new Date(r.ts))===k)&&!dd.m.includes("corpo"))dd.m.push("corpo")}catch(e){}
}

function parseSono(v){v=String(v||"").trim().toLowerCase().replace(",",".");if(!v)return null;
 let m=v.match(/^(\d{1,2})\s*[h:]\s*(\d{1,2})?/);if(m)return Math.round((+m[1]+(m[2]?+m[2]/60:0))*100)/100;
 const f=parseFloat(v);return isNaN(f)?null:f}
const fmtH=h=>h==null?"–":Math.floor(h)+"h"+pad(Math.round((h%1)*60));

/* ---------- pontos ---------- */
const MEDALS=[
 ["primeiro","Primeiro passo","1º check-in"],["s3","3 seguidos","3 check-ins seguidos"],["s7","Semana firme","7 seguidos"],["s21","Hábito","21 seguidos"],
 ["noite3","Noite boa","3 noites de 7h+"],["noite10","Bem dormido","10 noites de 7h+"],["livre1","Dia limpo","1 dia sem fumar"],["livre3","Fôlego limpo","3 dias sem fumar"],
 ["livre7","Semana limpa","7 dias sem fumar"],["mesa7","À mesa","7 dias de 30 min com Deus"],["folego","Constância","Desafio do fôlego"],["completa","Semana cheia","4 desafios numa semana"]];
function weekStart(d){const x=new Date(d);const w=(x.getDay()+6)%7;x.setDate(x.getDate()-w);x.setHours(12,0,0,0);return x}
function challenges(ws){
 const ks=[...Array(7)].map((_,i)=>iso(addD(ws,i)));const C=ks.map(k=>J.days[k]&&J.days[k].c).map(c=>c||null);
 const sonoOf=k=>J.days[k]&&J.days[k].sono!=null?J.days[k].sono:null;
 return [
  {id:"noite",a:"sono",t:"A noite curta",d:"Noites de 6h30 ou mais",goal:4,n:ks.filter(k=>sonoOf(k)>=6.5).length},
  {id:"folego",a:"corpo",t:"O fôlego",d:"Dias com treino (corrida, força, spin, MTB)",goal:4,n:C.filter(c=>c&&c.treino&&c.treino!=="nao").length},
  {id:"mesa",a:"fe",t:"A mesa",d:"Dias com 30 min com Deus",goal:5,n:C.filter(c=>c&&c.fe>=30).length},
  {id:"fumaca",a:"liberdade",t:"A fumaça",d:`Dias com ${J.limit} cigarros ou menos. Dia sem fumar vale dois`,goal:4,n:C.reduce((s,c)=>s+(c&&c.cig!=null?(c.cig===0?2:c.cig<=J.limit?1:0):0),0)}
 ].map(c=>({...c,won:c.n>=c.goal}));
}
function compute(){
 const xp={sono:0,corpo:0,mente:0,trabalho:0,fe:0,liberdade:0};const keys=Object.keys(J.days).sort();
 let prevCig=null,ck=0,best=0,run=0,last=null,noites=0,livres=0,mesa=0;
 for(const k of keys){const d=J.days[k],ms=missions(k);
  (d.m||[]).forEach(id=>{const m=ms.find(x=>x.id===id);if(m)xp[m.a]+=m.x});
  if(d.sono!=null){xp.sono+=d.sono>=7?25:d.sono>=6.5?15:d.sono>=6?8:0;if(d.sono>=7)noites++}
  const c=d.c;if(!c)continue;ck++;
  xp.mente+=10;
  if(c.cafe===false)xp.sono+=5;
  if(c.treino&&c.treino!=="nao")xp.corpo+=20;
  xp.fe+=c.fe>=30?20:c.fe>=10?8:0;if(c.fe>=30)mesa++;
  if(c.trab!=null)xp.trabalho+=5;
  if(c.cig!=null){xp.liberdade+=c.cig===0?30:c.cig<=J.limit?10:0;if(prevCig!=null&&c.cig<prevCig)xp.liberdade+=5;if(c.cig===0)livres++;prevCig=c.cig}
  if(c.beb===0)xp.liberdade+=10;
  run=last&&iso(addD(fromIso(last),1))===k?run+1:1;best=Math.max(best,run);last=k;
 }
 /* desafios vencidos em todas as semanas com dados */
 const weeks=new Set(keys.map(k=>iso(weekStart(fromIso(k)))));let wonF=false,full=false;
 weeks.forEach(w=>{const cs=challenges(fromIso(w));cs.forEach(c=>{if(c.won){xp[c.a]+=50;if(c.id==="folego")wonF=true}});if(cs.every(c=>c.won))full=true});
 const t=jDate(),tk=iso(t),yk=iso(addD(t,-1));
 const streak=last===tk||last===yk?run:0;
 const total=Object.values(xp).reduce((a,b)=>a+b,0);
 const got={primeiro:ck>=1,s3:best>=3,s7:best>=7,s21:best>=21,noite3:noites>=3,noite10:noites>=10,livre1:livres>=1,livre3:livres>=3,livre7:livres>=7,mesa7:mesa>=7,folego:wonF,completa:full};
 return {xp,total,streak,best,got,coins:Math.max(0,Math.floor(total/10)-(J.spent||0))};
}
function lvl(x){let L=1,need=100;while(x>=need){x-=need;L++;need=100+50*(L-1)}return {L,cur:x,need}}
const STAGES=[[0,"Base"],[600,"Trilha"],[1800,"Subida"],[4000,"Serra"],[8000,"Cume"]];
function stageOf(t){let i=0;STAGES.forEach((s,j)=>{if(t>=s[0])i=j});const nx=STAGES[i+1];return {i,name:STAGES[i][1],from:STAGES[i][0],to:nx?nx[0]:null,next:nx?nx[1]:null}}
function dayScore(k){const d=J.days[k];if(!d)return null;const ms=missions(k);
 let s=60*(d.m||[]).length/ms.length;s+=d.sono!=null?Math.min(d.sono,7)/7*20:0;
 if(d.c){if(d.c.cig===0)s+=10;else if(d.c.cig!=null&&d.c.cig<=J.limit)s+=5;if(d.c.beb===0)s+=10}
 return (d.m||[]).length||d.c||d.sono!=null?Math.round(Math.min(100,s)):null}

/* ---------- desenho ---------- */
function peregrino(i){/* trilha de montanha; o ponto marca a etapa */
 const pts=[[8,62],[26,50],[40,38],[54,26],[70,10]];const p=pts[i];
 return `<svg width="78" height="70" viewBox="0 0 78 70" aria-hidden="true"><path d="M2 66 L30 30 L42 44 L58 18 L76 66 Z" fill="#2b221a" stroke="#3b2f25"/><path d="M58 18 L52 28 L58 25 L63 29 Z" fill="#efe4d6" opacity=".7"/>
 <path d="${pts.map((q,j)=>(j?"L":"M")+q[0]+" "+q[1]).join(" ")}" fill="none" stroke="#7a4e2d" stroke-width="2" stroke-dasharray="3 3"/>
 ${pts.map((q,j)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${j===i?5:2.5}" fill="${j<=i?"#c98a4f":"#3b2f25"}"/>`).join("")}</svg>`}
const MED_ICON=on=>`<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M11 2h12l-3 10h-6z" fill="${on?"#7a4e2d":"#3b2f25"}"/><circle cx="17" cy="21" r="10" fill="${on?"#c98a4f":"#2b221a"}" stroke="${on?"#d9a06a":"#3b2f25"}" stroke-width="2"/><path d="M17 15l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="${on?"#1b130c":"#3b2f25"}"/></svg>`;

function render(){
 const tk=iso(jDate());autoMarks(tk);save();
 const R=compute(),st=stageOf(R.total);
 const sp=st.to?Math.round((R.total-st.from)/(st.to-st.from)*100):100;
 $("#jrHero").innerHTML=`${peregrino(st.i)}<span class="eyebrow">Peregrino · etapa ${st.i+1} de 5</span><span class="jr-stage">${st.name}</span>
  <span class="muted" style="font-size:13px">${st.to?`${st.to-R.total} pontos até ${st.next}`:"Topo da trilha. Siga caminhando."}</span>
  <div class="jr-xpbar"><i style="width:${sp}%"></i></div>
  <div class="jr-stats"><span><b>${R.total}</b> pontos</span><span><b>${R.streak}</b> dias seguidos</span><span><b>${R.coins}</b> moedas</span></div>`;
 /* alerta integrado: sono e ansiedade mudam o treino */
 const d=day(tk),y=J.days[iso(addD(jDate(),-1))];const al=[];
 if(d.sono!=null&&d.sono<6)al.push(`<b>Dormiu ${fmtH(d.sono)}.</b> Hoje, se o plano for forte, troque por corrida leve ou mobilidade. A missão do corpo vale igual.`);
 if(y&&y.c&&y.c.ans>=7)al.push(`<b>Ansiedade ${y.c.ans} ontem.</b> Treino leve e uma pausa de respiração antes do primeiro cliente.`);
 $("#jrAlert").innerHTML=al.length?`<div class="alert">${al.join("<br>")}</div>`:"";
 const sIn=$("#jrSono");if(document.activeElement!==sIn)sIn.value=d.sono!=null?fmtH(d.sono):"";
 const ms=missions(tk),box=$("#jrMissions");box.innerHTML="";
 ms.forEach(m=>{const on=d.m.includes(m.id);const b=document.createElement("button");b.className="jr-m"+(on?" on":"");b.setAttribute("aria-pressed",on);
  b.innerHTML=`<span class="box">${on?"✓":""}</span><span class="t"></span><span class="x">+${m.x}</span><span class="a"></span>`;
  b.querySelector(".t").textContent=m.t;b.querySelector(".a").textContent=AREAS[m.a]+" · "+m.s;
  b.onclick=()=>{const i=d.m.indexOf(m.id);if(i<0)d.m.push(m.id);else d.m.splice(i,1);save();sync(tk);render()};box.appendChild(b)});
 $("#jrMCount").textContent=d.m.length+" de "+ms.length;
 $("#jrCheckBtn").textContent=d.c?"Editar check-in da noite":"Check-in da noite";
 $("#jrCheckNote").textContent=d.c?"Check-in de hoje feito. Pode corrigir quando quiser.":"Uns 30 segundos antes de dormir. Depois da meia-noite, conta para hoje.";
 /* áreas */
 $("#jrAreas").innerHTML=Object.keys(AREAS).map(a=>{const l=lvl(R.xp[a]);return `<div class="jr-area"><div class="jr-area-top"><b>${AREAS[a]}</b><span>nível ${l.L}</span></div><div class="jr-bar"><i style="width:${Math.round(l.cur/l.need*100)}%"></i></div><small>${l.cur}/${l.need}</small></div>`}).join("");
 /* desafios */
 const ws=weekStart(jDate());$("#jrWeekLbl").textContent=`${pad(ws.getDate())}/${pad(ws.getMonth()+1)} a ${pad(addD(ws,6).getDate())}/${pad(addD(ws,6).getMonth()+1)}`;
 $("#jrChal").innerHTML=challenges(ws).map(c=>`<div class="jr-c${c.won?" won":""}"><div class="jr-c-top"><b>${c.t}</b><span>${c.won?"vencido +50":Math.min(c.n,c.goal)+" de "+c.goal}</span></div><div class="jr-dots">${[...Array(c.goal)].map((_,i)=>`<i class="${i<c.n?"y":""}"></i>`).join("")}</div><p>${esc(c.d)} · ${AREAS[c.a]}</p></div>`).join("");
 renderChart();renderMentor();
 $("#jrMedals").innerHTML=MEDALS.map(m=>`<div class="jr-md${R.got[m[0]]?" on":""}">${MED_ICON(R.got[m[0]])}<b>${m[1]}</b><small>${m[2]}</small></div>`).join("");
 /* loja */
 $("#jrCoins").textContent=R.coins+" moedas";const shop=$("#jrShop");shop.innerHTML="";
 J.rewards.forEach((r,i)=>{const row=document.createElement("div");row.className="jr-rw";const ok=R.coins>=r.c;
  row.innerHTML=`<span><b></b><small>${r.c} moedas</small></span><button class="btn" ${ok?"":"disabled"}>${ok?"Resgatar":"Faltam "+(r.c-R.coins)}</button><button class="del" aria-label="Tirar">×</button>`;
  row.querySelector("b").textContent=r.n;const bt=row.querySelector(".btn");
  bt.onclick=()=>{if(bt.dataset.c){J.spent=(J.spent||0)+r.c;J.log.unshift({ts:Date.now(),n:r.n,c:r.c});save();render()}else{bt.dataset.c=1;bt.textContent="Confirmar?";setTimeout(()=>{if(bt.isConnected){delete bt.dataset.c;bt.textContent="Resgatar"}},3000)}};
  row.querySelector(".del").onclick=()=>{J.rewards.splice(i,1);save();render()};shop.appendChild(row)});
 if(J.log.length)shop.insertAdjacentHTML("beforeend",`<p class="muted" style="font-size:12.5px;padding-top:6px">Último resgate: ${esc(J.log[0].n)}, ${new Date(J.log[0].ts).toLocaleDateString("pt-BR")}. Aproveite sem culpa.</p>`);
 $("#jrLv").textContent=J.limit;
}

function renderChart(){
 const N=14,t=jDate(),ks=[...Array(N)].map((_,i)=>iso(addD(t,i-N+1)));
 const W=340,H=210,L=26,top=10,bh=120,cw=(W-L-4)/N,y=h=>top+bh-(h/10)*bh;
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sono, nota do dia, cigarro, bebida e treino nos últimos 14 dias">`;
 [0,4,7,10].forEach(h=>{s+=`<line x1="${L}" x2="${W-2}" y1="${y(h)}" y2="${y(h)}" stroke="#3b2f25" ${h===7?'stroke-dasharray="3 3"':""}/><text x="${L-5}" y="${y(h)+4}" fill="#a8998a" font-size="10" text-anchor="end" font-family="JetBrains Mono,monospace">${h}h</text>`});
 const pts=[];
 ks.forEach((k,i)=>{const d=J.days[k],x=L+i*cw+cw/2;
  if(d&&d.sono!=null){const h=Math.min(d.sono,10);s+=`<rect x="${x-cw*.32}" y="${y(h)}" width="${cw*.64}" height="${y(0)-y(h)}" rx="2" fill="${h>=7?"#c98a4f":"#5a4231"}"/>`}
  const sc=dayScore(k);if(sc!=null)pts.push([x,top+bh-(sc/100)*bh]);
  const c=d&&d.c,row=(yy,on,col)=>`<circle cx="${x}" cy="${yy}" r="${on?3.4:1.6}" fill="${on?col:"#3b2f25"}"/>`;
  s+=row(top+bh+16,c&&c.cig>0,"#c46a55")+row(top+bh+32,c&&c.beb>0,"#d6a24a")+row(top+bh+48,c&&c.treino&&c.treino!=="nao","#8fae7a");
  if(i%3===0||i===N-1){const dd=fromIso(k);s+=`<text x="${x}" y="${H-2}" fill="#a8998a" font-size="9.5" text-anchor="middle" font-family="JetBrains Mono,monospace">${pad(dd.getDate())}/${pad(dd.getMonth()+1)}</text>`}
 });
 ["Cig","Beb","Tre"].forEach((n,i)=>{s+=`<text x="${L-5}" y="${top+bh+19+16*i}" fill="#a8998a" font-size="9.5" text-anchor="end">${n}</text>`});
 if(pts.length>1)s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#efe4d6" stroke-width="1.6" stroke-linejoin="round"/>`;
 pts.forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#efe4d6"/>`});
 s+="</svg>";
 $("#jrChart").innerHTML=`<div class="jr-chart">${s}</div><div class="jr-legend"><span><i style="background:#c98a4f"></i>Sono 7h+</span><span><i style="background:#5a4231"></i>Menos de 7h</span><span><i style="background:#efe4d6;border-radius:50%"></i>Nota do dia</span><span><i style="background:#c46a55;border-radius:50%"></i>Cigarro</span><span><i style="background:#d6a24a;border-radius:50%"></i>Bebida</span><span><i style="background:#8fae7a;border-radius:50%"></i>Treino</span></div>`;
}

const VERSOS=[["Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.","Mateus 11.28"],["Corramos com perseverança a carreira que nos está proposta, olhando para Jesus.","Hebreus 12.1-2"],["Em vão vos levantais de madrugada e tarde vos deitais; aos seus amados ele o dá enquanto dormem.","Salmo 127.2"],["Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.","1 Pedro 5.7"],["As misericórdias do Senhor se renovam a cada manhã.","Lamentações 3.22-23"],["O que espera no Senhor renova as forças; corre e não se cansa.","Isaías 40.31"]];
function renderMentor(){
 const t=jDate(),ks=[...Array(7)].map((_,i)=>iso(addD(t,i-6)));const D=ks.map(k=>J.days[k]).filter(Boolean);const C=D.filter(d=>d.c);
 const v=VERSOS[Math.floor(t.getTime()/(7*864e5))%VERSOS.length];
 const el=$("#jrMentor");
 if(C.length<3){el.innerHTML=`<span class="eyebrow">Palavra da semana</span><p>Ainda estou te conhecendo. Com 3 check-ins nos últimos 7 dias eu começo a comentar a semana. ${C.length?`Já são ${C.length}.`:"Comece hoje à noite."}</p><p class="mv">“${v[0]}”</p><span class="ref">${v[1]}</span>`;return}
 const sl=D.filter(d=>d.sono!=null).map(d=>d.sono),avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
 const sAvg=avg(sl),cigD=C.filter(d=>d.c.cig>0).length,free=C.filter(d=>d.c.cig===0).length,tr=C.filter(d=>d.c.treino&&d.c.treino!=="nao").length,fe=C.filter(d=>d.c.fe>=30).length,mAll=D.reduce((s,d)=>s+(d.m||[]).length,0);
 const wins=[];if(free)wins.push(`${free} ${free>1?"dias":"dia"} sem fumar`);if(tr>=3)wins.push(`${tr} treinos`);if(fe>=4)wins.push(`${fe} dias de 30 min com Deus`);if(sAvg!=null&&sAvg>=6.5)wins.push(`sono médio de ${fmtH(sAvg)}`);if(mAll>=20)wins.push(`${mAll} missões cumpridas`);
 let p1=`Semana com ${C.length} check-ins. `+(wins.length?`O que foi bom: ${wins.join(", ")}. Isso é você andando na direção do que importa.`:`Você apareceu e registrou. Isso já é o começo: não dá para mudar o que não se olha.`);
 /* padrão: sono depois de dia com cigarro ou bebida */
 let p2="";const pairs=[];ks.forEach((k,i)=>{if(i<6){const a=J.days[k],b=J.days[ks[i+1]];if(a&&a.c&&b&&b.sono!=null)pairs.push([(a.c.cig>0)||(a.c.beb>0),b.sono])}});
 const yes=pairs.filter(p=>p[0]).map(p=>p[1]),no=pairs.filter(p=>!p[0]).map(p=>p[1]);
 if(yes.length&&no.length&&Math.abs(avg(no)-avg(yes))>=.25)p2=`Repare sem julgar: depois de dias com cigarro ou bebida você dormiu em média ${fmtH(avg(yes))}; nos outros, ${fmtH(avg(no))}. É só um dado, não uma sentença.`;
 else{const an=C.filter(d=>d.c.ans!=null);const hi=an.filter(d=>d.sono!=null&&d.sono<6).map(d=>d.c.ans),lo=an.filter(d=>d.sono!=null&&d.sono>=6).map(d=>d.c.ans);
  if(hi.length&&lo.length&&avg(hi)-avg(lo)>=1)p2=`Repare: nos dias depois de noite curta a ansiedade ficou em ${avg(hi).toFixed(1)}; nos outros, ${avg(lo).toFixed(1)}. Sono é a alavanca mais barata da semana.`;
  else if(sAvg!=null&&sAvg<6.5)p2=`O sono ficou em ${fmtH(sAvg)} de média. Com seus horários, cada 15 minutos a mais conta.`}
 const fr=[["sono",sAvg!=null?sAvg/7:0,"Escolha uma noite desta semana para deitar 20 minutos mais cedo. Só uma. Marque no celular."],
  ["liberdade",C.length?1-cigD/C.length:1,"Escolha o cigarro que menos faz falta (o do carro, o depois do café) e troque por 3 respirações e um copo d'água. Só esse."],
  ["corpo",tr/4,"Treino curto conta. Nos dias corridos, abra a versão de 20 minutos e faça."],
  ["fe",fe/5,"Deixe a Bíblia aberta no lugar do café da manhã. O ambiente decide antes de você."]].sort((a,b)=>a[1]-b[1])[0];
 el.innerHTML=`<span class="eyebrow">Palavra da semana</span><p>${p1}</p>${p2?`<p>${p2}</p>`:""}<p><b>Próximo passo:</b> ${fr[2]} Faça pelo valor, mesmo sem vontade. A vontade costuma vir depois.</p><p class="mv">“${v[0]}”</p><span class="ref">${v[1]}</span>`;
}

/* ---------- check-in da noite (tela cheia) ---------- */
function openCheckin(){
 const tk=iso(jDate()),d=day(tk);const c=Object.assign({treino:null,min:null,cig:0,beb:0,cafe:false,ans:3,trab:5,fe:0,nota:""},d.c||{});
 if(!d.c){const prev=Object.keys(J.days).filter(k=>k<tk&&J.days[k].c).sort().pop();if(prev&&J.days[prev].c.cig!=null)c.cig=J.days[prev].c.cig}
 if(!d.c){try{const L=(typeof logs!=="undefined"&&logs.length?logs:store.get("pz-logs",[]));const r=L.find(r=>r.ts&&iso(new Date(r.ts))===tk);if(r){c.treino=/bike/i.test(r.tipo)?"spin":/força/i.test(r.tipo)?"forca":/mobil/i.test(r.tipo)?"mob":"corrida";c.min=r.minutos||null}}catch(e){}}
 show();$("#sTitle").textContent="Check-in da noite";stage.style.justifyContent="flex-start";
 const seg=(id,opts,val)=>`<div class="jr-seg" id="${id}">${opts.map(o=>`<button type="button" data-v="${o[0]}" aria-pressed="${String(o[0])===String(val)}">${o[1]}</button>`).join("")}</div>`;
 const step=(id,v)=>`<div class="jr-step"><button type="button" data-d="-1" data-t="${id}" aria-label="menos">−</button><output id="${id}">${v}</output><button type="button" data-d="1" data-t="${id}" aria-label="mais">+</button></div>`;
 stage.innerHTML=`<form class="log" id="jrForm" onsubmit="return false">
  <div class="field"><label for="jrcSono">Sono da última noite</label><input type="text" id="jrcSono" inputmode="decimal" placeholder="ex.: 6h15" value="${d.sono!=null?fmtH(d.sono):""}"><small>Veja no Garmin e digite. O app não lê o relógio sozinho.</small></div>
  <div class="field"><label>Treinou hoje?</label>${seg("jrcTr",[["nao","Não"],["corrida","Corrida"],["forca","Força"],["spin","Spin"],["mtb","MTB"],["mob","Mobilidade"]],c.treino||"")}</div>
  <div class="field"><label>Cigarros hoje</label>${step("jrcCig",c.cig)}<small>Sem bronca. Número honesto vale mais que número bonito.</small></div>
  <div class="field"><label>Bebida alcoólica (doses)</label>${step("jrcBeb",c.beb)}</div>
  <div class="field"><label>Café depois das 16h?</label>${seg("jrcCafe",[["false","Não"],["true","Sim"]],String(c.cafe))}</div>
  <div class="field"><label for="jrcAns">Ansiedade hoje, de 0 a 10</label><div class="rpe"><input type="range" id="jrcAns" min="0" max="10" value="${c.ans}"><output id="jrcAnsO">${c.ans}</output></div><small>Só registre. Nota alta não tira ponto.</small></div>
  <div class="field"><label for="jrcTrab">Trabalho: quanto você produziu, de 0 a 10</label><div class="rpe"><input type="range" id="jrcTrab" min="0" max="10" value="${c.trab}"><output id="jrcTrabO">${c.trab}</output></div></div>
  <div class="field"><label>Tempo com Deus (Bíblia e oração)</label>${seg("jrcFe",[[0,"0"],[10,"10 min"],[20,"20 min"],[30,"30 min"],[45,"45+"]],c.fe)}</div>
  <div class="field"><label for="jrcNota">Uma frase sobre o dia (opcional)</label><input type="text" id="jrcNota" value="${esc(c.nota||"")}" placeholder="ex.: dia pesado, mas fiz a pausa"></div>
 </form>`;
 stage.querySelectorAll(".jr-seg").forEach(g=>g.querySelectorAll("button").forEach(b=>b.onclick=()=>g.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))));
 stage.querySelectorAll(".jr-step button").forEach(b=>b.onclick=()=>{const o=$("#"+b.dataset.t);o.textContent=Math.max(0,+o.textContent+ +b.dataset.d)});
 [["#jrcAns","#jrcAnsO"],["#jrcTrab","#jrcTrabO"]].forEach(([i,o])=>{$(i).oninput=e=>{$(o).textContent=e.target.value}});
 const segV=id=>{const b=stage.querySelector(`#${id} button[aria-pressed="true"]`);return b?b.dataset.v:null};
 bottom.innerHTML=`<button class="btn" id="jrcX">Cancelar</button><button class="btn primary" id="jrcOk">Salvar</button>`;
 $("#jrcX").onclick=()=>{stage.style.justifyContent="";closeSession();tab("jornada")};
 $("#jrcOk").onclick=()=>{
  const before=compute().total;
  const sv=parseSono($("#jrcSono").value);if(sv!=null)d.sono=sv;
  d.c={treino:segV("jrcTr")||"nao",cig:+$("#jrcCig").textContent,beb:+$("#jrcBeb").textContent,cafe:segV("jrcCafe")==="true",ans:+$("#jrcAns").value,trab:+$("#jrcTrab").value,fe:+(segV("jrcFe")||0),nota:$("#jrcNota").value.trim(),ts:Date.now()};
  save();sync(tk);const R=compute(),gain=R.total-before;
  stage.innerHTML=`<span class="eyebrow">Check-in salvo</span><div class="jr-gain">${gain>=0?"+":""}${gain}</div><p class="sub">${gain>0?"pontos hoje. Boa noite, Johnny.":"Registro atualizado."}</p><p class="verse">“Em paz me deito e logo pego no sono, porque só tu, Senhor, me fazes repousar seguro.”</p><span class="ref">Salmo 4.8</span>`;
  stage.style.justifyContent="";bottom.innerHTML=`<span></span><button class="btn primary" id="jrcEnd">Fechar</button>`;
  $("#jrcEnd").onclick=()=>{closeSession();tab("jornada")};
 };
}

/* ---------- nuvem (só no app online): guarda cada dia para o Claude ler ---------- */
function sync(k){try{if(typeof db!=="undefined"&&db)db.collection("jornada").doc(k).set({data:k,...J.days[k]}).catch(()=>{})}catch(e){}}
let tries=0;const iv=setInterval(()=>{tries++;if(typeof db!=="undefined"&&db){clearInterval(iv);
 db.collection("jornada").get().then(s=>{let ch=false;s.docs.forEach(x=>{const v=x.data();if(v&&v.data&&!J.days[v.data]){const {data,...rest}=v;J.days[data]=rest;ch=true}});if(ch){save();render()}}).catch(()=>{})}
 else if(tries>20)clearInterval(iv)},1000);

$("#jrSono").onchange=e=>{const tk=iso(jDate()),v=parseSono(e.target.value);const d=day(tk);if(v==null)delete d.sono;else d.sono=v;save();sync(tk);render()};
$("#jrCheckBtn").onclick=openCheckin;
$("#jrRwAdd").onclick=()=>{const n=$("#jrRwName").value.trim(),c=parseInt($("#jrRwCost").value,10);if(!n||!(c>0))return;J.rewards.push({n,c});$("#jrRwName").value="";$("#jrRwCost").value="";save();render()};
$("#jrLm").onclick=()=>{J.limit=Math.max(0,J.limit-1);save();render()};
$("#jrLp").onclick=()=>{J.limit++;save();render()};
$("#t-jornada").addEventListener("click",render);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!$("#p-jornada").hidden)render()});
render();
})();
