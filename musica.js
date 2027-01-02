/* Música do zero — Pausa do Johnny.
   Trilha de leitura de partitura do zero ao avançado, com exercícios interativos, treino de ouvido
   (relativo e de nota absoluta) e, em cada lição, a ligação com as artes liberais.
   Abre por cima da tela Agora (window.musicaAbrir). Todo som é gerado aqui (Web Audio), funciona sem internet.
   Progresso no aparelho: localStorage "pz-mus". */
(function(){
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const C={vinho:"#8a4b3c",noite:"#1f2a38",papel:"#f0ebe3",cart:"#fffaf1",cinza:"#8a7f70",ok:"#5f8a45",erro:"#a2412f",ouro:"#c4962a",artes:"#6b5a7a"};
const KEY="pz-mus";
const st=()=>{try{return Object.assign({feito:{},abs:{n:2,h:[]},rel:{n:2,h:[]}},JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){return{feito:{},abs:{n:2,h:[]},rel:{n:2,h:[]}}}};
const salva=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};

/* ---------- notas ----------
   n = semitons a partir do Dó central (Dó4 = 0). Frequência: Lá4 = 440 Hz (norma ISO 16). */
const NOME=["Dó","Dó♯","Ré","Mi♭","Mi","Fá","Fá♯","Sol","Sol♯","Lá","Si♭","Si"];
const NAT=[0,2,4,5,7,9,11];
const hz=n=>440*Math.pow(2,(n-9)/12);
const nomeN=n=>NOME[((n%12)+12)%12];
/* posição na pauta (clave de sol): 0 = Mi4, linha de baixo. Só notas naturais ou com ♭/♯ do lado. */
const POS={0:-2,2:-1,4:0,5:1,7:2,9:3,11:4,12:5,14:6,16:7,17:8,19:9,21:10,1:-2,3:-1,6:1,8:2,10:4,13:5,15:6,18:8};
const ACID={1:"♯",3:"♭",6:"♯",8:"♯",10:"♭",13:"♯",15:"♭",18:"♯"};

/* ---------- som ---------- */
let actx=null,destrava=null,tpara=null;
function som(){try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback"}catch(e){}
 if(!destrava){destrava=new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=");destrava.setAttribute("playsinline","");destrava.loop=true;destrava.volume=0.01}
 destrava.play().catch(()=>{});
 if(!actx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;actx=new A()}if(actx.state==="suspended")actx.resume();return actx}
const TIMB={piano:[[1,1],[2,.45],[3,.22],[4,.12],[5,.06]],flauta:[[1,1],[2,.08]],corda:[[1,1],[2,.6],[3,.4],[4,.3],[5,.2],[6,.15]],orgao:[[1,1],[2,.5],[4,.35],[8,.15]]};
function toque(f,t0,dur,tim,vol){const ac=actx;const g=ac.createGain();const p=TIMB[tim||"piano"];const v=(vol||.22)/p.reduce((a,x)=>a+x[1],0)*1.6;
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.015);
 if(tim==="piano"||!tim)g.gain.exponentialRampToValueAtTime(.001,t0+dur);else{g.gain.setValueAtTime(v,t0+dur*.8);g.gain.linearRampToValueAtTime(0,t0+dur)}
 g.connect(ac.destination);p.forEach(([h,a])=>{const o=ac.createOscillator(),ga=ac.createGain();o.type="sine";o.frequency.value=f*h;ga.gain.value=a;o.connect(ga).connect(g);o.start(t0);o.stop(t0+dur+.05)})}
/* seq: lista de [n ou [n,n,n], duração em s]; devolve a duração total */
function toca(seq,op){const ac=som();if(!ac)return 0;op=op||{};let t=ac.currentTime+.08;
 seq.forEach(([n,d])=>{if(n!=null)[].concat(n).forEach(x=>toque(hz(x),t,Math.max(d,.35)*(op.leg||1.1),op.tim,op.vol));t+=d});
 const tot=t-ac.currentTime;clearTimeout(tpara);tpara=setTimeout(()=>destrava&&destrava.pause(),tot*1000+900);return tot}
function clique(forte,t){const ac=actx;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=forte?1500:1000;g.gain.setValueAtTime(forte?.35:.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.08)}
function metronomo(tempos,comp,bpm){const ac=som();if(!ac)return;const b=60/bpm;let t=ac.currentTime+.1;for(let i=0;i<tempos;i++){clique(i%comp===0,t);t+=b}clearTimeout(tpara);tpara=setTimeout(()=>destrava&&destrava.pause(),(t-ac.currentTime)*1000+600)}
/* ruído curto de notas ao acaso: apaga a nota anterior da memória (usado no treino de nota absoluta) */
function limpaOuvido(){const s=[];for(let i=0;i<7;i++)s.push([Math.floor(Math.random()*36)-12,.07]);return s}

/* ---------- desenhos ---------- */
function pauta(notas,op){op=op||{};const W=op.w||340,H=op.h||130,top=op.top||40,ls=9,x0=op.x0||62;
 const y=p=>top+4*ls-p*ls/2;let g=`<svg viewBox="0 0 ${W} ${H}" class="mz-pauta"><rect width="${W}" height="${H}" rx="14" fill="#fffaf2"/>`;
 for(let i=0;i<5;i++)g+=`<line x1="10" x2="${W-10}" y1="${top+i*ls}" y2="${top+i*ls}" stroke="#8a7f70" stroke-width="1.1"/>`;
 if(op.clave!==false)g+=`<text x="12" y="${top+4*ls+8}" font-size="52" fill="#1f2530" font-family="Bravura,'Apple Symbols','Noto Music','Segoe UI Symbol',serif">𝄞</text>`;
 if(op.arm)op.arm.forEach((a,i)=>{g+=`<text x="${44+i*8}" y="${y(a[1])+6}" font-size="20" fill="#1f2530" font-family="serif">${a[0]}</text>`});
 if(op.comp)g+=`<text x="${op.arm?56:46}" y="${top+ls*1.9}" font-size="15" font-weight="700" font-family="serif" fill="#1f2530">${op.comp[0]}</text><text x="${op.arm?56:46}" y="${top+ls*3.9}" font-size="15" font-weight="700" font-family="serif" fill="#1f2530">${op.comp[1]}</text>`;
 if(op.rot)op.rot.forEach(([p,t])=>{g+=`<text x="${W-14}" y="${y(p)+4}" font-size="10" text-anchor="end" fill="${C.vinho}" font-family="Inter,system-ui">${t}</text>`});
 const dx=(W-x0-14)/Math.max(notas.length,1);
 notas.forEach((nt,i)=>{const n=nt.n!=null?nt.n:nt;const p=POS[n];if(p==null)return;const x=x0+dx*i+dx/2,yy=y(p);const cor=nt.cor||"#1f2530";
  for(let q=-2;q>=p;q-=2)g+=`<line x1="${x-11}" x2="${x+11}" y1="${y(q)}" y2="${y(q)}" stroke="#8a7f70" stroke-width="1.1"/>`;
  for(let q=10;q<=p;q+=2)g+=`<line x1="${x-11}" x2="${x+11}" y1="${y(q)}" y2="${y(q)}" stroke="#8a7f70" stroke-width="1.1"/>`;
  if(ACID[n]&&!nt.semAcid)g+=`<text x="${x-17}" y="${yy+5}" font-size="17" fill="${cor}" font-family="serif">${ACID[n]}</text>`;
  const fig=nt.f||"sem";const vazia=fig==="semib"||fig==="min";
  g+=`<ellipse cx="${x}" cy="${yy}" rx="6.4" ry="4.6" transform="rotate(-20 ${x} ${yy})" fill="${vazia?"#fffaf2":cor}" stroke="${cor}" stroke-width="${vazia?1.8:0}"/>`;
  if(fig!=="semib"){const up=p<4;const sx=up?x+5.6:x-5.6;g+=`<line x1="${sx}" x2="${sx}" y1="${yy}" y2="${up?yy-30:yy+30}" stroke="${cor}" stroke-width="1.4"/>`;
   if(fig==="col")g+=`<path d="M${sx} ${up?yy-30:yy+30}q9 7 5 18" fill="none" stroke="${cor}" stroke-width="1.8" transform="${up?"":`scale(1,-1) translate(0,${-2*(yy+30)})`}"/>`}
  if(nt.nome)g+=`<text x="${x}" y="${H-10}" font-size="10" text-anchor="middle" fill="#8a7f70" font-family="Inter,system-ui">${nt.nome===true?nomeN(n):nt.nome}</text>`;
  if(nt.barra)g+=`<line x1="${x+dx/2}" x2="${x+dx/2}" y1="${top}" y2="${top+4*ls}" stroke="#8a7f70"/>`;
 });
 return g+`</svg>`}
/* teclado: de a até b (semitons), marca[n]=cor, nomes=true mostra o nome nas brancas */
function teclado(a,b,op){op=op||{};const brancas=[];for(let n=a;n<=b;n++)if(NAT.includes(((n%12)+12)%12))brancas.push(n);
 const W=360,ww=W/brancas.length,H=op.h||150;let g=`<svg viewBox="0 0 ${W} ${H+4}" class="mz-tec">`;
 brancas.forEach((n,i)=>{const c=(op.marca||{})[n];g+=`<rect class="mz-k" data-k="${n}" x="${i*ww+1}" y="1" width="${ww-2}" height="${H}" rx="6" fill="${c||"#fffdf8"}" stroke="#b9ad98"/>`;
  if(op.nomes)g+=`<text x="${i*ww+ww/2}" y="${H-10}" font-size="${ww<30?9:12}" text-anchor="middle" fill="${c?"#fff":"#8a7f70"}" pointer-events="none" font-family="Inter,system-ui">${nomeN(n)}${n%12===0&&op.oit?`<tspan font-size="8">${4+Math.floor(n/12)}</tspan>`:""}</text>`});
 brancas.forEach((n,i)=>{const p=n+1;if(p<=b&&!NAT.includes(((p%12)+12)%12)){const c=(op.marca||{})[p];g+=`<rect class="mz-k" data-k="${p}" x="${(i+1)*ww-ww*.3}" y="1" width="${ww*.6}" height="${H*.6}" rx="4" fill="${c||"#2a2420"}"/>`;if(op.nomes&&op.pretas)g+=`<text x="${(i+1)*ww}" y="${H*.6-8}" font-size="8" text-anchor="middle" fill="#fff" pointer-events="none">${nomeN(p)}</text>`}});
 return g+`</svg>`}
const FIG={semib:"Semibreve",min:"Mínima",sem:"Semínima",col:"Colcheia"};
const VAL={semib:4,min:2,sem:1,col:.5};
function figura(f){return pauta([{n:7,f}],{w:110,h:96,top:26,x0:30,clave:false})}

/* ---------- artes liberais ---------- */
const ARTE={"Gramática":["trivium","A arte das letras e dos nomes"],"Dialética":["trivium","A arte de distinguir e raciocinar"],"Retórica":["trivium","A arte de falar de forma que toque quem ouve"],
 "Aritmética":["quadrivium","O número em si"],"Geometria":["quadrivium","O número no espaço"],"Música":["quadrivium","O número no tempo"],"Astronomia":["quadrivium","O número no espaço e no tempo"]};

/* ---------- a trilha ----------
   Cada lição: t título, p telas curtas (HTML), ex exercício, a [arte, texto]. */
const NIV=[
 {t:"O som",s:"Grave e agudo, longo e curto, forte e fraco",l:[
  {t:"Grave e agudo",p:[
   `<p>Som é <b>vibração</b> do ar. Quanto mais vezes por segundo o ar vibra, mais <b>agudo</b> o som. Menos vezes, mais <b>grave</b>.</p><p>Essa medida se chama <b>hertz</b> (Hz): vibrações por segundo. O Lá que os músicos usam para afinar vibra <b>440 vezes por segundo</b>.</p>
   <div class="mz-duo"><button class="mz-b2" data-tocar="-27:1">▶ 110 Hz</button><button class="mz-b2" data-tocar="-15:1">▶ 220 Hz</button><button class="mz-b2" data-tocar="-3:1">▶ 440 Hz</button><button class="mz-b2" data-tocar="9:1">▶ 880 Hz</button></div><p class="mz-nota">Repare: cada um vibra o dobro do anterior e soa como a mesma nota, só que mais aguda. Isso vai ter nome daqui a pouco: oitava.</p>`],
   ex:{tipo:"agudo",n:10,passa:8},
   a:["Música","Nas artes liberais, música é o número no tempo. No século VI, Boécio escreveu que a música faz parte do quadrivium, ao lado de aritmética, geometria e astronomia, porque ela é feita de proporções que dá para medir. Os 440 Hz são exatamente isso: som virando número."]},
  {t:"Duração, força e timbre",p:[
   `<p>Todo som tem <b>4 qualidades</b>:</p><ul><li><b>Altura</b>: grave ou agudo.</li><li><b>Duração</b>: longo ou curto.</li><li><b>Intensidade</b>: forte ou fraco.</li><li><b>Timbre</b>: a "cor" do som. É o que faz um piano e uma flauta tocando a mesma nota soarem diferentes.</li></ul>
   <p>A mesma nota, Lá 440, em quatro timbres:</p><div class="mz-duo"><button class="mz-b2" data-tocar="9:1.2:piano">▶ piano</button><button class="mz-b2" data-tocar="9:1.2:flauta">▶ flauta</button><button class="mz-b2" data-tocar="9:1.2:corda">▶ corda</button><button class="mz-b2" data-tocar="9:1.2:orgao">▶ órgão</button></div>`],
   ex:{tipo:"quiz",q:[["Duas notas iguais, uma no piano e outra na flauta. O que muda?",["A altura","O timbre","Nada"],1],["Um som que vibra 880 vezes por segundo, comparado a 440, é…",["mais grave","mais agudo","mais forte"],1],["A música fica mais alta porque você aumentou o volume. Qual qualidade mudou?",["Intensidade","Altura","Timbre"],0],["Qual qualidade diz se a nota é longa ou curta?",["Timbre","Duração","Altura"],1]],passa:3},
   a:["Dialética","A dialética começa por distinguir: separar uma coisa em partes que não se confundem. Altura, duração, intensidade e timbre são 4 coisas diferentes, e quem aprende a ouvir cada uma separada já está fazendo dialética com o ouvido."]}]},
 {t:"As 7 notas",s:"Dó, Ré, Mi, Fá, Sol, Lá, Si e a oitava",l:[
  {t:"As notas no teclado",p:[
   `<p>São <b>7 notas</b>: Dó, Ré, Mi, Fá, Sol, Lá, Si. Depois do Si, volta o Dó, mais agudo, e tudo se repete.</p>
   <p>No teclado, as notas são as <b>teclas brancas</b>. Para achar o <b>Dó</b>: é a branca logo à esquerda do <b>grupo de 2 pretas</b>.</p><div data-tec="0:12:nomes"></div><p class="mz-nota">Toque nas teclas para ouvir.</p>`],
   ex:{tipo:"tecla",n:10,passa:8,notas:[0,2,4,5,7,9,11],de:0,ate:12},
   a:["Gramática","As notas são um alfabeto. Por volta do ano 1026, o monge Guido d'Arezzo deu a elas nomes de sílabas (ut, ré, mi, fá, sol, lá), tiradas do começo de cada verso de um hino que os cantores já sabiam de cor. O \"ut\" virou \"dó\" depois. Em inglês e nas cifras, as mesmas notas são letras: C D E F G A B."]},
  {t:"A oitava",p:[
   `<p>Do Dó até o próximo Dó é uma <b>oitava</b> (são 8 notas contando as duas pontas).</p><p>O Dó de cima vibra <b>exatamente o dobro</b> do Dó de baixo. Por isso os dois soam tão parecidos que recebem o mesmo nome.</p>
   <div class="mz-duo"><button class="mz-b2" data-tocar="0:1">▶ Dó (262 Hz)</button><button class="mz-b2" data-tocar="12:1">▶ Dó (523 Hz)</button><button class="mz-b2" data-tocar="[0,12]:1.6">▶ os dois juntos</button></div><p class="mz-nota">Juntos, eles quase se fundem num som só.</p>`],
   ex:{tipo:"oitava",n:10,passa:8},
   a:["Aritmética","A oitava é a razão 2 para 1, a proporção mais simples que existe depois da igualdade. A tradição grega atribui a Pitágoras a descoberta de que as consonâncias vêm de razões de números pequenos. A história dele ouvindo martelos de ferreiro é lenda, mas a física das cordas confirma: metade da corda, o dobro da vibração."]}]},
 {t:"A pauta",s:"Linhas, espaços e a clave de sol",l:[
  {t:"Pauta e clave de sol",p:[
   `<p>A <b>pauta</b> tem 5 linhas e 4 espaços. Quanto mais alta a bolinha, mais aguda a nota.</p>
   <p>O desenho do começo é a <b>clave de sol</b>. Ela enrola na <b>2ª linha</b> (contando de baixo) e diz: <b>aqui é o Sol</b>. A partir dele, subindo, linha e espaço se alternam.</p>`+"[[PAUTA1]]"+`<p>Um truque: as <b>linhas</b>, de baixo para cima, são Mi, Sol, Si, Ré, Fá. Os <b>espaços</b> são Fá, Lá, Dó, Mi.</p>`],
   ex:{tipo:"ler",n:12,passa:10,notas:[4,5,7,9,11,12,14,16,17]},
   a:["Geometria","A pauta é um gráfico: o tempo anda para a direita e o agudo fica para cima. Guido d'Arezzo também espalhou o uso das linhas para marcar a altura, no século XI. Antes disso, os cantores aprendiam a melodia de ouvido e os sinais só lembravam o contorno."]},
  {t:"O Dó central e as linhas extras",p:[
   `<p>Quando a nota passa da pauta, desenhamos um pedacinho de linha só para ela: a <b>linha suplementar</b>.</p><p>O <b>Dó central</b> fica numa linha suplementar logo abaixo da pauta. É o Dó do meio do piano. O Ré fica logo embaixo da pauta, pendurado na 1ª linha.</p>`+"[[PAUTA2]]"],
   ex:{tipo:"lertec",n:10,passa:8,notas:[0,2,4,5,7,9,11,12,14,16],de:0,ate:16},
   a:["Geometria","Aqui a geometria vira coordenada: cada nota é um ponto com lugar exato no espaço da pauta. Quem lê partitura aprende a ver distância: duas notas vizinhas ficam a meio espaço uma da outra, e isso já diz o intervalo antes de ouvir."]}]},
 {t:"O ritmo",s:"Pulso, figuras e compasso",l:[
  {t:"As figuras",p:[
   `<p>O <b>pulso</b> é a batida regular que você acompanha com o pé. Cada figura diz quantos pulsos (tempos) a nota dura:</p><div class="mz-figs">${["semib","min","sem","col"].map(f=>`<div>${figura(f)}<b>${FIG[f]}</b><span>${VAL[f]===.5?"½ tempo":VAL[f]+(VAL[f]>1?" tempos":" tempo")}</span></div>`).join("")}</div>
   <p>Cada figura vale <b>metade</b> da anterior. Ouça as quatro, com o pulso batendo:</p><button class="mz-b2" data-ritmo="4,2,1,.5,.5">▶ Semibreve, mínima, semínima, 2 colcheias</button>`],
   ex:{tipo:"valor",n:8,passa:7},
   a:["Aritmética","As figuras são frações: 1, ½, ¼, ⅛ da semibreve. Ler ritmo é fazer conta de cabeça o tempo todo. Um compasso de 4 tempos pode ser 1 semibreve, 2 mínimas, 4 semínimas ou 8 colcheias: a soma sempre fecha."]},
  {t:"O compasso",p:[
   `<p>As batidas se agrupam. A 1ª de cada grupo é mais <b>forte</b>. Cada grupo é um <b>compasso</b>, separado por uma barra na pauta.</p><ul><li><b>2/4</b>: dois tempos. FOR-te, FOR-te. Marcha, o Peixe Vivo.</li><li><b>3/4</b>: três tempos. FOR-te-fra-co. A valsa.</li><li><b>4/4</b>: quatro tempos. O mais comum.</li></ul><p>O número de cima diz quantos tempos; o de baixo, que figura vale 1 tempo (4 = semínima).</p>
   <div class="mz-duo"><button class="mz-b2" data-metro="8:2">▶ 2/4</button><button class="mz-b2" data-metro="9:3">▶ 3/4</button><button class="mz-b2" data-metro="12:4">▶ 4/4</button></div>`],
   ex:{tipo:"compasso",n:6,passa:5},
   a:["Astronomia","Os antigos mediam o tempo pelo céu: o dia, a lua, o ano, ciclos que voltam. O compasso é um ciclo pequeno que volta sempre com a batida forte no começo. Medir tempo em ciclos regulares é o que une música e astronomia no quadrivium."]}]},
 {t:"Primeira leitura",s:"Sustenido, bemol e o Peixe Vivo nas suas mãos",l:[
  {t:"Sustenido e bemol",p:[
   `<p>Entre a maioria das teclas brancas há uma <b>preta</b>. A distância de uma tecla para a vizinha, contando as pretas, é o <b>semitom</b>, o menor passo do piano.</p><ul><li><b>♯ sustenido</b>: sobe meio tom. Fá♯ é a preta à direita do Fá.</li><li><b>♭ bemol</b>: desce meio tom. Si♭ é a preta à esquerda do Si.</li></ul><p>Entre Mi e Fá, e entre Si e Dó, não há preta: ali o passo já é de meio tom.</p><div data-tec="0:12:nomes:pretas"></div>`],
   ex:{tipo:"tecla",n:10,passa:8,notas:[5,6,10,11,1,3,4,8],de:0,ate:12},
   a:["Dialética","Regra e exceção: quase todas as notas vizinhas ficam a um tom, mas Mi-Fá e Si-Dó ficam a meio tom. Entender onde a regra quebra é o que faz a escala ter forma. Sem essa exceção, todas as escalas soariam iguais."]},
  {t:"Tocar a parte B do Peixe Vivo",p:[
   `<p>O Peixe Vivo está em <b>Fá maior</b>: o ♭ no começo da pauta diz que todo Si vira Si♭. A parte B é a mais grave e a mais fácil.</p>`+"[[PEIXEB]]"+`<button class="mz-b2" data-peixe="B">▶ Ouvir a parte B</button><p>Agora toque você, nota por nota. A próxima nota acende na pauta.</p>`],
   ex:{tipo:"melodia",frase:"B"},
   a:["Retórica","Uma melodia é um discurso. A parte A do Peixe Vivo pergunta no agudo; a parte B responde no grave e cai até o Dó; a volta do A, no fim, conclui no Fá, a nota da casa. Introdução, desenvolvimento e conclusão: é a retórica feita com sons."]},
  {t:"Tocar a parte A",p:[
   `<p>A parte A sobe até o Ré agudo. Preste atenção no <b>Si♭</b>.</p>`+"[[PEIXEA]]"+`<button class="mz-b2" data-peixe="A">▶ Ouvir a parte A</button>`],
   ex:{tipo:"melodia",frase:"A"},
   a:["Música","Repetir e variar é a forma mais antiga de fazer uma canção que todo mundo lembra: A A B A A'. O povo de Minas guardou o Peixe Vivo assim, de boca em boca, sem partitura. A partitura serve para você ver a forma que o ouvido já sentia."]}]},
 {t:"Intervalos",s:"A distância entre duas notas e as razões de Pitágoras",l:[
  {t:"Medir a distância",p:[
   `<p><b>Intervalo</b> é a distância entre duas notas. Conta-se a nota de partida e a de chegada:</p><ul><li>Dó → Ré: <b>2ª</b></li><li>Dó → Mi: <b>3ª</b></li><li>Dó → Fá: <b>4ª</b></li><li>Dó → Sol: <b>5ª</b></li><li>Dó → Dó: <b>8ª</b> (oitava)</li></ul>
   <div class="mz-duo"><button class="mz-b2" data-tocar="0:.6,4:1">▶ 3ª</button><button class="mz-b2" data-tocar="0:.6,5:1">▶ 4ª</button><button class="mz-b2" data-tocar="0:.6,7:1">▶ 5ª</button><button class="mz-b2" data-tocar="0:.6,12:1">▶ 8ª</button></div><p class="mz-nota">Dica de ouvido: a 5ª soa "aberta e forte"; a 3ª, "doce"; a 4ª, "suspensa".</p>`],
   ex:{tipo:"intervalo",n:10,passa:8,ops:[4,7,12]},
   a:["Aritmética","Os intervalos mais consonantes são razões de números pequenos: oitava 2:1, quinta 3:2, quarta 4:3. Numa corda, isso é tocar a metade, dois terços ou três quartos dela. É física verificável: o Sol (392 Hz) dividido pelo Dó (262 Hz) dá quase exatamente 1,5."]},
  {t:"Consonância e dissonância",p:[
   `<p>Algumas distâncias soam <b>estáveis</b> (consonantes): 3ª, 5ª, 8ª. Outras soam <b>tensas</b>, pedindo para andar (dissonantes): a 2ª e a 7ª.</p><div class="mz-duo"><button class="mz-b2" data-tocar="[0,7]:1.6">▶ 5ª junta</button><button class="mz-b2" data-tocar="[0,2]:1.6">▶ 2ª junta</button><button class="mz-b2" data-tocar="[0,11]:1.6">▶ 7ª junta</button></div><p>Dissonância não é erro: é a tensão que faz a música andar.</p>`],
   ex:{tipo:"intervalo",n:10,passa:8,ops:[2,4,7,12]},
   a:["Geometria","Com uma régua e uma corda esticada (o monocórdio), os antigos dividiam a corda em partes iguais e ouviam o resultado. A geometria da divisão virava som. Razões simples (1:2, 2:3) soam estáveis; razões complicadas soam tensas."]}]},
 {t:"Escalas e tonalidade",s:"O desenho tom-tom-semitom",l:[
  {t:"A escala maior",p:[
   `<p>A <b>escala maior</b> sempre tem o mesmo desenho de passos: <b>tom, tom, semitom, tom, tom, tom, semitom</b>.</p><p>Começando no Dó, ela cai inteira nas brancas (os semitons já estão em Mi-Fá e Si-Dó). Começando em outra nota, aparecem as pretas.</p><div data-tec="0:12:nomes" data-marca="0,2,4,5,7,9,11,12"></div><button class="mz-b2" data-tocar="0:.35,2:.35,4:.35,5:.35,7:.35,9:.35,11:.35,12:.9">▶ Escala de Dó maior</button>`],
   ex:{tipo:"escala",de:5},
   a:["Dialética","Um padrão geral (T T S T T T S) gera casos particulares: cada nota de partida dá uma escala diferente, com o mesmo caráter. É o raciocínio do geral para o particular, a base da dialética."]},
  {t:"A armadura de clave",p:[
   `<p>Para não escrever o bemol em toda nota, ele vai logo no começo da pauta: a <b>armadura de clave</b>.</p><ul><li>Nenhum acidente: <b>Dó maior</b>.</li><li>Um bemol (Si♭): <b>Fá maior</b>, a do Peixe Vivo.</li><li>Um sustenido (Fá♯): <b>Sol maior</b>.</li></ul>`],
   ex:{tipo:"quiz",q:[["A armadura tem um bemol no Si. Qual a tonalidade?",["Dó maior","Fá maior","Sol maior"],1],["Na escala de Sol maior, qual nota leva sustenido?",["Fá","Dó","Si"],0],["Qual escala maior não tem nenhum acidente?",["Sol","Fá","Dó"],2],["O desenho da escala maior é…",["T T S T T T S","T S T T S T T","S T T T S T T"],0]],passa:3},
   a:["Gramática","A armadura é como a concordância na língua: uma regra dita uma vez, no começo, que vale para a frase toda. Quem lê partitura precisa guardar a armadura na cabeça, como quem lê um texto guarda o sujeito da oração."]}]},
 {t:"Acordes",s:"Três notas juntas: maior, menor, tensão e repouso",l:[
  {t:"Maior e menor",p:[
   `<p>Um <b>acorde</b> é um grupo de notas tocadas juntas. O mais básico é a <b>tríade</b>: 1ª, 3ª e 5ª da escala.</p><ul><li><b>Maior</b> (Dó, Mi, Sol): soa claro.</li><li><b>Menor</b> (Dó, Mi♭, Sol): soa mais escuro. Muda só uma nota, meio tom abaixo.</li></ul><div class="mz-duo"><button class="mz-b2" data-tocar="[0,4,7]:1.8">▶ Dó maior</button><button class="mz-b2" data-tocar="[0,3,7]:1.8">▶ Dó menor</button></div>`],
   ex:{tipo:"acorde",n:10,passa:8},
   a:["Aritmética","A tríade maior vibra quase na proporção 4:5:6. Três números inteiros seguidos: é uma das razões mais simples que três sons podem ter ao mesmo tempo, e por isso soa tão estável."]},
  {t:"Tensão e repouso",p:[
   `<p>Em Fá maior, três acordes acompanham quase tudo:</p><ul><li><b>I</b> (Fá): a casa, o repouso.</li><li><b>IV</b> (Si♭): sai de casa.</li><li><b>V</b> (Dó): a tensão, que pede para voltar ao I.</li></ul><button class="mz-b2" data-tocar="[5,9,12]:1,[10,14,17]:1,[0,4,7,10]:1,[5,9,12]:1.8">▶ I – IV – V – I</button><p class="mz-nota">Ouça como o V "puxa" de volta para o Fá no fim.</p>`],
   ex:{tipo:"cadencia",n:8,passa:6},
   a:["Retórica","Tensão e resolução é o que um orador faz: cria uma expectativa e depois a cumpre. O acorde V é a pergunta que o ouvido quer ver respondida; o I é a resposta. Essa é a força de convencimento da música."]}]},
];
const PROX=[["Ritmos do Brasil","Síncope, baião e samba: o balanço que desloca a batida forte"],["Os mineiros","Clube da Esquina e outros compositores de Minas: forma, harmonia e onde ouvir (texto próprio, sem letra)"],["Modos e composição","Escalas além da maior e menor, e escrever sua própria melodia"]];

const PEIXE={A:"9 12 12 10 10 14 14 12 9 12 12 10 7 10 10 9".split(" ").map(Number),B:"5 5 2 4 5 4 2 0 5 5 2 4 5 4 2 0".split(" ").map(Number)};
const subst=h=>h.replace("[[PAUTA1]]",pauta([4,5,7,9,11,12,14,16,17].map(n=>({n,nome:true}))))
 .replace("[[PAUTA2]]",pauta([0,2,4,5,7].map(n=>({n,nome:true})).concat([{n:12,nome:true,cor:C.vinho}])))
 .replace("[[PEIXEB]]",pauta(PEIXE.B.slice(0,8).map(n=>({n,f:"col",nome:true,semAcid:true})),{arm:[["♭",4]],comp:[2,4]}))
 .replace("[[PEIXEA]]",pauta(PEIXE.A.slice(0,8).map(n=>({n,f:"col",nome:true,semAcid:true})),{arm:[["♭",4]],comp:[2,4]}));

/* ---------- estado de navegação ---------- */
let pilha=[],raiz=null,EX=null;
const feitoL=(o,i,j)=>!!o.feito[i+"-"+j];
const nivelFeito=(o,i)=>NIV[i].l.every((_,j)=>feitoL(o,i,j));
const nivelAtual=o=>{for(let i=0;i<NIV.length;i++)if(!nivelFeito(o,i))return i;return NIV.length};
const aberto=(o,i)=>i<=nivelAtual(o);
const totL=NIV.reduce((a,n)=>a+n.l.length,0);

function topo(t,s,cor){return `<div class="mz-top" style="background:${cor||C.vinho}"><button class="mz-back" data-back>‹ Voltar</button><h2>${t}</h2>${s?`<p>${s}</p>`:""}</div>`}
const k=t=>`<div class="mz-k">${t}</div>`;

function inicio(){const o=st(),na=nivelAtual(o),nf=Object.keys(o.feito).length;const pct=Math.round(100*nf/totL);
 return topo("Música do zero","Ler partitura, treinar o ouvido e entender por que a música é uma arte liberal")+`<div class="mz-l">
 <div class="mz-onde"><div><small>ONDE VOCÊ ESTÁ</small><b>${na<NIV.length?`Nível ${na+1} de ${NIV.length}: ${NIV[na].t}`:"Trilha completa até o nível "+NIV.length}</b><span>${nf} de ${totL} lições · ${pct}%</span></div><div class="mz-barra"><i style="width:${pct}%"></i></div>
 ${na<NIV.length?`<button class="mz-bt" data-niv="${na}">Continuar de onde parei ›</button>`:""}</div>
 ${k("Treino de ouvido, 10 minutos por dia")}
 <button class="mz-cd" data-go="abs"><span class="mz-ic">${IC.nota}</span><span><b>Nome da nota</b><i>Ouvido absoluto: ${o.abs.n} de 12 notas no treino</i></span><em>›</em></button>
 <button class="mz-cd" data-go="rel"><span class="mz-ic">${IC.int}</span><span><b>Distância entre notas</b><i>Ouvido relativo: ${o.rel.n} de ${RELI.length} intervalos no treino</i></span><em>›</em></button>
 ${k("A trilha, do fácil ao difícil")}
 <div class="mz-tr">${NIV.map((n,i)=>{const ok=nivelFeito(o,i),ab=aberto(o,i);const d=n.l.filter((_,j)=>feitoL(o,i,j)).length;
  return `<button class="mz-nv ${ok?"ok":ab?"now":"off"}" ${ab?`data-niv="${i}"`:""}><span class="mz-dot">${ok?"✓":i+1}</span><span><b>${n.t}</b><i>${n.s}</i><small>${ab?`${d} de ${n.l.length} lições`:"Abre quando terminar o nível anterior"}</small></span></button>`}).join("")}
 ${PROX.map((p,i)=>`<div class="mz-nv off"><span class="mz-dot">${NIV.length+i+1}</span><span><b>${p[0]}</b><i>${p[1]}</i><small>Próximo lote de lições</small></span></div>`).join("")}</div>
 <button class="mz-cd" data-go="artes" style="margin-top:18px"><span class="mz-ic">${IC.roda}</span><span><b>Por que música é arte liberal</b><i>As 7 artes e onde cada lição encaixa</i></span><em>›</em></button>
 <div class="mz-fo"><b>Fontes</b><p>Lá = 440 Hz: norma ISO 16. Razões 2:1, 3:2, 4:3 e 4:5:6: acústica das cordas vibrantes (qualquer manual de física do som, como Rossing, The Science of Sound). Boécio, De institutione musica (séc. VI). Guido d'Arezzo, Micrologus (c. 1026). Treino de ouvido: Van Hedger et al. 2019, PLoS One; Wong e Wong, Universidade de Surrey, 2025.</p></div></div>`}

function nivel(i){const o=st(),n=NIV[i];
 return topo(`Nível ${i+1}: ${n.t}`,n.s)+`<div class="mz-l">${n.l.map((l,j)=>{const ok=feitoL(o,i,j),ab=j===0||feitoL(o,i,j-1);
  return `<button class="mz-cd ${ab?"":"mz-off"}" ${ab?`data-lic="${i}-${j}"`:""}><span class="mz-num ${ok?"ok":""}">${ok?"✓":j+1}</span><span><b>${l.t}</b><i>${ok?"Feita. Pode refazer quando quiser.":ab?"Explicação, exercício e arte liberal":"Abre depois da anterior"}</i><small class="mz-tag" style="background:${C.artes}">${l.a[0]}</small></span><em>${ab?"›":""}</em></button>`}).join("")}</div>`}

function licao(arg){const [i,j,pg]=arg.split("-").map(Number);const l=NIV[i].l[j];const p=pg||0;
 if(p<l.p.length)return topo(l.t,`Nível ${i+1} · lição ${j+1} de ${NIV[i].l.length}`)+`<div class="mz-l"><div class="mz-tx">${subst(l.p[p])}</div>
  <button class="mz-bt" data-lic="${i}-${j}-${p+1}">Entendi, ir para o exercício ›</button></div>`;
 return exercicio(i,j)}

/* ---------- exercícios ---------- */
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
function novoEx(i,j){const l=NIV[i].l[j],e=l.ex;EX={i,j,e,k:0,ok:0,fb:null,n:e.n||(e.q?e.q.length:e.tipo==="melodia"?PEIXE[e.frase].length:e.tipo==="escala"?8:10),pos:0,seq:[]};prox()}
function prox(){const e=EX.e;EX.fb=null;
 if(e.tipo==="agudo"){const a=Math.floor(Math.random()*24)-5;let b=a+(Math.random()<.5?-1:1)*(2+Math.floor(Math.random()*7));EX.r=[a,b];EX.certo=b>a?1:0}
 else if(e.tipo==="oitava"){const a=Math.floor(Math.random()*10)-3;const sim=Math.random()<.5;const b=a+(sim?12:sorteia([7,9,11,13,14]));EX.r=[a,b];EX.certo=sim?0:1}
 else if(e.tipo==="tecla"||e.tipo==="ler"||e.tipo==="lertec"){let n;do n=sorteia(e.notas);while(n===EX.alvo&&e.notas.length>1);EX.alvo=n}
 else if(e.tipo==="valor"){EX.alvo=sorteia(["semib","min","sem","col"])}
 else if(e.tipo==="compasso"){EX.alvo=sorteia([2,3,4])}
 else if(e.tipo==="intervalo"){EX.alvo=sorteia(e.ops);EX.base=Math.floor(Math.random()*8)-2}
 else if(e.tipo==="acorde"){EX.alvo=sorteia([4,3]);EX.base=Math.floor(Math.random()*8)-2}
 else if(e.tipo==="cadencia"){EX.alvo=sorteia(["I","V"])}
}
const INTN={2:"2ª",3:"3ª menor",4:"3ª",5:"4ª",7:"5ª",11:"7ª",12:"8ª"};
function exercicio(i,j){if(!EX||EX.i!==i||EX.j!==j)novoEx(i,j);const e=EX.e,l=NIV[i].l[j];
 if(EX.k>=EX.n&&e.tipo!=="melodia"&&e.tipo!=="escala"||EX.fim)return resultado(i,j);
 const cab=`<div class="mz-prog"><span>${e.tipo==="melodia"?`Nota ${EX.pos+1} de ${EX.n}`:e.tipo==="escala"?`Nota ${EX.seq.length+1} de 8`:`${EX.k+1} de ${EX.n}`}</span><span>${e.tipo==="melodia"||e.tipo==="escala"?"":`✓ ${EX.ok}`}</span></div>`;
 const fb=EX.fb?`<div class="mz-fb ${EX.fb[0]?"ok":"no"}">${EX.fb[1]}</div>`:"";
 let q="";
 if(e.tipo==="agudo")q=`<p class="mz-q">Toque para ouvir duas notas. Qual é a <b>mais aguda</b>?</p><button class="mz-bt" data-ouve>▶ Ouvir</button><div class="mz-ops">${["A 1ª","A 2ª"].map((t,x)=>`<button class="mz-op" data-r="${x}">${t}</button>`).join("")}</div>`;
 else if(e.tipo==="oitava")q=`<p class="mz-q">As duas notas formam uma <b>oitava</b> (mesmo nome, uma mais aguda)?</p><button class="mz-bt" data-ouve>▶ Ouvir</button><div class="mz-ops">${["Sim, oitava","Não"].map((t,x)=>`<button class="mz-op" data-r="${x}">${t}</button>`).join("")}</div>`;
 else if(e.tipo==="tecla")q=`<p class="mz-q">Toque no teclado a nota <b class="mz-big">${nomeN(EX.alvo)}</b></p>${teclado(e.de,e.ate,{marca:EX.fb&&EX.fb[2]})}`;
 else if(e.tipo==="ler")q=`<p class="mz-q">Que nota é esta?</p>${pauta([{n:EX.alvo,cor:EX.fb?(EX.fb[0]?C.ok:C.erro):"#1f2530"}],{x0:120})}<div class="mz-ops mz-ops7">${[0,2,4,5,7,9,11].map(n=>`<button class="mz-op" data-r="${n}">${NOME[n]}</button>`).join("")}</div>`;
 else if(e.tipo==="lertec")q=`<p class="mz-q">Toque no teclado a nota da pauta</p>${pauta([{n:EX.alvo}],{x0:120})}${teclado(e.de,e.ate,{marca:EX.fb&&EX.fb[2],h:120})}`;
 else if(e.tipo==="valor")q=`<p class="mz-q">Quantos tempos vale esta figura?</p><div class="mz-fig1">${figura(EX.alvo)}</div><div class="mz-ops">${["semib","min","sem","col"].map(f=>`<button class="mz-op" data-r="${f}">${VAL[f]===.5?"½":VAL[f]}</button>`).join("")}</div>`;
 else if(e.tipo==="compasso")q=`<p class="mz-q">Ouça o metrônomo. A batida forte vem a cada quantos tempos?</p><button class="mz-bt" data-ouve>▶ Ouvir</button><div class="mz-ops">${[2,3,4].map(n=>`<button class="mz-op" data-r="${n}">${n}/4</button>`).join("")}</div>`;
 else if(e.tipo==="intervalo")q=`<p class="mz-q">Que intervalo é este?</p><button class="mz-bt" data-ouve>▶ Ouvir</button><div class="mz-ops">${e.ops.map(n=>`<button class="mz-op" data-r="${n}">${INTN[n]}</button>`).join("")}</div>`;
 else if(e.tipo==="acorde")q=`<p class="mz-q">O acorde é maior ou menor?</p><button class="mz-bt" data-ouve>▶ Ouvir</button><div class="mz-ops">${[[4,"Maior (claro)"],[3,"Menor (escuro)"]].map(([n,t])=>`<button class="mz-op" data-r="${n}">${t}</button>`).join("")}</div>`;
 else if(e.tipo==="cadencia")q=`<p class="mz-q">Você ouve o acorde I (Fá) e depois outro. O último soa como <b>repouso</b> (I) ou <b>tensão</b> (V)?</p><button class="mz-bt" data-ouve>▶ Ouvir</button><div class="mz-ops">${[["I","Repouso (I)"],["V","Tensão (V)"]].map(([n,t])=>`<button class="mz-op" data-r="${n}">${t}</button>`).join("")}</div>`;
 else if(e.tipo==="quiz"){const [p,ops]=e.q[EX.k];q=`<p class="mz-q">${p}</p><div class="mz-ops mz-col">${ops.map((t,x)=>`<button class="mz-op" data-r="${x}">${t}</button>`).join("")}</div>`}
 else if(e.tipo==="melodia"){const fr=PEIXE[e.frase];const ini=EX.pos<8?0:8;
  q=`<p class="mz-q">Toque a nota que está acesa</p>${pauta(fr.slice(ini,ini+8).map((n,x)=>({n,f:"col",nome:true,semAcid:true,cor:ini+x===EX.pos?C.erro:ini+x<EX.pos?C.ok:"#1f2530"})),{arm:[["♭",4]],comp:[2,4]})}${teclado(0,14,{marca:EX.fb&&EX.fb[2],h:120,nomes:true})}<button class="mz-b2" data-peixe="${e.frase}">▶ Ouvir a frase</button>`}
 else if(e.tipo==="escala"){const alvoS=[0,2,4,5,7,9,11,12].map(x=>x+e.de);const marca={};EX.seq.forEach(n=>marca[n]=C.ok);if(EX.fb&&EX.fb[2])Object.assign(marca,EX.fb[2]);
  q=`<p class="mz-q">Monte a escala de <b>${nomeN(e.de)} maior</b>: comece no ${nomeN(e.de)} e siga T T S T T T S.</p>${teclado(0,19,{marca,h:120,nomes:true})}<p class="mz-nota">Passos feitos: ${EX.seq.map(nomeN).join(" → ")||"nenhum"}</p>`}
 return topo(l.t,"Exercício")+`<div class="mz-l">${cab}${fb}${q}</div>`}
function ouveEx(){const e=EX.e;
 if(e.tipo==="agudo"||e.tipo==="oitava")toca([[EX.r[0],.9],[EX.r[1],1.1]]);
 else if(e.tipo==="compasso")metronomo(EX.alvo*3,EX.alvo,110);
 else if(e.tipo==="intervalo")toca([[EX.base,.8],[EX.base+EX.alvo,1.1],[[EX.base,EX.base+EX.alvo],1.4]]);
 else if(e.tipo==="acorde")toca([[[EX.base,EX.base+EX.alvo,EX.base+7],1.8]]);
 else if(e.tipo==="cadencia")toca([[[5,9,12],1.1],[EX.alvo==="I"?[5,9,12]:[0,4,7,10],1.6]])}
function responde(r){if(EX.lock)return;const e=EX.e;let certo,msg;
 if(e.tipo==="agudo"||e.tipo==="oitava"){certo=+r===EX.certo;msg=certo?"Isso!":"Não foi dessa vez. Ouça de novo a resposta."}
 else if(e.tipo==="ler"){certo=+r===EX.alvo;msg=certo?`Isso, é ${NOME[EX.alvo]}.`:`Era ${NOME[EX.alvo]}.`}
 else if(e.tipo==="valor"){certo=r===EX.alvo;msg=certo?`Isso: ${FIG[EX.alvo]}.`:`É a ${FIG[EX.alvo].toLowerCase()}: ${VAL[EX.alvo]===.5?"½ tempo":VAL[EX.alvo]+" tempo(s)"}.`}
 else if(e.tipo==="compasso"){certo=+r===EX.alvo;msg=certo?"Isso!":`Era ${EX.alvo}/4.`}
 else if(e.tipo==="intervalo"||e.tipo==="acorde"){certo=+r===EX.alvo;msg=certo?"Isso!":`Era ${e.tipo==="acorde"?(EX.alvo===4?"maior":"menor"):INTN[EX.alvo]}.`}
 else if(e.tipo==="cadencia"){certo=r===EX.alvo;msg=certo?"Isso!":`Era ${EX.alvo==="I"?"repouso (I)":"tensão (V)"}.`}
 else if(e.tipo==="quiz"){certo=+r===e.q[EX.k][2];msg=certo?"Isso!":`Resposta: ${e.q[EX.k][1][e.q[EX.k][2]]}.`}
 if(certo)EX.ok++;EX.k++;EX.fb=[certo,msg];
 if(!certo&&(e.tipo==="agudo"||e.tipo==="oitava"))toca([[EX.r[0],.7],[EX.r[1],.9]]);
 if(!certo&&(e.tipo==="intervalo"||e.tipo==="acorde"||e.tipo==="cadencia"))ouveEx();
 if(e.tipo==="ler")toca([[EX.alvo,.8]]);
 redesenha(certo?650:1500)}
function teclaEx(n){const e=EX.e;n=+n;toca([[n,.6]]);
  if((e.tipo==="tecla"||e.tipo==="lertec")&&EX.lock)return;
 if(e.tipo==="tecla"||e.tipo==="lertec"){const certo=n===EX.alvo;if(certo)EX.ok++;EX.k++;EX.fb=[certo,certo?`Isso, ${nomeN(n)}.`:`Essa é ${nomeN(n)}. A ${nomeN(EX.alvo)} está marcada.`,certo?{[n]:C.ok}:{[n]:C.erro,[EX.alvo]:C.ok}];redesenha(certo?600:1500,true)}
 else if(e.tipo==="melodia"){const fr=PEIXE[e.frase];const alvo=fr[EX.pos];if(n===alvo){EX.pos++;EX.ok++;EX.fb=null;if(EX.pos>=fr.length){EX.fim=true;EX.k=EX.n;toca(fr.map(x=>[x,.32]).concat([[fr[fr.length-1],.6]]))}}else{EX.fb=[false,`Essa é ${nomeN(n)}. A nota acesa é ${nomeN(alvo)}.`,{[n]:C.erro,[alvo]:C.ok}];EX.erros=(EX.erros||0)+1}pinta()}
 else if(e.tipo==="escala"){const alvoS=[0,2,4,5,7,9,11,12].map(x=>x+e.de);const alvo=alvoS[EX.seq.length];
  if(n===alvo){EX.seq.push(n);EX.fb=null;if(EX.seq.length===8){EX.fim=true;EX.ok=8;setTimeout(()=>toca(alvoS.map(x=>[x,.3])),300)}}
  else{const passo=EX.seq.length?alvo-EX.seq[EX.seq.length-1]:0;EX.fb=[false,EX.seq.length?`Aqui o passo é ${passo===1?"semitom (a vizinha, contando as pretas)":"tom (pula uma tecla, contando as pretas)"}.`:`Comece no ${nomeN(e.de)}.`,{[n]:C.erro}];EX.erros=(EX.erros||0)+1}pinta()}}
function redesenha(ms,tec){EX.lock=true;pinta();setTimeout(()=>{if(!raiz||!EX)return;EX.lock=false;const top=pilha[pilha.length-1];if(top[0]!==licao)return;if(EX.k<EX.n){prox();pinta();if(["agudo","oitava","compasso","intervalo","acorde","cadencia"].includes(EX.e.tipo))setTimeout(ouveEx,250)}else pinta()},ms)}
function resultado(i,j){const e=EX.e,l=NIV[i].l[j];const passa=e.tipo==="melodia"||e.tipo==="escala"?true:EX.ok>=(e.passa||Math.ceil(EX.n*.8));
 const o=st();if(passa){o.feito[i+"-"+j]=1;salva(o)}
 const ult=j===NIV[i].l.length-1;const arte=ARTE[l.a[0]];
 return topo(passa?"Passou!":"Quase",passa?`${l.t} · lição feita`:`${EX.ok} de ${EX.n}. Precisa de ${e.passa}.`,passa?C.ok:C.vinho)+`<div class="mz-l">
 ${e.tipo==="melodia"?`<p class="mz-tx">Você tocou a parte ${e.frase} inteira${EX.erros?`, com ${EX.erros} tropeço${EX.erros>1?"s":""}`:" sem errar nenhuma nota"}.</p>`:e.tipo==="escala"?`<p class="mz-tx">Escala montada: ${[0,2,4,5,7,9,11,12].map(x=>nomeN(x+e.de)).join(" · ")}. Repare no Si♭: é o semitom entre a 3ª e a 4ª nota.</p>`:`<p class="mz-tx">Você acertou <b>${EX.ok} de ${EX.n}</b>.</p>`}
 <div class="mz-arte"><small>ARTES LIBERAIS · ${l.a[0].toUpperCase()} (${arte[0]})</small><b>${arte[1]}</b><p>${l.a[1]}</p></div>
 ${passa?(ult?(i<NIV.length-1?`<button class="mz-bt" data-niv="${i+1}">Nível ${i+2}: ${NIV[i+1].t} ›</button>`:`<button class="mz-bt" data-back>Voltar</button>`):`<button class="mz-bt" data-lic="${i}-${j+1}">Próxima lição: ${NIV[i].l[j+1].t} ›</button>`):`<button class="mz-bt" data-refaz="${i}-${j}">Tentar de novo</button>`}
 <button class="mz-b2" data-home>Ver a trilha</button></div>`}

/* ---------- treino de ouvido ---------- */
/* Nota absoluta: como nos estudos com adultos (Van Hedger 2019; Wong e Wong 2025): poucas notas no começo,
   oitava e timbre mudam a cada vez e um ruído de notas apaga a anterior, para não dar para comparar.
   Entra uma nota nova quando você acerta 90% das últimas 20. */
const ORDEM=[0,6,9,3,7,1,10,4,11,5,2,8]; // Dó, Fá♯, Lá, Mi♭, Sol, Dó♯, Si♭, Mi, Si, Fá, Ré, Sol♯: vizinhas longe uma da outra
const RELI=[[12,"8ª"],[7,"5ª"],[4,"3ª maior"],[5,"4ª"],[3,"3ª menor"],[2,"2ª maior"],[9,"6ª maior"],[10,"7ª menor"],[1,"2ª menor"],[6,"trítono"],[8,"6ª menor"],[11,"7ª maior"]];
let TR=null;
function treino(modo){const o=st(),s=o[modo];if(!TR||TR.modo!==modo)TR={modo,alvo:null,fb:null,ses:0,ok:0};
 const h=s.h.slice(-20),taxa=h.length?Math.round(100*h.filter(Boolean).length/h.length):0;
 const ativos=modo==="abs"?ORDEM.slice(0,s.n):RELI.slice(0,s.n);
 const info=modo==="abs"?`<p class="mz-tx">Ouça a nota e diga o <b>nome</b>. A oitava e o timbre mudam de propósito: o que fica é o "jeito" de cada nota. Comece com poucas; quando acertar 90% das últimas 20, entra uma nova.</p>`:`<p class="mz-tx">Ouça duas notas e diga a <b>distância</b> entre elas. É o ouvido que todo músico usa para tocar de ouvido e ler partitura cantando. Quando acertar 90% das últimas 20, entra um intervalo novo.</p>`;
 return topo(modo==="abs"?"Nome da nota":"Distância entre notas",modo==="abs"?"Treino de ouvido absoluto":"Treino de ouvido relativo",C.noite)+`<div class="mz-l">${info}
 <div class="mz-stat"><div><b>${s.n}</b>${modo==="abs"?"notas no treino":"intervalos no treino"}</div><div><b>${taxa}%</b>acerto nas últimas ${h.length||20}</div><div><b>${TR.ok}/${TR.ses}</b>nesta sessão</div></div>
 ${TR.fb?`<div class="mz-fb ${TR.fb[0]?"ok":"no"}">${TR.fb[1]}</div>`:""}
 <button class="mz-bt" data-tr="ouve">${TR.alvo==null?"▶ Tocar":"▶ Tocar de novo"}</button>
 <div class="mz-ops ${ativos.length>4?"mz-ops4":""}">${ativos.map(a=>modo==="abs"?`<button class="mz-op" data-tr="r:${a}">${NOME[a]}</button>`:`<button class="mz-op" data-tr="r:${a[0]}">${a[1]}</button>`).join("")}</div>
 ${modo==="abs"?`<p class="mz-nota">As notas de referência, para ouvir quando quiser:</p><div class="mz-duo">${ativos.map(a=>`<button class="mz-b2" data-tocar="${a}:1">${NOME[a]}</button>`).join("")}</div>`:""}
 <div class="mz-arte"><small>O QUE A CIÊNCIA DIZ</small><p>${modo==="abs"?"Em 2019, adultos treinaram 8 semanas: a maioria melhorou pouco, mas o melhor chegou ao nível de quem nasce com ouvido absoluto e manteve por 4 meses (PLoS One). Em 2025, 12 músicos adultos treinaram 8 semanas e passaram a acertar em média 7 das 12 notas com 90% de acerto; 2 acertaram todas (Universidade de Surrey). Dá para avançar, mas não é garantido para todo mundo.":"O ouvido relativo se treina em qualquer idade e é o que mais ajuda a ler, cantar e tocar. A ordem vai dos intervalos mais fáceis de ouvir (8ª, 5ª) aos mais difíceis."}</p></div></div>`}
function treinoOuve(){const o=st(),s=o[TR.modo];
 if(TR.modo==="abs"){if(TR.alvo==null){TR.alvo=sorteia(ORDEM.slice(0,s.n));TR.oit=sorteia([-12,0,12]);TR.tim=sorteia(["piano","flauta","corda","orgao"])}
  toca(limpaOuvido().concat([[null,.5],[TR.alvo+TR.oit,1.4]]),{tim:TR.tim,leg:1.1})}
 else{if(TR.alvo==null){TR.alvo=sorteia(RELI.slice(0,s.n))[0];TR.base=Math.floor(Math.random()*12)-5;TR.desce=Math.random()<.3}
  const a=TR.base,b=TR.desce?TR.base-TR.alvo:TR.base+TR.alvo;toca([[a,.8],[b,1.2]])}}
function treinoResp(r){if(TR.alvo==null)return treinoOuve();const o=st(),s=o[TR.modo];r=+r;const certo=r===TR.alvo;
 s.h.push(certo?1:0);if(s.h.length>60)s.h=s.h.slice(-60);TR.ses++;if(certo)TR.ok++;
 const h=s.h.slice(-20);let novo="";const max=TR.modo==="abs"?12:RELI.length;
 if(h.length>=20&&h.filter(Boolean).length>=18&&s.n<max){s.n++;s.h=[];novo=TR.modo==="abs"?` Nova nota no treino: <b>${NOME[ORDEM[s.n-1]]}</b>.`:` Novo intervalo: <b>${RELI[s.n-1][1]}</b>.`}
 salva(o);
 const nomeR=TR.modo==="abs"?NOME[TR.alvo]:RELI.find(x=>x[0]===TR.alvo)[1];
 TR.fb=[certo,(certo?`Isso: ${nomeR}.`:`Era ${nomeR}.`)+novo];
 if(!certo){if(TR.modo==="abs")toca([[TR.alvo+TR.oit,1.2]],{tim:TR.tim});else toca([[TR.base,.6],[TR.desce?TR.base-TR.alvo:TR.base+TR.alvo,.9]])}
 TR.alvo=null;pinta();setTimeout(()=>{if(raiz&&pilha[pilha.length-1][0]===treino)treinoOuve()},certo?900:2200)}

function artes(){return topo("Por que música é arte liberal","As 7 artes e a música no meio delas",C.artes)+`<div class="mz-l">
 <p class="mz-tx">Na escola antiga, as 7 artes liberais eram divididas em dois grupos. O <b>trivium</b> (gramática, dialética, retórica) cuida da palavra. O <b>quadrivium</b> (aritmética, geometria, música, astronomia) cuida do número.</p>
 <p class="mz-tx">A música ficou no quadrivium porque é <b>número no tempo</b>: as consonâncias são razões (2:1, 3:2, 4:3) e o ritmo é fração. Mas ler e fazer música também usa o trivium: a partitura tem alfabeto e regras (gramática), exige distinguir e comparar (dialética) e é feita para tocar quem ouve (retórica).</p>
 ${Object.entries(ARTE).map(([n,[g,d]])=>{const ls=[];NIV.forEach((nv,i)=>nv.l.forEach((l,j)=>{if(l.a[0]===n)ls.push(`${i+1}.${j+1} ${l.t}`)}));return `<div class="mz-ar"><b>${n}</b> <i>${g}</i><p>${d}</p><span>${ls.join(" · ")||"—"}</span></div>`}).join("")}
 <p class="mz-nota">Boécio, De institutione musica (séc. VI), juntou a música às outras artes do número. Isso é história das ideias; as razões das notas são física que se mede.</p></div>`}

const IC={nota:`<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#263245"/><circle cx="26" cy="42" r="8" fill="#f4eee4"/><path d="M34 42V14l14 4" stroke="#f4eee4" stroke-width="4" fill="none"/></svg>`,
 int:`<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#8a4b3c"/><circle cx="20" cy="40" r="6" fill="#f4eee4"/><circle cx="44" cy="24" r="6" fill="#f4eee4"/><path d="M24 36l16-9" stroke="#e7c27a" stroke-width="3" stroke-dasharray="3 3"/></svg>`,
 roda:`<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#6b5a7a"/><circle cx="32" cy="32" r="20" fill="none" stroke="#f4eee4" stroke-width="2"/>${[0,1,2,3,4,5,6].map(i=>{const a=i/7*Math.PI*2-Math.PI/2;return `<circle cx="${32+20*Math.cos(a)}" cy="${32+20*Math.sin(a)}" r="4" fill="${i===5?"#e7c27a":"#f4eee4"}"/>`}).join("")}<circle cx="32" cy="32" r="6" fill="#e7c27a"/></svg>`};

const CSS=`.mz{position:fixed;inset:0;z-index:10002;background:${C.papel};color:#1f2a38;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Inter,-apple-system,system-ui,sans-serif}
.mz *{box-sizing:border-box}.mz-c{max-width:760px;margin:0 auto;padding-bottom:60px}
.mz button{font:inherit;color:#1f2a38;cursor:pointer;background:none;border:0;text-align:left;padding:0;-webkit-tap-highlight-color:transparent}
.mz-top{color:#f4eee4;padding:calc(env(safe-area-inset-top,0px) + 20px) 22px 22px}.mz-top h2{font-family:Fraunces,Georgia,serif;font-size:27px;font-weight:600;margin:10px 0 0;line-height:1.15;color:#f4eee4}.mz-top p{font-size:14px;opacity:.85;margin:6px 0 0;line-height:1.4;color:#f4eee4}
.mz .mz-back{color:#f4eee4!important;opacity:.85;font-size:14px;padding:6px 0}
.mz-l{padding:8px 20px}
.mz-k{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:${C.cinza};margin:24px 0 8px;font-weight:600}
.mz-onde{background:${C.cart};border-radius:20px;padding:16px;margin-top:10px;box-shadow:0 1px 0 #e3dccf}.mz-onde small{font-size:10.5px;letter-spacing:.12em;color:${C.vinho};font-weight:700}.mz-onde b{display:block;font-size:17px;margin-top:4px}.mz-onde span{font-size:13px;color:#7b7263}
.mz-barra{height:8px;background:#ece3d4;border-radius:9px;margin-top:10px;overflow:hidden}.mz-barra i{display:block;height:100%;background:${C.vinho};border-radius:9px}
.mz-cd{display:flex!important;gap:14px;align-items:center;background:${C.cart}!important;border-radius:18px;padding:12px 14px!important;margin:10px 0;width:100%;box-shadow:0 1px 0 #e3dccf}.mz-cd.mz-off{opacity:.5}
.mz-ic{flex:0 0 54px;height:54px;border-radius:14px;overflow:hidden;display:block}.mz-ic svg{width:100%;height:100%;display:block}
.mz-cd b{display:block;font-size:15.5px}.mz-cd i{font-style:normal;color:#7b7263;font-size:13px;display:block;margin-top:2px}.mz-cd em{margin-left:auto;font-style:normal;color:#b2a58f;font-size:22px}
.mz-num{flex:0 0 36px;height:36px;border-radius:50%;background:#efe5d2;display:flex;align-items:center;justify-content:center;font-weight:700;color:${C.vinho}}.mz-num.ok{background:${C.ok};color:#fff}
.mz-tag{display:inline-block;color:#fff;font-size:10.5px;border-radius:99px;padding:2px 8px;margin-top:5px}
.mz-tr{position:relative}.mz-nv{display:flex!important;gap:12px;align-items:flex-start;width:100%;padding:10px 0!important}.mz-nv b{display:block;font-size:15px}.mz-nv i{font-style:normal;display:block;font-size:13px;color:#6d6457}.mz-nv small{display:block;font-size:11.5px;color:${C.cinza};margin-top:2px}
.mz-dot{flex:0 0 34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;background:#e7dfd1;color:#8a7f70}
.mz-nv.now .mz-dot{background:${C.vinho};color:#fff;box-shadow:0 0 0 5px #ecd9cf}.mz-nv.ok .mz-dot{background:${C.ok};color:#fff}.mz-nv.off{opacity:.55}
.mz-tx{font-size:15.5px;line-height:1.55}.mz-tx p{margin:10px 0}.mz-tx ul{padding-left:20px;margin:8px 0}.mz-tx li{margin:5px 0}.mz-tx b{color:#5e2f22}
.mz-pauta{width:100%;max-width:440px;height:auto;display:block;margin:12px auto}
.mz-tec{width:100%;max-width:520px;height:auto;display:block;margin:12px auto;touch-action:manipulation}.mz-k:active{opacity:.7}
.mz-duo{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.mz-duo .mz-b2{flex:1 1 40%;margin:0}
.mz-bt{display:block!important;width:100%;margin-top:14px;background:${C.noite}!important;color:#fff!important;border-radius:14px;padding:14px!important;text-align:center!important;font-size:15px}
.mz-b2{display:block!important;width:100%;margin-top:8px;border:1px solid #cfc5b4!important;background:${C.cart}!important;border-radius:14px;padding:11px!important;text-align:center!important;font-size:14px}
.mz-nota{font-size:12.5px;color:#7b7263;line-height:1.45;margin:10px 0}
.mz-figs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}.mz-figs div{background:${C.cart};border-radius:14px;padding:6px;text-align:center}.mz-figs svg{width:100%;height:auto}.mz-figs b{display:block;font-size:12px}.mz-figs span{font-size:11.5px;color:#7b7263}
.mz-fig1{max-width:180px;margin:0 auto}.mz-fig1 svg{width:100%}
.mz-prog{display:flex;justify-content:space-between;font-size:13px;color:${C.cinza};margin:6px 0}
.mz-q{font-size:16.5px;line-height:1.45;text-align:center;margin:16px 0 6px}.mz-big{font-family:Fraunces,Georgia,serif;font-size:30px;color:${C.vinho};display:block;margin-top:4px}
.mz-ops{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}.mz-ops.mz-col{grid-template-columns:1fr}.mz-ops7{grid-template-columns:repeat(4,1fr)}.mz-ops4{grid-template-columns:repeat(3,1fr)}
.mz-op{display:block!important;background:${C.cart}!important;border:1.5px solid #ddd3c2!important;border-radius:14px;padding:14px 8px!important;text-align:center!important;font-size:15px;font-weight:600}.mz-op:active{background:#efe5d2!important}
.mz-fb{border-radius:14px;padding:10px 14px;margin:8px 0;font-size:14.5px;font-weight:600;text-align:center}.mz-fb.ok{background:#e4eedb;color:#3d6a2a}.mz-fb.no{background:#f4e0da;color:#8a3325}
.mz-arte{background:#ebe5f0;border-radius:18px;padding:14px 16px;margin:16px 0}.mz-arte small{font-size:10.5px;letter-spacing:.1em;color:${C.artes};font-weight:700}.mz-arte b{display:block;font-family:Fraunces,Georgia,serif;font-size:17px;margin:4px 0}.mz-arte p{margin:4px 0 0;font-size:14.5px;line-height:1.55}
.mz-stat{display:flex;gap:8px;margin:12px 0}.mz-stat div{flex:1;background:${C.cart};border-radius:14px;padding:10px;font-size:12px;color:#6d6457;line-height:1.3}.mz-stat b{display:block;font-family:Fraunces,Georgia,serif;font-size:22px;color:#1f2a38}
.mz-ar{background:${C.cart};border-radius:14px;padding:10px 14px;margin:8px 0}.mz-ar b{font-size:15px}.mz-ar i{font-style:normal;font-size:12px;color:${C.artes}}.mz-ar p{margin:2px 0;font-size:13.5px;color:#4d463c}.mz-ar span{font-size:12px;color:${C.vinho}}
.mz-fo{font-size:11.5px;color:${C.cinza};margin-top:22px;line-height:1.45}.mz-fo b{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px}.mz-fo p{margin:3px 0}
@media (min-width:900px){.mz-top{border-radius:0 0 22px 22px}.mz-l{padding:8px 28px}}`;

const TELAS={abs:()=>treino("abs"),rel:()=>treino("rel"),artes};
function vai(fn,arg){pilha.push([fn,arg]);pinta()}
function volta(){pilha.pop();if(!pilha.length){raiz.remove();raiz=null;return}pinta()}
function pinta(){const [fn,arg]=pilha[pilha.length-1];const c=raiz.querySelector(".mz-c");c.innerHTML=fn(arg);if(!pinta.manter)raiz.scrollTo(0,0);liga(c)}
function parseSeq(s){return s.split(",").map(p=>{const [n,d,t]=p.split(":");return [n.startsWith("[")?JSON.parse(n):+n,+d,t]})}
function liga(c){c.onclick=ev=>{const t=ev.target.closest("[data-back],[data-home],[data-go],[data-niv],[data-lic],[data-refaz],[data-tocar],[data-ritmo],[data-metro],[data-peixe],[data-ouve],[data-r],[data-k],[data-tr]");if(!t)return;const d=t.dataset;
 if(d.back!=null)return volta();
 if(d.home!=null){pilha=[[inicio]];return pinta()}
 if(d.go)return vai(TELAS[d.go]);
 if(d.niv!=null){pilha=[[inicio],[nivel,+d.niv]];return pinta()}
 if(d.lic){const p=d.lic.split("-");if(p.length===2){EX=null;pilha=[[inicio],[nivel,+p[0]],[licao,d.lic]]}else pilha[pilha.length-1]=[licao,d.lic];return pinta()}
 if(d.refaz){EX=null;pilha[pilha.length-1]=[licao,d.refaz+"-99"];return pinta()}
 if(d.tocar){const s=parseSeq(d.tocar);return toca(s.map(x=>[x[0],x[1]]),{tim:s[0][2]})}
 if(d.ritmo){const v=d.ritmo.split(",").map(Number);const b=.55;const ac=som();if(!ac)return;let tt=ac.currentTime+.1;const tot=v.reduce((a,x)=>a+x,0);for(let q=0;q<tot;q++)clique(q%4===0,tt+q*b);toca(v.map(x=>[7,x*b]),{leg:.9});return}
 if(d.metro){const [n,cp]=d.metro.split(":").map(Number);return metronomo(n,cp,110)}
 if(d.peixe){return toca(PEIXE[d.peixe].map(n=>[n,.33]))}
 if(d.ouve!=null)return ouveEx();
 if(d.r!=null)return responde(d.r);
 if(d.k!=null){const top=pilha[pilha.length-1];if(top[0]===licao&&EX&&["tecla","lertec","melodia","escala"].includes(EX.e.tipo)&&!EX.fim)return teclaEx(d.k);return toca([[+d.k,.8]])}
 if(d.tr){if(d.tr==="ouve")return treinoOuve();return treinoResp(d.tr.slice(2))}
}}
/* telas da lição que têm teclado solto (data-tec="de:até:nomes:pretas", data-marca) */
function abrir(alvo){if(!document.getElementById("mz-css")){const s=document.createElement("style");s.id="mz-css";s.textContent=CSS;document.head.appendChild(s)}
 raiz&&raiz.remove();raiz=document.createElement("div");raiz.className="mz";raiz.innerHTML=`<div class="mz-c"></div>`;document.body.appendChild(raiz);
 new MutationObserver(()=>{raiz&&raiz.querySelectorAll("[data-tec]:not([data-ok])").forEach(el=>{const [a,b,...f]=el.dataset.tec.split(":");const marca={};(el.dataset.marca||"").split(",").filter(Boolean).forEach(n=>marca[+n]="#e7c27a");el.innerHTML=teclado(+a,+b,{nomes:f.includes("nomes"),pretas:f.includes("pretas"),marca});el.dataset.ok=1})}).observe(raiz,{childList:true,subtree:true});
 pilha=[[inicio]];if(alvo&&TELAS[alvo])pilha.push([TELAS[alvo]]);pinta()}
window.musicaAbrir=abrir;
})();
