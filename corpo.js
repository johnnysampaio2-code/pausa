/* Corpo — Pausa do Johnny.
   Mandíbula, quadril e pontos de tensão, relaxamento muscular (dia e noite),
   mapa do corpo interativo e uma trilha de estudo com o que a ciência diz.
   Tudo funciona sem internet. Desenhos próprios em SVG (nenhuma imagem de livro).
   Texto próprio. A sequência da mandíbula adapta o vídeo "Exercícios para Liberar Tensão
   na Mandíbula" de Victor Moreira (YouTube, 2020, licença Creative Commons BY). */
(function(){
const LS="pz-corpo";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>localStorage.setItem(LS,JSON.stringify(o));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ================= DESENHOS ================= */
const INK="#2a2320",PELE="#f1d4b5",RUST="#b4552f",BG="#f6efe1",OK="#4f7a3a",BOLA="#c8d64a",AZ="#3d6f8e";
const T=(x,y,t,c=INK,s=11,a="middle",w=700)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="${w}" text-anchor="${a}" font-family="ui-monospace,Menlo,monospace">${t}</text>`;
const AR=(x1,y1,x2,y2,c=RUST,w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),k=8,p=t=>`${(x2-k*Math.cos(a+t)).toFixed(1)},${(y2-k*Math.sin(a+t)).toFixed(1)}`;
 return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2},${y2}L${p(.5)}L${p(-.5)}z" fill="${c}"/>`};
const CURVA=(d,c=RUST)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" marker-end="url(#coSeta)"/>`;
const DEFS=`<defs><marker id="coSeta" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="${RUST}"/></marker><radialGradient id="coGlow"><stop offset="0" stop-color="${RUST}" stop-opacity=".75"/><stop offset="1" stop-color="${RUST}" stop-opacity="0"/></radialGradient></defs>`;
const PT=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="url(#coGlow)"/><circle cx="${x}" cy="${y}" r="3.2" fill="${RUST}"/>`;
const PAINEL=(inner,leg,bg=BG)=>`<figure class="co-figw"><svg viewBox="0 0 320 160" class="co-fig" role="img" aria-label="${esc(leg||"")}"><rect width="320" height="160" rx="12" fill="${bg}"/>${DEFS}${inner}</svg>${leg?`<figcaption>${leg}</figcaption>`:""}</figure>`;
/* dedo/braço: linha grossa cor de pele com contorno */
const DEDO=(x1,y1,x2,y2,w=11)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${w+3}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${PELE}" stroke-width="${w}" stroke-linecap="round"/>`;

/* Rosto de frente. o = {olhos:"ab"|"fe"|"ap", boca:"fe"|"ab"|"lg"|"lgE"|"lgD"|"lgC"|"scan"|"gira"|"ap", pts:[[x,y]], dedos:[[x1,y1,x2,y2]], arr:[...], txt} */
function rosto(o={}){
 const cx=160,cy=80;let g="";
 g+=`<ellipse cx="${cx-41}" cy="${cy+2}" rx="6" ry="11" fill="${PELE}" stroke="${INK}" stroke-width="2"/><ellipse cx="${cx+41}" cy="${cy+2}" rx="6" ry="11" fill="${PELE}" stroke="${INK}" stroke-width="2"/>`;
 g+=`<rect x="${cx-14}" y="${cy+44}" width="28" height="24" fill="${PELE}" stroke="${INK}" stroke-width="2"/>`;
 g+=`<path d="M${cx-40} ${cy-10} Q${cx-40} ${cy-56} ${cx} ${cy-56} Q${cx+40} ${cy-56} ${cx+40} ${cy-10} L${cx+38} ${cy+18} Q${cx+30} ${cy+50} ${cx} ${cy+54} Q${cx-30} ${cy+50} ${cx-38} ${cy+18} Z" fill="${PELE}" stroke="${INK}" stroke-width="2.2"/>`;
 g+=`<path d="M${cx-40} ${cy-14} Q${cx-36} ${cy-58} ${cx} ${cy-58} Q${cx+36} ${cy-58} ${cx+40} ${cy-14} Q${cx+22} ${cy-40} ${cx} ${cy-38} Q${cx-22} ${cy-40} ${cx-40} ${cy-14}Z" fill="${INK}"/>`;
 const ol=o.olhos||"ab";
 if(ol==="ab")g+=`<circle cx="${cx-15}" cy="${cy-6}" r="3.2" fill="${INK}"/><circle cx="${cx+15}" cy="${cy-6}" r="3.2" fill="${INK}"/>`;
 else if(ol==="fe")g+=`<path d="M${cx-21} ${cy-6} Q${cx-15} ${cy-1} ${cx-9} ${cy-6} M${cx+9} ${cy-6} Q${cx+15} ${cy-1} ${cx+21} ${cy-6}" stroke="${INK}" stroke-width="2" fill="none"/>`;
 else g+=`<path d="M${cx-22} ${cy-9} L${cx-9} ${cy-5} M${cx+22} ${cy-9} L${cx+9} ${cy-5} M${cx-20} ${cy-14} L${cx-8} ${cy-12} M${cx+20} ${cy-14} L${cx+8} ${cy-12}" stroke="${INK}" stroke-width="2.2" fill="none"/>`;
 g+=`<path d="M${cx} ${cy-2} L${cx-4} ${cy+14} L${cx+3} ${cy+15}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;
 const b=o.boca||"fe",my=cy+30;
 const LING=(tx,ty)=>`<path d="M${cx-7} ${my+3} Q${cx-9} ${(my+ty)/2+6} ${tx} ${ty} Q${cx+9} ${(my+ty)/2+6} ${cx+7} ${my+3}Z" fill="#d9777a" stroke="${INK}" stroke-width="1.6"/>`;
 if(b==="fe")g+=`<path d="M${cx-11} ${my} Q${cx} ${my+3} ${cx+11} ${my}" stroke="${INK}" stroke-width="2" fill="none"/>`;
 else if(b==="ap")g+=`<path d="M${cx-13} ${my} L${cx+13} ${my}" stroke="${INK}" stroke-width="3" fill="none"/><path d="M${cx-13} ${my-3} L${cx-13} ${my+3} M${cx+13} ${my-3} L${cx+13} ${my+3}" stroke="${INK}" stroke-width="1.5"/>`;
 else{g+=`<ellipse cx="${cx}" cy="${my+2}" rx="10" ry="${b==="ab"||b==="scan"||b==="gira"?6:8}" fill="#5b2a2a" stroke="${INK}" stroke-width="1.8"/>`;
  if(b==="lg")g+=LING(cx,my+26);if(b==="lgE")g+=LING(cx-22,my+20);if(b==="lgD")g+=LING(cx+22,my+20);
  if(b==="lgC")g+=`<path d="M${cx-7} ${my+2} Q${cx-10} ${my-12} ${cx} ${my-16} Q${cx+10} ${my-12} ${cx+7} ${my+2}Z" fill="#d9777a" stroke="${INK}" stroke-width="1.6"/>`;
  if(b==="scan"||b==="gira")g+=`<circle cx="${cx}" cy="${my+2}" r="3" fill="#d9777a"/>`;}
 if(b==="gira")g+=CURVA(`M${cx+22} ${my-6} A22 14 0 1 1 ${cx+20} ${my+12}`);
 if(b==="scan")g+=`<ellipse cx="${cx}" cy="${my+2}" rx="24" ry="14" fill="none" stroke="${RUST}" stroke-width="2" stroke-dasharray="3 4"/>`;
 (o.pts||[]).forEach(p=>g+=PT(p[0],p[1]));
 (o.dedos||[]).forEach(d=>g+=DEDO(...d));
 (o.arr||[]).forEach(a=>g+=AR(...a));
 if(o.txt)g+=T(268,84,o.txt,RUST,11);
 if(o.txt2)g+=T(52,84,o.txt2,RUST,11);
 return g;
}

/* Busto de frente com cabeça inclinada. o={inc:graus(+ direita), maoCab:"d"|"e", costas:"d"|"e", up:true, down:true} */
function busto(o={}){
 const nx=160,ny=96;let g="";
 g+=`<path d="M80 160 L88 118 Q96 104 130 100 L190 100 Q224 104 232 118 L240 160Z" fill="#8a9bb0" stroke="${INK}" stroke-width="2.2"/>`;
 const rot=o.inc||0;
 let cab=`<rect x="${nx-12}" y="${ny-22}" width="24" height="26" fill="${PELE}" stroke="${INK}" stroke-width="2"/>`;
 if(o.up)cab+=`<ellipse cx="${nx}" cy="${ny-48}" rx="26" ry="30" fill="${PELE}" stroke="${INK}" stroke-width="2.2"/><path d="M${nx-14} ${ny-36} Q${nx} ${ny-30} ${nx+14} ${ny-36}" stroke="${INK}" stroke-width="2" fill="none"/><path d="M${nx-26} ${ny-58} Q${nx} ${ny-86} ${nx+26} ${ny-58} Q${nx} ${ny-70} ${nx-26} ${ny-58}Z" fill="${INK}"/>`;
 else if(o.down)cab+=`<ellipse cx="${nx}" cy="${ny-34}" rx="26" ry="26" fill="${INK}"/><path d="M${nx-20} ${ny-18} Q${nx} ${ny-8} ${nx+20} ${ny-18}" stroke="${PELE}" stroke-width="6" fill="none"/>`;
 else cab+=`<ellipse cx="${nx}" cy="${ny-46}" rx="26" ry="31" fill="${PELE}" stroke="${INK}" stroke-width="2.2"/><path d="M${nx-26} ${ny-52} Q${nx} ${ny-90} ${nx+26} ${ny-52} Q${nx} ${ny-66} ${nx-26} ${ny-52}Z" fill="${INK}"/><circle cx="${nx-9}" cy="${ny-46}" r="2.3" fill="${INK}"/><circle cx="${nx+9}" cy="${ny-46}" r="2.3" fill="${INK}"/><path d="M${nx-7} ${ny-30} Q${nx} ${ny-28} ${nx+7} ${ny-30}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;
 g+=`<g transform="rotate(${rot} ${nx} ${ny})">${cab}</g>`;
 if(o.maoCab){const s=o.maoCab==="d"?1:-1,hx=nx+s*20,hy=ny-70;g+=DEDO(nx+s*60,118,nx+s*62,70,13)+DEDO(nx+s*62,70,hx+s*8,hy+4,13);}
 if(o.down)g+=DEDO(nx+58,118,nx+40,70,13)+DEDO(nx+40,70,nx+10,ny-50,13);
 if(o.costas){const s=o.costas==="d"?1:-1;g+=AR(nx+s*56,112,nx+s*66,146,AZ,2.5)+T(nx+s*92,150,"mão atrás",AZ,9);}
 if(o.inc)g+=CURVA(o.inc>0?`M${nx+30} ${ny-90} Q${nx+62} ${ny-76} ${nx+66} ${ny-48}`:`M${nx-30} ${ny-90} Q${nx-62} ${ny-76} ${nx-66} ${ny-48}`);
 if(o.up)g+=AR(nx+44,ny-40,nx+44,ny-76);
 if(o.down)g+=AR(nx-46,ny-70,nx-46,ny-36);
 return g;
}

/* Figura de chão (lado): bonecos de traço grosso no quadro 320x160 */
const CHAO=`<line x1="10" y1="142" x2="310" y2="142" stroke="#b9a98f" stroke-width="3"/>`;
const CAB=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="${PELE}" stroke="${INK}" stroke-width="2.4"/>`;
const OSSO=(...p)=>`<polyline points="${p.join(" ")}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const BOL=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${BOLA}" stroke="${INK}" stroke-width="2"/><path d="M${x-r+2} ${y-3} Q${x} ${y+4} ${x+r-2} ${y-3}" stroke="#fff" stroke-width="1.6" fill="none"/>`;
const CHAOF={
 prep:`${BOL(70,118,16)}<rect x="110" y="104" width="70" height="28" rx="14" fill="#7d8f6a" stroke="${INK}" stroke-width="2"/>${T(145,150,"ou rolo",INK,10,"middle",400)}${T(70,150,"bola de tênis",INK,10,"middle",400)}
  ${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<rect x="${196+i*10}" y="70" width="9" height="${18+i*2}" transform="translate(0,${-i*2})" fill="${i<=5?OK:i<=7?"#d29a3a":"#a83a2a"}"/>`).join("")}${T(250,110,"fique até 5 de 10",INK,10)}${T(250,124,"nunca dor aguda",INK,10,"middle",400)}`,
 glut:(l)=>`${CHAO}${BOL(150,133)}${CAB(104,64)}${OSSO("112,74","146,120")}${OSSO("118,84","96,140")}${OSSO("146,120","204,94","226,140")}${OSSO("146,122","186,118","202,96")}${AR(130,150,170,150)}${T(150,30,"glúteo "+l+" sobre a bola",RUST,11)}`,
 lat:(l)=>`${CHAO}${BOL(176,133)}${CAB(70,110)}${OSSO("84,118","176,122","286,134")}${OSSO("96,120","100,140","128,140")}${PT(176,124)}${AR(160,104,196,104)}${T(170,40,"lateral do quadril "+l,RUST,11)}${T(170,56,"(um pouco à frente do osso)",INK,10,"middle",400)}`,
 fig4:(l)=>`${CHAO}${CAB(56,128)}${OSSO("68,134","146,136")}${OSSO("146,136","188,96","210,140")}${OSSO("146,134","180,112","196,100")}${OSSO("86,132","150,110","182,104")}${PT(166,126)}${T(170,38,"perna "+l+" cruzada (em 4)",RUST,11)}${T(170,54,"puxe a outra coxa para o peito",INK,10,"middle",400)}`,
 flex:(l)=>`${CHAO}${CAB(160,34)}${OSSO("160,46","160,98")}${OSSO("160,98","140,140","100,140")}${OSSO("160,98","208,102","210,140")}${OSSO("160,56","176,78","204,98")}${AR(150,110,178,110)}${PT(158,104)}${T(254,40,"joelho "+l,RUST,11)}${T(254,56,"no chão",RUST,11)}${T(254,76,"quadril vai",INK,10,"middle",400)}${T(254,90,"para a frente",INK,10,"middle",400)}`,
 n90:`${CHAO}${CAB(160,58)}${OSSO("160,70","160,124")}${OSSO("160,126","206,130","214,102")}${OSSO("160,128","118,134","104,110")}${OSSO("160,82","188,104")}${OSSO("160,82","132,104")}${CURVA("M120 88 Q160 66 200 88")}${T(160,26,"joelhos vão de um lado ao outro",RUST,11)}`,
 ponte:`${CHAO}${CAB(56,130)}${OSSO("68,134","150,100")}${OSSO("150,100","196,96","206,140")}${OSSO("84,132","110,140")}${AR(150,92,150,62)}${T(150,40,"suba o quadril devagar",RUST,11)}`,
 resp:`${CHAO}${CAB(64,128)}${OSSO("76,134","152,136")}${OSSO("152,136","192,100","214,140")}${OSSO("88,132","114,118","128,126")}${CURVA("M118 106 Q124 96 130 106")}${T(170,50,"mão na barriga",RUST,11)}${T(170,66,"puxa 4 · solta 6",INK,10,"middle",400)}`
};

/* Silhueta do corpo (frente), em 200x400: regiões com id (usada no mapa e no relaxamento) */
const REG={
 boca:{n:"Mandíbula e garganta",d:`<path d="M76 48 Q100 66 124 48 Q124 72 110 80 L110 86 L90 86 L90 80 Q76 72 76 48Z"/>`},
 cabeca:{n:"Cabeça e olhos",d:`<ellipse cx="100" cy="36" rx="26" ry="29"/>`},
 pescoco:{n:"Pescoço e ombros",d:`<path d="M88 82 L112 82 L116 94 L152 104 L152 114 L48 114 L48 104 L84 94Z"/>`},
 peito:{n:"Peito",d:`<path d="M52 114 L148 114 L144 172 L56 172Z"/>`},
 barriga:{n:"Barriga",d:`<path d="M56 172 L144 172 L140 226 L60 226Z"/>`},
 pelve:{n:"Quadril e pelve",d:`<path d="M60 226 L140 226 L148 262 L100 272 L52 262Z"/>`},
 bracos:{n:"Braços",d:`<path d="M48 106 L34 112 L20 236 L36 240 L54 136Z"/><path d="M152 106 L166 112 L180 236 L164 240 L146 136Z"/>`},
 maos:{n:"Mãos",d:`<ellipse cx="26" cy="256" rx="11" ry="16"/><ellipse cx="174" cy="256" rx="11" ry="16"/>`},
 coxas:{n:"Coxas",d:`<path d="M54 264 L98 274 L94 344 L62 344Z"/><path d="M146 264 L102 274 L106 344 L138 344Z"/>`},
 pernas:{n:"Pernas e pés",d:`<path d="M62 344 L94 344 L90 388 L68 388Z"/><path d="M138 344 L106 344 L110 388 L132 388Z"/><ellipse cx="78" cy="392" rx="15" ry="6"/><ellipse cx="122" cy="392" rx="15" ry="6"/>`}
};
const REGK=Object.keys(REG);
/* cores: {reg: valor -1..1} → vermelho (mais ativo) / azul (menos ativo) */
function corDe(v){if(v==null)return"#e6dccb";if(v>0)return`rgba(200,60,30,${(.18+.72*v).toFixed(2)})`;return`rgba(40,90,170,${(.18+.72*-v).toFixed(2)})`}
function silhueta(cores={},destaque=null,extra=""){
 return REGK.map(k=>`<g data-reg="${k}" fill="${destaque?(k===destaque?RUST:"#e6dccb"):corDe(cores[k])}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" style="cursor:pointer">${REG[k].d}</g>`).join("")+extra;
}
/* silhueta pequena dentro do painel 320x160 (em pé ou deitada) */
function silPainel(reg,deitado,txt1,txt2){const c2=deitado?"#cfc6b6":INK;
 const s=deitado?`<g transform="translate(14,112) rotate(-90) scale(.36)">${silhueta({},reg)}</g>`:`<g transform="translate(20,8) scale(.36)">${silhueta({},reg)}</g>`;
 return s+T(deitado?230:200,62,txt1,RUST,13)+(txt2?T(deitado?230:200,84,txt2,c2,11,"middle",400):"");
}

/* ================= PRÁTICAS GUIADAS ================= */
/* passo: [nome, segundos, fala (também mostrada), desenho] */
const FRENTE_B=[[96,160,128,88],[224,160,192,88]]; // dedos nas bochechas
const MAND=[
 ["Chegar e perceber",45,"Sente-se confortável. Sem mudar nada, perceba a mandíbula. Os dentes estão encostados? A língua está onde? Existe aperto em algum lado? Só observe.",PAINEL(rosto({txt:"?",txt2:"?"}),"Só perceber, sem corrigir.")],
 ["Posição de descanso",30,"Lábios juntos, dentes separados, língua apoiada no céu da boca, logo atrás dos dentes da frente. Essa é a posição de descanso da mandíbula. Volte a ela durante o dia.",PAINEL(rosto({boca:"fe",arr:[[230,60,200,100]],txt:""})+T(262,48,"língua no",RUST,10)+T(262,60,"céu da boca",RUST,10)+T(60,48,"dentes",RUST,10)+T(60,60,"separados",RUST,10),"Lábios juntos, dentes separados, língua no céu da boca.")],
 ["Toques fundos no masseter",55,"Morda de leve para achar o músculo na bochecha, e solte a mordida. Com dois ou três dedos, faça toques fundos e lentos, dos dois lados. Procure os pontos mais sensíveis como um pesquisador. Ao achar um, fique nele e solte o ar devagar. Pressão até cinco de dez, nunca dor forte.",PAINEL(rosto({pts:[[132,100],[188,100]],dedos:FRENTE_B}),"Masseter: o músculo que aparece quando você morde.")],
 ["Embaixo das bochechas",45,"Agora leve os polegares para baixo do osso das bochechas. Com a boca entreaberta, empurre de leve para cima, como se quisesse levantar as bochechas. Respire pela boca, solto.",PAINEL(rosto({boca:"ab",pts:[[136,88],[184,88]],dedos:[[110,160,136,92],[210,160,184,92]],arr:[[122,130,122,104],[198,130,198,104]]}),"Polegares sob o osso da bochecha, empurrando para cima.")],
 ["Massagem no queixo",45,"Polegar por baixo do queixo, indicador por cima, como uma pinça. Faça círculos lentos, descolando a pele e o tecido do osso. Solte o ar e solte a barriga.",PAINEL(rosto({pts:[[160,134]],dedos:[[130,160,158,138]]}),"Pinça no queixo: polegar embaixo, indicador em cima.")],
 ["Linha da mandíbula",50,"Continue a mesma pinça ao longo do osso da mandíbula, dos dois lados, do queixo até perto da orelha. Sem pressa, vá e volte. Pare onde houver incômodo e respire ali.",PAINEL(rosto({pts:[[136,122],[122,104],[184,122],[198,104]],dedos:[[96,160,130,124],[224,160,190,124]],arr:[[140,140,118,112],[180,140,202,112]]}),"Do queixo até perto da orelha, seguindo o osso.")],
 ["Varredura com a língua",45,"Boca fechada. Com a ponta da língua, passeie por tudo: dentes por dentro e por fora, bochechas, céu da boca, embaixo da língua. Perceba as texturas. É um jeito de voltar a sentir a boca por dentro.",PAINEL(rosto({boca:"scan",olhos:"fe"}),"A ponta da língua visita cada canto da boca.")],
 ["Girar a língua",40,"Agora gire a língua por dentro da boca, passando entre os dentes e os lábios. Vinte segundos para um lado. Na metade, troque o sentido.",PAINEL(rosto({boca:"gira",olhos:"fe"}),"Giro lento, depois o outro sentido.")],
 ["Língua para fora",30,"Abra a boca e estique a língua para fora e para baixo, o máximo que conseguir sem dor, como se quisesse alcançar o queixo. Olhos abertos, olhar para a frente. Respire. Cansou, descanse e volte.",PAINEL(rosto({boca:"lg",arr:[[214,100,214,140]]}),"Língua estica para baixo. Respire.")],
 ["Língua nas diagonais",40,"Agora leve a língua esticada para uma diagonal de baixo, segure, e depois para a outra. Depois para as diagonais de cima. Mantenha a respiração e a barriga solta.",PAINEL(rosto({boca:"lgE",arr:[[118,132,100,146]]}),"Uma diagonal, depois a outra.")],
 ["Contrair e soltar o rosto",45,"Aperte tudo no rosto: olhos, nariz e boca, como uma careta. Segure cinco segundos. Agora solte de uma vez e sinta a diferença por dez segundos. Vamos repetir mais duas vezes no seu ritmo.",PAINEL(rosto({olhos:"ap",boca:"ap",txt:"5 s",txt2:"solta"}),"Contrai 5 segundos, solta 10. Três vezes.")],
 ["Pescoço para o lado",60,"Incline a cabeça, levando a orelha direita em direção ao ombro direito. Se quiser, coloque a mão esquerda atrás das costas para alongar mais. Solte o ar devagar. Na metade do tempo, troque de lado.",PAINEL(busto({inc:24,costas:"e"}),"Orelha em direção ao ombro. Na metade, troque.")],
 ["Queixo para o teto",30,"Volte ao centro e olhe para cima, com a boca fechada, como se quisesse encostar o queixo no teto. Sinta a frente do pescoço abrir. Respire fundo.",PAINEL(busto({up:true}),"Boca fechada, a frente do pescoço alonga.")],
 ["Cabeça pendurada",30,"Agora deixe a cabeça cair para a frente. Apoie a mão na cabeça só com o peso dela, sem puxar. Coluna reta. Solte o ar e deixe a nuca alongar.",PAINEL(busto({down:true}),"Só o peso da mão. A nuca alonga.")],
 ["Fechar",35,"Volte devagar. Respire: puxe o ar em quatro, solte em seis. Volte à posição de descanso: lábios juntos, dentes separados, língua no céu da boca. Perceba como a mandíbula está agora.",PAINEL(rosto({boca:"fe",olhos:"fe"})+T(262,84,"puxa 4",OK,11)+T(58,84,"solta 6",OK,11),"Respiração 4 e 6. Perceba a diferença.")]
];
const QUAD=[
 ["Preparar",25,"Pegue uma bola de tênis ou um rolo. A regra é: pressão até cinco de dez. Dor aguda, choque ou formigamento, pare na hora.",PAINEL(CHAOF.prep,"Bola ou rolo. Pressão até 5 de 10.")],
 ["Glúteo direito na bola",60,"Sente no chão com a bola embaixo do glúteo direito. Cruze o tornozelo direito sobre o joelho esquerdo e apoie as mãos atrás. Role devagar. Achou um ponto sensível? Pare nele por vinte a trinta segundos, respirando, até ele ceder um pouco.",PAINEL(CHAOF.glut("direito"),"Role devagar e pare nos pontos sensíveis.")],
 ["Glúteo esquerdo na bola",60,"Troque: bola embaixo do glúteo esquerdo, tornozelo esquerdo sobre o joelho direito. Role devagar e pare nos pontos sensíveis, respirando.",PAINEL(CHAOF.glut("esquerdo"),"Mesma coisa do outro lado.")],
 ["Lateral do quadril direito",45,"Deite de bruços, apoiado no antebraço, com a bola na lateral do quadril direito, um pouco à frente do osso da bacia. Faça movimentos pequenos. Respire solto.",PAINEL(CHAOF.lat("direito"),"Um pouco à frente do osso da bacia.")],
 ["Lateral do quadril esquerdo",45,"Troque para o lado esquerdo. Movimentos pequenos, pressão até cinco de dez.",PAINEL(CHAOF.lat("esquerdo"),"Outro lado.")],
 ["Alongar glúteo direito",45,"Deite de costas. Cruze o tornozelo direito sobre o joelho esquerdo, formando um quatro. Puxe a coxa esquerda em direção ao peito. Sinta o alongamento no glúteo direito. Respire.",PAINEL(CHAOF.fig4("direita"),"Alongamento em 4.")],
 ["Alongar glúteo esquerdo",45,"Troque: tornozelo esquerdo sobre o joelho direito, puxe a coxa direita para o peito.",PAINEL(CHAOF.fig4("esquerda"),"Outro lado.")],
 ["Frente do quadril direito",40,"Fique com o joelho direito no chão e o pé esquerdo à frente. Contraia o glúteo direito e leve o quadril um pouco para a frente, sem arquear as costas. Sinta a frente do quadril direito alongar.",PAINEL(CHAOF.flex("direito"),"Glúteo contraído, quadril para a frente.")],
 ["Frente do quadril esquerdo",40,"Troque: joelho esquerdo no chão, pé direito à frente. Glúteo contraído, quadril para a frente.",PAINEL(CHAOF.flex("esquerdo"),"Outro lado.")],
 ["Rotação 90/90",60,"Sente no chão com os pés apoiados e afastados, joelhos dobrados. Deixe os dois joelhos caírem para um lado, devagar, e depois para o outro. Mãos atrás, se precisar. Movimento lento e controlado.",PAINEL(CHAOF.n90,"Joelhos caem de um lado para o outro.")],
 ["Ponte lenta",70,"Deite de costas, joelhos dobrados. Suba o quadril em três segundos, segure dois apertando o glúteo, desça em três. Continue no seu ritmo.",PAINEL(CHAOF.ponte,"Sobe em 3, segura 2, desce em 3.")],
 ["Respirar e soltar",50,"Fique deitado, joelhos dobrados, mão na barriga. Puxe o ar em quatro, solte em seis. Deixe o quadril pesar no chão.",PAINEL(CHAOF.resp,"Puxa 4, solta 6. O quadril pesa no chão.")]
];
/* Relaxamento muscular progressivo (versão curta, 12 grupos). Dia: sentado, força média. Noite: deitado, força leve. */
const GRUPOS=[["maos","a mão e o antebraço direitos","Feche a mão direita com força"],["maos","a mão e o antebraço esquerdos","Feche a mão esquerda com força"],["bracos","os dois braços","Dobre os cotovelos e aperte os braços contra o corpo"],["cabeca","a testa","Levante as sobrancelhas o máximo que puder"],["cabeca","os olhos e o nariz","Feche os olhos com força e franza o nariz"],["boca","a mandíbula","Aperte os dentes de leve e puxe os cantos da boca"],["pescoco","o pescoço","Leve o queixo em direção ao peito, sem encostar"],["pescoco","os ombros","Suba os ombros em direção às orelhas"],["peito","o peito e as costas","Puxe o ar, segure e junte as escápulas"],["barriga","a barriga","Endureça a barriga, como se fosse levar um soco"],["coxas","as coxas","Estique as pernas e aperte as coxas"],["pernas","as pernas e os pés","Puxe as pontas dos pés em direção ao rosto"]];
function relax(noite){
 const p=[[noite?"Deitar":"Sentar",45,noite?"Deite de costas, braços ao lado do corpo. Vamos contrair e soltar cada parte do corpo. Na noite, a força é leve, metade do que você conseguiria. O que importa é sentir a diferença ao soltar.":"Sente com os pés no chão e as costas apoiadas. Pode ficar de olhos abertos. Vamos contrair cada parte por cinco segundos e soltar por meio minuto. O que importa é sentir a diferença ao soltar.",PAINEL(silPainel(null,noite,noite?"deitado":"sentado",noite?"força leve":"força média"),noite?"Deitado, força leve.":"Sentado, olhos podem ficar abertos.",noite?"#1f2633":BG)]];
 GRUPOS.forEach(([r,nm,como])=>{
  p.push(["Contrair · "+nm,6,como+". Segure.",PAINEL(silPainel(r,noite,"CONTRAIA","5 segundos"),"Contrair: "+nm+".",noite?"#1f2633":BG),"c"]);
  p.push(["Soltar · "+nm,noite?32:34,"Solte. Deixe "+nm+" amolecer. Perceba a diferença entre tenso e solto.",PAINEL(silPainel(r,noite,"SOLTE","perceba a diferença"),"Soltar: "+nm+".",noite?"#1f2633":BG),"r"]);
 });
 p.push(noite?["Corpo inteiro pesado",70,"Agora percorra o corpo dos pés até a cabeça. Onde ainda houver tensão, solte junto com o ar. Respire devagar. Fique aqui, pesado. Pode adormecer.",PAINEL(silPainel(null,true,"tudo solto","respiração lenta"),"Percorra o corpo e solte.","#1f2633")]:["Voltar",50,"Percorra o corpo dos pés até a cabeça e solte o que sobrou. Respire fundo duas vezes, mexa as mãos e os pés, e volte para o seu dia.",PAINEL(silPainel(null,false,"tudo solto","de volta ao dia"),"Percorra o corpo e volte.")]);
 return p;
}
const PRAT=[
 {id:"mand",n:"Mandíbula · 10 min",d:"Toques no masseter, queixo e linha da mandíbula, língua e pescoço.",steps:MAND,lic:"dtm",cred:`Sequência adaptada de “Exercícios para Liberar Tensão na Mandíbula”, de Victor Moreira (Corpo Terapeuta), YouTube, 2020, licença <a href="https://creativecommons.org/licenses/by/3.0/deed.pt_BR" target="_blank" rel="noopener">CC BY</a>. <a href="https://www.youtube.com/watch?v=SC8sS3mZTDs" target="_blank" rel="noopener">Ver o vídeo</a>. Mudanças: as caretas com som viraram “contrair e soltar”, e a explicação segue a diretriz da BMJ de 2023.`,fig:PAINEL(rosto({pts:[[132,100],[188,100],[160,134]],dedos:FRENTE_B}),"")},
 {id:"quad",n:"Quadril e pontos de tensão · 10 min",d:"Bola ou rolo no glúteo e na lateral do quadril, alongamentos e ponte.",steps:QUAD,lic:"tp",fig:PAINEL(CHAOF.glut("direito"),"")},
 {id:"pmrd",n:"Relaxamento muscular · dia · 10 min",d:"Sentado, olhos abertos. Contrair e soltar 12 partes do corpo.",steps:relax(false),lic:"pmr",fig:PAINEL(silPainel("pescoco",false,"CONTRAIA","e solte"),"")},
 {id:"pmrn",n:"Relaxamento muscular · noite · 10 min",d:"Deitado, força leve, termina em silêncio para dormir.",steps:relax(true),lic:"pmr",noite:true,fig:PAINEL(silPainel("peito",true,"SOLTE","antes de dormir"),"","#1f2633")}
];
const dur=s=>Math.round(s.reduce((a,x)=>a+x[1],0)/60);

/* ================= ESTUDO (trilha, passo a passo) ================= */
/* nível de evidência: forte, moderada, fraca, sem, contestada */
const SELO={forte:["FORTE","#4f7a3a"],moderada:["MODERADA","#6f8a2f"],fraca:["FRACA","#b07a1f"],sem:["SEM TESTE","#8a6d5a"],contestada:["CONTESTADA","#a83a2a"]};
const selo=k=>`<span class="co-selo" style="background:${SELO[k][1]}">${SELO[k][0]}</span>`;
/* mapas simplificados de emoção (valores -1..1 por região), inspirados em Nummenmaa 2014 */
function MAPAS_V(k){return (EMO[k]||{}).v||{}}
const EMO={
 raiva:{n:"Raiva",v:{cabeca:.9,boca:.8,pescoco:.6,peito:.8,barriga:.3,bracos:.8,maos:.95,pelve:.1,coxas:.1,pernas:.1}},
 medo:{n:"Medo",v:{cabeca:.7,boca:.5,pescoco:.5,peito:.95,barriga:.5,bracos:.2,maos:.3,pelve:.1,coxas:.1,pernas:-.1}},
 ansiedade:{n:"Ansiedade",v:{cabeca:.6,boca:.5,pescoco:.5,peito:.95,barriga:.6,bracos:.1,maos:.2,pelve:.05,coxas:0,pernas:-.1}},
 tristeza:{n:"Tristeza",v:{cabeca:.5,boca:.4,pescoco:.2,peito:.6,barriga:.1,bracos:-.7,maos:-.6,pelve:-.3,coxas:-.6,pernas:-.7}},
 nojo:{n:"Nojo",v:{cabeca:.6,boca:.9,pescoco:.5,peito:.3,barriga:.8,bracos:0,maos:.1,pelve:0,coxas:0,pernas:0}},
 vergonha:{n:"Vergonha",v:{cabeca:.9,boca:.5,pescoco:.3,peito:.4,barriga:.3,bracos:-.2,maos:-.1,pelve:0,coxas:-.2,pernas:-.3}},
 surpresa:{n:"Surpresa",v:{cabeca:.8,boca:.4,pescoco:.3,peito:.6,barriga:.2,bracos:.1,maos:.1,pelve:0,coxas:0,pernas:0}},
 felicidade:{n:"Felicidade",v:{cabeca:.8,boca:.7,pescoco:.6,peito:.9,barriga:.7,bracos:.7,maos:.7,pelve:.6,coxas:.6,pernas:.6}},
 amor:{n:"Amor",v:{cabeca:.8,boca:.6,pescoco:.5,peito:.9,barriga:.7,bracos:.4,maos:.4,pelve:.6,coxas:.2,pernas:.1}},
 orgulho:{n:"Orgulho",v:{cabeca:.8,boca:.5,pescoco:.5,peito:.9,barriga:.4,bracos:.4,maos:.3,pelve:.1,coxas:.1,pernas:.1}},
 depressao:{n:"Desânimo",v:{cabeca:.2,boca:0,pescoco:-.2,peito:.1,barriga:-.2,bracos:-.8,maos:-.8,pelve:-.5,coxas:-.8,pernas:-.9}}
};
const LIC=[
 {id:"intero",t:"Interocepção: sentir o corpo por dentro",ev:"moderada",
  fig:PAINEL(`<g transform="translate(20,8) scale(.36)">${silhueta({peito:.7,barriga:.5,cabeca:.3})}</g>`+`<text x="96" y="70" font-size="18">❤</text><text x="96" y="100" font-size="16">〰</text>`+T(220,56,"coração, respiração,",INK,11,"middle",400)+T(220,72,"estômago, tensão",INK,11,"middle",400)+T(220,98,"o cérebro lê tudo isso",RUST,11),"Interocepção é a leitura que o cérebro faz dos sinais de dentro do corpo."),
  h:`<p><b>O que é:</b> interocepção é a percepção dos sinais internos: batimento, respiração, fome, calor, aperto. Craig (2002) descreveu a via que leva esses sinais até a ínsula, e a ínsula ajuda a transformar sinal em sentimento.</p>
  <p><b>Por que importa na ansiedade:</b> quem tem ansiedade tende a ler sinais normais do corpo como perigo (coração acelerado vira “vou passar mal”). Treinar a atenção ao corpo, sem julgar, muda essa leitura. Isso está no centro da TCC do pânico (exposição interoceptiva) e da ACT.</p>
  <p><b>Como se mede:</b> o questionário MAIA (Mehling et al., 2012) mede 8 dimensões, como “perceber” e “confiar no corpo”.</p>
  <div class="co-pr"><b>O que a ciência diz:</b> o roteiro de Khalsa et al. (2018) mostra alteração da interocepção em ansiedade, depressão e transtornos alimentares. Práticas de atenção plena, que incluem o escaneamento corporal, reduzem ansiedade com efeito moderado (Hofmann et al., 2010). Treinar só a interocepção, isolada, ainda tem poucos estudos.</div>`,
  pr:"Use o Check-in do corpo (aba Mapa) uma vez por dia nesta semana, de preferência no mesmo horário.",
  f:"Craig, Nat Rev Neurosci 2002; Mehling et al., PLoS One 2012; Khalsa et al., Biol Psychiatry CNNI 2018; Hofmann et al., J Consult Clin Psychol 2010."},
 {id:"mapas",t:"Mapas corporais das emoções",ev:"moderada",
  fig:PAINEL(`<g transform="translate(34,8) scale(.36)">${silhueta(MAPAS_V("raiva"))}</g><g transform="translate(140,8) scale(.36)">${silhueta(MAPAS_V("tristeza"))}</g>`+T(70,156,"raiva",INK,10)+T(176,156,"tristeza",INK,10)+T(262,60,"vermelho:",RUST,10)+T(262,74,"mais ativo",INK,10,"middle",400)+T(262,98,"azul:",AZ,10)+T(262,112,"menos ativo",INK,10,"middle",400),"Desenho simplificado, inspirado nos mapas de Nummenmaa et al. (2014). Não é a figura original."),
  h:`<p><b>O estudo:</b> Nummenmaa, Glerean, Hari e Hietanen (PNAS, 2014) pediram a cerca de 700 pessoas da Finlândia, Suécia e Taiwan que pintassem, numa silhueta, onde sentiam cada emoção ficar mais ativa ou menos ativa.</p>
  <ul><li>Cada emoção teve um mapa próprio, e um computador conseguiu adivinhar a emoção pelo mapa acima do acaso.</li><li>Quase todas as emoções ativam o peito e a cabeça. Raiva ativa muito os braços e as mãos. Tristeza desliga braços e pernas. Nojo aparece na garganta e no estômago. Felicidade acende o corpo inteiro.</li></ul>
  <p><b>A réplica:</b> Volynets et al. (Emotion, 2019) repetiram com 3.954 pessoas de 101 países. Os mapas foram muito parecidos entre culturas (correlação de cerca de 0,8). Com a idade, as sensações ficam mais fracas.</p>
  <div class="co-pr"><b>Limites:</b> é autorrelato, não medida do corpo. Os próprios autores dizem que não dá para descartar que as pessoas pintem o que <i>acham</i> que sentem. E o estudo não mostra que mexer numa região muda a emoção. É um mapa para perceber, não um mapa de tratamento.</div>`,
  pr:"Abra a aba Mapa, escolha uma emoção que você sentiu hoje e compare com o que você sentiu no corpo.",
  f:"Nummenmaa et al., PNAS 2014;111(2):646-51; Volynets et al., Emotion 2019 (doi 10.1037/emo0000624)."},
 {id:"vago",t:"O nervo vago leva mais informação para cima",ev:"forte",
  fig:PAINEL(`<g transform="translate(20,8) scale(.36)">${silhueta({})}</g><path d="M58 30 C54 50 64 60 56 74 C50 88 62 96 58 110" stroke="${AZ}" stroke-width="3" fill="none"/>`+AR(110,120,110,40,AZ,3)+T(206,48,"aferente: corpo → cérebro",AZ,11)+AR(150,60,150,110,RUST,2)+T(222,88,"eferente: cérebro → corpo",RUST,11)+T(206,124,"no rato: ~3 de cada 4 fibras sobem",INK,10,"middle",400),"O vago é uma via de mão dupla, com mais tráfego subindo."),
  h:`<p><b>O artigo:</b> Berthoud e Neuhuber (Autonomic Neuroscience, 2000) revisaram a anatomia do vago aferente, o que leva sinais do corpo ao cérebro. Ele sente esticamento, química, temperatura e até sinais do sistema imune no esôfago, pulmões, coração e intestino, e chega ao núcleo do trato solitário, que conversa com amígdala e hipotálamo.</p>
  <p><b>O número que circula:</b> “80% das fibras do vago são aferentes”. No artigo, a conta é do <b>rato</b>: no tronco abaixo do diafragma há cerca de 11 mil fibras, 8 mil aferentes (uns 73%). A ideia geral, de que a maioria sobe, é aceita, mas o número exato para humanos não vem desse artigo.</p>
  <div class="co-pr"><b>Na prática:</b> isso explica por que sinais do corpo (respiração, estômago, coração) pesam tanto no estado emocional. A respiração lenta, com expiração longa, é a forma mais estudada de usar essa via a seu favor (Zaccaro et al., 2018).</div>`,
  pr:"Três vezes por dia, faça 6 respirações com expiração mais longa que a inspiração (4 e 6).",
  f:"Berthoud & Neuhuber, Auton Neurosci 2000;85:1-17; Zaccaro et al., Front Hum Neurosci 2018."},
 {id:"poli",t:"Teoria polivagal: por que é contestada",ev:"contestada",
  fig:PAINEL(`<rect x="40" y="26" width="110" height="28" rx="6" fill="#cfe0c3" stroke="${INK}"/>${T(95,45,"vago ventral",INK,10)}<rect x="40" y="62" width="110" height="28" rx="6" fill="#f0d2a8" stroke="${INK}"/>${T(95,81,"simpático",INK,10)}<rect x="40" y="98" width="110" height="28" rx="6" fill="#c9d2e6" stroke="${INK}"/>${T(95,117,"vago dorsal",INK,10)}<line x1="30" y1="20" x2="160" y2="132" stroke="#a83a2a" stroke-width="4"/>`+T(238,62,"escada de 3 degraus:",INK,11,"middle",400)+T(238,80,"premissas sem",RUST,12)+T(238,96,"apoio dos dados",RUST,12),"A “escada” polivagal é popular na clínica, mas a fisiologia não confirma suas premissas."),
  h:`<p><b>A teoria:</b> Stephen Porges (1995) propôs que o vago tem dois ramos com funções evolutivas diferentes: o ventral, ligado à conexão social e à calma, e o dorsal, ligado ao “congelamento” e à dissociação. Virou uma escada de três estados muito usada em psicoterapia corporal e em trauma.</p>
  <p><b>A crítica:</b> Grossman (Biological Psychology, 2023) e depois um grupo de 39 pesquisadores do sistema nervoso autônomo (Clinical Neuropsychiatry, 2026) concluíram que as cinco premissas centrais não se sustentam. Por exemplo: não há evidência de que o vago dorsal cause a queda brusca da frequência cardíaca no congelamento em humanos, e a variabilidade respiratória da frequência cardíaca não mede diretamente o “vago ventral”.</p>
  <div class="co-pr"><b>O que sobra:</b> a observação clínica de que segurança e conexão acalmam é válida, e existe evidência para isso por outros caminhos (apoio social, regulação pela respiração). O que não se sustenta é a explicação anatômica e evolutiva. Use a linguagem com cuidado.</div>`,
  pr:"Quando ouvir “ative seu vago ventral”, traduza para o que tem evidência: respiração lenta, contato social seguro, movimento.",
  f:"Porges, Psychophysiology 1995; Grossman & Taylor, Biol Psychol 2007; Grossman, Biol Psychol 2023 (PMID 37230290); Grossman et al., Clinical Neuropsychiatry 2026."},
 {id:"reich",t:"Reich e as sete couraças",ev:"sem",
  fig:PAINEL(`<g transform="translate(20,8) scale(.36)">${silhueta({})}</g>`+[["ocular",22],["oral",31],["cervical",41],["torácico",56],["diafragmático",69],["abdominal",81],["pélvico",94]].map(([n,y],i)=>`<line x1="40" y1="${y}" x2="170" y2="${y}" stroke="${RUST}" stroke-width="2" stroke-dasharray="4 3"/>${T(176,y+4,(i+1)+". "+n,INK,10,"start",400)}`).join("")+T(270,140,"teoria clínica",RUST,10),"Os sete segmentos descritos por Reich, do olho à pelve."),
  h:`<p><b>Quem foi:</b> Wilhelm Reich (1897–1957), psicanalista aluno de Freud. Em <i>Análise do caráter</i> (1933) propôs que as defesas psíquicas têm um lado muscular: a <b>couraça</b>, um padrão crônico de tensão que “segura” emoções.</p>
  <p><b>Os sete segmentos:</b> ocular, oral (boca e mandíbula), cervical, torácico, diafragmático, abdominal e pélvico. A terapia trabalharia de cima para baixo, soltando cada anel com respiração, expressão e toque. É daí que vêm as “7 couraças” do Corpo Terapeuta.</p>
  <p><b>Depois:</b> Reich seguiu para a teoria do “orgone”, que foi rejeitada pela ciência, e teve problemas com a FDA nos EUA. Seus alunos, como Lowen, levaram a parte corporal adiante.</p>
  <div class="co-pr"><b>O que a ciência diz:</b> nenhum estudo testou a ideia de que cada segmento guarda emoções específicas. O que existe é evidência geral de que estresse e ansiedade aumentam a tensão muscular (por exemplo, na mandíbula e nos ombros), e de que técnicas de relaxamento reduzem ansiedade. A couraça é uma metáfora clínica útil para alguns pacientes, não um achado.</div>`,
  pr:"Leia o capítulo de caráter no livro que você tem e anote uma ideia que conversa com a TCC (por exemplo, comportamento de segurança).",
  f:"Reich, Análise do caráter (1933; ed. ampliada 1949); Young, Body Psychotherapy (revisão histórica), 2012."},
 {id:"lowen",t:"Lowen e a bioenergética: o grounding",ev:"fraca",
  fig:PAINEL(`${CHAO}${CAB(110,30)}${OSSO("110,42","110,90")}${OSSO("110,90","100,116","106,140")}${OSSO("110,90","122,116","118,140")}${OSSO("110,54","96,80")}${OSSO("110,54","124,80")}`+AR(86,146,86,128,OK)+AR(134,146,134,128,OK)+T(230,50,"pés no chão,",INK,11,"middle",400)+T(230,66,"joelhos levemente",INK,11,"middle",400)+T(230,82,"dobrados, respirar",INK,11,"middle",400)+T(230,110,"“grounding”",RUST,12),"Posição básica de grounding: pés paralelos, joelhos soltos, peso nos pés."),
  h:`<p><b>Quem foi:</b> Alexander Lowen (1910–2008), aluno de Reich, criou a <b>análise bioenergética</b>. Livros: <i>Bioenergética</i> (1975), <i>A linguagem do corpo</i>, <i>O medo da vida</i> e <i>Exercícios de bioenergética</i> (com Leslie Lowen).</p>
  <p><b>A ideia central:</b> <b>grounding</b> (enraizamento): sentir os pés no chão e as pernas sustentando o corpo. Lowen juntou a isso a respiração e a expressão (dizer “não”, espernear, socar a almofada).</p>
  <p><b>O exercício básico, em palavras próprias:</b> de pé, pés paralelos na largura do quadril, joelhos levemente dobrados, peso na frente dos pés. Respire pela barriga. As pernas podem tremer de leve com o tempo, e isso é só cansaço muscular normal.</p>
  <div class="co-pr"><b>O que a ciência diz:</b> há estudos naturalísticos pequenos, sem grupo de comparação (por exemplo, Koemeda-Lutz et al., 2006, na Suíça), com melhora em pacientes de terapia corporal. Não há ensaios randomizados dos exercícios de Lowen isolados. Os exercícios de <b>expressão de raiva</b> (socar, espernear) vão contra o que a pesquisa mostra sobre catarse (ver lição 11). Já a parte de perceber os pés, as pernas e a respiração é segura e conversa com interocepção e atenção plena.</div>`,
  pr:"Antes de uma reunião difícil, fique 1 minuto na posição de grounding, respirando pela barriga.",
  f:"Lowen, Bioenergética (1975); Lowen & Lowen, Exercícios de bioenergética (1977); Koemeda-Lutz et al., Psychother Psychosom Med Psychol 2006."},
 {id:"bpt",t:"Psicoterapia corporal hoje: o que os estudos mostram",ev:"fraca",
  fig:PAINEL(`<line x1="40" y1="130" x2="290" y2="130" stroke="${INK}" stroke-width="2"/><rect x="60" y="70" width="50" height="60" fill="#6f8a2f"/>${T(85,64,"médio",INK,10)}${T(85,146,"sofrimento",INK,10,"middle",400)}<rect x="140" y="100" width="50" height="30" fill="#b07a1f"/>${T(165,94,"pouco",INK,10)}${T(165,146,"enfrentamento",INK,10,"middle",400)}<rect x="220" y="124" width="50" height="6" fill="#8a6d5a"/>${T(245,118,"incerto",INK,10)}${T(245,146,"outros",INK,10,"middle",400)}`+T(160,28,"18 ensaios, estudos de qualidade baixa",RUST,11),"Resumo simplificado de Rosendahl et al. (2021)."),
  h:`<p><b>A meta-análise:</b> Rosendahl et al. (Frontiers in Psychiatry, 2021) juntaram 18 ensaios randomizados de psicoterapia corporal (várias escolas, incluindo bioenergética e abordagens reichianas).</p>
  <ul><li>Efeito de tamanho médio em sofrimento psíquico e sintomas, comparado a lista de espera ou tratamento usual.</li><li>Melhora na capacidade de enfrentamento. Outros desfechos sem dados suficientes.</li><li>Resultados muito diferentes entre estudos, amostras pequenas e diagnósticos misturados.</li></ul>
  <div class="co-pr"><b>Leitura clínica:</b> é evidência <b>fraca a moderada</b> de que o pacote ajuda, sem mostrar qual ingrediente funciona. A teoria (couraças, energia) não foi testada. Os próprios autores pedem estudos maiores e melhores.</div>`,
  pr:"Quando ler sobre um método corporal, pergunte: qual é o ingrediente ativo, e ele foi testado sozinho?",
  f:"Rosendahl et al., Front Psychiatry 2021;12:709798 (PMID 34566712)."},
 {id:"pmr",t:"Relaxamento muscular progressivo",ev:"forte",
  fig:PAINEL(`<polyline points="30,120 60,120 64,40 96,40 100,120 150,120 154,40 186,40 190,120 240,120 244,40 276,40 280,120 300,120" fill="none" stroke="${RUST}" stroke-width="3"/>`+T(80,32,"contrai 5 s",INK,10)+T(125,138,"solta 30 s",OK,10)+T(160,152,"o contraste ensina o corpo a reconhecer a tensão",INK,10,"middle",400),"Contrair e soltar: o contraste é o que treina."),
  h:`<p><b>Origem:</b> Edmund Jacobson (1938) criou o método. Bernstein e Borkovec (1973) fizeram a versão curta que a maioria dos estudos usa, com 16 grupos musculares. A do app tem 12.</p>
  <p><b>Como funciona:</b> contrair por uns 5 segundos e soltar por 20 a 30 segundos. O contraste ensina a notar a tensão cedo e soltá-la. Com prática, dá para relaxar sem contrair antes.</p>
  <div class="co-pr"><b>O que a ciência diz:</b> a meta-análise de Manzoni et al. (2008) encontrou efeito médio do treino de relaxamento na ansiedade. Para o sono, a diretriz da Academia Americana de Medicina do Sono (Edinger et al., 2021) recomenda a terapia de relaxamento para insônia (recomendação condicional), e ela faz parte da TCC-I. Na dor de ATM, relaxamento <b>sozinho</b> não bastou; junto com a TCC, teve bom resultado (Busse et al., BMJ 2023).</div>`,
  pr:"Faça a versão de dia 5 vezes nesta semana. Anote a tensão antes e depois (o app pede).",
  f:"Jacobson, Progressive Relaxation 1938; Bernstein & Borkovec 1973; Manzoni et al., BMC Psychiatry 2008; Edinger et al., J Clin Sleep Med 2021; Busse et al., BMJ 2023."},
 {id:"dtm",t:"Mandíbula: DTM e bruxismo",ev:"forte",
  fig:PAINEL(rosto({pts:[[132,100],[188,100],[122,78],[198,78]],txt:"diurno",txt2:"noturno"}),"Masseter e articulação: onde costuma doer."),
  h:`<p><b>Dois bruxismos:</b> o consenso internacional (Lobbezoo et al., 2018) separa o <b>bruxismo em vigília</b> (apertar ou encostar os dentes acordado) do <b>bruxismo do sono</b>. O de vigília tem relação mais clara com estresse e ansiedade, e é o que mais responde a perceber e corrigir o hábito.</p>
  <p><b>A diretriz:</b> Busse et al. (BMJ, 2023), com 153 estudos, recomendam para dor crônica de ATM: TCC com relaxamento, exercícios e alongamento da mandíbula, terapia manual (inclusive nos pontos sensíveis), exercício de postura e o cuidado básico (educação, exercícios em casa). Contra: placa de mordida isolada, laser e TENS.</p>
  <p><b>O vídeo do Victor:</b> a teoria dele (a boca “segura” o que não pode sair, como agressividade) é leitura psicodinâmica, sem teste. Os exercícios práticos, porém, combinam com a diretriz: massagem, alongamento e postura do pescoço.</p>
  <div class="co-pr"><b>Reversão de hábito:</b> várias vezes ao dia, perceba: dentes encostados? Volte à posição de descanso e note o que estava acontecendo (e-mail difícil, trânsito, foco). Isso transforma o aperto em sinal, e não em inimigo.</div>`,
  pr:"Ponha 3 lembretes no dia: “dentes separados?”. A cada um, volte à posição de descanso.",
  f:"Lobbezoo et al., J Oral Rehabil 2018; Busse et al., BMJ 2023;383:e076227. Vídeo: Victor Moreira, 2020 (CC BY)."},
 {id:"tp",t:"Pontos de gatilho: o que se sabe",ev:"contestada",
  fig:PAINEL(`<path d="M30 80 C80 60 240 60 290 80 C240 100 80 100 30 80Z" fill="#d99a8a" stroke="${INK}" stroke-width="2"/>${[66,70,74,78,82,86,90,94].map(y=>`<path d="M40 ${y} C100 ${y-6} 220 ${y-6} 280 ${y}" stroke="#b86e5e" stroke-width="1" fill="none"/>`).join("")}<circle cx="160" cy="80" r="12" fill="${RUST}" opacity=".8"/>`+T(160,40,"“nó” no músculo?",RUST,12)+T(160,130,"ponto sensível: existe · nó: não comprovado",INK,10,"middle",400),"O ponto dolorido existe; a explicação do “nó” é que é discutida."),
  h:`<p><b>A ideia clássica:</b> Travell e Simons descreveram pontos de gatilho miofasciais: pontos duros e doloridos numa faixa do músculo, que podem mandar dor para longe (o glúteo doendo na perna, o masseter doendo no ouvido).</p>
  <p><b>A crítica:</b> Quintner, Bove e Cohen (Rheumatology, 2015) mostraram que a explicação (um “nó” de contração com crise de energia local) nunca foi comprovada. Examinadores diferentes muitas vezes não concordam sobre onde está o ponto (Lucas et al., 2009). Hoje se entende melhor como <b>sensibilidade aumentada</b> do sistema nervoso naquela região.</p>
  <div class="co-pr"><b>Na prática:</b> o ponto dolorido é real, e pressioná-lo com calma costuma aliviar por um tempo. A diretriz de ATM recomenda terapia manual nesses pontos. Alívio duradouro vem junto com movimento, força, sono e menos estresse. Se a dor no quadril irradia pela perna, formiga, acorda você à noite ou passa de duas semanas, procure um fisioterapeuta.</div>`,
  pr:"Na rotina do quadril, conte de 0 a 10 a sensibilidade de um ponto antes e depois.",
  f:"Simons, Travell & Simons, Myofascial Pain and Dysfunction 1999; Quintner, Bove & Cohen, Rheumatology 2015;54(3):392 (PMID 25477053); Lucas et al., Clin J Pain 2009."},
 {id:"rolo",t:"Rolo e bola: o que esperar",ev:"moderada",
  fig:PAINEL(CHAOF.glut("direito"),"Bola no glúteo: pressão até 5 de 10."),
  h:`<p><b>A meta-análise:</b> Wiewelhove et al. (Frontiers in Physiology, 2019) juntaram 21 estudos de rolo de espuma.</p>
  <ul><li>Antes do exercício: ganho pequeno de flexibilidade e de velocidade curta, que dura pouco.</li><li>Depois do exercício: menos dor muscular percebida e um pequeno ganho na recuperação.</li><li>Não “solta a fáscia” no sentido mecânico: a força de uma bola não muda o tecido. O efeito parece vir do sistema nervoso (menos sensibilidade, mais tolerância ao alongamento).</li></ul>
  <div class="co-pr"><b>Na prática:</b> 30 a 60 segundos por região bastam. Mais força não é melhor. Use como ajuda, junto com fortalecimento: para quadril e glúteo, a ponte e o trabalho de força do app fazem a parte que dura.</div>`,
  pr:"Use a bola depois do longão de domingo: glúteos e lateral do quadril, 1 minuto cada.",
  f:"Wiewelhove et al., Front Physiol 2019;10:376 (PMID 31024339)."},
 {id:"catarse",t:"Extravasar raiva: mito da catarse",ev:"forte",
  fig:PAINEL(`<line x1="40" y1="130" x2="290" y2="130" stroke="${INK}" stroke-width="2"/><line x1="40" y1="130" x2="40" y2="30" stroke="${INK}" stroke-width="2"/><polyline points="50,100 120,80 180,60" fill="none" stroke="#a83a2a" stroke-width="3"/>${T(215,60,"socar, gritar",RUST,10)}<polyline points="50,100 120,112 180,120" fill="none" stroke="${OK}" stroke-width="3"/>${T(220,122,"respirar, relaxar",OK,10)}`+T(30,26,"raiva",INK,10,"start"),"Atividades que aceleram o corpo mantêm a raiva; as que desaceleram, reduzem."),
  h:`<p><b>A ideia:</b> a emoção “presa” precisa sair com força (gritar, socar a almofada). É comum em bioenergética e em parte da psicoterapia corporal.</p>
  <p><b>Os estudos:</b> Bushman (2002) mostrou que socar um saco pensando em quem provocou a raiva <b>aumentou</b> a raiva e a agressividade depois. A meta-análise de Kjærvik e Bushman (Clinical Psychology Review, 2024), com 154 estudos, achou que atividades que baixam a ativação (respiração lenta, relaxamento, meditação) reduzem a raiva, e que as que sobem a ativação não ajudam.</p>
  <div class="co-pr"><b>Por isso, no app:</b> as caretas com som do vídeo viraram “contrair e soltar”. Dar nome à emoção e perceber onde ela está no corpo tem apoio; descarregar com força, não.</div>`,
  pr:"Da próxima vez que sentir raiva, faça 2 minutos de respiração 4 e 6 antes de responder.",
  f:"Bushman, Pers Soc Psychol Bull 2002; Kjærvik & Bushman, Clin Psychol Rev 2024."}
];
/* o que fazer por região no check-in */
const SUG={cabeca:["pmrd","Testa e olhos costumam apertar com foco e preocupação. O relaxamento muscular solta essa região."],boca:["mand","Faça a sequência da mandíbula."],pescoco:["mand","O final da sequência da mandíbula alonga essa região. O relaxamento também ajuda."],peito:["pmrd","Peito apertado é o lugar mais comum da ansiedade. Respire 4 e 6 por 2 minutos e, se der, faça o relaxamento."],barriga:["pmrd","Respiração pela barriga e relaxamento muscular."],bracos:["pmrd","Braços carregados aparecem muito na raiva. Prefira o relaxamento a descarregar com força."],maos:["pmrd","Contrair e soltar as mãos é o primeiro passo do relaxamento."],pelve:["quad","Faça a rotina do quadril."],coxas:["quad","A rotina do quadril alonga a frente da coxa e o glúteo."],pernas:["quad","Pesadas ou sem força? Uma caminhada curta ou a rotina do quadril ajudam."]};
const SENS=["aperto","peso","calor","agitação","dor","vazio","formigamento"];

/* ================= CSS ================= */
const CSS=`.co{position:fixed;inset:0;z-index:10000;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);overflow-y:auto;-webkit-overflow-scrolling:touch}
.co>div{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.co h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}
.co h3{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;color:#6d5f50;margin:12px 0 0}
.co h4{font:700 15px var(--f-mono,monospace);margin:2px 0;color:var(--ink,#2a2320)}
.co p,.co li{font-size:14px;line-height:1.5;color:#4f4439}.co p{margin:0}
.co ul,.co ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
.co a{color:var(--rust,#b4552f)}
.co .co-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.co .co-card{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
.co .co-tabs{display:flex;gap:6px;overflow-x:auto;position:sticky;top:0;background:var(--paper,#efe6d6);padding:6px 0;z-index:2}
.co .co-tabs button{flex:0 0 auto;border:1px solid #c9bba4;background:transparent;border-radius:20px;padding:7px 12px;font:700 12px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.co .co-tabs button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.co .co-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer;width:100%}
.co .co-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:10px;font:700 12px var(--f-mono,monospace);cursor:pointer}
.co .co-row{display:flex;gap:8px}.co .co-row>*{flex:1}
.co .co-n{font-size:12px;color:#6d5f50}
.co .co-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px}
.co .co-pr{background:#f6efe1;border-left:3px solid var(--rust,#b4552f);padding:8px 10px;border-radius:8px;font-size:14px;line-height:1.5}
.co .co-selo{display:inline-block;font:700 10px var(--f-mono,monospace);color:#fff;border-radius:6px;padding:2px 6px;letter-spacing:.04em;vertical-align:middle}
.co .co-figw{margin:0;display:flex;flex-direction:column;gap:4px}.co .co-fig{width:100%;display:block;border-radius:12px}.co figcaption{font-size:12px;color:#6d5f50;line-height:1.35}
.co .co-bar{height:8px;border-radius:6px;background:#d6c8b0;overflow:hidden}.co .co-bar i{display:block;height:100%;background:var(--rust,#b4552f)}
.co .co-pt{display:flex;justify-content:space-between;gap:8px;align-items:center;border-bottom:1px solid #d6c8b0;padding:8px 0}
.co details{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:10px 12px}
.co summary{font:700 14px var(--f-mono,monospace);cursor:pointer}
.co details>div{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.co .co-chips{display:flex;flex-wrap:wrap;gap:6px}.co .co-chips button{border:1px solid #c9bba4;background:#f6efe1;border-radius:16px;padding:6px 10px;font:700 12px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}.co .co-chips button.on{background:var(--rust,#b4552f);color:#fff;border-color:var(--rust,#b4552f)}
.co .co-mapa{display:flex;gap:12px;align-items:flex-start}.co .co-mapa svg{width:46%;max-width:240px;flex:0 0 auto}.co .co-mapa>div{flex:1;display:flex;flex-direction:column;gap:8px}
.co .co-sl{display:flex;align-items:center;gap:8px}.co .co-sl input{flex:1}.co .co-sl b{font:700 18px var(--f-mono,monospace);min-width:24px;text-align:right}
.co .co-hist{display:flex;gap:4px;align-items:flex-end;height:60px}.co .co-hist div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:1px}.co .co-hist i{display:block;border-radius:3px 3px 0 0}
.co-run{position:fixed;inset:0;z-index:10001;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);display:flex;flex-direction:column;overflow-y:auto}
.co-run.noite{background:#141a24;color:#d8d2c4}.co-run.noite p,.co-run.noite .co-n{color:#b9b1a3}.co-run.noite .co-b{background:#d8d2c4;color:#141a24}.co-run.noite .co-b2{color:#d8d2c4;border-color:#d8d2c4}
.co-run *,.co *{box-sizing:border-box}
.co-run>div{max-width:620px;width:100%;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px;flex:1}
.co-run .co-fig{width:100%;border-radius:12px;display:block}.co-run figure{margin:0}.co-run figcaption{display:none}
.co-run h3{font:700 20px var(--f-display,Georgia,serif);margin:0}
.co-run .co-t{font:700 52px var(--f-mono,monospace);text-align:center;line-height:1}
.co-run .co-c{font:700 12px var(--f-mono,monospace);letter-spacing:.06em;color:#6d5f50}
.co-run p{font-size:16px;line-height:1.5;margin:0;color:#4f4439}
.co-run .co-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:14px;font:700 14px var(--f-mono,monospace);cursor:pointer}
.co-run .co-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer}
.co-run .co-row{display:flex;gap:8px}.co-run .co-row>*{flex:1}
.co-run .co-bar{height:6px;border-radius:6px;background:#d6c8b0;overflow:hidden}.co-run .co-bar i{display:block;height:100%;background:var(--rust,#b4552f);transition:width .4s}
.co-run .co-sl{display:flex;align-items:center;gap:8px}.co-run .co-sl input{flex:1}.co-run .co-sl b{font:700 22px var(--f-mono,monospace);min-width:28px;text-align:right}
@media (min-width:900px){.co>div{max-width:980px}.co .co-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.co .co-mapa svg{width:300px;max-width:300px}.co .co-fig{max-height:280px}
 .co-run>div{max-width:760px}.co-run .co-fig{max-height:380px;width:auto;margin:0 auto}.co-run .co-figbox{display:flex;justify-content:center}.co-run p{font-size:18px}}`;

/* ================= VOZ E SOM ================= */
let vz=null;function vozPT(){try{const v=speechSynthesis.getVoices();vz=v.find(x=>/pt[-_]BR/i.test(x.lang)&&/Luciana|Felipe|Premium|Enhanced|Aprimorad/i.test(x.name))||v.find(x=>/pt[-_]BR/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))||null}catch(e){}}
try{vozPT();speechSynthesis.addEventListener("voiceschanged",vozPT)}catch(e){}
function fala(t,rate){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="pt-BR";if(vz)u.voice=vz;u.rate=rate||1;u.pitch=.95;speechSynthesis.speak(u)}catch(e){}}
let ac=null;function bip(f=660,d=.15,v=.05){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}

