/* A teia do Cerrado — Pausa do Johnny.
   Abre por cima da tela Agora (Terra › A teia). Quem come quem, quem ajuda quem, para que serve cada um,
   rastros, o ano de cada espécie e onde ela vive. Dados em teia-dados.js (cada ligação com fonte),
   mapa em teia-mapa.js (biomas do IBGE). Tudo desenhado aqui, funciona sem internet. */
(function(){
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const C={noite:"#1f2a38",terra:"#5e7048",couro:"#6b4e35",agua:"#3e5e80",come:"#5f8a45",comido:"#a2412f",ajuda:"#c4962a",papel:"#f0ebe3",cart:"#fffaf1",cinza:"#8a7f70",linha:"#ddd6ca"};
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const MESL=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
let D=null,pilha=[],raiz=null,uid=0;
const E=id=>D.E[id],G=id=>D.G[id];
const nome=id=>E(id)?E(id).n:G(id)?G(id).n:id;
const foto=id=>{const e=E(id);if(e)return e.aq||e.f[0];const g=G(id);return g&&g.m.length?foto(g.m[0]):null};
const real=id=>E(id).f[0];

/* ---------- ligações ---------- */
function lig(id){const o={come:[],comido:[],ajuda:[],ajudado:[]};
 D.L.forEach(l=>{const [a,b,t]=l;
  if(a===id&&t==="come")o.come.push({o:b,l});
  if(b===id&&t==="come")o.comido.push({o:a,l});
  if(a===id&&t==="ajuda")o.ajuda.push({o:b,l});
  if(b===id&&t==="ajuda")o.ajudado.push({o:a,l});
  /* membro do lote citado pelo nome dentro de um grupo */
  if(l[5]&&l[5].includes(id)&&t==="come")o.comido.push({o:a,l,via:b});
 });
 /* grupo de que a espécie faz parte: quem come o grupo aparece como "pode comer" só se o estudo citou a espécie */
 return o}
function gruposDe(id){return Object.keys(D.G).filter(k=>G(k).m.includes(id))}

/* ---------- peças de tela ---------- */
const topo=(t,s,cor,extra="")=>`<div class="tz-top" style="background:${cor}"><button class="tz-back" data-back>‹ Voltar</button><h2>${t}</h2>${s?`<p>${s}</p>`:""}${extra}</div>`;
const k=t=>`<div class="tz-k">${t}</div>`;
function fontes(keys){const u=[...new Set(keys.filter(Boolean))];if(!u.length)return"";return `<div class="tz-fo"><b>Fontes</b>${u.map((f,i)=>`<p><sup>${i+1}</sup> ${esc(D.F[f])}</p>`).join("")}</div>`}
const sup=(keys,f)=>{const u=[...new Set(keys.filter(Boolean))];const i=u.indexOf(f);return i<0?"":`<sup>${i+1}</sup>`};

/* ---------- diagrama radial ---------- */
function radial(id){const L=lig(id);const nos=new Map();
 const add=(o,tipo,txt)=>{if(!nos.has(o))nos.set(o,{o,tipos:[],txt:[]});const n=nos.get(o);if(!n.tipos.includes(tipo))n.tipos.push(tipo);n.txt.push(txt)};
 L.come.forEach(x=>add(x.o,"come"));L.ajudado.forEach(x=>add(x.o,"ajudado"));L.comido.forEach(x=>add(x.o,"comido"));L.ajuda.forEach(x=>add(x.o,"ajuda"));
 const arr=[...nos.values()];const n=arr.length;if(!n)return `<p class="tz-nota">Ainda não achei estudo com as ligações dela. Entra no próximo lote.</p>`;
 const W=390,H=n>8?470:430,cx=195,cy=H/2,R=n>10?158:148,r=n>10?24:27;const q=++uid;
 const cor={come:C.come,comido:C.comido,ajuda:C.ajuda,ajudado:C.ajuda};
 let s=`<svg class="tz-rad" viewBox="0 0 ${W} ${H}"><defs>${["come","comido","ajuda"].map(t=>`<marker id="m${t}${q}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${cor[t]}"/></marker>`).join("")}<radialGradient id="bg${q}"><stop offset="0" stop-color="#fbf4e6"/><stop offset="1" stop-color="#efe5d2"/></radialGradient><clipPath id="cc${q}"><circle cx="${cx}" cy="${cy}" r="58"/></clipPath></defs>
 <circle cx="${cx}" cy="${cy}" r="${Math.min(cy,205)}" fill="url(#bg${q})"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#d8ccb6" stroke-dasharray="2 6"/>`;
 const pos=arr.map((a,i)=>{const ang=-Math.PI/2+i*2*Math.PI/n;return [cx+R*Math.cos(ang),cy+R*Math.sin(ang)]});
 let linhas="",bolas="";
 arr.forEach((a,i)=>{const [x,y]=pos[i];
  a.tipos.forEach((t,j)=>{const off=(j-(a.tipos.length-1)/2)*16;const mx=(x+cx)/2+off*(cy-y)/R,my=(y+cy)/2+off*(x-cx)/R;
   const dentro=t==="come"||t==="ajudado";const d=Math.hypot(x-cx,y-cy);const ux=(x-cx)/d,uy=(y-cy)/d;
   const p1=dentro?[x-ux*(r+3),y-uy*(r+3)]:[cx+ux*64,cy+uy*64],p2=dentro?[cx+ux*66,cy+uy*66]:[x-ux*(r+5),y-uy*(r+5)];
   const mk=t==="ajudado"?"ajuda":t;
   linhas+=`<path d="M${p1[0].toFixed(1)},${p1[1].toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" stroke="${cor[t]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"${t.startsWith("ajud")?' stroke-dasharray="6 5"':""} marker-end="url(#m${mk}${q})"/>`});
  const c0=cor[a.tipos[0]];const f=foto(a.o);const cid=`n${q}_${i}`;
  bolas+=`<g class="tz-no" data-abre="${a.o}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#fffaf1" stroke="${c0}" stroke-width="3"/>`+
   (f?`<clipPath id="${cid}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r-3}"/></clipPath><image href="${f}" x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${2*r}" height="${2*r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/>`:`<text x="${x.toFixed(1)}" y="${(y+8).toFixed(1)}" font-size="${r-3}" text-anchor="middle">${G(a.o)?G(a.o).ic:"•"}</text>`)+
   `<text x="${x.toFixed(1)}" y="${(y+r+14).toFixed(1)}" text-anchor="middle" class="tz-nt">${esc(curto(nome(a.o)))}</text>${G(a.o)?`<circle cx="${(x+r*.72).toFixed(1)}" cy="${(y-r*.72).toFixed(1)}" r="8" fill="${C.noite}"/><text x="${(x+r*.72).toFixed(1)}" y="${(y-r*.72+3.5).toFixed(1)}" text-anchor="middle" font-size="10" fill="#fff">+</text>`:""}</g>`});
 const fc=foto(id);
 s+=linhas+`<circle cx="${cx}" cy="${cy}" r="62" fill="#fffaf1" stroke="#c0562f" stroke-width="4"/>${fc?`<image href="${fc}" x="${cx-58}" y="${cy-58}" width="116" height="116" preserveAspectRatio="xMidYMid slice" clip-path="url(#cc${q})"/>`:""}`+bolas+`</svg>`;
 const lg=`<div class="tz-lg"><span><i style="background:${C.come}"></i>${E(id)&&E(id).t==="p"?"o que ela usa":"ele come"}</span><span><i style="background:${C.comido}"></i>come ${E(id)&&E(id).t==="p"?"ela":"ele"}</span><span><i class="tz-tr" style="border-color:${C.ajuda}"></i>ajuda</span></div>`;
 return s+lg}
const rot=id=>{const n=E(id).n.split(" ")[0];return ["rola-bosta","pauterra"].includes(id)?n:n.split("-")[0]};
const curto=t=>t.length>18?t.replace(/ \(.*\)/,"").replace(/-de-orelha-branca|-do-campo|-de-montículo|-do-cerrado/,""):t;

/* ---------- roda do ano ---------- */
function roda(id){const e=E(id),pl=e.t==="p",f=e.fen;const q=++uid;
 const cx=150,cy=150,hoje=new Date().getMonth();
 const arco=(r1,r2,m,frac)=>{const a0=-Math.PI/2+m*Math.PI/6+.02,a1=a0+Math.PI/6-.04;const P=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)].map(v=>v.toFixed(1)).join(",");
  return `M${P(r2,a0)} A${r2},${r2} 0 0 1 ${P(r2,a1)} L${P(r1,a1)} A${r1},${r1} 0 0 0 ${P(r1,a0)}Z`};
 let s=`<svg class="tz-roda" viewBox="0 0 300 300">`;
 const tot=f.reduce((a,x)=>a+x[0],0);
 if(pl){const mfl=Math.max(1,...f.map(x=>x[1])),mfr=Math.max(1,...f.map(x=>x[2]));
  for(let m=0;m<12;m++){s+=`<path d="${arco(92,122,m)}" fill="${C.ajuda}" opacity="${(.08+.92*f[m][1]/mfl).toFixed(2)}"/><path d="${arco(60,90,m)}" fill="${C.come}" opacity="${(.08+.92*f[m][2]/mfr).toFixed(2)}"/>`}}
 else{const mx=Math.max(1,...f.map(x=>x[0]));
  for(let m=0;m<12;m++){s+=`<path d="${arco(70,122,m)}" fill="#8c6646" opacity="${(.08+.92*f[m][0]/mx).toFixed(2)}"/>`;if(f[m][1]){const a=-Math.PI/2+(m+.5)*Math.PI/6;s+=`<circle cx="${(cx+96*Math.cos(a)).toFixed(1)}" cy="${(cy+96*Math.sin(a)).toFixed(1)}" r="4" fill="#fffaf1" stroke="${C.noite}" stroke-width="1.5"/>`}}}
 /* épocas com fonte: arco fino por fora */
 const evs=e.ci.filter(c=>c[0]!=null);
 evs.forEach((c,j)=>{const r=130+j*7;let m=c[0]-1;const fim=c[1]-1;let guard=0;do{s+=`<path d="${arco(r,r+4,m)}" fill="${["#c0562f",C.agua,C.noite][j%3]}"/>`;if(m===fim)break;m=(m+1)%12}while(++guard<12)});
 for(let m=0;m<12;m++){const a=-Math.PI/2+(m+.5)*Math.PI/6;s+=`<text x="${(cx+44*Math.cos(a)).toFixed(1)}" y="${(cy+44*Math.sin(a)+4).toFixed(1)}" text-anchor="middle" font-size="11" ${m===hoje?'font-weight="700" fill="#c0562f"':'fill="#6d6457"'}>${MES[m][0].toUpperCase()}</text>`}
 const ah=-Math.PI/2+(hoje+.5)*Math.PI/6;s+=`<circle cx="${(cx+146*Math.cos(ah)).toFixed(1)}" cy="${(cy+146*Math.sin(ah)).toFixed(1)}" r="4" fill="#c0562f"/>`;
 s+=`<text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="12" fill="#1f2a38" font-weight="600">o ano</text><text x="${cx}" y="${cy+13}" text-anchor="middle" font-size="10" fill="#8a7f70">${tot} registros</text></svg>`;
 const lg=pl?`<div class="tz-lg"><span><i style="background:${C.ajuda}"></i>com flor</span><span><i style="background:${C.come}"></i>com fruto</span></div>`:`<div class="tz-lg"><span><i style="background:#8c6646"></i>mais visto</span>${f.some(x=>x[1])?`<span><b class="tz-bo"></b>filhote, ninfa ou larva</span>`:""}</div>`;
 const keys=e.ci.map(c=>c[3]).concat(["GBIF"]);
 const eventos=e.ci.map((c,j)=>`<li>${c[0]!=null?`<i class="tz-ev" style="background:${["#c0562f",C.agua,C.noite][e.ci.filter(x=>x[0]!=null).indexOf(c)%3]}"></i><b>${MES[c[0]-1]}${c[1]!==c[0]?"–"+MES[c[1]-1]:""}:</b> `:""}${esc(c[2])}${sup(keys,c[3])}</li>`).join("");
 const pico=f.map((x,i)=>[pl?x[1]+x[2]:x[0],i]).sort((a,b)=>b[0]-a[0])[0];
 return {svg:s+lg,eventos,keys,pico:pico&&pico[0]?MESL[pico[1]]:null}}

/* ---------- mapa ---------- */
function mapa(id){const M=window.TEIA_MAPA,e=E(id);if(!M)return"";
 const cores={"Cerrado":"#e9c98e","Amazônia":"#dfe3d2","Mata Atlântica":"#d9e2d4","Caatinga":"#ece3cf","Pantanal":"#dbe3e3","Pampa":"#e6e6d6"};
 let s=`<svg class="tz-map" viewBox="0 0 340 340"><g stroke="none">${Object.entries(M.bio).map(([k,d])=>`<path d="${d}" fill="${cores[k]||"#e6e0d4"}"/>`).join("")}</g><path d="${M.est}" fill="none" stroke="#fffaf1" stroke-width=".6" opacity=".9"/><g fill="#b2401c" opacity=".75">`;
 for(let i=0;i<e.pts.length;i+=2)s+=`<circle cx="${e.pts[i]}" cy="${e.pts[i+1]}" r="1.7"/>`;
 s+=`</g><g font-size="9" fill="#7a6a4e"><text x="205" y="150">Cerrado</text><text x="70" y="60">Amazônia</text><text x="262" y="255">Mata</text><text x="262" y="265">Atlântica</text><text x="262" y="90">Caatinga</text></g></svg>`;
 return s}

/* ---------- telas ---------- */
function inicio(){
 const bf=D.FX.filter(f=>f[0]!=="Plantas"),pl=D.FX.find(f=>f[0]==="Plantas")[1],nb=bf.reduce((a,f)=>a+f[1].length,0);
 const card=(ic,t,s,acao)=>`<button class="tz-cd" ${acao}><span class="tz-ic">${ic}</span><span><b>${t}</b><i>${s}</i></span><em>›</em></button>`;
 const grade=ids=>`<div class="tz-grid">${ids.map(id=>`<button class="tz-g" data-esp="${id}"><span><img src="${foto(id)}" alt="" loading="lazy"></span><b>${esc(curto(E(id).n))}</b></button>`).join("")}</div>`;
 return topo("A teia do Cerrado",`${nb} bichos e ${pl.length} plantas: quem come quem, quem ajuda quem e pra que serve cada um`,C.terra)+`<div class="tz-l">
 ${card(IC.raiz,"Floresta de cabeça para baixo","A maior parte da árvore está debaixo da terra",'data-go="floresta"')}
 ${card(IC.agua,"A mãe das águas","8 das 12 grandes bacias do Brasil nascem aqui",'data-go="aguas"')}
 ${card(IC.cupim,"Os pequenos que mandam","Cupins, saúvas, cigarras, abelhas, rola-bostas",'data-abre="insetos"')}
 ${card(IC.teia,"Visão de cima","A teia inteira em faixas. Toque num e veja as ligações dele",'data-go="macro"')}
 ${bf.map(f=>k(f[0])+grade(f[1])).join("")}${k("Plantas")}${grade(pl)}
 <p class="tz-nota">Toque em qualquer um para abrir a cadeia, os rastros, o ano e o mapa. Lotes 1 e 2 de 5 do Cerrado; depois vêm Mata Atlântica e Amazônia.</p></div>`}

function floresta(){return topo("Floresta de cabeça para baixo","Por que o Cerrado fica verde na seca",C.couro)+`
<svg viewBox="0 0 390 300" class="tz-full"><rect width="390" height="90" fill="#e7dcc6"/><rect y="90" width="390" height="210" fill="#8c6646"/><rect y="170" width="390" height="130" fill="#a47a52"/>
<g stroke="#5a4a36" stroke-width="5" fill="none" stroke-linecap="round"><path d="M120 90V50M120 62l-18-14M120 56l20-16"/></g><circle cx="100" cy="42" r="16" fill="#6d8a4e"/><circle cx="140" cy="36" r="18" fill="#6d8a4e"/><circle cx="120" cy="28" r="14" fill="#7d9a5c"/>
<g stroke="#f1dfb5" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M120 90v200M120 110l-50 60M120 120l44 80M120 150l-24 90M70 170l-30 60M164 200l20 70M120 200l14 80"/></g>
<path d="M270 90c-6-20 0-30 0-40M262 60c-10-4-18 0-24 6M278 58c10-4 20 0 26 8" stroke="#c9a23a" stroke-width="3" fill="none"/>
<g stroke="#f1dfb5" stroke-width="1.6" fill="none"><path d="M270 90v70M270 100l-20 40M270 100l22 46M270 120l-8 50"/></g>
<g font-size="12" fill="#1f2a38"><text x="180" y="40">copa: poucos metros</text></g><g font-size="12" fill="#fff"><text x="190" y="250">raízes: em média 15 m,</text><text x="190" y="266">até 18 m ou mais</text><text x="300" y="150">capim</text></g></svg>
<div class="tz-l"><p class="tz-tx">No Cerrado, a árvore que você vê é a <b>parte pequena</b>. As savanas têm as raízes mais fundas entre os biomas da Terra<sup>1</sup>. É por isso que a vegetação continua verde no meio da seca.</p>
<div class="tz-stat"><div><b>15 m</b>raiz média nas savanas<sup>1</sup></div><div><b>82%</b>da água usada na seca vem de mais de 1 m de fundo<sup>1</sup></div></div>
<p class="tz-tx">O pequi tem raiz funda? O único estudo que achei mediu só até 2 m<sup>2</sup>. Então aqui fica o que é comprovado para o Cerrado como um todo.</p>
<button class="tz-bt" data-go="aguas">A raiz funda guarda água: ver a mãe das águas ›</button>
<div class="tz-fo"><b>Fontes</b><p><sup>1</sup> Oliveira et al. 2005, Functional Ecology 19:574 (citando Canadell et al. 1996): raízes de 15 ± 5,4 m, registro de pelo menos 18 m; 82% da água na seca vem de baixo de 1 m.</p><p><sup>2</sup> Miranda et al. 2019, Rev. Agrotecnologia: raízes do pequi medidas até 2 m.</p></div></div>`}

function aguas(){const M=window.TEIA_MAPA;
 const mp=M?`<svg class="tz-map" viewBox="0 0 340 340"><g>${Object.entries(M.bio).map(([k,d])=>`<path d="${d}" fill="${k==="Cerrado"?"#6f8fb0":"#e6e0d4"}"/>`).join("")}</g><path d="${M.est}" fill="none" stroke="#fffaf1" stroke-width=".6"/><text x="190" y="170" font-size="11" fill="#fff" font-weight="600">Cerrado</text></svg>`:"";
 return topo("A mãe das águas","O Cerrado é a caixa-d'água do Brasil",C.agua)+`<div class="tz-l"><div class="tz-mapw">${mp}</div>
 <div class="tz-stat"><div><b>8 de 12</b>regiões hidrográficas do Brasil nascem no Cerrado</div><div><b>94%</b>da água do rio São Francisco vem dele</div></div>
 <div class="tz-stat"><div><b>71%</b>do Araguaia-Tocantins e do Paraná-Paraguai</div><div><b>3</b>aquíferos grandes: Guarani, Bambuí e Urucuia</div></div>
 <p class="tz-tx">A chuva de verão entra pelo solo fundo, descendo pelas raízes, e enche os aquíferos. Na seca, essa água volta pelas nascentes e pelas <b>veredas</b>, onde cresce o buriti.</p>
 <button class="tz-bt" data-esp="buriti">Ver o buriti, a planta da água ›</button>
 <div class="tz-fo"><b>Fontes</b><p>ISPN, Cerrado: berço das águas (ispn.org.br). Mapa: biomas do IBGE.</p></div></div>`}

function esp(id){const e=E(id),L=lig(id),pl=e.t==="p";
 const todos=[...L.come,...L.comido,...L.ajuda,...L.ajudado];
 const rd=roda(id);
 const gx=gruposDe(id).flatMap(g=>{const L2=lig(g);return [...L2.come.map(x=>({...x,g,tp:"come"})),...L2.ajuda.map(x=>({...x,g,tp:"ajuda"}))]}).filter(x=>x.o!==id);
 const keys=todos.map(x=>x.l[4]).concat(e.ras.map(r=>r[2])).concat((e.et||[]).map(r=>r[2])).concat(gx.map(x=>x.l[4])).concat(rd.keys);
 const frase=(x,verbo)=>`<li><button class="tz-li" data-abre="${x.o}"><b>${esc(nome(x.o))}</b><span>${esc(x.l[3])}${sup(keys,x.l[4])}</span></button></li>`;
 const bloco=(t,arr,cor)=>arr.length?`<h4 class="tz-h4"><i style="background:${cor}"></i>${t}</h4><ul class="tz-ul">${arr.map(x=>frase(x)).join("")}</ul>`:"";
 const hero=e.gr||e.f[0];
 const ras=e.ras.map(r=>`<div class="tz-ras">${r[3]?`<img src="${r[3]}" alt="" loading="lazy">`:`<span class="tz-ri">${({pegada:IC.pe,fezes:IC.fz,som:IC.som,toca:IC.toca,ninho:IC.ninho,sinal:IC.olho})[r[0]]||""}</span>`}<div><b>${({pegada:"Pegada",fezes:"Fezes",som:"Som",toca:"Toca",ninho:"Ninho",sinal:"Sinal"})[r[0]]}</b><p>${esc(r[1])}${sup(keys,r[2])}</p></div></div>`).join("");
 const gr=gruposDe(id);
 return `<div class="tz-hero"><img src="${hero}" alt="${esc(e.n)}"><button class="tz-back tz-back2" data-back>‹ Voltar</button><div class="tz-ht"><small>${esc(e.g)}</small><h2>${esc(e.n)}</h2><p><i>${esc(e.s)}</i></p></div></div>
 <div class="tz-l">${e.som?`<button class="tz-ouvir" data-ouvir="${e.som[0]}">${IC.som}<span><b>Ouvir ${esc(curto(e.n))}</b><i>gravação real de campo</i></span></button>`:""}<p class="tz-tx">${esc(e.r)}</p>
 ${e.pq?`<div class="tz-pq"><small>PRA QUE SERVE</small><p>${esc(e.pq)}</p></div>`:""}
 ${k("A cadeia "+(pl?"dela":"dele"))}<p class="tz-nota" style="margin-top:0">Toque num círculo para abrir. Os com + são grupos: abrem a lista de espécies.</p>${radial(id)}
 ${bloco(pl?"O que ela usa":"O que "+(pl?"ela":"ele")+" come",L.come,C.come)}${bloco("Quem ajuda "+(pl?"ela":"ele"),L.ajudado,C.ajuda)}${bloco((pl?"Ela":"Ele")+" ajuda",L.ajuda,C.ajuda)}${bloco("Quem come "+(pl?"ela":"ele"),L.comido,C.comido)}
 ${gr.length?`<p class="tz-nota">Faz parte do grupo ${gr.map(g=>`<button class="tz-lk" data-abre="${g}">${esc(G(g).n)}</button>`).join(", ")}.</p>`:""}
 ${!pl&&ras?k("Rastros: como saber que passou por aqui")+ras:""}
 ${pl&&e.rec?k("Como reconhecer")+`<ul class="tz-rec">${e.rec.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`:""}
 ${e.et?k("Ciclo de vida")+`<div class="tz-et">${e.et.map((s,i)=>`<div class="tz-es"><div class="tz-en">${i+1}</div>${s[3]?`<img src="${s[3]}" alt="" loading="lazy">`:`<span class="tz-ei">${IC[s[4]]||""}</span>`}<div><b>${esc(s[0])}</b><p>${esc(s[1])}${sup(keys,s[2])}</p></div></div>`).join(`<div class="tz-ea">↓</div>`)}<div class="tz-ea">↺ e começa de novo</div></div>`:""}
 ${gx.length?k("O que o grupo dele faz")+`<p class="tz-nota" style="margin-top:0">Estudos que falam do grupo todo, sem separar a espécie:</p><ul class="tz-ul">${gx.map(x=>`<li><button class="tz-li" data-abre="${x.o}"><b>${esc(G(x.g).n)} ${x.tp==="come"?"comem":"ajudam"}: ${esc(nome(x.o))}</b><span>${esc(x.l[3])}${sup(keys,x.l[4])}</span></button></li>`).join("")}</ul>`:""}
 ${k("O ano "+(pl?"dela":"dele"))}<div class="tz-rodaw">${rd.svg}</div>${rd.eventos?`<ul class="tz-evs">${rd.eventos}</ul>`:""}
 <p class="tz-nota">A roda mostra em que mês as pessoas mais ${pl?"fotografaram a planta com flor e com fruto":"encontraram e fotografaram o bicho"} no Brasil${rd.pico?` (mais em ${rd.pico})`:""}${sup(keys,"GBIF")}. O pontinho vermelho é o mês de hoje.</p>
 ${k("Onde vive")}<div class="tz-mapw">${mapa(id)}</div><p class="tz-nota">Cada ponto é um lugar com observação confirmada por foto. O Cerrado é a mancha amarela.${sup(keys,"GBIF")}</p>
 <div class="tz-cr"><img src="${real(id)}" alt="" loading="lazy"><p>Foto real: ${esc(e.f[1])}, ${esc(e.f[2])}${e.aq||e.gr?". Desenhos: ilustração feita para o app":""}.${(e.ex||[]).length?` Fotos do ciclo: ${e.ex.map(x=>esc(x[1])+" ("+x[2]+")").join(", ")}.`:""}${e.som?` Som: ${esc(e.som[1])}, ${esc(e.som[2])}, via iNaturalist/xeno-canto.`:""}</p></div>
 ${fontes(keys)}${pl&&e.fo?`<p class="tz-nota">Ficha da planta: ${esc(e.fo)}.</p>`:""}</div>`}

function grupo(gid){const g=G(gid);const L=lig(gid);
 const keys=g.o.map(o=>o[2]).concat([...L.come,...L.comido,...L.ajuda,...L.ajudado].map(x=>x.l[4]));
 const lst=(t,arr,cor)=>arr.length?`<h4 class="tz-h4"><i style="background:${cor}"></i>${t}</h4><ul class="tz-ul">${arr.map(x=>`<li><button class="tz-li" data-abre="${x.o}"><b>${esc(nome(x.o))}</b><span>${esc(x.l[3])}${sup(keys,x.l[4])}</span></button></li>`).join("")}</ul>`:"";
 return topo(`${g.ic} ${esc(g.n)}`,esc(g.t),C.noite)+`<div class="tz-l">
 ${g.m.length?k("Do lote, para abrir")+`<div class="tz-grid">${g.m.map(id=>`<button class="tz-g" data-esp="${id}"><span><img src="${foto(id)}" alt="" loading="lazy"></span><b>${esc(curto(E(id).n))}</b></button>`).join("")}</div>`:""}
 ${g.o.length?k("Outros do Cerrado que aparecem nos estudos")+`<ul class="tz-ou">${g.o.map(o=>`<li><b>${esc(o[0])}</b> <i>${esc(o[1])}</i>${sup(keys,o[2])}</li>`).join("")}</ul>`:""}
 ${lst("Quem come",L.comido,C.comido)}${lst("O que come",L.come,C.come)}${lst("Ajuda",L.ajuda,C.ajuda)}${lst("Quem ajuda",L.ajudado,C.ajuda)}
 ${fontes(keys)}</div>`}

function macro(sel){
 const W=390,pal=[["#f3e7e1","#8b4a3c"],["#f1e9dc","#8c6646"],["#f4ece0","#b7885c"],["#f6f0dc","#a9821f"],["#e6eef3","#3f6a86"],["#efe6dc","#7a5a3a"],["#f3efe0","#8a7a2f"]],band=D.FX.map((f,i)=>f[0]==="Plantas"?["#e9efe0","#5e7048"]:pal[i%pal.length]);
 let y=10,pos={},fx="";const ids=[];
 D.FX.forEach((f,b)=>{const lst=f[1];const rows=lst.length>5?Math.ceil(lst.length/7):1;const h=rows>1?56+rows*62:118;
  fx+=`<rect x="6" y="${y}" width="${W-12}" height="${h}" rx="16" fill="${band[b][0]}"/><text x="20" y="${y+20}" font-size="10" letter-spacing="1.6" fill="${band[b][1]}" font-weight="700">${f[0].toUpperCase()}</text>`;
  const per=rows>1?7:5;lst.forEach((id,i)=>{const row=Math.floor(i/per),col=i%per;const n=Math.min(per,lst.length-row*per);const gap=(W-24)/n;pos[id]=[12+gap*(col+.5),y+(rows>1?62+row*62:66)];ids.push(id)});
  y+=h+8});
 const H=y+4;
 const ed=[];D.L.forEach(l=>{const a=l[0],b=l[1];const as=E(a)?[a]:[],bs=E(b)?[b]:(l[5]||[]);as.forEach(x=>bs.forEach(z=>{if(E(z)&&x!==z)ed.push([x,z,l[2]])}))});
 const lig1=new Set();if(sel)ed.forEach(e=>{if(e[0]===sel||e[1]===sel){lig1.add(e[0]);lig1.add(e[1])}});
 let lines="";ed.forEach(e=>{const [x1,y1]=pos[e[0]],[x2,y2]=pos[e[1]];const on=sel&&(e[0]===sel||e[1]===sel);const col=e[2]==="ajuda"?C.ajuda:on?(e[0]===sel?C.come:C.comido):"#9a8e7c";
  const my=(y1+y2)/2;lines+=`<path d="M${x1.toFixed(1)},${y1} C${x1.toFixed(1)},${my} ${x2.toFixed(1)},${my} ${x2.toFixed(1)},${y2}" stroke="${col}" stroke-width="${on?2.6:1.1}" fill="none" opacity="${sel?(on?.95:.08):.45}"${e[2]==="ajuda"?' stroke-dasharray="5 4"':""}/>`});
 let nodes="";ids.forEach((id,i)=>{const [x,y]=pos[id];const r=E(id).t==="p"?15:19;const f=foto(id);const dim=sel&&!lig1.has(id)&&id!==sel;const cid="mc"+i;
  nodes+=`<g class="tz-no" data-sel="${id}" opacity="${dim?.18:1}"><clipPath id="${cid}"><circle cx="${x.toFixed(1)}" cy="${y}" r="${r-2}"/></clipPath><circle cx="${x.toFixed(1)}" cy="${y}" r="${r+(id===sel?3:0)}" fill="#fffaf1" stroke="${id===sel?"#c0562f":"#c9bca5"}" stroke-width="${id===sel?4:1.5}"/><image href="${f}" x="${(x-r).toFixed(1)}" y="${y-r}" width="${2*r}" height="${2*r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/><text x="${x.toFixed(1)}" y="${y+r+11}" text-anchor="middle" font-size="${E(id).t==="p"?8.5:9.5}" fill="#1f2a38">${esc(rot(id))}</text></g>`});
 const svg=`<svg class="tz-mac" viewBox="0 0 ${W} ${H}">${fx}${lines}${nodes}</svg>`;
 return topo("Visão de cima",sel?`Tocou em ${esc(E(sel).n)}: só as ligações dele ficam fortes.`:"Toque num bicho ou planta: os outros ficam clarinhos.",C.noite)+`<div class="tz-l">
 ${sel?`<button class="tz-bt" data-esp="${sel}">Abrir ${esc(E(sel).n)} ›</button><button class="tz-bt2" data-sel="">Ver tudo de novo</button>`:""}
 <div class="tz-lg" style="margin-top:12px"><span><i style="background:${C.come}"></i>come</span><span><i style="background:${C.comido}"></i>é comido</span><span><i class="tz-tr" style="border-color:${C.ajuda}"></i>ajuda</span></div>
 ${svg}<p class="tz-nota">Aqui só aparecem as ligações diretas entre os bichos e plantas dos lotes. As ligações com grupos (ratos, insetos, abelhas) estão dentro de cada ficha.</p></div>`}

let aud=null,audBt=null;
function ouvir(src,bt){if(aud&&!aud.paused&&audBt===bt){aud.pause();bt.classList.remove("on");return}
 if(aud){aud.pause();audBt&&audBt.classList.remove("on")}aud=new Audio(src);aud.setAttribute("playsinline","");audBt=bt;bt.classList.add("on");aud.onended=()=>bt.classList.remove("on");aud.play().catch(()=>bt.classList.remove("on"))}
function para(){if(aud){aud.pause();aud=null}}
const TELAS={inicio,floresta,aguas,macro};
function vai(fn,arg){pilha.push([fn,arg]);pinta()}
function volta(){pilha.pop();if(!pilha.length){raiz.remove();raiz=null;return}pinta()}
function pinta(){para();const [fn,arg]=pilha[pilha.length-1];const c=raiz.querySelector(".tz-c");c.innerHTML=fn(arg);raiz.scrollTo(0,0);liga(c)}
function liga(c){c.onclick=ev=>{const t=ev.target.closest("[data-back],[data-go],[data-esp],[data-abre],[data-sel],[data-ouvir]");if(!t)return;const d=t.dataset;
 if(d.ouvir)return ouvir(d.ouvir,t);
 if(d.back!=null)return volta();
 if(d.go)return vai(TELAS[d.go]);
 if(d.esp)return vai(esp,d.esp);
 if(d.abre)return E(d.abre)?vai(esp,d.abre):G(d.abre)?vai(grupo,d.abre):null;
 if(d.sel!=null){pilha[pilha.length-1]=[macro,d.sel||null];const y=raiz.scrollTop;pinta();if(d.sel)raiz.scrollTo(0,0);else raiz.scrollTo(0,y)}
}}

const IC={
 raiz:`<svg viewBox="0 0 64 64"><path d="M32 30V10M32 14l-8-6M32 18l9-7" stroke="#5e7048" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="0" y="30" width="64" height="34" fill="#a47a52"/><path d="M32 30v30M32 36l-12 14M32 38l11 18M32 44l-6 16" stroke="#f1dfb5" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
 agua:`<svg viewBox="0 0 64 64"><path d="M32 8c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30z" fill="#6f8fb0"/><path d="M8 58c8-4 14 4 24 0s16 4 24 0" stroke="#3e5e80" stroke-width="3" fill="none"/></svg>`,
 cupim:`<svg viewBox="0 0 64 64"><path d="M18 54l8-34h12l8 34z" fill="#b7885c"/><circle cx="26" cy="36" r="2" fill="#7fe07a"/><circle cx="36" cy="44" r="2" fill="#7fe07a"/><circle cx="32" cy="28" r="2" fill="#7fe07a"/></svg>`,
 teia:`<svg viewBox="0 0 64 64"><circle cx="32" cy="12" r="6" fill="#e7a94a"/><circle cx="14" cy="34" r="6" fill="#5e7048"/><circle cx="50" cy="34" r="6" fill="#5e7048"/><circle cx="32" cy="54" r="6" fill="#8b4a3c"/><path d="M32 18L14 28M32 18l18 10M14 40l18 8M50 40l-18 8M20 34h24" stroke="#1f2a38" stroke-width="1.6"/></svg>`,
 pe:`<svg viewBox="0 0 48 48"><ellipse cx="24" cy="31" rx="9" ry="8" fill="#6b4e35"/><ellipse cx="13" cy="18" rx="4" ry="5" fill="#6b4e35"/><ellipse cx="21" cy="12" rx="4" ry="5" fill="#6b4e35"/><ellipse cx="29" cy="12" rx="4" ry="5" fill="#6b4e35"/><ellipse cx="36" cy="18" rx="4" ry="5" fill="#6b4e35"/></svg>`,
 fz:`<svg viewBox="0 0 48 48"><path d="M10 34c4-8 24-8 28 0" stroke="#6b4e35" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="20" cy="31" r="1.6" fill="#f1dfb5"/><circle cx="28" cy="30" r="1.6" fill="#f1dfb5"/></svg>`,
 som:`<svg viewBox="0 0 48 48"><path d="M12 20v8h6l8 7V13l-8 7z" fill="#1f2a38"/><path d="M31 17c3 4 3 10 0 14M35 13c5 6 5 16 0 22" stroke="#1f2a38" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
 toca:`<svg viewBox="0 0 48 48"><rect y="22" width="48" height="26" fill="#a47a52"/><ellipse cx="24" cy="28" rx="10" ry="7" fill="#3b2a1c"/></svg>`,
 ninho:`<svg viewBox="0 0 48 48"><path d="M8 26c4 12 28 12 32 0z" fill="#8c6646"/><ellipse cx="20" cy="24" rx="4" ry="3" fill="#f3ecdc"/><ellipse cx="28" cy="24" rx="4" ry="3" fill="#f3ecdc"/></svg>`,
 ovo:`<svg viewBox="0 0 48 48"><path d="M4 30L44 14" stroke="#6b4e35" stroke-width="4" stroke-linecap="round"/><ellipse cx="20" cy="23.6" rx="3" ry="1.6" fill="#f3ecdc" transform="rotate(-22 20 23.6)"/><ellipse cx="27" cy="20.8" rx="3" ry="1.6" fill="#f3ecdc" transform="rotate(-22 27 20.8)"/><ellipse cx="34" cy="18" rx="3" ry="1.6" fill="#f3ecdc" transform="rotate(-22 34 18)"/></svg>`,
 solo:`<svg viewBox="0 0 48 48"><rect width="48" height="14" fill="#e7dcc6"/><rect y="14" width="48" height="34" fill="#8c6646"/><path d="M24 14v30M24 24l-10 12M24 28l9 14" stroke="#f1dfb5" stroke-width="2" fill="none"/><ellipse cx="31" cy="33" rx="4" ry="6" fill="#c9965a"/></svg>`,
 olho:`<svg viewBox="0 0 48 48"><path d="M4 24c10-14 30-14 40 0-10 14-30 14-40 0z" fill="#fffaf1" stroke="#1f2a38" stroke-width="2.4"/><circle cx="24" cy="24" r="6" fill="#1f2a38"/></svg>`};

const CSS=`.tz{position:fixed;inset:0;z-index:10001;background:${C.papel};color:#1f2a38;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Inter,-apple-system,system-ui,sans-serif}
.tz *{box-sizing:border-box}.tz-c{max-width:760px;margin:0 auto;padding-bottom:50px}
.tz button{font:inherit;color:#1f2a38;cursor:pointer;background:none;border:0;text-align:left;padding:0}
.tz-top{color:#f4eee4;padding:calc(env(safe-area-inset-top,0px) + 20px) 22px 22px}.tz-top h2{font-family:Fraunces,Georgia,serif;font-size:28px;font-weight:600;margin:10px 0 0;line-height:1.15;color:#f4eee4}.tz-top p{font-size:14px;opacity:.85;margin:6px 0 0;line-height:1.4;color:#f4eee4}
.tz .tz-back{color:#f4eee4!important;opacity:.85;font-size:14px;padding:6px 0}
.tz-hero{position:relative;height:300px;overflow:hidden;background:#2b2418}.tz-hero img{width:100%;height:100%;object-fit:cover;display:block}.tz-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0,rgba(0,0,0,0) 30%,rgba(0,0,0,0) 50%,rgba(0,0,0,.6) 100%)}
.tz .tz-back2{position:absolute;left:16px;top:calc(env(safe-area-inset-top,0px) + 14px);background:rgba(0,0,0,.4);border-radius:99px;padding:6px 12px;opacity:1;z-index:2}
.tz-ht{position:absolute;left:22px;right:22px;bottom:18px;color:#fff;z-index:2}.tz-ht small{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;opacity:.85}.tz-ht h2{font-family:Fraunces,Georgia,serif;font-size:30px;font-weight:600;margin:4px 0 0;color:#fff}.tz-ht p{margin:2px 0 0;opacity:.9;color:#fff}
.tz-l{padding:6px 20px}
.tz-cd{display:flex!important;gap:14px;align-items:center;background:${C.cart}!important;border-radius:18px;padding:12px 14px!important;margin:10px 0;width:100%;box-shadow:0 1px 0 #e3dccf}
.tz-ic{flex:0 0 58px;height:58px;border-radius:12px;background:#efe5d2;overflow:hidden;display:block}.tz-ic svg{width:100%;height:100%;display:block}
.tz-cd b{display:block;font-size:16px}.tz-cd i{font-style:normal;color:#7b7263;font-size:13.5px;display:block;margin-top:2px}.tz-cd em{margin-left:auto;font-style:normal;color:#b2a58f;font-size:22px}
.tz-k{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:${C.cinza};margin:24px 0 8px;font-weight:600}
.tz-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.tz-g{display:flex!important;flex-direction:column;align-items:center;gap:5px;text-align:center!important}
.tz-g span{width:100%;aspect-ratio:1;border-radius:16px;overflow:hidden;background:#fbf6ec;display:block;box-shadow:0 1px 0 #e3dccf}.tz-g img{width:100%;height:100%;object-fit:cover;display:block}.tz-g b{font-size:11.5px;font-weight:600;line-height:1.2}
.tz-nota{font-size:12.5px;color:#7b7263;line-height:1.45;margin:10px 0}
.tz-tx{font-size:15.5px;line-height:1.55;margin:14px 0}.tz-tx b{color:#5e3b1e}
.tz-pq{background:#e9efe0;border-radius:16px;padding:12px 16px;margin:8px 0}.tz-pq small{font-size:10.5px;letter-spacing:.12em;color:${C.terra};font-weight:700}.tz-pq p{margin:4px 0 0;font-size:15px;line-height:1.5}
.tz-rad,.tz-mac{width:100%;height:auto;display:block;margin:0 auto}.tz-rad{max-width:520px}.tz-mac{max-width:640px}.tz-nt{font-size:11px;fill:#1f2a38}.tz-no{cursor:pointer}
.tz-lg{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;font-size:12.5px;color:#5a5144;margin:2px 0 8px}.tz-lg i{display:inline-block;width:18px;height:4px;border-radius:2px;vertical-align:middle;margin-right:5px}.tz-lg .tz-tr{height:0;border-top:3px dashed;border-radius:0;background:none!important}
.tz-bo{display:inline-block;width:9px;height:9px;border-radius:50%;border:1.5px solid #1f2a38;margin-right:5px;vertical-align:middle}
.tz-h4{font-size:14px;margin:16px 0 6px;display:flex;align-items:center;gap:8px}.tz-h4 i{width:12px;height:12px;border-radius:50%;display:inline-block}
.tz-ul{list-style:none;padding:0;margin:0}.tz-ul li{margin:6px 0}.tz-li{display:block!important;width:100%;background:${C.cart}!important;border-radius:14px;padding:10px 14px!important}.tz-li b{display:block;font-size:14.5px}.tz-li span{font-size:13px;color:#6d6457}
.tz sup{font-size:9px;color:#a2412f;margin-left:1px}
.tz-lk{color:#a2412f!important;text-decoration:underline;font-size:12.5px}
.tz-ras{display:flex;gap:12px;background:${C.cart};border-radius:16px;padding:10px;margin:8px 0;align-items:flex-start}.tz-ras img,.tz-ri{flex:0 0 76px;height:76px;border-radius:12px;object-fit:cover;background:#efe5d2;display:block}.tz-ri svg{width:100%;height:100%}.tz-ras b{font-size:14px}.tz-ras p{margin:3px 0 0;font-size:13.5px;line-height:1.45;color:#3d3a34}
.tz-rec{margin:0;padding-left:18px;font-size:14px;line-height:1.5}
.tz-rodaw{background:${C.cart};border-radius:18px;padding:10px}.tz-roda{width:100%;max-width:330px;height:auto;display:block;margin:0 auto}
.tz-evs{list-style:none;padding:0;margin:10px 0;font-size:14px;line-height:1.5}.tz-evs li{margin:6px 0}.tz-ev{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:middle}
.tz-mapw{background:${C.cart};border-radius:18px;padding:12px}.tz-map{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}
.tz-cr{display:flex;gap:12px;align-items:center;margin:20px 0 0}.tz-cr img{width:84px;height:84px;border-radius:12px;object-fit:cover}.tz-cr p{font-size:12px;color:#7b7263;margin:0}
.tz-fo{font-size:11.5px;color:${C.cinza};margin-top:20px;line-height:1.45}.tz-fo b{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px}.tz-fo p{margin:3px 0}.tz-fo sup{color:${C.cinza}}
.tz-stat{display:flex;gap:10px;margin:10px 0}.tz-stat div{flex:1;background:${C.cart};border-radius:14px;padding:10px 12px;font-size:13px;color:#6d6457;line-height:1.35}.tz-stat b{display:block;font-family:Fraunces,Georgia,serif;font-size:24px;color:#1f2a38}
.tz-bt{display:block!important;width:100%;margin-top:14px;background:${C.noite}!important;color:#fff!important;border-radius:14px;padding:14px!important;text-align:center!important;font-size:15px}
.tz-bt2{display:block!important;width:100%;margin-top:8px;border:1px solid #cfc5b4!important;border-radius:14px;padding:11px!important;text-align:center!important;font-size:14px}
.tz-ou{list-style:none;padding:0;margin:0}.tz-ou li{background:${C.cart};border-radius:12px;padding:9px 14px;margin:6px 0;font-size:14px}.tz-ou i{color:#7b7263;font-size:12.5px}
.tz-ouvir{display:flex!important;gap:12px;align-items:center;width:100%;background:#1f2a38!important;color:#fff!important;border-radius:16px;padding:10px 14px!important;margin:14px 0 0}.tz-ouvir svg{width:34px;height:34px;background:#f4eee4;border-radius:50%;padding:4px}.tz-ouvir b{display:block;color:#fff;font-size:15px}.tz-ouvir i{font-style:normal;font-size:12px;opacity:.75}.tz-ouvir.on{background:#c0562f!important}
.tz-et{background:#fffaf1;border-radius:18px;padding:12px}.tz-es{display:flex;gap:12px;align-items:flex-start;position:relative}.tz-en{position:absolute;left:-4px;top:-4px;width:22px;height:22px;border-radius:50%;background:#c0562f;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;z-index:1}.tz-es img,.tz-ei{flex:0 0 92px;height:92px;border-radius:12px;object-fit:cover;background:#efe5d2;display:block}.tz-ei svg{width:100%;height:100%}.tz-es b{font-size:14.5px}.tz-es p{margin:3px 0 0;font-size:13.5px;line-height:1.45;color:#3d3a34}.tz-ea{text-align:center;color:#c0562f;font-size:15px;margin:4px 0;font-weight:600}
.tz-full{width:100%;height:auto;display:block}
@media (min-width:900px){.tz-grid{grid-template-columns:repeat(6,1fr)}.tz-hero{height:380px;border-radius:0 0 22px 22px}.tz-top{border-radius:0 0 22px 22px}.tz-l{padding:6px 28px}}`;

function abrir(id){D=window.TEIA_DADOS;if(!D){console.warn("teia: dados não carregaram");return}
 if(!document.getElementById("tz-css")){const st=document.createElement("style");st.id="tz-css";st.textContent=CSS;document.head.appendChild(st)}
 raiz&&raiz.remove();raiz=document.createElement("div");raiz.className="tz";raiz.innerHTML=`<div class="tz-c"></div>`;document.body.appendChild(raiz);
 guardaFotos();
 pilha=[[inicio]];if(id&&E(id))pilha.push([esp,id]);else if(id&&TELAS[id])pilha.push([TELAS[id]]);pinta()}
function guardaFotos(){if(!("caches" in window))return;const u=new Set();Object.values(D.E).forEach(e=>{[e.f[0],e.aq,e.gr,e.som&&e.som[0]].concat((e.et||[]).map(s=>s[3])).concat(e.ras.map(r=>r[3])).forEach(x=>x&&u.add(new URL(x,location.href).href))});
 caches.open("pausa-biomas-fotos-2").then(c=>u.forEach(x=>c.match(x).then(h=>h||fetch(x).then(r=>r.ok&&c.put(x,r)).catch(()=>{})))).catch(()=>{})}
window.teiaAbrir=abrir;
})();
