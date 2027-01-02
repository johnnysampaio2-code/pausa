/* Agora — Pausa do Johnny.
   Uma história por vez, vista de vários lados: a estação do ano costura Céu, Tempo, Terra (plantas e bichos),
   Mesa e Artes. Você toca e vai entrando, camada por camada.
   Janeiro no Cerrado é o primeiro mês completo. Texto próprio, com fontes no fim de cada tela.
   Fotos dos bichos: iNaturalist (CC BY 4.0 / CC0); nuvens: Wikimedia Commons. Arquivos em agora/, guardados no aparelho pelo sw.js.
   Plantas e fotos das plantas vêm dos Biomas (biomas-dados.js, biomas-fotos.js).
   Progresso em localStorage pz-agora. Funciona no iPhone, no computador e sem internet. */
(function(){
const LS="pz-agora";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>{try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hoje=()=>{const d=new Date();if(d.getHours()<4)d.setDate(d.getDate()-1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const maisDias=(s,n)=>{const d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const SEM=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];

/* ---------- cores e ícones (visual limpo, chapado) ---------- */
const C={noite:"#263245",tempo:"#5d7190",terra:"#5f7048",mesa:"#b0733f",artes:"#6b5a7a",musica:"#8a4b3c",papel:"#f1ece3",linha:"#ddd5c8",cinza:"#8a7f70",tinta:"#1f2530"};
const IC={
 ceu:`<svg width="22" height="22" viewBox="0 0 22 22" fill="#f1e6d2"><circle cx="6" cy="8" r="2"/><circle cx="11" cy="11" r="2"/><circle cx="16" cy="14" r="2"/></svg>`,
 tempo:`<svg width="24" height="22" viewBox="0 0 24 22"><ellipse cx="12" cy="9" rx="8" ry="6" fill="#eef1f5"/><path d="M8 16l-1 4M12 16l-1 4M16 16l-1 4" stroke="#cfe0ff" stroke-width="2" stroke-linecap="round"/></svg>`,
 terra:`<svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 18C4 8 10 4 18 4c0 8-4 14-14 14z" fill="#e5efd7"/></svg>`,
 mesa:`<svg width="24" height="22" viewBox="0 0 24 22"><path d="M3 10h18a9 8 0 0 1-18 0z" fill="#f6e3c9"/><circle cx="12" cy="7" r="3" fill="#f2c14e"/></svg>`,
 musica:`<svg width="22" height="22" viewBox="0 0 22 22" fill="#f6e3c9"><ellipse cx="7" cy="16" rx="3.4" ry="2.6"/><ellipse cx="16" cy="14" rx="3.4" ry="2.6"/><path d="M10 16V5l9-2v11" fill="none" stroke="#f6e3c9" stroke-width="1.8"/></svg>`,
 artes:`<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#f1e6d2" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><circle cx="11" cy="11" r="2.5"/><path d="M11 3v16M3 11h16M5.5 5.5l11 11M16.5 5.5l-11 11"/></svg>`
};
const HERO=(h=290)=>`<svg class="ag-hsvg" viewBox="0 0 390 330" preserveAspectRatio="xMidYMax slice" style="height:${h}px" aria-hidden="true">
<rect width="390" height="70" fill="#1c2638"/><rect width="390" height="50" y="70" fill="#243146"/><rect width="390" height="40" y="120" fill="#34435a"/>
<rect width="390" height="32" y="160" fill="#56637a"/><rect width="390" height="24" y="192" fill="#8a7f86"/><rect width="390" height="18" y="216" fill="#c4906a"/>
<g fill="#f6efe0"><g transform="translate(150,112) scale(.6)"><circle cx="268" cy="96" r="2.6"/><circle cx="282" cy="104" r="2.6"/><circle cx="296" cy="112" r="2.6"/><circle cx="250" cy="70" r="3.2" fill="#f2b98a"/><circle cx="314" cy="142" r="3.4" fill="#cfe0ff"/><circle cx="316" cy="70" r="2"/><circle cx="246" cy="140" r="2"/></g>
<circle cx="120" cy="40" r="1.2" opacity=".7"/><circle cx="60" cy="90" r="1.1" opacity=".6"/><circle cx="180" cy="60" r="1" opacity=".6"/><circle cx="350" cy="30" r="1.2" opacity=".7"/></g>
<rect width="390" height="30" y="234" fill="#5a4a3a"/><rect width="390" height="66" y="264" fill="#3a3028"/>
<g fill="#2a231d"><rect x="70" y="200" width="6" height="40" transform="rotate(-8 73 240)"/><rect x="74" y="206" width="4" height="22" transform="rotate(35 76 218)"/><ellipse cx="62" cy="200" rx="26" ry="11"/><ellipse cx="92" cy="206" rx="18" ry="8"/>
<rect x="176" y="168" width="4" height="70"/><path d="M178 170l-26-6M178 170l-22-16M178 170l-6-24M178 170l10-22M178 170l24-14M178 170l28-2" stroke="#2a231d" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="330" cy="232" rx="30" ry="9"/><rect x="326" y="226" width="4" height="12"/></g>
<g fill="#b4643a"><rect x="236" y="242" width="30" height="10" rx="5"/><rect x="238" y="250" width="3" height="16"/><rect x="261" y="250" width="3" height="16"/><rect x="244" y="250" width="3" height="16"/><rect x="255" y="250" width="3" height="16"/><path d="M266 244l10-8 4 4-6 8z"/><path d="M274 236l2-7 2 6z"/><path d="M236 246l-10 6 2 2 9-4z" fill="#e7d8c2"/></g></svg>`;

/* ---------- FOTOS próprias desta tela ---------- */
const FOTO={
 lobo:["agora/lobo.jpg","Nicolas Olejnik","CC BY 4.0","https://www.inaturalist.org/observations/399314621"],
 "lobo-pegada":["agora/lobo-pegada.jpg","B. Phalan","CC BY 4.0","https://www.inaturalist.org/observations/344290843"],
 "lobo-fezes":["agora/lobo-fezes.jpg","João Vitor Oliveira de Souza","CC BY 4.0","https://www.inaturalist.org/observations/378608902"],
 seriema:["agora/seriema.jpg","Luan Mazzeo","CC BY 4.0","https://www.inaturalist.org/observations/341621893"],
 tamandua:["agora/tamandua.jpg","Nicolas Olejnik","CC BY 4.0","https://www.inaturalist.org/observations/374340049"],
 sapo:["agora/sapo.jpg","Lucas Mantelo Cruz","CC BY 4.0","https://www.inaturalist.org/observations/335597696"],
 "lobo-g":["agora/lobo-g.jpg","Ilustração feita para o app","gravura","" ],
 "lobo-a":["agora/lobo-a.jpg","Ilustração feita para o app","aquarela",""],
 "seriema-g":["agora/seriema-g.jpg","Ilustração feita para o app","gravura","" ],
 "seriema-a":["agora/seriema-a.jpg","Ilustração feita para o app","aquarela",""],
 "tamandua-g":["agora/tamandua-g.jpg","Ilustração feita para o app","gravura","" ],
 "tamandua-a":["agora/tamandua-a.jpg","Ilustração feita para o app","aquarela",""],
 "sapo-g":["agora/sapo-g.jpg","Ilustração feita para o app","gravura","" ],
 "sapo-a":["agora/sapo-a.jpg","Ilustração feita para o app","aquarela",""],
 "pequi-g":["agora/pequi-g.jpg","Ilustração feita para o app","gravura",""],
 "pequi-a":["agora/pequi-a.jpg","Ilustração feita para o app","aquarela",""],
 "buriti-g":["agora/buriti-g.jpg","Ilustração feita para o app","gravura",""],
 "buriti-a":["agora/buriti-a.jpg","Ilustração feita para o app","aquarela",""],
 "murici-g":["agora/murici-g.jpg","Ilustração feita para o app","gravura",""],
 "murici-a":["agora/murici-a.jpg","Ilustração feita para o app","aquarela",""],
 "lobeira-g":["agora/lobeira-g.jpg","Ilustração feita para o app","gravura",""],
 "lobeira-a":["agora/lobeira-a.jpg","Ilustração feita para o app","aquarela",""],
 "croqui":["agora/croqui.jpg","Ilustração feita para o app","croqui",""],
 "nuvem-1":["agora/nuvem-1.jpg","Toby Hudson","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Cumulus_humilis_clouds.jpg"],
 "nuvem-2":["agora/nuvem-2.jpg","Bidgee","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Cumulus_congestus_cloud.jpg"],
 "nuvem-3":["agora/nuvem-3.jpg","Shellparakeet","CC0","https://commons.wikimedia.org/wiki/File:08-30-2020_Cumululonimbus_cloud.jpg"]
};
const img=(k,cls="ag-img",leg)=>{const f=FOTO[k];return f?`<figure class="${cls}"><img src="${f[0]}" alt="${esc(leg||k)}" loading="lazy" onerror="this.parentNode.classList.add('ag-semfoto')">${leg?`<figcaption>${leg}</figcaption>`:""}</figure>`:""};
const credito=ks=>`<p class="ag-fonte">Imagens: ${ks.map(k=>{const f=FOTO[k];return f[3]?`foto de ${esc(f[1])} · ${f[2]} · <a href="${f[3]}" target="_blank" rel="noopener">original</a>`:`${esc(f[1])} (${f[2]}, gerador de imagens do Canva)`}).join("<br>")}</p>`;

/* ---------- PLANTAS (dos Biomas) ---------- */
const BD=()=>window.BIOMAS_DADOS, BF=()=>window.BIOMAS_FOTOS||{}, BM=()=>window.BIOMAS_FOTOS_MAIS||{};
const planta=id=>BD()&&BD().P.find(p=>p.id===id);
const fotoPl=(id,k)=>{if(k==="det")return BF()[id]&&BF()[id][3];const f=BM()[id]&&BM()[id][k];return f&&f[3]};

/* ============ O MÊS: janeiro no Cerrado ============ */
const JAN={
 titulo:"Chuvas no Cerrado", sub:"Verão. A terra está dando fruto.",
 linhas:{
  ceu:"Três Marias no leste ao anoitecer. O Homem Velho anuncia o verão",
  tempo:"Nuvens subindo em torre à tarde? Chuva antes da noite",
  terra:"O que dá e quem aparece no Cerrado agora",
  mesa:"Pequi, buriti e murici estão na época",
  artes:"Por que tudo isso acontece junto?"
 },
 pergunta:["Por que Órion aparece à noite no verão e some no inverno?",
  "A Terra dá uma volta no Sol por ano. À noite você olha para o lado oposto ao Sol. Em janeiro esse lado aponta para Órion. Em julho Órion fica do mesmo lado do Sol e se perde na claridade do dia. É o mesmo motivo de o Homem Velho marcar uma época: o céu da noite muda com a volta da Terra, e as estações também."],
 plantas:["pequi","buriti","murici","lobeira"],
 ligaPl:{
  pequi:"A flor do pequi abre à noite e quem mais a poliniza são <b>morcegos</b>. O fruto é levado por um gambá (o gambá-de-orelha-branca) e pela <b>gralha-do-cerrado</b>. O nome vem do tupi: <i>py</i> (pele) + <i>qui</i> (espinho), pelos espinhos do caroço.",
  buriti:"O buriti vive nas <b>veredas</b>, os brejos do Cerrado onde a água aflora. Se você vê uma fila de buritis, ali tem água.",
  murici:"Fruta pequena e amarela, de cheiro forte. Aparece de novembro a março.",
  lobeira:"É a fruta-do-lobo: <b>não se come</b>, mas é o principal alimento de fruta do lobo-guará. As sementes que passam pelo lobo brotam melhor."
 },
 fontePl:"Épocas: Embrapa (via matéria Mais Goiás, dez/2026): pequi, buriti e murici de outubro/novembro a março; araticum só em fevereiro e março. Varia com a região e a chuva do ano. Pequi: Embrapa, <i>Espécies Arbóreas Brasileiras</i> v.3 (polinização, dispersão e nome tupi). Lobeira e lobo: Veloso, dissertação UFU 2019."
};

/* ---------- BICHOS, com 5 camadas cada ---------- */
const CAM=["Reconhecer","Onde e quando","O que come e por quê","Ligações","Guardar"];
const BICHOS=[
 {id:"lobo",n:"Lobo-guará",s:"Chrysocyon brachyurus",f:"lobo",curto:"Sai ao entardecer",
  c:[
   `<p>O <b>maior canídeo da América do Sul</b>: cerca de 1 metro de corpo, mais uns 40 cm de cauda, e 20 a 30 kg.</p><ul><li><b>Pernas longas e pretas</b>, como de meia.</li><li>Pelo <b>laranja</b>, com uma <b>crina escura</b> no pescoço.</li><li>Orelhas grandes, ponta da cauda e garganta brancas.</li><li>Anda <b>sozinho</b>.</li></ul>${img("lobo-pegada","ag-img","Pegada: 4 dedos e almofada, como de cachorro grande")}`,
   `<p>Campo aberto e cerrado, perto de mata de beira de rio.</p><ul><li>Fica ativo do <b>entardecer à noite</b>.</li><li>Vive sozinho e só forma casal na época de filhotes. O casal usa uma área de 6 a 115 km².</li></ul><p><b>Como saber que ele passou:</b> fezes com muitas sementes, deixadas em lugar alto, como cupinzeiro ou beira de trilha.</p>${img("lobo-fezes","ag-img","Fezes de lobo-guará cheias de sementes")}`,
   `<p>Come de tudo: <b>frutos e pequenos bichos</b> (ratos, aves, insetos).</p><p>A fruta mais importante é a <b>lobeira</b> (fruta-do-lobo). Num estudo em Minas, ela apareceu em <b>todas</b> as 84 amostras de fezes.</p><p><b>Por quê isso importa:</b> as sementes que passam pelo intestino do lobo <b>brotam melhor</b> que as tiradas direto do fruto. O lobo planta a lobeira, e a lobeira alimenta o lobo.</p>`,
   `<ul><li><b>Terra:</b> a lobeira (abra na aba Plantas). Não coma: é tóxica para gente.</li><li><b>Chuva:</b> com a chuva o Cerrado dá mais fruto e mais bicho pequeno.</li><li><b>Céu:</b> o lobo sai quando o sol se põe. É a mesma hora de achar as Três Marias no leste.</li><li><b>Perigo para ele:</b> perda de campo, <b>atropelamento</b> e doenças de cães. Em algumas regiões os carros matam de um terço à metade dos filhotes do ano.</li></ul>`
  ],
  q:[["Qual é a marca mais fácil do lobo-guará?",["Pernas longas e pretas","Cauda listrada","Manchas no corpo"],0],
     ["A que hora é mais fácil ver um lobo-guará?",["Meio-dia","Entardecer e noite","Só de madrugada"],1],
     ["Por que o lobo-guará ajuda a lobeira?",["Poda os galhos","Espalha as sementes, que brotam melhor","Come as folhas velhas"],1]],
  fonte:"ICMBio, Plano de Ação do Lobo-guará (tamanho, hábitos, área, atropelamentos). Veloso, A. C., dissertação UFU 2019 (lobeira nas fezes e germinação)."},
 {id:"seriema",n:"Seriema",s:"Cariama cristata",f:"seriema",curto:"Canto que ecoa longe",
  c:[
   `<ul><li>Ave de <b>uns 90 cm</b>, cinza-amarronzada.</li><li><b>Penacho</b> de penas na base do bico.</li><li><b>Pernas longas</b> e bico avermelhados.</li><li>Anda no chão e <b>prefere correr</b> a voar.</li></ul><p><b>Pelo som:</b> uma série longa de gritos agudos, muitas vezes em dueto do casal. Dá para ouvir a cerca de <b>1 km</b>.</p>`,
   `<p>Campo e cerrado aberto, até pasto e beira de estrada.</p><ul><li>Canta de manhã e no fim da tarde.</li><li>Quando perseguida, corre muito rápido antes de voar.</li><li>Dorme em galho de árvore: sobe com um voo curto.</li></ul>`,
   `<p>Come de tudo: insetos, aranhas, lagartos, <b>cobras pequenas</b>, roedores, ovos, frutos e grãos.</p><p>Na época das chuvas o chão tem mais insetos e bichos pequenos, por isso ela fica mais fácil de ver caçando no campo.</p>`,
   `<ul><li><b>Tempo:</b> o canto de manhã cedo é um bom relógio do campo.</li><li><b>Terra:</b> caça nos mesmos campos do lobo-guará.</li><li><b>Família:</b> o casal constrói o ninho junto e reveza para chocar.</li></ul>`
  ],
  q:[["Como reconhecer a seriema de longe, sem ver?",["Pelo canto alto, que ecoa","Pelo cheiro","Pelo barulho das asas"],0],
     ["A seriema prefere...",["Voar alto","Correr","Nadar"],1],
     ["Qual destes a seriema come?",["Só sementes","Insetos, lagartos e cobras pequenas","Só peixes"],1]],
  fonte:"ICMBio, guia de aves do Parque Nacional de Brasília, e Secretaria de Meio Ambiente de SP, via Olhar Digital (28/12/2026)."},
 {id:"tamandua",n:"Tamanduá-bandeira",s:"Myrmecophaga tridactyla",f:"tamandua",curto:"Cava cupinzeiros",
  c:[
   `<ul><li><b>Focinho comprido</b> e fino, sem dentes.</li><li><b>Faixa preta</b> na diagonal, com borda branca, do peito às costas.</li><li><b>Cauda enorme e peluda</b>, como uma bandeira.</li><li><b>Garras grandes</b> nas mãos dianteiras.</li></ul>`,
   `<p>Campo e cerrado. Usa a mata como abrigo do calor.</p><ul><li>O horário depende da temperatura: <b>acima de uns 22 °C fica mais noturno</b>, abaixo de 15 °C anda de dia.</li><li>No verão, portanto, procure no começo da manhã, no fim da tarde ou à noite.</li><li>Nada bem e toma banho de água, lama ou poeira para se refrescar.</li></ul>`,
   `<p>Come principalmente <b>formigas e cupins</b>. Abre o cupinzeiro com as garras e pega os insetos com a língua comprida e pegajosa.</p><p>A fêmea tem em geral <b>um filhote por vez</b>, depois de uns 6 meses de gestação, e o carrega nas costas por 6 a 9 meses.</p>`,
   `<ul><li><b>Terra:</b> cupinzeiros abertos no campo são sinal de que ele passou.</li><li><b>Cuidado:</b> nunca se aproxime. Acuado, ele se defende com as garras.</li><li><b>Perigo para ele:</b> perda de campo, atropelamento e incêndios. Está na lista nacional como <b>Vulnerável</b>.</li></ul>`
  ],
  q:[["O que o tamanduá-bandeira come?",["Frutas","Formigas e cupins","Peixes"],1],
     ["No calor do verão ele anda mais...",["Ao meio-dia","À noite e nas horas frescas","Nunca sai"],1],
     ["Se encontrar um tamanduá-bandeira, você...",["Chega perto para foto","Fica longe: as garras são perigosas","Tenta pegar o filhote"],1]],
  fonte:"ICMBio, ficha da espécie <i>Myrmecophaga tridactyla</i> (dieta, temperatura, reprodução, categoria Vulnerável, ameaças)."},
 {id:"sapo",n:"Sapos e pererecas",s:"ex.: sapo-cururu, Rhinella diptycha",f:"sapo",curto:"Cantam depois da chuva",
  c:[
   `<p>Na foto, o <b>sapo-cururu</b>: grande (a fêmea chega a 25 cm), pele grossa e cheia de verrugas.</p><ul><li>Atrás dos olhos tem duas <b>glândulas inchadas</b>.</li><li>Pererecas são menores, lisas, com discos na ponta dos dedos para subir em plantas.</li></ul>`,
   `<p>Aparecem na <b>época das chuvas</b>, perto de poças, lagoas e brejos, inclusive poças que só existem no verão.</p><ul><li>O coro começa <b>ao anoitecer, depois de uma chuva</b>.</li><li>Quem canta é o macho, chamando a fêmea.</li></ul>`,
   `<p>Comem insetos e outros bichos pequenos.</p><p>Botam os ovos na água. A chuva enche as poças, e é por isso que o coro dos sapos marca o verão no Cerrado.</p>`,
   `<ul><li><b>Tempo:</b> coro de sapos à noite quer dizer que choveu e tem água parada por perto.</li><li><b>Cuidado:</b> as glândulas do cururu soltam uma secreção <b>tóxica</b>. Não pegue com a mão e afaste cães, que passam mal se morderem.</li></ul>`
  ],
  q:[["Quando o coro de sapos é mais forte?",["Na seca, ao meio-dia","Ao anoitecer, depois da chuva","Só no inverno"],1],
     ["Por que eles precisam da chuva?",["Para beber","Botam os ovos na água das poças","Para trocar de pele"],1],
     ["O cururu é perigoso para o cachorro porque...",["Morde","Solta secreção tóxica","Pula longe"],1]],
  fonte:"Reprodução em poças permanentes e temporárias e tamanho: <i>Rhinella diptycha</i> (Wikipedia, resumo da literatura). Secreção tóxica das glândulas parotoides é característica do gênero <i>Rhinella</i>."}
];

const SINAIS=[
 ["lobo-pegada","Pegada de lobo-guará","Quatro dedos e uma almofada, como de cachorro grande, em trilha de terra ou areia."],
 ["lobo-fezes","Fezes com sementes","Deixadas em lugar alto. Cheias de sementes de fruta: sinal de lobo-guará."],
 ["sapo","Coro de sapos à noite","Choveu e tem poça por perto."],
 ["seriema","Gritos altos de manhã","Seriema chamando. O som vai a cerca de 1 km."]
];


/* ---------- MÚSICA: Peixe Vivo (folclore, domínio público) ----------
   Melodia em Fá maior conforme transcrição popular para flauta doce (musicasflautadoceantonio.blogspot.com, 2013).
   Letra não vai no app: só as notas. Há variações regionais na melodia. */
const NT={C4:[261.63,-2,"Dó"],D4:[293.66,-1,"Ré"],E4:[329.63,0,"Mi"],F4:[349.23,1,"Fá"],G4:[392.00,2,"Sol"],A4:[440.00,3,"Lá"],Bb4:[466.16,4,"Si♭"],C5:[523.25,5,"Dó"],D5:[587.33,6,"Ré"],F5:[698.46,8,"Fá"]};
const e=n=>[n,.5],q=n=>[n,1];
const FRASE={
 A:"A4 C5 C5 Bb4 Bb4 D5 D5 C5 A4 C5 C5 Bb4 G4 Bb4 Bb4 A4".split(" ").map(e),
 B:"F4 F4 D4 E4 F4 E4 D4 C4 F4 F4 D4 E4 F4 E4 D4 C4".split(" ").map(e),
 A2:"A4 C5 C5 Bb4 Bb4 D5 D5 C5 A4 C5 C5 Bb4 G4 A4".split(" ").map(e).concat([q("F4")])
};
const FORMA=["A","A","B","A","A2"];
function pauta(k,hl){const ns=FRASE[k];const W=360,H=118,top=30,ls=8,x0=58,dx=(W-x0-10)/ns.length;
 const y=pos=>top+4*ls-pos*ls/2; // pos 0 = Mi4 (linha de baixo)
 let g=`<svg viewBox="0 0 ${W} ${H}" class="ag-pauta" role="img" aria-label="Partitura da parte ${k==="A2"?"A final":k}"><rect width="${W}" height="${H}" rx="12" fill="#fffaf2"/>`;
 for(let i=0;i<5;i++)g+=`<line x1="8" x2="${W-8}" y1="${top+i*ls}" y2="${top+i*ls}" stroke="#8a7f70" stroke-width="1"/>`;
 g+=`<text x="10" y="${top+4*ls+6}" font-size="46" fill="#1f2530" font-family="Bravura,'Apple Symbols','Noto Music','Segoe UI Symbol',serif">𝄞</text>`;
 g+=`<text x="36" y="${y(4)+5}" font-size="18" fill="#1f2530" font-family="serif">♭</text>`;
 g+=`<text x="46" y="${top+ls*1.9}" font-size="13" font-weight="700" fill="#1f2530" font-family="serif">2</text><text x="46" y="${top+ls*3.9}" font-size="13" font-weight="700" fill="#1f2530" font-family="serif">4</text>`;
 let t=0,grp=[];const heads=[];
 ns.forEach(([n,d],i)=>{const [,pos,nome]=NT[n];const x=x0+dx*i+dx/2,yy=y(pos);const up=pos<4;
  if(pos<=-2)g+=`<line x1="${x-8}" x2="${x+8}" y1="${y(-2)}" y2="${y(-2)}" stroke="#8a7f70"/>`;
  heads.push({x,yy,up,d,i});
  g+=`<text x="${x}" y="${H-8}" font-size="8.5" text-anchor="middle" fill="#8a7f70" font-family="Inter,system-ui">${nome}</text>`;
  t+=d;if(Math.abs(t%1)<1e-9&&Math.round(t)%2===0&&i<ns.length-1){g+=`<line x1="${x+dx/2}" x2="${x+dx/2}" y1="${top}" y2="${top+4*ls}" stroke="#8a7f70"/>`}
 });
 // hastes e barras (grupos de 4 colcheias = 1 compasso de 2/4)
 for(let i=0;i<heads.length;i+=4){const gr=heads.slice(i,i+4).filter(h=>h.d===.5);const up=gr.reduce((a,h)=>a+(h.up?1:-1),0)>=0;
  if(gr.length){const ye=up?Math.min(...gr.map(h=>h.yy))-26:Math.max(...gr.map(h=>h.yy))+26;
   gr.forEach(h=>{const sx=up?h.x+4.2:h.x-4.2;g+=`<line x1="${sx}" x2="${sx}" y1="${h.yy}" y2="${ye}" stroke="#1f2530" stroke-width="1.3"/>`});
   if(gr.length>1){const a=gr[0],b=gr[gr.length-1];const ax=up?a.x+4.2:a.x-4.2,bx=up?b.x+4.2:b.x-4.2;g+=`<line x1="${ax}" x2="${bx}" y1="${ye}" y2="${ye}" stroke="#1f2530" stroke-width="4"/>`}
   else{const h=gr[0],sx=up?h.x+4.2:h.x-4.2;g+=`<path d="M${sx} ${ye}q8 6 4 16" fill="none" stroke="#1f2530" stroke-width="1.5"/>`}}
  heads.slice(i,i+4).filter(h=>h.d!==.5).forEach(h=>{const sx=h.up?h.x+4.2:h.x-4.2;g+=`<line x1="${sx}" x2="${sx}" y1="${h.yy}" y2="${h.up?h.yy-26:h.yy+26}" stroke="#1f2530" stroke-width="1.3"/>`});}
 heads.forEach(h=>{g+=`<ellipse class="ag-nh" data-nh="${k}-${h.i}" cx="${h.x}" cy="${h.yy}" rx="5" ry="3.6" transform="rotate(-20 ${h.x} ${h.yy})" fill="${hl===h.i?"#c0392b":"#1f2530"}"/>`});
 g+=`<line x1="${W-8}" x2="${W-8}" y1="${top}" y2="${top+4*ls}" stroke="#8a7f70" stroke-width="${k==="A2"?3:1}"/>`;
 return g+`</svg>`;
}
let actx=null,tocando=false;
/* iPhone: no modo silencioso o Safari cala o Web Audio. Pedir sessão de "playback" e tocar um áudio mudo de verdade destrava. */
let destrava=null;function iosSom(){try{if(navigator.audioSession&&navigator.audioSession.type!=="playback")navigator.audioSession.type="playback"}catch(e){}
 if(!destrava){destrava=new Audio("data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA");destrava.setAttribute("playsinline","");destrava.loop=true;destrava.volume=0.01}destrava.play().catch(()=>{})}
function som(){iosSom();if(!actx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;actx=new A()}if(actx.state==="suspended")actx.resume();return actx}
function nota(ac,f,t0,dur){const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.28,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+dur*.95);o.connect(g).connect(ac.destination);o.start(t0);o.stop(t0+dur)}
function tocar(partes,raizEl,bpm=92){const ac=som();if(!ac||tocando)return;tocando=true;const b=60/bpm;let t=ac.currentTime+.15;const marcas=[];
 partes.forEach(k=>FRASE[k].forEach(([n,d],i)=>{nota(ac,NT[n][0],t,d*b);marcas.push([t,k,i]);t+=d*b}));
 marcas.forEach(([tt,k,i])=>setTimeout(()=>{raizEl.querySelectorAll(".ag-nh.on").forEach(x=>{x.classList.remove("on");x.setAttribute("fill","#1f2530")});const el=raizEl.querySelector(`[data-nh="${k}-${i}"]`);if(el){el.classList.add("on");el.setAttribute("fill","#c0392b")}},(tt-ac.currentTime)*1000));
 setTimeout(()=>{tocando=false;destrava&&destrava.pause();raizEl.querySelectorAll(".ag-nh.on").forEach(x=>{x.classList.remove("on");x.setAttribute("fill","#1f2530")})},(t-ac.currentTime)*1000+100);
}
function tom(f,d=1.2){const ac=som();if(ac)nota(ac,f,ac.currentTime+.05,d);setTimeout(()=>{if(!tocando&&destrava)destrava.pause()},d*1000+400)}
const MUS={id:"musica",n:"Peixe Vivo",
 c:[
  `<p>Canção do <b>folclore de Minas</b>, sem autor conhecido. Toque e acompanhe a bolinha vermelha andando pelas notas.</p><div data-pautas></div><button class="ag-bt" data-toca="A,A,B,A,A2">▶ Tocar a música inteira</button><p class="ag-nota">Cante a letra que você conhece junto. A melodia muda um pouco de região para região.</p>`,
  `<p>As <b>5 linhas</b> são a pauta. Quanto mais alta a bolinha, mais aguda a nota.</p><ul><li>O símbolo do começo é a <b>clave de sol</b>: ela diz que a 2ª linha de baixo para cima é o <b>Sol</b>.</li><li>A linha de baixo é <b>Mi</b>. Subindo, linha e espaço se alternam: Mi, Fá, Sol, Lá, Si, Dó, Ré.</li><li>O <b>♭</b> (bemol) no começo diz: todo Si vira <b>Si bemol</b>, meio tom abaixo. Isso põe a música em <b>Fá maior</b>.</li></ul><p>O nome de cada nota está embaixo dela. Toque uma parte de cada vez:</p><div data-pautas></div><div class="ag-duo"><button class="ag-bt2" data-toca="A">▶ Parte A</button><button class="ag-bt2" data-toca="B">▶ Parte B</button></div>`,
  `<p>O <b>2/4</b> no começo é o compasso: <b>2 tempos</b> em cada compasso (entre duas barras).</p><ul><li>Nota com haste e <b>barra</b> em cima é a <b>colcheia</b>: meio tempo. Quatro colcheias enchem um compasso.</li><li>A última nota, sem barra, é a <b>semínima</b>: um tempo inteiro. É o descanso no fim.</li></ul><p>Bata palma 2 vezes por compasso e cante “tá-tá” em cada colcheia.</p>`,
  `<p>A música tem <b>três frases</b> que se repetem na ordem <b>A A B A A'</b>:</p><ul><li><b>A</b>: a frase principal, no meio-agudo.</li><li><b>B</b>: desce para o grave, como uma resposta.</li><li><b>A'</b>: igual ao A, mas termina em <b>Fá</b>, a nota da casa. Por isso soa como fim.</li></ul><p>Repetir e variar é o jeito mais antigo de fazer música fácil de lembrar.</p>`,
  `<ul><li><b>Água:</b> a canção fala do peixe que não vive fora da água. Em janeiro, no Cerrado, é a água da chuva que enche rio, vereda e poça.</li><li><b>Proporção:</b> o Fá do fim e o Fá uma oitava acima vibram na razão <b>1 para 2</b>, a mesma metade de corda do monocórdio. Toque os dois:</li></ul><div class="ag-duo"><button class="ag-bt2" data-tom="349.23">▶ Fá (349 vibrações)</button><button class="ag-bt2" data-tom="698.46">▶ Fá agudo (698)</button></div><p>Juntos, soam como se fossem a mesma nota. Para os antigos, a música era uma das quatro artes dos números, ao lado da aritmética, da geometria e da astronomia.</p>`
 ],
 q:[["Qual é a nota da linha de baixo da pauta, na clave de sol?",["Dó","Mi","Sol"],1],
    ["O bemol no começo da música muda qual nota?",["Si","Fá","Dó"],0],
    ["Em 2/4, quantas colcheias cabem num compasso?",["2","4","8"],1]],
 fonte:"Melodia: transcrição popular para flauta doce (blog Músicas Flauta Doce, 2013), folclore de domínio público, em Fá maior. Razão 1:2 da oitava: acústica básica (349,23 Hz e 698,46 Hz)."};
const CAMM=["Ouvir","Ler as notas","O ritmo","A forma","Ligações","Guardar"];
const SUBM=["Tocar e acompanhar","Pauta, clave e bemol","Colcheia, semínima e 2/4","As frases A, B e A'","Água e a oitava 1:2","3 perguntas que voltam em 1, 3 e 7 dias"];
const NIVM=[["Peixe Vivo","Folclore de Minas · melodia simples, Fá maior, 2/4"],["Outra canção do folclore","Mais notas e o compasso 3/4"],["Ritmo brasileiro","Síncope: o balanço do samba e do baião"],["Harmonia","Os acordes que acompanham uma canção"],["Compositores mineiros e do Brasil","Estudo de obras (como as de Milton Nascimento) com texto próprio e link para ouvir"]];

/* ---------- MESA ---------- */
const MESA=[
 {id:"pequi",t:"Arroz com pequi",tag:"Prato",
  html:`<ol><li>Refogue alho e cebola num fio de óleo.</li><li>Junte os <b>pequis inteiros</b> (o caroço com a polpa amarela) e deixe dourar uns minutos, mexendo.</li><li>Junte o arroz e refogue mais um pouco.</li><li>Coloque <b>2 medidas de água quente para 1 de arroz</b>, sal, tampe e deixe em fogo baixo até secar, uns 20 minutos.</li></ol><div class="ag-alerta"><b>Nunca morda o caroço.</b> Por dentro ele tem espinhos finos. Raspe a polpa de leve com os dentes da frente.</div>`},
 {id:"buriti",t:"Buriti",tag:"Fruta",html:null},
 {id:"murici",t:"Murici",tag:"Fruta",html:null}
];

/* ---------- ARTES: a costura ---------- */
const COSTURA=[
 ["Astronomia","O eixo da Terra é inclinado uns 23°. Em dezembro e janeiro o hemisfério sul recebe o Sol mais de frente: é verão.","ceu"],
 ["Tempo","Com calor, a água evapora e sobe. No centro do Brasil o verão é a época das chuvas: no Cerrado chove de outubro a abril.","tempo"],
 ["Terra","Com chuva, muitas plantas dão fruto. A semente cai em chão molhado, bom para brotar.","terra"],
 ["Bichos","Quem come o fruto leva a semente: o lobo-guará com a lobeira, o gambá e a gralha com o pequi.","terra"],
 ["Mesa","O que a terra dá agora é o que vai para o prato: pequi, buriti, murici.","mesa"],
 ["Música","O peixe precisa da água que a chuva traz. E a nota do fim com a sua oitava vibra na razão 1 para 2.","musica"],
 ["Céu à noite","E lá em cima, Órion no leste. Os povos tupi-guarani liam a mesma época no Homem Velho.","ceu"]
];

/* ============ ESTADO ============ */
const ITEM=id=>id==="musica"?MUS:BICHOS.find(x=>x.id===id);
function st(){const o=ld();o.cam=o.cam||{};o.rev=o.rev||{};o.quiz=o.quiz||{};return o}
const INTERV=[1,3,7,21];
function devidos(){const o=st(),h=hoje();return BICHOS.concat([MUS]).filter(b=>o.rev[b.id]&&o.rev[b.id].next<=h)}

/* ============ TELAS ============ */
let pilha=[],raiz=null;
function vai(fn,arg){pilha.push([fn,arg]);pinta()}
function volta(){pilha.pop();if(!pilha.length){raiz.remove();raiz=null;return}pinta()}
function pinta(){if(audB){audB.pause();audB=null}const [fn,arg]=pilha[pilha.length-1];const c=raiz.querySelector(".ag-c");c.innerHTML=fn(arg);c.scrollTop=0;raiz.scrollTo(0,0);liga(c)}

const topo=(titulo,sub,cor,voltar=true)=>`<div class="ag-top" style="background:${cor}">${voltar?`<button class="ag-back" data-back>‹ Voltar</button>`:""}<h2>${titulo}</h2>${sub?`<p>${sub}</p>`:""}</div>`;
const linha=(ic,cor,rot,txt,acao,extra="")=>`<button class="ag-row" ${acao}><span class="ag-ic" style="background:${cor}">${ic}</span><span class="ag-rt"><b>${rot}</b><span>${txt}</span></span>${extra}<i>›</i></button>`;
const sec=(t,b)=>`<div class="ag-sec"><h4>${t}</h4><div>${b}</div></div>`;

function telaInicio(){
 const d=new Date(),m=d.getMonth(),o=st();
 const dv=devidos().length;
 if(m!==0&&!o.verJan)return `<div class="ag-hero ag-cq"><img class="ag-cqi" src="agora/croqui.jpg" alt="Croqui do Cerrado ao entardecer: pequizeiro, buriti, lobo-guará e nuvem de chuva"><div class="ag-ht"><div class="ag-d">${SEM[d.getDay()]} · ${d.getDate()} de ${MESES[m]}</div><h1>${MESES[m][0].toUpperCase()+MESES[m].slice(1)}</h1><p>Esta estação ainda está sendo montada.</p></div><button class="ag-x" data-x>✕</button></div>
  <div class="ag-l"><div class="ag-card"><p>Janeiro no Cerrado está pronto. Os outros meses entram um por vez, conferidos em fonte.</p><button class="ag-bt" data-verjan>Ver janeiro no Cerrado</button></div></div>`;
 const J=JAN;
 return `<div class="ag-hero ag-cq"><img class="ag-cqi" src="agora/croqui.jpg" alt="Croqui do Cerrado ao entardecer: pequizeiro, buriti, lobo-guará e nuvem de chuva"><div class="ag-ht"><div class="ag-d">${m===0?`${SEM[d.getDay()]} · ${d.getDate()} de janeiro`:"Janeiro"}</div><h1>${J.titulo}</h1><p>${J.sub}</p></div><button class="ag-x" data-x>✕</button></div>
 <div class="ag-l">
 ${linha(IC.ceu,C.noite,"Céu",J.linhas.ceu,'data-go="ceu"')}
 ${linha(IC.tempo,C.tempo,"Tempo",J.linhas.tempo,'data-go="tempo"')}
 ${linha(IC.terra,C.terra,"Terra",J.linhas.terra,'data-go="terra"',dv?`<em class="ag-badge">${dv}</em>`:"")}
 ${linha(IC.mesa,C.mesa,"Mesa",J.linhas.mesa,'data-go="mesa"')}
 ${linha(IC.musica,C.musica,"Música","Partitura do zero, treino de ouvido e o Peixe Vivo",'data-go="musica"')}
 ${linha(IC.artes,C.artes,"Artes",J.linhas.artes,'data-go="artes"')}
 <button class="ag-q" data-go="pergunta"><small>Pergunta da semana</small>${J.pergunta[0]}<span>Toque para a resposta ›</span></button>
 ${dv?`<button class="ag-rev" data-go="revisar">🔁 ${dv} ${dv>1?"bichos para revisar":"bicho para revisar"} hoje ›</button>`:""}
 <p class="ag-nota">Corpo e oração continuam no Hoje, todo dia. Aqui é a parte de aprender o mundo da estação.</p>
 </div>`;
}

function telaPergunta(){const J=JAN;return topo("Pergunta da semana","",C.noite)+`<div class="ag-l">${sec("A pergunta",J.pergunta[0])}${sec("A resposta",J.pergunta[1])}
 <svg viewBox="0 0 340 170" class="ag-fig" role="img" aria-label="A Terra em janeiro e em julho"><rect width="340" height="170" rx="16" fill="#1f2a3c"/>
 <circle cx="170" cy="85" r="18" fill="#f2c14e"/><text x="170" y="120" fill="#f1e6d2" font-size="11" text-anchor="middle" font-family="Inter,system-ui">Sol</text>
 <ellipse cx="170" cy="85" rx="110" ry="50" fill="none" stroke="#56637a" stroke-dasharray="4 4"/>
 <circle cx="60" cy="85" r="8" fill="#5d9bd5"/><text x="60" y="112" fill="#f1e6d2" font-size="11" text-anchor="middle" font-family="Inter,system-ui">janeiro</text>
 <circle cx="280" cy="85" r="8" fill="#5d9bd5"/><text x="280" y="112" fill="#f1e6d2" font-size="11" text-anchor="middle" font-family="Inter,system-ui">julho</text>
 <g fill="#f6efe0"><circle cx="14" cy="80" r="2"/><circle cx="18" cy="86" r="2"/><circle cx="22" cy="92" r="2"/></g><text x="20" y="60" fill="#f1e6d2" font-size="11" text-anchor="middle" font-family="Inter,system-ui">Órion</text>
 <path d="M52 85H30" stroke="#f1e6d2" stroke-width="1.5"/><path d="M30 85l6-4v8z" fill="#f1e6d2"/>
 <text x="170" y="160" fill="#c9c2b5" font-size="10.5" text-anchor="middle" font-family="Inter,system-ui">Em janeiro, a noite olha para Órion. Em julho, Órion fica atrás do Sol.</text></svg>
 ${window.ceuAbrir?`<button class="ag-bt" data-ceu="const">Ver Órion nas Constelações ›</button>`:""}</div>`}

function telaCeu(){return topo("Céu de janeiro","Ache antes de abrir qualquer aplicativo",C.noite)+`<div class="ag-l">
 ${sec("Hoje à noite",`<p>Entre 20h e 22h, olhe para o <b>leste</b> (onde o Sol nasce). Procure <b>três estrelas em fila</b>, iguais e próximas: as <b>Três Marias</b>, o cinturão de Órion.</p><p>De um lado delas há uma estrela <b>alaranjada</b> (Betelgeuse). Do outro, uma <b>branco-azulada</b> (Rigel). A cada hora Órion sobe mais.</p>`)}
 ${sec("O Homem Velho",`<p>Para povos tupi-guarani, parte dessas estrelas forma o <b>Homem Velho</b>. Ele fica todo visível no leste, ao entardecer, na segunda metade de dezembro.</p><p>No <b>Sul</b> do Brasil isso marca o começo do <b>verão</b>. No <b>Norte</b>, o começo das <b>chuvas</b>. É o céu servindo de calendário.</p>`)}
 ${sec("Faça em 10 minutos",`<ol><li>Ache as Três Marias no leste.</li><li>Ache a estrela alaranjada e a azulada.</li><li>Volte uma hora depois e veja quanto subiram.</li></ol>`)}
 ${window.ceuAbrir?`<div class="ag-duo"><button class="ag-bt" data-ceu="const">Constelações ›</button><button class="ag-bt2" data-ceu="comece">Trilha do Céu ›</button></div>`:""}
 <p class="ag-fonte">Homem Velho: Pontes, “Tupi sky culture in Stellarium”, em <i>Astronomy in Culture – Cultures of Astronomy</i> (2022), p. 733. Pesquisa de referência: Germano Bruno Afonso.</p></div>`}

function telaTempo(){return topo("Vai chover?","Ler o céu antes do aplicativo",C.tempo)+`<div class="ag-l">
 <div class="ag-tri">${img("nuvem-1","ag-img","1. De manhã: nuvens baixas de algodão, achatadas. Tempo bom.")}${img("nuvem-2","ag-img","2. Começo da tarde: a nuvem cresce para cima, em torre. Atenção.")}${img("nuvem-3","ag-img","3. O topo abre em bigorna e a base escurece: chuva e raio em pouco tempo.")}</div>
 ${sec("Por que à tarde?",`<p>O sol esquenta o chão. O ar quente e úmido sobe, esfria lá no alto e a água vira nuvem. Na época das chuvas o ar está cheio de umidade, então a nuvem continua crescendo até virar tempestade. Por isso no verão do Cerrado a chuva costuma cair <b>no fim da tarde</b>.</p>`)}
 ${sec("Olhe às 14h",`<p>Se as nuvens de algodão já estão ficando altas e com topo em couve-flor, a chance de chuva no fim do dia é grande. Se ficaram baixas e achatadas, o dia tende a seguir firme.</p>`)}
 ${sec("Raio",`<div class="ag-alerta">Ouviu trovão, o raio está perto o bastante para te atingir. Entre em casa ou no carro. <b>Nunca</b> se abrigue sob árvore isolada, e saia de campo aberto e da água.</div>`)}
 <div class="ag-duo"><button class="ag-bt" data-go="olho">Treinar o olho ›</button>${window.ceuAbrir?`<button class="ag-bt2" data-ceu="prev">Conferir a previsão ›</button>`:""}</div>
 <p class="ag-fonte">Clima do Cerrado (chuva de outubro a abril): resumo dos Biomas, com fontes lá. Formação de nuvens de tempestade (cúmulo → cúmulo-nimbo): meteorologia básica.</p>${credito(["nuvem-1","nuvem-2","nuvem-3"])}</div>`}

function telaOlho(){const o=st();const ord=[2,0,1];const k=o.olho||0;const i=ord[k%3];const f=["nuvem-1","nuvem-2","nuvem-3"][i];
 return topo("Treinar o olho","Que tempo esta nuvem anuncia?",C.tempo)+`<div class="ag-l">${img(f,"ag-img","")}
 <div class="ag-opts">${["Tempo bom","Crescendo: atenção","Tempestade chegando"].map((t,j)=>`<button class="ag-op" data-olho="${j}" data-certo="${i}">${t}</button>`).join("")}</div><div data-fb></div></div>`}

function telaTerra(aba){aba=aba||st().aba||"bichos";const o=st();
 const tabs=`<div class="ag-tabs">${[["plantas","Plantas"],["bichos","Bichos"],["sinais","Sinais"]].concat(window.teiaAbrir?[["teia","A teia"]]:[]).map(([k,t])=>`<button class="${k===aba?"on":""}" data-tab="${k}">${t}</button>`).join("")}</div>`;
 let corpo="";
 if(aba==="plantas"){corpo=`<div class="ag-grid">${JAN.plantas.map(id=>{const p=planta(id);if(!p)return"";return `<button class="ag-cd" data-pl="${id}"><span class="ag-cdi ag-aq"><img src="${FOTO[id+"-a"][0]}" alt="${esc(p.n)}" loading="lazy"></span><b>${esc(p.n.split(" (")[0])}</b><span>${p.c?"Na época · se come":p.tox?"Não se come":"Na época"}</span></button>`}).join("")}</div><p class="ag-fonte">${JAN.fontePl}</p>`}
 else if(aba==="bichos"){corpo=`<div class="ag-grid">${BICHOS.map(b=>{const n=(o.cam[b.id]||0);return `<button class="ag-cd" data-bi="${b.id}"><span class="ag-cdi ag-aq"><img src="${FOTO[b.id+"-a"][0]}" alt="${esc(b.n)}" loading="lazy"></span><b>${b.n}</b><span>${b.curto}</span><span class="ag-pg">${[0,1,2,3,4].map(j=>`<i class="${j<n?"ok":""}"></i>`).join("")}</span></button>`}).join("")}</div><p class="ag-nota">Cada bicho tem 5 camadas. Uma abre a próxima.</p>`}
 else corpo=`<p class="ag-nota" style="margin-top:0">Rastros e sons que contam quem passou e o que o tempo fez.</p>${SINAIS.map(([f,t,d])=>`<div class="ag-sinal">${img(f,"ag-simg","")}<div><b>${t}</b><p>${d}</p></div></div>`).join("")}${credito(["lobo-pegada","lobo-fezes","sapo","seriema"])}`;
 return topo("Terra em janeiro","Cerrado · época das chuvas",C.terra)+tabs+`<div class="ag-l">${corpo}</div>`}

function telaPlanta(id){const p=planta(id);if(!p)return topo("Planta","",C.terra)+`<div class="ag-l"><p>Dados dos Biomas não carregaram.</p></div>`;
 const fs=[["det","Detalhe"],["arvore","Planta inteira"],["folha","Folha de perto"]].map(([k,l])=>{const f=fotoPl(id,k);return f?`<figure class="ag-img"><img src="${esc(f)}" alt="${esc(p.n)}: ${l}" loading="lazy"><figcaption>${l}</figcaption></figure>`:""}).join("");
 return `<div class="ag-fhero">${img(id+"-g","ag-fimg",p.n)}<button class="ag-back ag-back2" data-back>‹ Voltar</button><div class="ag-fht"><h2>${esc(p.n.split(" (")[0])}</h2><p><i>${esc(p.s)}</i></p></div></div><div class="ag-l">${img(id+"-a","ag-img ag-aqf","Aquarela: folha, flor e fruto")}<h4 class="ag-h4">Fotos reais, para conferir no campo</h4><div class="ag-gal">${fs}</div>
 ${sec("Como reconhecer",`<ul>${p.r.map(t=>`<li>${t}</li>`).join("")}</ul>`)}
 ${p.c?sec("Se come",`<p><b>Parte:</b> ${p.c.p}</p><p><b>Como:</b> ${p.c.prep}</p><div class="ag-alerta"><b>Cuidado:</b> ${p.c.cuid}</div>`):p.tox?sec("Não se come",`<div class="ag-alerta">${p.tx}</div>`):""}
 ${JAN.ligaPl[id]?sec("Ligação com a estação",`<p>${JAN.ligaPl[id]}</p>`):""}
 ${id==="lobeira"?`<button class="ag-bt" data-bi="lobo">Ver o lobo-guará ›</button>`:""}
 ${window.biomasAbrir?`<button class="ag-bt2" data-bio>Ficha completa nos Biomas ›</button>`:""}
 <p class="ag-fonte">Ficha: ${esc(p.fo)}. Créditos das fotos na ficha completa dos Biomas.</p>${credito([id+"-g",id+"-a"])}</div>`}

const SOMB={"lobo": ["agora/s-lobo.mp3", "Celso Henrique Varela Rios", "CC BY 4.0"], "seriema": ["agora/s-seriema.mp3", "Kauã Neves", "CC0"], "tamandua": ["agora/s-tamandua.mp3", "João Vitor de Almeida-Santos", "CC BY-NC 4.0"], "sapo": ["agora/s-sapo.mp3", "Rony Ristow", "CC BY 4.0"]};
let audB=null;
function telaBicho(id){const b=BICHOS.find(x=>x.id===id),o=st();const n=Math.min(o.cam[id]||0,4);
 const lay=CAM.map((t,j)=>{const feito=j<(o.cam[id]||0),aberta=j<=n;return `<button class="ag-lay ${feito?"ok":aberta?"now":"off"}" ${aberta?`data-cam="${id}:${j}"`:"disabled"}><span class="ag-dot">${feito?"✓":j+1}</span><span><b>${t}</b><span>${["Foto, marcas e pegada","Lugar e horário","A razão de ele viver assim","Céu, chuva, mesa e perigos","3 perguntas que voltam em 1, 3 e 7 dias"][j]}</span></span></button>`}).join("");
 return `<div class="ag-fhero">${img(b.id+"-g","ag-fimg",b.n)}<button class="ag-back ag-back2" data-back>‹ Voltar</button><div class="ag-fht"><h2>${b.n}</h2><p><i>${b.s}</i></p></div></div>
 <div class="ag-l">${SOMB[id]?`<button class="ag-bt" data-ouvir="${SOMB[id][0]}">▶ Ouvir (gravação real de campo)</button><p class="ag-fonte" style="margin-top:6px">Som: ${esc(SOMB[id][1])}, ${SOMB[id][2]}, via iNaturalist.</p>`:""}<h3 class="ag-h3">Camadas</h3><p class="ag-nota" style="margin-top:0">Cada uma abre a próxima.</p><div class="ag-lays">${lay}</div>${img(b.id+"-a","ag-img ag-aqf","Aquarela: as marcas para reconhecer")}<p class="ag-fonte">${b.fonte}</p>${credito([b.id+"-g",b.id+"-a",b.f])}</div>`}

function telaCamada(arg){const [id,js]=arg.split(":"),j=+js,b=ITEM(id);const NC=id==="musica"?CAMM:CAM;
 if(j===b.c.length)return telaQuiz(id);
 const foto=j===0?img(b.f,"ag-img","Foto real: é assim que você vai ver no campo"):"";
 return topo(NC[j],`${b.n} · camada ${j+1} de ${b.c.length+1}`,id==="musica"?C.musica:C.noite)+`<div class="ag-l">${foto}<div class="ag-txt">${b.c[j]}</div><button class="ag-bt" data-fim="${id}:${j}">${j<b.c.length-1?"Entendi, abrir a próxima ›":"Entendi, ir para Guardar ›"}</button></div>`}

function telaQuiz(id){const b=ITEM(id),o=st();const k=(o.quiz[id]||0)%3;const [q,ops,c]=b.q[k];
 return topo("Guardar",`${b.n} · pergunta ${k+1} de 3`,C.noite)+`<div class="ag-l"><p class="ag-pq">${q}</p><div class="ag-opts">${ops.map((t,j)=>`<button class="ag-op" data-qz="${id}:${j}:${c}">${t}</button>`).join("")}</div><div data-fb></div></div>`}

function telaRevisar(){const d=devidos();if(!d.length)return topo("Revisar","",C.noite)+`<div class="ag-l"><p>Nada para revisar hoje.</p></div>`;
 return telaQuiz(d[0].id)}

function telaMusica(){const o=st(),id="musica",b=MUS;const n=Math.min(o.cam[id]||0,b.c.length);const feitoN=o.cam[id]||0;const pct=Math.round(100*Math.min(feitoN,b.c.length+1)/(b.c.length+1));
 const lay=CAMM.map((t,j)=>{const feito=j<feitoN,aberta=j<=n;return `<button class="ag-lay ${feito?"ok":aberta?"now":"off"}" ${aberta?`data-cam="${id}:${j}"`:"disabled"}><span class="ag-dot">${feito?"✓":j+1}</span><span><b>${t}</b><span>${SUBM[j]}</span></span></button>`}).join("");
 return topo("Música","Do fácil ao difícil, sabendo onde você está",C.musica)+`<div class="ag-l">
 ${window.musicaAbrir?`<button class="ag-bt" data-mzs="1">Música do zero ao avançado ›</button><p class="ag-nota">Trilha de partitura com teclado, treino de ouvido (nome da nota e distância entre notas) e as artes liberais em cada lição.</p>`:""}
 <div class="ag-nivel"><div><b>Peixe Vivo, a música da estação</b><span>${pct}% feito</span></div><div class="ag-barra"><i style="width:${pct}%"></i></div></div>
 <h3 class="ag-h3">Peixe Vivo</h3><p class="ag-nota" style="margin-top:0">${NIVM[0][1]}. Cada camada abre a próxima.</p><div class="ag-lays">${lay}</div>

 ${window.artesAbrir?`<button class="ag-bt2" data-artes>Música nas Artes liberais ›</button>`:""}
 <p class="ag-fonte">${b.fonte}</p></div>`}

function telaMesa(){return topo("Mesa de janeiro","O que a terra dá agora",C.mesa)+`<div class="ag-l">${MESA.map(m=>{return `<button class="ag-row" data-mesa="${m.id}"><span class="ag-ic ag-icf ag-aq"><img src="${FOTO[m.id+"-a"][0]}" alt=""></span><span class="ag-rt"><b>${m.tag}</b><span>${m.t}</span></span><i>›</i></button>`}).join("")}
 ${window.cozinhaAbrir?`<button class="ag-bt2" data-coz>Abrir a Cozinha ›</button>`:""}<p class="ag-fonte">${JAN.fontePl}</p></div>`}

function telaReceita(id){const m=MESA.find(x=>x.id===id),p=planta(id),f=fotoPl(id,"det");
 const corpo=m.html||(p&&p.c?`<p><b>O que se come:</b> ${p.c.p}</p><p><b>Como:</b> ${p.c.prep}</p><div class="ag-alerta"><b>Cuidado:</b> ${p.c.cuid}</div>`:"");
 return topo(m.t,m.tag,C.mesa)+`<div class="ag-l">${f?`<figure class="ag-img"><img src="${esc(f)}" alt="${esc(m.t)}"></figure>`:""}<div class="ag-txt">${corpo}</div>${JAN.ligaPl[id]?sec("Ligação com a estação",`<p>${JAN.ligaPl[id]}</p>`):""}<button class="ag-bt2" data-pl="${id}">Ver a planta ›</button></div>`}

function telaArtes(){return topo("Por que tudo junto?","Uma história, vista de vários lados",C.artes)+`<div class="ag-l">
 <div class="ag-chain">${COSTURA.map(([t,d,go],i)=>`<button class="ag-elo" data-go="${go}"><span class="ag-dot">${i+1}</span><span><b>${t}</b><span>${d}</span></span></button>`).join("")}</div>
 ${sec("A proporção (comparação, para fixar)",`<p>No arroz com pequi: <b>1 medida de arroz para 2 de água</b>, 1 para 2.</p><p>No monocórdio: <b>metade da corda</b> dá a mesma nota, uma oitava acima. Também 1 para 2.</p><p>A ligação da estação é real. A do arroz com a corda é só uma comparação, para a proporção ficar na memória.</p>`)}
 ${sec("Gramática",`<p><b>Pequi</b> vem do tupi <i>py</i> (pele) + <i>qui</i> (espinho): “pele de espinho”, pelos espinhos do caroço. Muitas palavras do Cerrado são tupi: buriti, jatobá, tamanduá.</p>`)}
 ${window.artesAbrir?`<button class="ag-bt" data-artes>Abrir as Artes liberais ›</button>`:""}
 <p class="ag-fonte">Chuva no Cerrado: Biomas. Pequi: Embrapa. Lobeira e lobo: Veloso, UFU 2019. Homem Velho: Pontes (2022).</p></div>`}

const TELAS={inicio:telaInicio,pergunta:telaPergunta,ceu:telaCeu,tempo:telaTempo,olho:telaOlho,terra:telaTerra,planta:telaPlanta,bicho:telaBicho,camada:telaCamada,mesa:telaMesa,receita:telaReceita,artes:telaArtes,revisar:telaRevisar,musica:telaMusica};

function fora(fn){raiz&&raiz.remove();raiz=null;pilha=[];fn()}
function liga(c){
 c.querySelectorAll("[data-pautas]").forEach(el=>{el.innerHTML=[["A","Parte A"],["B","Parte B"],["A2","Parte A' (final)"]].map(([k,l])=>`<p class="ag-plab">${l}</p>${pauta(k)}`).join("")});
 c.onclick=e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.mzs)return window.musicaAbrir&&window.musicaAbrir();
  if(d.ouvir){if(audB&&!audB.paused){audB.pause();audB=null;return}audB=new Audio(d.ouvir);audB.setAttribute("playsinline","");audB.play().catch(()=>{});return}
  if(d.toca)return tocar(d.toca.split(","),c);
  if(d.tom)return tom(+d.tom);
  if(d.x!=null)return fora(()=>{});
  if(d.back!=null)return volta();
  if(d.verjan!=null){const o=st();o.verJan=1;sv(o);return pinta()}
  if(d.go)return vai(TELAS[d.go]);
  if(d.tab==="teia")return window.teiaAbrir();
  if(d.tab){const o=st();o.aba=d.tab;sv(o);pilha[pilha.length-1]=[telaTerra,d.tab];return pinta()}
  if(d.pl)return vai(telaPlanta,d.pl);
  if(d.bi)return vai(telaBicho,d.bi);
  if(d.cam)return vai(telaCamada,d.cam);
  if(d.mesa)return vai(telaReceita,d.mesa);
  if(d.fim){const [id,j]=d.fim.split(":");const o=st();o.cam[id]=Math.max(o.cam[id]||0,+j+1);sv(o);pilha.pop();return vai(telaCamada,id+":"+(+j+1))}
  if(d.qz){const [id,j,cc]=d.qz.split(":");const ok=j===cc;const fb=c.querySelector("[data-fb]");c.querySelectorAll(".ag-op").forEach((b,i)=>{b.disabled=true;if(i==+cc)b.classList.add("ok");else if(i==+j)b.classList.add("no")});
   const o=st();const b=ITEM(id);
   if(ok){o.quiz[id]=(o.quiz[id]||0)+1;if((o.quiz[id]%3)===0){o.cam[id]=b.c.length+1;const r=o.rev[id]||{n:-1};r.n=Math.min(r.n+1,INTERV.length-1);r.next=maisDias(hoje(),INTERV[r.n]);o.rev[id]=r;sv(o);fb.innerHTML=`<div class="ag-ok">Certo! As 3 guardadas. ${b.n} volta para revisão em ${INTERV[r.n]} ${INTERV[r.n]>1?"dias":"dia"}.</div><button class="ag-bt" data-back>Voltar ›</button>`;return}
    sv(o);fb.innerHTML=`<div class="ag-ok">Certo!</div><button class="ag-bt" data-next="${id}">Próxima pergunta ›</button>`}
   else{const r=o.rev[id];if(r){r.n=-1;r.next=maisDias(hoje(),1)}sv(o);fb.innerHTML=`<div class="ag-no">Ainda não. A certa está em verde. Ela volta amanhã.</div><button class="ag-bt" data-next="${id}">Tentar de novo ›</button>`}
   return}
  if(d.next){pilha[pilha.length-1]=[telaQuiz,d.next];return pinta()}
  if(d.olho!=null){const ok=d.olho===d.certo;c.querySelectorAll(".ag-op").forEach((b,i)=>{b.disabled=true;if(i==+d.certo)b.classList.add("ok");else if(i==+d.olho)b.classList.add("no")});
   const o=st();o.olho=(o.olho||0)+1;sv(o);c.querySelector("[data-fb]").innerHTML=`<div class="${ok?"ag-ok":"ag-no"}">${ok?"Isso!":"Quase."} ${["Nuvens baixas e achatadas: tempo firme.","Nuvem crescendo em torre: fique de olho, pode chover no fim do dia.","Bigorna no topo e base escura: tempestade chegando."][+d.certo]}</div><button class="ag-bt" data-next2>Outra foto ›</button>`;return}
  if(d.next2!=null)return pinta();
  if(d.ceu)return fora(()=>window.ceuAbrir(d.ceu));
  if(d.bio!=null)return fora(()=>window.biomasAbrir("plantas"));
  if(d.coz!=null)return fora(()=>window.cozinhaAbrir());
  if(d.artes!=null)return fora(()=>window.artesAbrir());
 };
}

const CSS=`.ag{position:fixed;inset:0;z-index:9999;background:${C.papel};color:${C.tinta};overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Inter,-apple-system,system-ui,sans-serif}
.ag *{box-sizing:border-box}.ag-c{max-width:760px;margin:0 auto;padding-bottom:40px}
.ag button{font:inherit;color:inherit;cursor:pointer}
.ag-hero{position:relative;height:290px;overflow:hidden;background:#1c2638}.ag-cq{background:#efe7d6}.ag-cq::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(242,235,222,.95) 0%,rgba(242,235,222,.85) 38%,rgba(242,235,222,0) 62%)}.ag-cq .ag-ht,.ag-cq .ag-x{z-index:2}.ag-cqi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:60% 100%}.ag-cq .ag-ht{color:#2b2418}.ag-cq .ag-d{opacity:.7}.ag-cq .ag-x{color:#2b2418!important;background:rgba(255,250,240,.7)!important}.ag-hsvg{position:absolute;left:0;bottom:0;width:100%}
.ag-ht{position:absolute;left:24px;top:calc(env(safe-area-inset-top,0px) + 36px);color:#f4eee4}
.ag-d{font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
.ag-ht h1{font-size:32px;font-weight:650;margin:6px 0 0;letter-spacing:-.01em}.ag-ht p{font-size:14px;opacity:.85;margin:4px 0 0}
.ag-x{position:absolute;right:16px;top:calc(env(safe-area-inset-top,0px) + 30px);background:rgba(0,0,0,.25);border:0;color:#f4eee4;width:36px;height:36px;border-radius:50%;font-size:16px}
.ag-l{padding:6px 20px 10px}
.ag .ag-x{color:#f4eee4!important;font-size:18px;line-height:36px;padding:0;text-align:center;background:rgba(0,0,0,.35)!important}.ag .ag-q{color:#efe7da!important}.ag .ag-q small,.ag .ag-q span{color:#efe7da!important}
.ag-row{display:flex;align-items:center;gap:14px;width:100%;padding:13px 0;border:0;border-bottom:1px solid ${C.linha};background:none;text-align:left}
.ag-ic{width:44px;height:44px;border-radius:13px;flex:none;display:grid;place-items:center;overflow:hidden}.ag-icf img{width:100%;height:100%;object-fit:cover}
.ag-rt b{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:${C.cinza};font-weight:600}
.ag-rt span{display:block;font-size:15.5px;font-weight:500;margin-top:2px;line-height:1.3}
.ag-row>i{margin-left:auto;font-style:normal;color:#b3a898;font-size:22px}
.ag-badge{font-style:normal;background:#c0392b;color:#fff;border-radius:99px;font-size:12px;font-weight:700;padding:2px 8px}
.ag-q{display:block;width:100%;text-align:left;margin:14px 0 0;padding:15px 16px;border:0;border-radius:16px;background:${C.noite};color:#efe7da;font-size:15px;line-height:1.4}
.ag-q small{display:block;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.6;margin-bottom:4px}.ag-q span{display:block;font-size:12.5px;opacity:.65;margin-top:6px}
.ag-rev{display:block;width:100%;margin-top:10px;padding:13px;border-radius:14px;border:1px solid ${C.linha};background:#fff9f0;font-weight:600;text-align:left}
.ag-nota{font-size:13px;color:${C.cinza};line-height:1.45;margin:14px 0 0}
.ag-top{color:#f4eee4;padding:calc(env(safe-area-inset-top,0px) + 22px) 22px 22px}.ag-top h2{font-size:27px;font-weight:650;margin:10px 0 0}.ag-top p{font-size:14px;opacity:.82;margin:4px 0 0}
.ag-back{background:none;border:0;color:#f4eee4!important;opacity:.8;font-size:14px;padding:6px 0}
.ag-sec{padding:14px 0;border-bottom:1px solid ${C.linha}}.ag-sec h4{margin:0;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:${C.cinza};font-weight:600}
.ag-sec>div,.ag-txt{font-size:15px;line-height:1.5}.ag-sec p,.ag-txt p{margin:6px 0}.ag-sec ul,.ag-sec ol,.ag-txt ul,.ag-txt ol{margin:6px 0;padding-left:20px}.ag-sec li,.ag-txt li{margin:4px 0}
.ag-txt{padding-top:12px}
.ag-alerta{background:#f6e3d6;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:14px;line-height:1.45}
.ag-bt,.ag-bt2{display:block;width:100%;margin-top:14px;padding:14px;border-radius:14px;border:0;font-weight:600;font-size:15px;text-align:center}
.ag-bt{background:${C.noite};color:#fff!important}.ag-bt2{background:#e4dccf}
.ag-duo{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ag-fonte{font-size:11.5px;color:${C.cinza};line-height:1.45;margin-top:16px}.ag-fonte a{color:${C.cinza}}
.ag-img{margin:12px 0 0;border-radius:16px;overflow:hidden;background:#e4dccf}.ag-img img{display:block;width:100%;height:auto}
.ag-img figcaption{font-size:12.5px;color:#5c5448;padding:8px 10px;background:#fff9f0;line-height:1.4}
.ag-semfoto img{display:none}
.ag-aq{background:#f7f3ea!important}.ag-aq img{object-fit:contain!important;padding:6px}.ag-aqf{background:#f7f3ea}.ag-aqf img{max-height:260px;object-fit:contain;margin:0 auto}
.ag-fig{display:block;width:100%;height:auto;margin-top:12px}
.ag-tabs{display:flex;gap:8px;padding:16px 20px 4px}.ag-tabs button{padding:8px 16px;border-radius:99px;border:0;background:#d9cfc0;font-size:13.5px}.ag-tabs button.on{background:${C.noite};color:#fff;font-weight:600}
.ag-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.ag-cd{display:block;border:0;padding:0;background:#fff9f0;border-radius:20px;overflow:hidden;text-align:left;box-shadow:0 1px 0 ${C.linha}}
.ag-cdi{display:block;height:110px;background:#e4dccf}.ag-cdi img{width:100%;height:100%;object-fit:cover;display:block}
.ag-cd>b{display:block;font-size:14.5px;padding:10px 12px 0}.ag-cd>span:not(.ag-cdi){display:block;font-size:12px;color:${C.cinza};padding:2px 12px 0}
.ag-pg{display:flex!important;gap:4px;padding:8px 12px 12px!important}.ag-pg i{width:14px;height:4px;border-radius:2px;background:#d6cdbf}.ag-pg i.ok{background:${C.terra}}
.ag-cd>span:nth-child(3):last-child{padding-bottom:12px}
.ag-sinal{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid ${C.linha}}.ag-simg{margin:0;width:96px;height:72px;border-radius:12px;overflow:hidden;flex:none;background:#e4dccf}.ag-simg img{width:100%;height:100%;object-fit:cover}
.ag-sinal b{font-size:15px}.ag-sinal p{margin:3px 0 0;font-size:13.5px;color:#5c5448;line-height:1.4}
.ag-gal{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.ag-gal .ag-img img{height:110px;object-fit:cover}.ag-gal figcaption{font-size:11px;padding:5px 7px}
.ag-fhero{position:relative;background:#3a3028}.ag-fimg{margin:0}.ag-fimg img{display:block;width:100%;max-height:420px;object-fit:cover;object-position:center 40%}.ag-fimg figcaption{display:none}
.ag-back2{position:absolute;left:18px;top:calc(env(safe-area-inset-top,0px) + 16px);background:rgba(0,0,0,.35);border-radius:99px;padding:6px 12px!important;opacity:1}
.ag-fht{position:absolute;left:0;right:0;bottom:0;padding:40px 22px 14px;background:linear-gradient(transparent,rgba(20,16,12,.75));color:#f4eee4}.ag-fht h2{margin:0;font-size:28px;font-weight:650}.ag-fht p{margin:2px 0 0;font-size:13px;opacity:.85}
.ag-h3{font-size:20px;margin:16px 0 2px}.ag-h4{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8a7f70;margin:16px 0 0}
.ag-lays{margin-top:12px}.ag-lay{display:flex;gap:14px;align-items:flex-start;width:100%;border:0;background:none;text-align:left;padding:0 0 22px;position:relative}
.ag-lay:not(:last-child)::after{content:"";position:absolute;left:16px;top:36px;bottom:2px;width:2px;background:#d6cdbf}
.ag-dot{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:600;font-size:14px;flex:none;color:#fff;background:#cfc6b8}
.ag-lay.ok .ag-dot{background:${C.terra}}.ag-lay.now .ag-dot{background:${C.noite}}.ag-lay.off{opacity:.5}
.ag-lay b{display:block;font-size:15.5px;margin-top:6px}.ag-lay span span{display:block;font-size:13px;color:${C.cinza};margin-top:2px}
.ag-pq{font-size:18px;font-weight:600;line-height:1.35;margin:18px 0 6px}
.ag-opts{display:flex;flex-direction:column;gap:10px;margin-top:12px}.ag-op{padding:14px;border-radius:14px;border:1px solid ${C.linha};background:#fff9f0;text-align:left;font-size:15px}
.ag-op.ok{background:#dfe9d3;border-color:${C.terra}}.ag-op.no{background:#f4dcd4;border-color:#c0392b}
.ag-ok,.ag-no{margin-top:14px;padding:12px;border-radius:12px;font-size:14.5px;line-height:1.45}.ag-ok{background:#dfe9d3}.ag-no{background:#f4dcd4}
.ag-tri .ag-img img{max-height:260px;object-fit:cover}
.ag-chain{margin-top:12px}.ag-elo{display:flex;gap:14px;width:100%;border:0;background:#fff9f0;border-radius:16px;padding:14px;margin-bottom:10px;text-align:left}
.ag-elo .ag-dot{background:${C.artes}}.ag-elo b{display:block;font-size:15px}.ag-elo span span{display:block;font-size:14px;line-height:1.45;margin-top:3px;color:#3d372f}
.ag-pauta{display:block;width:100%;height:auto;margin:4px 0 8px}.ag-plab{font-size:12px;font-weight:600;color:#8a7f70;margin:10px 0 0!important}
.ag-nivel{background:#fff9f0;border-radius:16px;padding:14px;margin-top:14px}.ag-nivel b{display:block;font-size:15px}.ag-nivel span{font-size:13px;color:#8a7f70}.ag-barra{height:8px;border-radius:4px;background:#e4dccf;margin-top:10px;overflow:hidden}.ag-barra i{display:block;height:100%;background:#8a4b3c}
.ag-trm>div{display:flex;gap:12px;align-items:flex-start;padding:8px 0}.ag-trm .off{opacity:.5}.ag-trm .now .ag-dot{background:#8a4b3c}.ag-trm b{display:block;font-size:14.5px;margin-top:6px}.ag-trm span span{display:block;font-size:12.5px;color:#8a7f70}
.ag-card{background:#fff9f0;border-radius:16px;padding:16px;margin-top:14px;font-size:15px;line-height:1.5}
.ag-hojecard{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 12px;padding:12px 14px;border-radius:16px;border:0;background:${C.noite};color:#f1e6d2;text-align:left;font:inherit;cursor:pointer}
.ag-hojecard b{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.7}.ag-hojecard span{display:block;font-size:15px;margin-top:2px}.ag-hojecard i{margin-left:auto;font-style:normal;font-size:22px;opacity:.7}
@media (min-width:900px){
 .ag-hero{height:340px}.ag-cqi{object-position:50% 80%}.ag-hsvg{height:340px!important}.ag-ht{left:max(24px,calc(50% - 360px))}
 .ag-c{padding:0 0 60px}.ag-top{border-radius:0 0 22px 22px}
 .ag-l{display:block}.ag-grid{grid-template-columns:repeat(4,1fr)}.ag-cdi{height:140px}
 .ag-tri{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.ag-tri .ag-img img{height:200px}
 .ag-gal .ag-img img{height:180px}
 .ag-fimg img{max-height:420px}
}`;

function abrir(tela){
 if(!document.getElementById("ag-css")){const s=document.createElement("style");s.id="ag-css";s.textContent=CSS;document.head.appendChild(s)}
 raiz&&raiz.remove();raiz=document.createElement("div");raiz.className="ag";raiz.innerHTML=`<div class="ag-c"></div>`;document.body.appendChild(raiz);
 pilha=[[telaInicio]];if(tela&&TELAS[tela])pilha.push([TELAS[tela]]);pinta();
 guardaFotos();
}
// guarda as fotos desta tela no aparelho (para abrir sem internet)
function guardaFotos(){if(!("caches" in window))return;const urls=Object.values(FOTO).concat(Object.values(SOMB)).map(f=>new URL(f[0],location.href).href);
 caches.open("pausa-biomas-fotos-2").then(c=>urls.forEach(u=>c.match(u).then(h=>h||fetch(u).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).catch(()=>{})}
window.agoraAbrir=abrir;

// cartão no topo do Hoje: leva para o Agora
function cartaoHoje(){const h=document.getElementById("p-hoje");if(!h||h.hidden||h.querySelector(".ag-hojecard"))return;
 if(!document.getElementById("ag-css")){const s=document.createElement("style");s.id="ag-css";s.textContent=CSS;document.head.appendChild(s)}
 const b=document.createElement("button");b.className="ag-hojecard";b.innerHTML=`${IC.ceu}<span><b>Agora · ${MESES[new Date().getMonth()]}</b><span>${new Date().getMonth()===0?JAN.titulo+": céu, tempo, terra e mesa":"A estação vista de vários lados"}</span></span><i>›</i>`;b.onclick=()=>abrir();h.prepend(b)}
function vigia(){const h=document.getElementById("p-hoje");if(!h)return;cartaoHoje();new MutationObserver(cartaoHoje).observe(h,{childList:true});new MutationObserver(cartaoHoje).observe(h,{attributes:true,attributeFilter:["hidden"]})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",vigia);else vigia();
})();