/* ================= EXECUTAR UMA PRÁTICA ================= */
function rodar(pr,onFim){
 const o0=ld();const comVoz=o0.voz!==false;
 const m=document.createElement("div");m.className="co-run"+(pr.noite?" noite":"");document.body.appendChild(m);
 let wl=null;try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(w=>wl=w).catch(()=>{})}catch(e){}
 let antes=null;
 const slider=(rot,cb)=>{m.innerHTML=`<div><button class="co-b2" data-x style="align-self:flex-end">FECHAR ✕</button><h3>${esc(pr.n)}</h3><p>${rot}</p><div class="co-sl"><span class="co-n">0</span><input type="range" min="0" max="10" value="5" data-v><span class="co-n">10</span><b data-o>5</b></div><button class="co-b" data-ok>Continuar</button></div>`;
  const r=m.querySelector("[data-v]");r.oninput=()=>m.querySelector("[data-o]").textContent=r.value;
  m.querySelector("[data-ok]").onclick=()=>cb(+r.value);m.querySelector("[data-x]").onclick=sair};
 const sair=()=>{clearInterval(tk);try{speechSynthesis.cancel()}catch(e){}try{wl&&wl.release()}catch(e){}m.remove()};
 let i=0,rest=0,tk=null,pausado=false;const S=pr.steps,tot=S.reduce((a,x)=>a+x[1],0);
 const feito=()=>S.slice(0,i).reduce((a,x)=>a+x[1],0)+(S[i]?S[i][1]-rest:0);
 function tela(){
  const s=S[i];
  m.innerHTML=`<div><div class="co-top" style="display:flex;flex-direction:column;gap:8px"><div class="co-row" style="align-items:center"><span class="co-c">PASSO ${i+1} DE ${S.length}</span><button class="co-b2" data-x style="flex:0 0 auto;padding:6px 10px">✕</button></div><div class="co-bar"><i data-pg style="width:${Math.round(feito()/tot*100)}%"></i></div></div>
  <div class="co-figbox">${s[3]}</div><h3>${esc(s[0])}</h3><div class="co-t" data-t>${rest}</div><p>${esc(s[2])}</p>
  <div class="co-row"><button class="co-b2" data-ant>⏮</button><button class="co-b" data-pa>${pausado?"▶ Continuar":"⏸ Pausar"}</button><button class="co-b2" data-prx>⏭</button></div>
  <label class="co-n" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-voz ${ld().voz!==false?"checked":""}> Voz guiando</label></div>`;
  m.querySelector("[data-x]").onclick=sair;
  m.querySelector("[data-ant]").onclick=()=>{if(i>0){i--;inicia()}};
  m.querySelector("[data-prx]").onclick=()=>prox();
  m.querySelector("[data-pa]").onclick=()=>{pausado=!pausado;if(pausado)try{speechSynthesis.cancel()}catch(e){};m.querySelector("[data-pa]").textContent=pausado?"▶ Continuar":"⏸ Pausar"};
  m.querySelector("[data-voz]").onchange=e=>{const o=ld();o.voz=e.target.checked;sv(o);if(!o.voz)try{speechSynthesis.cancel()}catch(e){}};
 }
 function inicia(){const s=S[i];rest=s[1];tela();m.scrollTo(0,0);
  if(ld().voz!==false)fala((s[4]==="c"||s[4]==="r")?s[2]:s[0]+". "+s[2],pr.noite?.88:.98);
  if(s[4]==="c")bip(520,.2);if(s[4]==="r")bip(392,.35,.04)}
 function prox(){i++;if(i>=S.length)return fim();inicia()}
 function fim(){clearInterval(tk);bip(784,.4);if(ld().voz!==false)fala(pr.noite?"Pronto. Fique aqui o quanto quiser.":"Pronto. Como está agora?",.95);
  slider("De 0 a 10, quanta tensão você sente agora?",depois=>{const o=ld();o.log=o.log||[];o.log.push({id:pr.id,t:Date.now(),a:antes,d:depois});if(o.log.length>400)o.log=o.log.slice(-400);sv(o);
   const dif=antes-depois;m.innerHTML=`<div><h3>Feito: ${esc(pr.n)}</h3><p>Tensão: <b>${antes}</b> antes, <b>${depois}</b> depois${dif>0?` (${dif} a menos)`:""}.</p><p class="co-n">Fica salvo só neste aparelho. O histórico está em Praticar.</p><button class="co-b" data-ok>Fechar</button></div>`;
   m.querySelector("[data-ok]").onclick=()=>{sair();onFim&&onFim()}})}
 slider("Antes de começar: de 0 a 10, quanta tensão você sente agora?",v=>{antes=v;i=0;inicia();
  tk=setInterval(()=>{if(pausado)return;rest--;const t=m.querySelector("[data-t]");if(t)t.textContent=Math.max(rest,0);const pg=m.querySelector("[data-pg]");if(pg)pg.style.width=Math.round(feito()/tot*100)+"%";
   if(rest===3&&S[i][1]>10)bip(880,.08,.03);if(rest<=0)prox()},1000)});
}

