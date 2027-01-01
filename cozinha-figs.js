/* Cozinha — desenhos das lições de técnica (SVG próprio, funciona sem internet).
   Chave: "trilha:índice da lição". */
(function(){
const S=(b)=>`<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto" fill="none" stroke="#2a2320" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" font-family="Georgia,serif" font-size="12">${b}</svg>`;
const T=(x,y,t,a)=>`<text x="${x}" y="${y}" fill="#2a2320" stroke="none" text-anchor="${a||"middle"}">${t}</text>`;
const V="#4f7a3a",R="#b4552f",P="#e2d5bf",A="#c9a24a";
const F={
/* ---- Técnica de cozinha ---- */
"cozinha:0":S(`<rect x="10" y="120" width="300" height="10" fill="${P}"/>${[30,85,140,195,250].map((x,i)=>`<ellipse cx="${x+20}" cy="112" rx="24" ry="8" fill="#f6efe1"/><path d="M${x-4} 112 q24 20 48 0"/>`).join("")}
<circle cx="44" cy="104" r="4" fill="${R}" stroke="none"/><circle cx="56" cy="106" r="4" fill="${R}" stroke="none"/><path d="M96 106h24M98 102h20" stroke="${V}"/><circle cx="160" cy="106" r="3" fill="#ddd" /><circle cx="168" cy="104" r="3" fill="#ddd"/><path d="M205 106l30-2" stroke="${A}" stroke-width="4"/><circle cx="270" cy="105" r="5" fill="#fff"/>
${T(160,30,"Tudo cortado e separado antes do fogo")}${T(160,150,"tomate · cheiro-verde · alho · cenoura · sal")}`),
"cozinha:1":S(`<path d="M30 110h150l30-14H30z" fill="#ddd"/><rect x="180" y="96" width="70" height="16" rx="6" fill="${R}"/>
<path d="M120 70c-10 0-14 8-14 16s6 12 12 12M120 70c8 0 12 4 12 10" /><path d="M118 86c6 0 10 4 10 10" />
${T(120,60,"garra: nó dos dedos guia a lâmina")}
${[0,1,2,3].map(i=>`<rect x="${40+i*14}" y="132" width="10" height="10" fill="${A}" stroke="none"/>`).join("")}${T(65,160,"cubos")}
${[0,1,2,3].map(i=>`<rect x="${130+i*8}" y="128" width="4" height="22" fill="${R}" stroke="none"/>`).join("")}${T(142,162,"julienne")}
${[0,1,2,3,4].map(i=>`<path d="M${210+i*8} 128q6 10 0 22" stroke="${V}"/>`).join("")}${T(228,162,"chiffonade")}`),
"cozinha:2":S(`<path d="M30 100h100v40H30z"/><path d="M24 100h112"/>${[0,1,2].map(i=>`<path d="M${50+i*22} 152q6-8 0-14q-6-6 0-12" stroke="${R}"/>`).join("")}<path d="M50 118h60" stroke="${A}" stroke-width="6"/>${T(80,80,"seco: doura")}
<path d="M190 96h100v44H190z"/><path d="M184 96h112"/><path d="M192 112h96" stroke="#5a8fb0"/>${[0,1,2,3].map(i=>`<circle cx="${210+i*22}" cy="124" r="4" stroke="#5a8fb0"/>`).join("")}${T(240,80,"úmido: amacia")}
${T(160,30,"Calor seco × calor úmido")}`),
"cozinha:3":S(`<path d="M40 110h180q0 30-30 30H70q-30 0-30-30z"/><path d="M220 116h70"/>${[0,1,2,3].map(i=>`<rect x="${70+i*35}" y="98" width="24" height="12" rx="3" fill="${A}"/>`).join("")}
${[0,1,2].map(i=>`<path d="M${90+i*40} 150q6-8 0-14" stroke="${R}"/>`).join("")}${T(130,80,"espaço entre os pedaços")}${T(130,30,"Panela quente, depois gordura, depois o alimento")}`),
"cozinha:4":S(`<path d="M60 120q40-50 80 0z" fill="${P}"/><circle cx="100" cy="70" r="3" fill="#fff"/><circle cx="92" cy="60" r="2.5" fill="#fff"/><circle cx="108" cy="58" r="2.5" fill="#fff"/><path d="M84 46l10 10M116 44l-8 12"/>${T(100,140,"sal em camadas")}
<path d="M200 70q20-20 40 0q-20 20-40 0z" fill="#e7d44a"/><path d="M220 80v30"/><path d="M212 112q8 14 16 0" stroke="#5a8fb0"/>${T(220,140,"ácido no fim")}${T(160,30,"Prove em cada etapa")}`),
"cozinha:5":S(`<path d="M70 60h180v80q0 14-14 14H84q-14 0-14-14z"/><path d="M60 60h200"/><path d="M80 80h160" stroke="#c9a24a"/><circle cx="120" cy="104" r="12" fill="${A}" stroke="none"/><path d="M160 96l24 20" stroke="${R}" stroke-width="5"/><path d="M200 100q10-10 20 0" stroke="${V}" stroke-width="3"/>${T(160,40,"Água fria + aparas, fogo baixo, sem sal")}`),
"cozinha:6":S(`<path d="M40 110h110q0 24-24 24H64q-24 0-24-24z"/><path d="M150 112h40"/><path d="M60 100q20-14 40 0" stroke="${A}"/><path d="M110 70v26M104 70h12" />${T(95,60,"raspe o fundo")}
<path d="M210 60h70M245 60v70" /><path d="M215 74q30 10 60 0" stroke="${V}"/><path d="M220 110q25-20 50 0" stroke="${A}"/>${T(245,150,"1 ácido : 3 azeite")}${T(160,30,"Molhos: redução e emulsão")}`),
"cozinha:7":S(`${[["arroz",1,2,"#f6efe1"],["feijão",1,3,"#6b3b2a"],["lentilha",1,3,"#a3703a"],["quinoa",1,2,"#e8d9a8"]].map((x,i)=>`<g transform="translate(${20+i*75},0)"><rect x="10" y="${120-x[1]*20}" width="22" height="${x[1]*20}" fill="${x[3]}"/><rect x="36" y="${120-x[2]*20}" width="22" height="${x[2]*20}" fill="#9cc3dc" stroke="none"/><path d="M6 120h56"/>${T(34,140,x[0])}${T(34,158,`${x[1]} : ${x[2]}`)}</g>`).join("")}${T(160,24,"grão : água (volume)")}`),
"cozinha:8":S(`<rect x="40" y="70" width="150" height="80" rx="8"/><rect x="52" y="82" width="126" height="56" fill="${P}"/><circle cx="205" cy="90" r="6"/><circle cx="205" cy="115" r="6"/>
<path d="M250 40v90"/><circle cx="250" cy="140" r="10" fill="${R}"/><path d="M250 60h10M250 80h10M250 100h10"/>${T(275,64,"74°","start")}${T(275,84,"60°","start")}${T(275,104,"55°","start")}${T(115,40,"Forno + termômetro")}`),
"cozinha:9":S(`<rect x="60" y="30" width="110" height="130" rx="10"/><path d="M60 80h110"/><rect x="76" y="92" width="36" height="18" rx="4" fill="${P}"/><rect x="118" y="92" width="36" height="18" rx="4" fill="${P}"/><rect x="76" y="118" width="36" height="18" rx="4" fill="${P}"/>${T(115,62,"4 °C")}
${T(240,60,"em até 2 h")}${T(240,90,"3 a 4 dias")}${T(240,120,"congelado: 2–3 meses")}`),
/* ---- Café ---- */
"cafe:0":S(`<path d="M60 100q0-40 30-40t30 40q0 30-30 30t-30-30z" fill="${R}"/><path d="M90 64v62" stroke="#7a2a17"/>${T(90,150,"cereja")}<path d="M140 95h30" /><path d="M165 88l8 7-8 7"/>
<ellipse cx="220" cy="95" rx="22" ry="30" fill="#c9b27a"/><path d="M220 68q-8 27 0 54" />${T(220,150,"grão verde")}${T(160,30,"O café é a semente do fruto")}`),
"cafe:1":S(`${[["clara","#a87b4f"],["média","#6e4326"],["escura","#2e1a10"]].map((x,i)=>`<ellipse cx="${70+i*90}" cy="90" rx="22" ry="30" fill="${x[1]}"/><path d="M${70+i*90} 63q-8 27 0 54" stroke="#f6efe1"/>${T(70+i*90,142,x[0])}`).join("")}${T(160,30,"Torra: mais clara = mais acidez; escura = mais amargor")}`),
"cafe:2":S(`${[["espresso",1],["moka",1.6],["coado",2.4],["prensa",3.4]].map((x,i)=>`<g transform="translate(${30+i*70},0)">${[0,1,2,3,4,5].map(j=>`<circle cx="${12+(j%3)*12}" cy="${80+Math.floor(j/3)*12}" r="${x[1]*1.6}" fill="#6e4326" stroke="none"/>`).join("")}${T(24,130,x[0])}</g>`).join("")}${T(160,30,"Moagem: do fino ao grosso")}`),
"cafe:3":S(`<rect x="40" y="110" width="100" height="20" rx="4"/><rect x="60" y="90" width="60" height="20" fill="${P}"/>${T(90,104,"60 g")}${T(90,150,"café")}
<path d="M200 50h60v80h-60z" fill="#9cc3dc"/>${T(230,95,"1 L")}${T(230,150,"água 90–96 °C")}${T(160,30,"1 g de café : 15–17 g de água")}`),
"cafe:4":S(`<path d="M110 50h100l-40 60h-20z" fill="#f6efe1"/><path d="M130 70q30 14 60 0" stroke="#6e4326" stroke-width="4"/><path d="M160 20q14 14 0 30" stroke="#5a8fb0"/><path d="M150 24q-6 10 4 20" stroke="#5a8fb0"/>
<path d="M120 120h80v30q0 10-10 10h-60q-10 0-10-10z"/><path d="M160 112v14" stroke="#6e4326"/>${T(60,80,"1. molhe tudo")}${T(60,96,"2. espere 30 s")}${T(262,80,"3. despeje")}${T(262,96,"em círculos")}`),
"cafe:5":S(`<rect x="50" y="50" width="60" height="100" rx="6" fill="#f6efe1"/><path d="M80 30v70M60 100h40" stroke-width="3"/><rect x="52" y="110" width="56" height="38" fill="#6e4326" stroke="none"/>${T(80,165,"prensa · 4 min")}
<path d="M200 150l10-50h40l10 50z"/><path d="M206 100l4-20h40l4 20"/><path d="M212 80l8-30h20l8 30"/><path d="M260 60l20 8v30"/>${T(232,165,"moka · fogo médio")}`),
"cafe:6":S(`<path d="M70 40h180v30H70z"/><path d="M120 70v20h80V70"/><path d="M160 90v30" stroke="#6e4326" stroke-width="3"/><path d="M130 120h60v26q0 8-8 8h-44q-8 0-8-8z" fill="#f6efe1"/>
${T(40,110,"18 g","start")}${T(280,110,"36 g","end")}${T(160,164,"25 a 30 s · 9 bar")}`),
"cafe:7":S(`<path d="M120 60h70l-6 90h-58z" fill="#f6efe1"/><path d="M190 70q20 0 20 20t-18 20"/><path d="M150 20l10 80" stroke-width="3"/><path d="M130 80q30 -6 52 0" stroke="#9cc3dc"/>${T(70,80,"bico logo")}${T(70,96,"abaixo da")}${T(70,112,"superfície")}${T(260,90,"55–65 °C")}`),
"cafe:8":S(`${[["acidez","#e7d44a"],["doçura","#c98a3a"],["corpo","#6e4326"],["amargor","#2e1a10"]].map((x,i)=>`<circle cx="${50+i*73}" cy="90" r="22" fill="${x[1]}"/>${T(50+i*73,136,x[0])}`).join("")}${T(160,30,"O que provar")}`),
"cafe:9":S(`<rect x="110" y="50" width="100" height="100" rx="12" fill="${P}"/><rect x="104" y="40" width="112" height="16" rx="6"/>${T(160,105,"pote")}${T(160,121,"fechado")}
${["ar","luz","calor","umidade"].map((t,i)=>`${T(i<2?50:270,70+(i%2)*40,"✕ "+t)}`).join("")}`),
/* ---- Drinks ---- */
"drinks:0":S(`<path d="M40 60h40l-6 90H46z"/><path d="M44 40h32v20H44z"/>${T(60,165,"coqueteleira")}<path d="M120 80l16 40 16-40z"/><path d="M120 80h32M136 120l16 40 16-40"/>${T(150,165,"dosador")}<path d="M210 30v120" stroke-width="2"/><circle cx="210" cy="152" r="4"/>${T(210,165,"colher")}<path d="M260 40h12v100h-12z"/>${T(266,165,"socador")}`),
"drinks:1":S(`<path d="M50 60h80l-8 90H58z"/><rect x="66" y="80" width="48" height="48" fill="#cfe7f2"/>${T(90,165,"gelo grande: derrete devagar")}
<path d="M190 60h80l-8 90h-64z"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${202+(i%4)*14}" y="${90+Math.floor(i/4)*22}" width="10" height="10" fill="#cfe7f2"/>`).join("")}${T(230,165,"gelo pequeno: dilui rápido")}`),
"drinks:2":S(`${[["montar","M0 0"],["mexer","M0 0"],["bater","M0 0"],["macerar","M0 0"]].map((x,i)=>`<g transform="translate(${20+i*75},40)"><path d="M10 20h40l-5 80H15z"/>${i===0?`<path d="M30 0v40" stroke="#c9a24a" stroke-width="4"/>`:i===1?`<path d="M30 0v80" /><path d="M20 60q10 8 20 0" stroke="${R}"/>`:i===2?`<path d="M2 10l8 -8M58 10l-8-8M0 50h6M54 50h6" stroke="${R}"/>`:`<path d="M26 0h8v74h-8z" fill="${P}"/>`}${T(30,120,x[0])}</g>`).join("")}`),
"drinks:3":S(`<rect x="50" y="60" width="110" height="30" fill="#c9a24a"/><rect x="160" y="60" width="55" height="30" fill="#e7d44a"/><rect x="215" y="60" width="55" height="30" fill="#f6efe1"/>${T(105,110,"2 base")}${T(187,110,"1 azedo")}${T(242,110,"1 doce")}${T(160,40,"Fórmula sour 2 : 1 : 1")}`),
"drinks:4":S(`<path d="M110 50h100l-10 100h-80z"/>${[0,1,2,3,4,5].map(i=>`<path d="M${130+(i%3)*24} ${70+Math.floor(i/3)*24}l10 6-6 10-10-6z" fill="#cfe7f2"/>`).join("")}<path d="M126 124q34-10 68 0v20h-68z" fill="#d8e8a0" stroke="none"/><path d="M140 130l10 -8 10 8" stroke="${V}"/>${T(60,90,"limão")}${T(60,106,"sem o miolo")}${T(262,98,"gelo até a boca")}`),
"drinks:5":S(`<path d="M50 40h50l-4 110H54z"/><path d="M56 60h38l-3 88H59z" fill="#eef6e0" stroke="none"/><circle cx="66" cy="80" r="4"/><circle cx="82" cy="100" r="3"/><circle cx="70" cy="120" r="3"/>${T(75,165,"montado")}
<path d="M180 80h70l-6 70h-58z"/><path d="M190 96h50l-4 52h-42z" fill="#b83a2a" stroke="none"/><rect x="198" y="100" width="34" height="34" fill="#cfe7f2" opacity=".7"/>${T(215,165,"mexido, partes iguais")}`),
"drinks:6":S(`<path d="M60 40h40l-6 80H66z"/><path d="M64 20h32v20H64z"/><path d="M40 30l-10-10M120 30l10-10M40 110l-10 10M120 110l10 10" stroke="${R}"/>${T(80,140,"bata 10–15 s")}
<path d="M200 60q40 60 80 0z" fill="#f4e6b8"/><path d="M240 90v50M220 140h40"/>${T(240,160,"coe na taça gelada")}`),
"drinks:7":S(`<path d="M120 40h80l-8 110h-64z"/><path d="M126 60h68l-2 30h-64z" fill="#3a2418" stroke="none"/><path d="M128 90h64l-6 58h-52z" fill="#f2f0da" stroke="none"/>${T(60,76,"café")}${T(60,120,"tônica + gelo")}${T(262,98,"despeje devagar")}`),
"drinks:8":S(`<path d="M80 60h80l-8 90H88z"/><path d="M200 60q30-30 60 0q-6 14-30 14t-30-14z" fill="#f0a040"/>${[0,1,2,3].map(i=>`<circle cx="${180-i*14}" cy="${56-i*4}" r="2" fill="#f0a040" stroke="none"/>`).join("")}${T(230,100,"torça a casca")}${T(230,116,"sobre o copo")}`)
};
window.cozinhaFigs=F;
})();
