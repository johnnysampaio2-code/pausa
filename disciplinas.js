/* Disciplinas — Pausa do Johnny.
   As 12 disciplinas do livro "Celebração da disciplina" (Richard J. Foster, Ed. Vida, 2007),
   em RESUMO, com capítulo e página. Nenhuma oração ou texto espiritual escrito pelo app.
   Desenhos próprios em SVG. Registro do que praticou só no aparelho (localStorage pz-disc).
   Funciona sem internet. Precisa de disciplinas-dados.js antes. */
(function(){
const LS="pz-disc";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>localStorage.setItem(LS,JSON.stringify(o));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DD=()=>window.discDados;
/* o dia vira às 4h, como no resto do app */
const hoje=(d=new Date())=>{const x=new Date(d.getTime()-4*3600e3);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const diaMenos=n=>hoje(new Date(Date.now()-n*864e5));

/* ================= DESENHOS ================= */
const INK="#2a2320",PELE="#f1d4b5",RUST="#b4552f",BG="#f6efe1",OK="#4f7a3a",AZ="#3d6f8e",OURO="#d9a441",PAPEL="#fbf6ea";
const L=(x1,y1,x2,y2,c=INK,w=2.2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const P=(d,f="none",c=INK,w=2.2)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f=PELE,c=INK,w=2.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const R=(x,y,w,h,f,rx=3,c=INK,sw=2.2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${c}" stroke-width="${sw}"/>`;
const T=(x,y,t,c=INK,s=10,a="middle")=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="700" text-anchor="${a}" font-family="ui-monospace,Menlo,monospace">${t}</text>`;
const CHAO=(y=140)=>L(20,y,300,y,"#c9bba4",2);
/* boneco sentado numa cadeira, de lado, palmas para cima */
function sentado(x,y,maos="cima"){
 let g=R(x-6,y+8,34,6,"#c79a6b",2)+L(x-4,y+14,x-4,y+44)+L(x+26,y+14,x+26,y+44)+L(x-6,y+8,x-6,y-34,INK,3);
 g+=P(`M${x+2} ${y+6} L${x+4} ${y-28}`,"none",AZ,10)+C(x+6,y-40,10);
 g+=P(`M${x+6} ${y+6} L${x+30} ${y+6} L${x+30} ${y+40}`,"none",INK,7)+L(x+30,y+40,x+38,y+40,INK,4);
 g+=P(`M${x+6} ${y-22} L${x+16} ${y-2} L${x+28} ${y}`,"none",PELE,5);
 g+=maos==="cima"?P(`M${x+24} ${y-3} q4 -4 8 0`,"none",INK,2):P(`M${x+24} ${y+1} q4 4 8 0`,"none",INK,2);
 return g;
}
const SOL=(x,y)=>C(x,y,12,OURO,INK,2)+[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return L(x+17*Math.cos(r),y+17*Math.sin(r),x+23*Math.cos(r),y+23*Math.sin(r),OURO,2.5)}).join("");
const ARV=(x,y,s=1)=>L(x,y,x,y-30*s,"#7a5a3a",4*s)+C(x,y-42*s,18*s,"#7a9a5a",INK,2)+C(x-12*s,y-32*s,11*s,"#7a9a5a",INK,2)+C(x+12*s,y-32*s,11*s,"#7a9a5a",INK,2);
const LIVRO=(x,y,w=70)=>P(`M${x} ${y} q${w/2} -10 ${w} 0 l0 40 q-${w/2} -10 -${w} 0 z`,PAPEL)+P(`M${x+w} ${y} q${w/2} -10 ${w} 0 l0 40 q-${w/2} -10 -${w} 0 z`,PAPEL)+[8,16,24].map(d=>L(x+10,y+d,x+w-10,y+d-2,"#b8a98f",1.5)+L(x+w+10,y+d-2,x+2*w-10,y+d,"#b8a98f",1.5)).join("");
const NOTA=(x,y)=>C(x,y,5,INK,INK,1)+L(x+5,y,x+5,y-20,INK,2)+P(`M${x+5} ${y-20} q8 4 8 12`,"none",INK,2);
const FIG={
 med:()=>CHAO()+sentado(100,96,"cima")+R(190,34,90,70,"#cfe3ea",4)+L(235,34,235,104)+L(190,69,280,69)+ARV(218,100,.7)+SOL(262,52)+T(160,156,"lugar quieto · palmas para cima",INK,10),
 ora:()=>{let g=CHAO();g+=C(160,52,14)+P("M146 68 q14 -6 28 0 l8 60 h-44 z",AZ);g+=P("M150 84 q-8 10 2 22 M170 84 q8 10 -2 22","none",PELE,6);
  g+=P("M152 104 l8 -14 l8 14","none",INK,2);[60,260].forEach((x,i)=>{g+=C(x,88,9)+P(`M${x-8} ${x<160?99:99} h16 l4 30 h-24 z`,i?OK:RUST)});
  g+=P("M176 60 Q210 40 250 76","none",RUST,1.8)+P("M144 60 Q110 40 70 76","none",RUST,1.8);return g+T(160,156,"ouvir, depois pedir pelos outros",INK,10)},
 jej:()=>{let g=CHAO(128);g+=`<ellipse cx="130" cy="112" rx="58" ry="14" fill="${PAPEL}" stroke="${INK}" stroke-width="2.2"/><ellipse cx="130" cy="110" rx="34" ry="7" fill="none" stroke="#c9bba4" stroke-width="1.5"/>`;
  g+=L(60,80,60,124)+L(56,80,56,94)+L(64,80,64,94)+L(200,82,200,124,INK,3)+P("M196 82 q4 -6 8 0 v12 h-8 z","#c9bba4");
  g+=P("M232 64 h34 l-4 60 h-26 z","#e5f1f5")+P("M235 84 h28 l-3 38 h-22 z","#9cc6d6",AZ,1);return g+T(160,152,"prato vazio, água no copo",INK,10)},
 est:()=>{let g=CHAO();g+=LIVRO(80,82,80);g+=P("M240 60 l22 -22 l8 8 l-22 22 z",OURO)+L(240,60,236,72,INK,2);g+=R(40,112,240,8,"#c79a6b",2);
  g+=T(120,70,"1 · 2 · 3",RUST,11);return g+T(160,152,"entender · interpretar · avaliar",INK,10)},
 sim:()=>{let g=CHAO(126);g+=P("M60 126 l10 -46 h40 l10 46 z","#e0c9a6")+P("M76 80 q14 -20 28 0","none",INK,2);
  g+=L(160,40,160,126,"#c9bba4",1.5)+T(110,70,"1",RUST,14);
  g+=P("M196 126 l6 -30 h26 l6 30 z","#e0c9a6")+P("M246 126 l6 -30 h26 l6 30 z","#e0c9a6")+P("M220 96 l6 -30 h26 l6 30 z","#e0c9a6")+P("M210 66 h40","none","#c9bba4",1.5);
  g+=L(190,50,290,120,RUST,3)+L(290,50,190,120,RUST,3);return g+T(160,150,"o que é útil · sem acumular",INK,10)},
 sol:()=>{let g=`<rect x="20" y="14" width="280" height="124" rx="10" fill="#1d2633"/>`;[[60,34],[110,50],[240,30],[280,60],[200,46],[150,28]].forEach(([x,y])=>g+=C(x,y,1.6,"#f1e7c8","#f1e7c8",1));
  g+=C(262,40,11,"#f1e7c8","#f1e7c8",1)+C(267,36,10,"#1d2633","#1d2633",1);g+=P("M20 112 q70 -26 140 -6 q80 20 140 -8 v40 h-280 z","#2f3b2a","#2f3b2a");
  g+=C(150,74,9,"#c9b49a","#0e1218")+P("M142 84 h16 l4 28 h-24 z","#4a5866","#0e1218");return g+T(160,154,"a sós, sem barulho",INK,10)},
 sub:()=>{let g=CHAO();g+=R(150,20,14,110,"#c79a6b",2)+R(118,46,78,12,"#c79a6b",2);g+=C(92,100,9)+P("M84 110 q8 -4 16 0 l4 30 h-24 z",AZ);
  g+=C(232,100,9)+P("M224 110 q8 -4 16 0 l4 30 h-24 z",RUST);g+=P("M104 116 Q160 92 220 116","none",INK,1.6)+P("M214 112 l6 4 l-7 3","none",INK,1.6)+P("M110 112 l-6 4 l7 3","none",INK,1.6);
  return g+T(160,156,"subordinação mútua",INK,10)},
 ser:()=>{let g=CHAO(132);g+=P("M86 118 q54 26 108 0 l-8 14 h-92 z","#9cc6d6")+`<ellipse cx="140" cy="118" rx="54" ry="8" fill="#cfe3ea" stroke="${INK}" stroke-width="2.2"/>`;
  g+=P("M210 50 h44 v60 q-22 10 -44 0 z",PAPEL)+L(214,62,250,62,RUST,3)+L(214,70,250,70,RUST,3);g+=P("M120 112 q6 -12 20 -10 q12 2 14 10","none",PELE,8);
  return g+T(160,156,"a bacia e a toalha",INK,10)},
 con:()=>{let g=CHAO();g+=P("M70 34 h70 v90 h-70 z",PAPEL)+[48,60,72,84,96].map(y=>L(80,y,130,y,"#b8a98f",1.5)).join("");
  g+=P("M180 34 h30 l-6 44 l10 46 h-34 z",PAPEL)+P("M218 34 h34 v90 h-38 l-6 -46 z",PAPEL)+[48,60,96].map(y=>L(188,y,200,y,"#b8a98f",1.5)+L(224,y,244,y,"#b8a98f",1.5)).join("");
  g+=P("M150 80 h18 M162 74 l6 6 l-6 6","none",RUST,2.4);return g+T(160,152,"anotado, lido a alguém de confiança, rasgado",INK,9)},
 ado:()=>{let g=CHAO();g+=SOL(160,40);[[90,AZ],[160,RUST],[230,OK]].forEach(([x,c])=>{g+=C(x,88,9)+P(`M${x-8} 98 h16 l4 38 h-24 z`,c)+P(`M${x-6} 102 l-10 -20 M${x+6} 102 l10 -20`,"none",PELE,5)});
  return g+T(160,156,"resposta a Deus, juntos",INK,10)},
 ori:()=>{let g=CHAO();g+=P("M150 26 q-16 -4 -14 12 q-14 4 -4 16 q-6 14 12 12 q6 10 18 0 q16 4 14 -12 q12 -8 0 -18 q0 -14 -16 -10 z","#e9e4da");
  g+=L(160,62,160,82,"#c9bba4",2);[[110,AZ],[150,RUST],[190,OK],[230,OURO]].forEach(([x,c],i)=>{const xx=x-10+i*6;g+=C(xx,98,8)+P(`M${xx-7} 107 h14 l4 30 h-22 z`,c)});
  g+=P("M90 124 q80 -20 160 0","none","#c9bba4",1.5);return g+T(160,156,"discernir em grupo",INK,10)},
 cel:()=>{let g=CHAO();g+=R(120,96,80,34,"#e0c9a6",4)+R(128,82,64,16,PAPEL,3)+L(146,82,146,70,INK,2)+L(160,82,160,66,INK,2)+L(174,82,174,70,INK,2)+C(146,66,3,OURO,OURO,1)+C(160,62,3,OURO,OURO,1)+C(174,66,3,OURO,OURO,1);
  g+=NOTA(70,70)+NOTA(250,60)+NOTA(92,110);[[40,40,RUST],[280,100,OK],[230,30,AZ],[100,30,OURO],[270,130,RUST],[50,120,AZ]].forEach(([x,y,c])=>g+=R(x,y,6,6,c,1,c,1));
  return g+T(160,152,"alegria que vem das outras",INK,10)}
};
const fig=(id,leg)=>`<figure class="di-figw"><svg viewBox="0 0 320 160" class="di-fig" role="img" aria-label="${esc(leg||"")}"><rect width="320" height="160" rx="12" fill="${BG}"/>${FIG[id]?FIG[id]():""}</svg></figure>`;
/* ícone pequeno: o mesmo desenho recortado */
const ico=id=>`<svg viewBox="40 14 240 132" class="di-ico" aria-hidden="true"><rect x="40" y="14" width="240" height="132" fill="${BG}"/>${FIG[id]().replace(/<text[^>]*>[^<]*<\/text>/g,"")}</svg>`;
const MAP=()=>{const g={int:[],ext:[],com:[]};DD().D.forEach(d=>g[d.g].push(d));
 const col={int:AZ,ext:OK,com:RUST},nm={int:"INTERIORES",ext:"EXTERIORES",com:"COMUNITÁRIAS"};
 let s="";["int","ext","com"].forEach((k,i)=>{const x=14+i*102;s+=R(x,14,94,132,PAPEL,10,col[k],2)+T(x+47,32,nm[k],col[k],9);g[k].forEach((d,j)=>s+=T(x+47,56+j*24,d.n,INK,10))});
 return`<figure class="di-figw"><svg viewBox="0 0 320 160" class="di-fig" role="img" aria-label="As 12 disciplinas em três grupos"><rect width="320" height="160" rx="12" fill="${BG}"/>${s}</svg></figure>`};

/* ================= TELAS ================= */
const selo=`<span class="di-selo">RESUMO DO LIVRO</span>`;
const fonte=(cap,p)=>`<p class="di-f">${selo} ${esc(DD().LIVRO)} · cap. ${cap}, p. ${p}. Resumo do app, não é o texto do autor.</p>`;
const lista=a=>a&&a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
const vezes=(o,id,dias=28)=>{let n=0;for(let i=0;i<dias;i++){const l=(o.log||{})[diaMenos(i)];if(l&&l.some(x=>x.id===id))n++}return n};

function abaComecar(c,abrirD){
 const I=DD().INTRO,o=ld(),f=o.foco&&DD().D.find(d=>d.id===o.foco);
 c.innerHTML=`${f?`<div class="di-card di-foco"><h3>SUA DISCIPLINA AGORA</h3><div class="di-li" data-d="${f.id}">${ico(f.id)}<div><h4>${esc(f.n)}</h4><p class="di-n">Praticada em ${vezes(o,f.id)} dos últimos 28 dias</p></div></div><button class="di-b" data-d="${f.id}">Abrir ${esc(f.n)}</button></div>`:""}
 <div class="di-card"><h3>${esc(I.tit.toUpperCase())}</h3>${MAP()}${I.resumo.map(p=>`<p>${esc(p)}</p>`).join("")}<div class="di-pr">${esc(I.cuidado)}</div>${fonte(I.cap,I.p)}</div>
 <div class="di-card"><h3>OS TRÊS GRUPOS</h3>${I.grupos.map(([k,n,t])=>`<p><b class="di-g di-g-${k}">${n}</b> ${esc(t)}</p>`).join("")}<p>${esc(I.ciclo)}</p></div>
 <div class="di-card"><h3>COMO USAR ESTA PARTE</h3><ol><li>Escolha uma disciplina por vez e marque "Esta é a minha agora".</li><li>Leia o resumo e escolha uma das práticas sugeridas pelo autor.</li><li>Quando praticar, toque em "Fiz hoje" na prática. O registro fica só no seu aparelho.</li><li>Para ler o capítulo inteiro, use a página indicada no seu livro.</li></ol></div>`;
 c.onclick=e=>{const b=e.target.closest("[data-d]");if(b)abrirD(b.dataset.d)};
}
function abaLista(c,abrirD){
 const o=ld();const g={int:[],ext:[],com:[]};DD().D.forEach(d=>g[d.g].push(d));
 c.innerHTML=DD().INTRO.grupos.map(([k,n,t])=>`<h3>${n.toUpperCase()}</h3><p class="di-n">${esc(t)}</p><div class="di-grid">${g[k].map(d=>`<button class="di-li di-card" data-d="${d.id}">${ico(d.id)}<div><h4>${esc(d.n)}${o.foco===d.id?` <span class="di-selo di-s2">AGORA</span>`:""}</h4><p>${esc(d.frase)}</p><p class="di-n">cap. ${d.cap} · p. ${d.p}${vezes(o,d.id)?` · praticada ${vezes(o,d.id)}× em 28 dias`:""}</p></div></button>`).join("")}</div>`).join("");
 c.onclick=e=>{const b=e.target.closest("[data-d]");if(b)abrirD(b.dataset.d)};
}
function abaDisc(c,id,voltar){
 const d=DD().D.find(x=>x.id===id);if(!d)return voltar();
 const o=ld(),hj=(o.log||{})[hoje()]||[];
 const feito=i=>hj.some(x=>x.id===id&&x.i===i);
 c.innerHTML=`<button class="di-b2 di-volta" data-v>← As 12 disciplinas</button>
 <div class="di-card"><p class="di-n">${d.g==="int"?"INTERIOR":d.g==="ext"?"EXTERIOR":"COMUNITÁRIA"} · CAPÍTULO ${d.cap} · PÁGINA ${d.p}</p><h2 class="di-h">${esc(d.n)}</h2>${fig(d.id,d.n)}<p class="di-fr">${esc(d.frase)}</p>
  <button class="${o.foco===id?"di-b2":"di-b"}" data-foco>${o.foco===id?"✓ É a minha disciplina agora":"Esta é a minha agora"}</button></div>
 <div class="di-cols"><div class="di-card"><h3>O QUE É, SEGUNDO O AUTOR</h3><p>${esc(d.resumo)}</p>${d.visao?`<div class="di-pr"><b>Visão do autor.</b> ${esc(d.visao.replace(/^Visão do autor[^:]*:\s*/,""))}</div>`:""}${d.tipos?`<h3>TIPOS</h3>${lista(d.tipos)}`:""}${d.erros?`<h3>O QUE NÃO É</h3>${lista(d.erros)}`:""}</div>
 <div class="di-card"><h3>POR QUE PRATICAR</h3>${lista(d.porque)}${d.contraste?`<h3>SERVIÇO POR FORA × DE VERDADE</h3><div class="di-tab">${d.contraste.map(([a,b])=>`<span>${esc(a)}</span><span>${esc(b)}</span>`).join("")}</div>`:""}${d.noite?`<h3>A NOITE ESCURA</h3><p>${esc(d.noite)}</p>`:""}${d.relato?`<h3>UM RELATO DO AUTOR</h3><p>${esc(d.relato)}</p>`:""}</div></div>
 <div class="di-card"><h3>COMO PRATICAR, SEGUNDO O AUTOR</h3><p class="di-n">Escolha uma. Toque em "Fiz hoje" quando praticar.</p>
  ${d.pr.map(([t,x],i)=>`<div class="di-it${feito(i)?" on":""}"><div><h4>${esc(t)}</h4>${x?`<p>${esc(x)}</p>`:""}</div><button data-i="${i}">${feito(i)?"✓ Feito":"Fiz hoje"}</button></div>`).join("")}</div>
 ${d.cuidado&&d.cuidado.length?`<div class="di-card"><h3>CUIDADOS QUE O AUTOR APONTA</h3>${lista(d.cuidado)}</div>`:""}
 ${d.saude?`<div class="di-card di-saude"><h3>⚕ SAÚDE</h3><p>${esc(d.saude)}</p></div>`:""}
 <div class="di-card"><h3>PARA LER NA BÍBLIA</h3><p>${esc(d.refs)}</p>${fonte(d.cap,d.p)}</div>`;
 c.onclick=e=>{
  if(e.target.closest("[data-v]"))return voltar();
  if(e.target.closest("[data-foco]")){const o=ld();o.foco=o.foco===id?null:id;sv(o);return abaDisc(c,id,voltar)}
  const b=e.target.closest("[data-i]");if(b){const i=+b.dataset.i,o=ld();o.log=o.log||{};const k=hoje();const l=o.log[k]=o.log[k]||[];
   const j=l.findIndex(x=>x.id===id&&x.i===i);if(j>=0)l.splice(j,1);else l.push({id,i});if(!l.length)delete o.log[k];sv(o);
   const it=b.closest(".di-it");it.classList.toggle("on",j<0);b.textContent=j<0?"✓ Feito":"Fiz hoje"}
 };
}
function abaRegistro(c,abrirD){
 const o=ld(),log=o.log||{},D=DD().D;
 const dias=[...Array(28)].map((_,i)=>diaMenos(27-i));
 const cor={int:AZ,ext:OK,com:RUST};
 const cel=k=>{const l=log[k]||[];const ids=[...new Set(l.map(x=>x.id))];const d=new Date(k+"T12:00");
  return`<div class="di-dia${ids.length?" on":""}" title="${k}"><b>${d.getDate()}</b><span>${ids.slice(0,3).map(id=>{const x=D.find(z=>z.id===id);return x?`<i style="background:${cor[x.g]}"></i>`:""}).join("")}</span></div>`};
 const tot=D.map(d=>[d,vezes(o,d.id)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
 const rec=Object.keys(log).sort().reverse().slice(0,10);
 c.innerHTML=`<div class="di-card"><h3>ÚLTIMOS 28 DIAS</h3><div class="di-cal">${dias.map(cel).join("")}</div>
  <p class="di-n"><i class="di-leg" style="background:${AZ}"></i>interior <i class="di-leg" style="background:${OK}"></i>exterior <i class="di-leg" style="background:${RUST}"></i>comunitária</p></div>
 <div class="di-card"><h3>QUANTOS DIAS CADA UMA</h3>${tot.length?tot.map(([d,n])=>`<div class="di-bar" data-d="${d.id}"><span>${esc(d.n)}</span><div><i style="width:${Math.round(n/28*100)}%;background:${cor[d.g]}"></i></div><b>${n}</b></div>`).join(""):`<p>Nada registrado ainda. Abra uma disciplina e toque em "Fiz hoje" numa prática.</p>`}</div>
 ${rec.length?`<div class="di-card"><h3>O QUE VOCÊ FEZ</h3>${rec.map(k=>`<p><b>${k.split("-").reverse().join("/")}</b> · ${log[k].map(x=>{const d=D.find(z=>z.id===x.id);return d?esc(d.n+": "+d.pr[x.i][0]):""}).join(" · ")}</p>`).join("")}</div>`:""}
 <p class="di-n">O registro fica só neste aparelho.</p>`;
 c.onclick=e=>{const b=e.target.closest("[data-d]");if(b)abrirD(b.dataset.d)};
}

const CSS=`.di{position:fixed;inset:0;z-index:10000;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);overflow-y:auto;-webkit-overflow-scrolling:touch}
.di *{box-sizing:border-box}
.di>div{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.di h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}.di .di-h{font-size:28px}
.di h3{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;color:#6d5f50;margin:6px 0 0}
.di h4{font:700 15px var(--f-mono,monospace);margin:0;color:var(--ink,#2a2320)}
.di p,.di li{font-size:14px;line-height:1.5;color:#4f4439}.di p{margin:0}
.di ul,.di ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
.di .di-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.di .di-card{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;text-align:left;color:inherit;font:inherit}
.di .di-tabs{display:flex;gap:6px;overflow-x:auto;position:sticky;top:0;background:var(--paper,#efe6d6);padding:6px 0;z-index:2}
.di .di-tabs button{flex:0 0 auto;border:1px solid #c9bba4;background:transparent;border-radius:20px;padding:7px 12px;font:700 12px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.di .di-tabs button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.di .di-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer;width:100%}
.di .di-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:10px;font:700 12px var(--f-mono,monospace);cursor:pointer}
.di .di-volta{align-self:flex-start;border:0;padding:4px 0;color:var(--rust,#b4552f)}
.di .di-n{font-size:12px;color:#6d5f50}
.di .di-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px}
.di .di-fr{font:italic 17px/1.4 var(--f-display,Georgia,serif);color:var(--ink,#2a2320)}
.di .di-pr{background:#f6efe1;border-left:3px solid var(--rust,#b4552f);padding:8px 10px;border-radius:8px;font-size:13px;line-height:1.5;color:#4f4439}
.di .di-selo{display:inline-block;font:700 9px var(--f-mono,monospace);color:#fff;background:#6d5f50;border-radius:6px;padding:2px 6px;letter-spacing:.04em;vertical-align:middle}.di .di-s2{background:var(--rust,#b4552f)}
.di .di-figw{margin:0}.di .di-fig{width:100%;display:block;border-radius:12px}
.di .di-ico{width:72px;height:40px;flex:0 0 auto;border-radius:8px;border:1px solid #c9bba4}
.di .di-li{display:flex;gap:10px;align-items:center;cursor:pointer;flex-direction:row}.di .di-li>div{display:flex;flex-direction:column;gap:2px}
.di .di-grid{display:flex;flex-direction:column;gap:8px}
.di .di-g{font:700 12px var(--f-mono,monospace);padding:1px 6px;border-radius:6px;color:#fff}.di .di-g-int{background:${AZ}}.di .di-g-ext{background:${OK}}.di .di-g-com{background:${RUST}}
.di .di-foco{border:2px solid var(--ink,#2a2320)}
.di .di-it{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;border-top:1px solid #d6c8b0;padding-top:8px}.di .di-it>div{display:flex;flex-direction:column;gap:2px}
.di .di-it button{flex:0 0 auto;border:1px solid var(--ink,#2a2320);background:transparent;border-radius:16px;padding:6px 10px;font:700 11px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer;white-space:nowrap}
.di .di-it.on button{background:${OK};border-color:${OK};color:#fff}.di .di-it.on h4{color:${OK}}
.di .di-saude{background:#eef3e6;border-color:#a9bf8e}
.di .di-tab{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#c9bba4;border:1px solid #c9bba4;border-radius:8px;overflow:hidden}.di .di-tab span{background:#f6efe1;padding:6px 8px;font-size:12px;line-height:1.35}.di .di-tab span:nth-child(even){background:#eef3e6}
.di .di-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.di .di-dia{background:#f6efe1;border:1px solid #d6c8b0;border-radius:6px;padding:3px;min-height:38px;display:flex;flex-direction:column;align-items:center;gap:2px}.di .di-dia b{font:700 10px var(--f-mono,monospace);color:#8a7a68}.di .di-dia.on{border-color:var(--ink,#2a2320)}.di .di-dia span{display:flex;gap:2px}.di .di-dia i{width:8px;height:8px;border-radius:50%;display:block}
.di .di-leg{display:inline-block;width:9px;height:9px;border-radius:50%;margin:0 3px 0 8px;vertical-align:middle}
.di .di-bar{display:grid;grid-template-columns:110px 1fr 24px;gap:8px;align-items:center;cursor:pointer}.di .di-bar span{font:700 12px var(--f-mono,monospace)}.di .di-bar>div{height:8px;border-radius:6px;background:#d6c8b0;overflow:hidden}.di .di-bar i{display:block;height:100%}.di .di-bar b{font:700 12px var(--f-mono,monospace);text-align:right}
.di .di-cols{display:flex;flex-direction:column;gap:12px}
@media (min-width:900px){.di>div{max-width:1000px}.di .di-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.di .di-cols{display:grid;grid-template-columns:1fr 1fr;align-items:start}
 .di .di-fig{max-height:300px;width:auto;max-width:100%;margin:0 auto}.di .di-ico{width:96px;height:53px}.di p,.di li{font-size:15px}}`;

function abrir(aba,arg){
 if(!DD())return;
 if(!document.getElementById("di-css")){const s=document.createElement("style");s.id="di-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="di";
 m.innerHTML=`<div><button class="di-x" data-x>FECHAR ✕</button><h2>Disciplinas</h2><p>As 12 disciplinas do livro <i>Celebração da disciplina</i>, de Richard Foster, em resumo: o que é cada uma e como praticar segundo o autor, com capítulo e página. Abre sem internet.</p>
 <div class="di-tabs"><button data-a="comecar">Comece por aqui</button><button data-a="lista">As 12</button><button data-a="registro">Meu registro</button></div><div data-c style="display:flex;flex-direction:column;gap:12px"></div></div>`;
 document.body.appendChild(m);
 const c=m.querySelector("[data-c]");
 const vai=(a,x)=>{m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a===a||(a==="disc"&&b.dataset.a==="lista")));c.onclick=null;
  const abrirD=id=>vai("disc",id);
  if(a==="disc")abaDisc(c,x,()=>vai("lista"));else if(a==="lista")abaLista(c,abrirD);else if(a==="registro")abaRegistro(c,abrirD);else abaComecar(c,abrirD);
  const o=ld();o.aba=a==="disc"?"lista":a;sv(o);m.scrollTo(0,0)};
 m.querySelector(".di-tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(b)vai(b.dataset.a)};
 m.querySelector("[data-x]").onclick=()=>m.remove();
 vai(aba||ld().aba||"comecar",arg);
}
window.disciplinasAbrir=abrir;
})();