/* ================= ABAS ================= */
function abaPraticar(el,irLic){
 const o=ld(),log=o.log||[];
 let h=`<div class="co-card"><p>Quatro práticas guiadas com voz e desenho. O app pergunta a tensão de 0 a 10 antes e depois, para você ver o que funciona.</p></div><div class="co-grid">`;
 PRAT.forEach(p=>{const l=log.filter(x=>x.id===p.id),ult=l.slice(-1)[0];
  const med=l.length?(l.reduce((a,x)=>a+(x.a-x.d),0)/l.length).toFixed(1):null;
  h+=`<div class="co-card">${p.fig}<h4>${esc(p.n)}</h4><p>${esc(p.d)}</p>${l.length?`<p class="co-n">Feita ${l.length}× · em média ${med} pontos a menos de tensão${ult?` · última em ${new Date(ult.t).toLocaleDateString("pt-BR")}`:""}</p>`:""}
  <button class="co-b" data-go="${p.id}">▶ Começar (${dur(p.steps)} min)</button><div class="co-row"><button class="co-b2" data-lic="${p.lic}">📖 O estudo</button><button class="co-b2" data-ver="${p.id}">Ver os passos</button></div>
  <div data-passos="${p.id}" hidden style="display:flex;flex-direction:column;gap:10px"></div>${p.cred?`<p class="co-f">${p.cred}</p>`:""}</div>`});
 h+=`</div>`;
 if(log.length){const dias=[];for(let k=13;k>=0;k--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-k);const dn=d.getTime(),df=dn+864e5;dias.push(log.filter(x=>x.t>=dn&&x.t<df))}
  h+=`<h3>ÚLTIMOS 14 DIAS</h3><div class="co-card"><div class="co-hist">${dias.map(d=>`<div title="${d.length}">${d.map(x=>`<i style="height:${Math.max(6,(x.a-x.d+2)*5)}px;background:${{mand:"#b4552f",quad:"#4f7a3a",pmrd:"#3d6f8e",pmrn:"#1f2633"}[x.id]||"#888"}"></i>`).join("")}</div>`).join("")}</div><p class="co-n">Cada bloco é uma prática; a altura é quanto a tensão caiu. Cores: mandíbula, quadril, relaxamento dia, noite.</p></div>`}
 h+=`<div class="co-card"><p class="co-n"><b>Quando procurar ajuda:</b> dor que passa de duas semanas, que irradia pela perna ou pelo rosto, formigamento, travamento da boca ou dor que acorda à noite. Para mandíbula: dentista de DTM e dor orofacial. Para quadril: fisioterapeuta.</p></div>`;
 el.innerHTML=h;
 el.onclick=e=>{const g=e.target.closest("[data-go]");if(g){const p=PRAT.find(x=>x.id===g.dataset.go);return rodar(p,()=>abaPraticar(el,irLic))}
  const l=e.target.closest("[data-lic]");if(l)return irLic(l.dataset.lic);
  const v=e.target.closest("[data-ver]");if(v){const box=el.querySelector(`[data-passos="${v.dataset.ver}"]`),p=PRAT.find(x=>x.id===v.dataset.ver);
   if(box.hidden){box.innerHTML=p.steps.filter(s=>s[4]!=="c").map((s,k)=>`<div style="display:flex;flex-direction:column;gap:4px;border-top:1px solid #d6c8b0;padding-top:8px">${s[3]}<b style="font:700 13px var(--f-mono,monospace)">${esc(s[0].replace(/^Soltar · /,"Contrair e soltar · "))} · ${s[4]==="r"?"5 s + "+s[1]+" s":s[1]+" s"}</b><p>${esc(s[2])}</p></div>`).join("");box.hidden=false;v.textContent="Esconder"}else{box.hidden=true;v.textContent="Ver os passos"}}};
}

function abaMapa(el,irPrat,irLic){
 const o=ld();let modo=o.mapaModo||"check",emo=o.emo||"ansiedade";
 const sel={};let sens=null,int=5;
 function desenha(){
  const chips=`<div class="co-chips"><button data-m="check" class="${modo==="check"?"on":""}">Check-in do corpo</button><button data-m="emo" class="${modo==="emo"?"on":""}">Mapas das emoções</button></div>`;
  if(modo==="emo"){
   el.innerHTML=chips+`<div class="co-card"><p>Escolha uma emoção e veja onde as pessoas costumam senti-la. Vermelho: mais ativo. Azul: menos ativo.</p><div class="co-chips">${Object.keys(EMO).map(k=>`<button data-e="${k}" class="${k===emo?"on":""}">${EMO[k].n}</button>`).join("")}</div>
   <div class="co-mapa"><svg viewBox="0 0 200 400" role="img" aria-label="Mapa de ${EMO[emo].n}">${silhueta(EMO[emo].v)}</svg><div><h4>${EMO[emo].n}</h4><p>${txtEmo(emo)}</p><p class="co-n">Desenho simplificado, inspirado nos mapas de Nummenmaa et al. (PNAS, 2014) e Volynets et al. (2019). Não é a figura original. Seu corpo pode ser diferente, e tudo bem.</p><button class="co-b2" data-lic="mapas">📖 O estudo</button></div></div></div>`;
  }else{
   const ks=Object.keys(sel);
   el.innerHTML=chips+`<div class="co-card"><p><b>1.</b> Feche os olhos por 30 segundos e percorra o corpo. <b>2.</b> Toque no desenho onde você sente algo agora (pode ser mais de um lugar).</p>
   <div class="co-mapa"><svg viewBox="0 0 200 400" role="img" aria-label="Toque onde sente">${REGK.map(k=>`<g data-reg="${k}" fill="${sel[k]?RUST:"#e6dccb"}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" style="cursor:pointer">${REG[k].d}</g>`).join("")}</svg>
   <div>${ks.length?`<p><b>Você marcou:</b> ${ks.map(k=>REG[k].n.toLowerCase()).join(", ")}.</p>`:`<p class="co-n">Nada marcado ainda.</p>`}
   <p><b>3.</b> Como é a sensação?</p><div class="co-chips">${SENS.map(s=>`<button data-s="${s}" class="${s===sens?"on":""}">${s}</button>`).join("")}</div>
   <p><b>4.</b> Intensidade</p><div class="co-sl"><input type="range" min="0" max="10" value="${int}" data-i><b data-io>${int}</b></div>
   <button class="co-b" data-salva ${ks.length?"":"disabled style=\"opacity:.5\""}>Salvar e ver o que fazer</button></div></div></div><div data-res></div>${histCheck()}`;
   const r=el.querySelector("[data-i]");r.oninput=()=>{int=+r.value;el.querySelector("[data-io]").textContent=int};
  }
 }
 function histCheck(){const c=(ld().check||[]).slice(-7).reverse();if(!c.length)return"";
  return`<h3>SEUS ÚLTIMOS CHECK-INS</h3><div class="co-card">${c.map(x=>`<div class="co-pt"><span>${new Date(x.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})} · ${x.r.map(k=>REG[k].n.toLowerCase()).join(", ")}${x.s?" · "+esc(x.s):""}</span><b>${x.i}</b></div>`).join("")}<p class="co-n">Onde aparece mais vezes é onde vale praticar. Fica só neste aparelho.</p></div>`}
 desenha();
 el.onclick=e=>{const mm=e.target.closest("[data-m]");if(mm){modo=mm.dataset.m;const o=ld();o.mapaModo=modo;sv(o);return desenha()}
  const ee=e.target.closest("[data-e]");if(ee){emo=ee.dataset.e;const o=ld();o.emo=emo;sv(o);return desenha()}
  const li=e.target.closest("[data-lic]");if(li)return irLic(li.dataset.lic);
  const g=e.target.closest("[data-reg]");if(g&&modo==="check"){const k=g.dataset.reg;if(sel[k])delete sel[k];else sel[k]=1;return desenha()}
  if(g&&modo==="emo")return;
  const s=e.target.closest("[data-s]");if(s){sens=sens===s.dataset.s?null:s.dataset.s;return desenha()}
  if(e.target.closest("[data-salva]")){const ks=Object.keys(sel);if(!ks.length)return;const o=ld();o.check=o.check||[];o.check.push({t:Date.now(),r:ks,s:sens,i:int});if(o.check.length>400)o.check=o.check.slice(-400);sv(o);
   const ids=[...new Set(ks.map(k=>SUG[k][0]))];
   desenha();const res=el.querySelector("[data-res]");
   res.innerHTML=`<div class="co-card"><h4>O que fazer agora</h4>${ks.map(k=>`<p>• <b>${REG[k].n}:</b> ${SUG[k][1]}</p>`).join("")}${sens==="dor"&&int>=7?`<p class="co-n"><b>Dor forte:</b> se for nova, irradiar ou vier com formigamento, procure avaliação antes de massagear.</p>`:""}${ids.map(id=>{const p=PRAT.find(x=>x.id===id);return`<button class="co-b" data-go="${id}">▶ ${esc(p.n)}</button>`}).join("")}<p class="co-n">Nomear onde e como a emoção aparece já ajuda a regular (ver o estudo de interocepção).</p></div>`;
   for(const k in sel)delete sel[k];res.scrollIntoView({behavior:"smooth"});return}
  const go=e.target.closest("[data-go]");if(go){const p=PRAT.find(x=>x.id===go.dataset.go);return rodar(p,()=>{})}
 };
}
function txtEmo(k){return{
 raiva:"Calor e energia na cabeça, no peito, nos braços e nas mãos: o corpo se prepara para agir. É também quando a mandíbula trava.",
 medo:"O peito dispara e a cabeça fica alerta. As pernas podem ficar sem força.",
 ansiedade:"Aperto no peito, nó na garganta e frio na barriga. Parecido com o medo, mas sem perigo à frente.",
 tristeza:"Peito pesado e braços e pernas sem força: o corpo desacelera.",
 nojo:"Garganta e estômago: o corpo quer pôr para fora.",
 vergonha:"O rosto esquenta. O resto do corpo tende a se encolher.",
 surpresa:"Cabeça e peito se acendem por um instante.",
 felicidade:"Corpo inteiro com energia, inclusive braços e pernas.",
 amor:"Cabeça, peito e barriga aquecidos.",
 orgulho:"Cabeça e peito cheios: o corpo se abre e cresce.",
 depressao:"Braços e pernas apagados, quase sem sensação. No estudo original se chamava “depressão” (o estado, não o diagnóstico)."}[k]||""}

function abaEstudo(el,abrirId){
 const o=ld(),d=o.est||{},n=LIC.length;let at=0;while(at<n&&d[LIC[at].id])at++;
 if(abrirId){const k=LIC.findIndex(x=>x.id===abrirId);if(k>=0)return licao(el,k)}
 let h=`<div class="co-card"><p><b>SEU CAMINHO · LIÇÃO ${Math.min(at+1,n)} DE ${n}</b></p><div class="co-bar"><i style="width:${Math.round(at/n*100)}%"></i></div><p class="co-n">Do corpo que sente ao que a ciência confirma ou não. Cada lição tem um selo de evidência e uma prática para a semana. A próxima abre quando você marca que leu e praticou.</p>
 <p class="co-n">Selos: ${Object.keys(SELO).map(selo).join(" ")}</p></div>`;
 h+=LIC.map((l,i)=>`<div class="co-pt"><span style="${i>at?"opacity:.45":""}">${d[l.id]?"✓":i===at?"→":"🔒"} ${i+1}. ${esc(l.t)} ${selo(l.ev)}</span>${i<=at||d[l.id]?`<button class="co-b2" data-l="${i}">${d[l.id]?"Rever":"Abrir"}</button>`:""}</div>`).join("");
 el.innerHTML=`<div class="co-card" style="gap:0">${h}</div>`;
 el.onclick=e=>{const b=e.target.closest("[data-l]");if(b)licao(el,+b.dataset.l)};
}
function licao(el,i){
 const l=LIC[i],o=ld(),lido=(o.est||{})[l.id];
 el.innerHTML=`<button class="co-b2" data-volta>← Todas as lições</button><div class="co-card"><p class="co-n">LIÇÃO ${i+1} DE ${LIC.length}</p><h4 style="font-size:18px">${esc(l.t)}</h4><p>${selo(l.ev)}</p>${l.fig}${l.h}<div class="co-pr" style="border-color:#4f7a3a"><b>Prática da semana:</b> ${esc(l.pr)}</div><p class="co-f"><b style="font:700 10px var(--f-mono,monospace)">FONTES</b> ${esc(l.f)}</p>
 ${lido?`<p class="co-n">✓ Você marcou em ${new Date(lido).toLocaleDateString("pt-BR")}.</p>`:`<button class="co-b" data-ok>✓ Li e vou praticar</button>`}
 <div class="co-row">${i>0?`<button class="co-b2" data-l="${i-1}">← Anterior</button>`:"<span></span>"}${i<LIC.length-1&&(lido||(o.est||{})[LIC[i+1].id])?`<button class="co-b2" data-l="${i+1}">Próxima →</button>`:"<span></span>"}</div></div>`;
 el.closest(".co").scrollTo(0,0);
 el.onclick=e=>{if(e.target.closest("[data-volta]"))return abaEstudo(el);
  if(e.target.closest("[data-ok]")){const o=ld();o.est=o.est||{};o.est[l.id]=Date.now();sv(o);return i<LIC.length-1?licao(el,i+1):abaEstudo(el)}
  const b=e.target.closest("[data-l]");if(b)licao(el,+b.dataset.l)};
}

function abrir(aba,arg){
 if(!document.getElementById("co-css")){const s=document.createElement("style");s.id="co-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="co";
 m.innerHTML=`<div><button class="co-x" data-x>FECHAR ✕</button><h2>Corpo</h2><p>Mandíbula, quadril e pontos de tensão, relaxamento muscular e o estudo do que a ciência diz sobre o corpo e as emoções. Tudo abre sem internet.</p>
 <div class="co-tabs"><button data-a="praticar">Praticar</button><button data-a="mapa">Mapa do corpo</button><button data-a="estudo">Estudo</button></div><div data-c style="display:flex;flex-direction:column;gap:12px"></div></div>`;
 document.body.appendChild(m);
 const c=m.querySelector("[data-c]");
 const vai=(a,x)=>{m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a===a));c.onclick=null;
  if(a==="praticar")abaPraticar(c,id=>vai("estudo",id));else if(a==="mapa")abaMapa(c,()=>vai("praticar"),id=>vai("estudo",id));else abaEstudo(c,x);
  const o=ld();o.aba=a;sv(o);m.scrollTo(0,0)};
 m.querySelector(".co-tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(b)vai(b.dataset.a)};
 m.querySelector("[data-x]").onclick=()=>{try{speechSynthesis.cancel()}catch(e){}m.remove()};
 vai(aba||ld().aba||"praticar",arg);
}
window.corpoAbrir=abrir;
document.addEventListener("click",e=>{if(e.target.closest("#atmCorpo"))abrir("praticar")});
window.corpoDados={PRAT,LIC,EMO,REG}; // para testes
})();
