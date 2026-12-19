/* Pausa do Johnny · motor de xadrez (regras completas + busca alfa-beta).
   Tabuleiro: 64 casas, índice = linha*8 + coluna, linha 0 = 8ª fileira (topo).
   Brancas maiúsculas (PNBRQK), pretas minúsculas. */
(function(root){
const FILES="abcdefgh";
const sqName=i=>FILES[i&7]+(8-(i>>3));
const sqIdx=n=>(8-+n[1])*8+FILES.indexOf(n[0]);
const isW=p=>p&&p===p.toUpperCase();
const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
const N_OFF=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const K_OFF=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const B_DIR=[[-1,-1],[-1,1],[1,-1],[1,1]];
const R_DIR=[[-1,0],[1,0],[0,-1],[0,1]];

function start(){
 return fromFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
}
function fromFEN(f){
 const [pos,turn,cr,ep,hm,fm]=f.split(" ");const b=[];
 for(const ch of pos.replace(/\//g,"")){if(/\d/.test(ch))for(let i=0;i<+ch;i++)b.push(null);else b.push(ch)}
 return {b,w:turn==="w",cr:{K:cr.includes("K"),Q:cr.includes("Q"),k:cr.includes("k"),q:cr.includes("q")},ep:ep==="-"?-1:sqIdx(ep),hm:+hm||0,fm:+fm||1};
}
function toFEN(s){
 let o="";for(let r=0;r<8;r++){let e=0;for(let f=0;f<8;f++){const p=s.b[r*8+f];if(!p)e++;else{if(e)o+=e;e=0;o+=p}}if(e)o+=e;if(r<7)o+="/"}
 let c=(s.cr.K?"K":"")+(s.cr.Q?"Q":"")+(s.cr.k?"k":"")+(s.cr.q?"q":"");
 return o+" "+(s.w?"w":"b")+" "+(c||"-")+" "+(s.ep<0?"-":sqName(s.ep))+" "+s.hm+" "+s.fm;
}
const on=(r,f)=>r>=0&&r<8&&f>=0&&f<8;

/* a casa sq é atacada pelo lado byW? */
function attacked(b,sq,byW){
 const r=sq>>3,f=sq&7;
 const own=p=>p&&isW(p)===byW;
 const pr=byW?r+1:r-1; // peão branco ataca para cima: está numa linha abaixo
 for(const df of[-1,1]){if(on(pr,f+df)){const p=b[pr*8+f+df];if(own(p)&&p.toLowerCase()==="p")return true}}
 for(const[dr,df]of N_OFF){if(on(r+dr,f+df)){const p=b[(r+dr)*8+f+df];if(own(p)&&p.toLowerCase()==="n")return true}}
 for(const[dr,df]of K_OFF){if(on(r+dr,f+df)){const p=b[(r+dr)*8+f+df];if(own(p)&&p.toLowerCase()==="k")return true}}
 for(const[dr,df]of B_DIR){let rr=r+dr,ff=f+df;while(on(rr,ff)){const p=b[rr*8+ff];if(p){if(own(p)&&"bq".includes(p.toLowerCase()))return true;break}rr+=dr;ff+=df}}
 for(const[dr,df]of R_DIR){let rr=r+dr,ff=f+df;while(on(rr,ff)){const p=b[rr*8+ff];if(p){if(own(p)&&"rq".includes(p.toLowerCase()))return true;break}rr+=dr;ff+=df}}
 return false;
}
/* lista de casas de onde o lado byW ataca sq (para explicar ameaças) */
function attackers(b,sq,byW){
 const out=[];const r=sq>>3,f=sq&7;const own=p=>p&&isW(p)===byW;
 const pr=byW?r+1:r-1;
 for(const df of[-1,1]){if(on(pr,f+df)){const i=pr*8+f+df,p=b[i];if(own(p)&&p.toLowerCase()==="p")out.push(i)}}
 for(const[dr,df]of N_OFF){if(on(r+dr,f+df)){const i=(r+dr)*8+f+df,p=b[i];if(own(p)&&p.toLowerCase()==="n")out.push(i)}}
 for(const[dr,df]of K_OFF){if(on(r+dr,f+df)){const i=(r+dr)*8+f+df,p=b[i];if(own(p)&&p.toLowerCase()==="k")out.push(i)}}
 for(const[dr,df]of B_DIR){let rr=r+dr,ff=f+df;while(on(rr,ff)){const i=rr*8+ff,p=b[i];if(p){if(own(p)&&"bq".includes(p.toLowerCase()))out.push(i);break}rr+=dr;ff+=df}}
 for(const[dr,df]of R_DIR){let rr=r+dr,ff=f+df;while(on(rr,ff)){const i=rr*8+ff,p=b[i];if(p){if(own(p)&&"rq".includes(p.toLowerCase()))out.push(i);break}rr+=dr;ff+=df}}
 return out;
}
const kingSq=(b,w)=>b.indexOf(w?"K":"k");
const inCheck=s=>attacked(s.b,kingSq(s.b,s.w),!s.w);

function pseudo(s,capsOnly){
 const b=s.b,w=s.w,mv=[];
 const add=(from,to,extra)=>{const m={from,to,piece:b[from],cap:b[to]||null};if(extra)Object.assign(m,extra);mv.push(m)};
 for(let i=0;i<64;i++){
  const p=b[i];if(!p||isW(p)!==w)continue;
  const t=p.toLowerCase(),r=i>>3,f=i&7;
  if(t==="p"){
   const dir=w?-1:1,last=w?0:7,home=w?6:1,r1=r+dir;
   const promo=(from,to,cap)=>{if(r1===last){for(const q of"qrbn")add(from,to,{promo:w?q.toUpperCase():q})}else add(from,to,cap)};
   if(!capsOnly&&on(r1,f)&&!b[r1*8+f]){promo(i,r1*8+f);if(r===home&&!b[(r+2*dir)*8+f])add(i,(r+2*dir)*8+f,{dbl:true})}
   else if(capsOnly&&r1===last&&on(r1,f)&&!b[r1*8+f])promo(i,r1*8+f);
   for(const df of[-1,1]){if(!on(r1,f+df))continue;const t2=r1*8+f+df,q=b[t2];
    if(q&&isW(q)!==w)promo(i,t2);else if(t2===s.ep)add(i,t2,{ep:true,cap:w?"p":"P"})}
  }else if(t==="n"||t==="k"){
   for(const[dr,df]of t==="n"?N_OFF:K_OFF){if(!on(r+dr,f+df))continue;const t2=(r+dr)*8+f+df,q=b[t2];if(q&&isW(q)===w)continue;if(capsOnly&&!q)continue;add(i,t2)}
   if(t==="k"&&!capsOnly){
    const row=w?7:0,K=w?"K":"k",R=w?"R":"r";
    if(i===row*8+4&&!attacked(b,i,!w)){
     if((w?s.cr.K:s.cr.k)&&b[row*8+7]===R&&!b[row*8+5]&&!b[row*8+6]&&!attacked(b,row*8+5,!w)&&!attacked(b,row*8+6,!w))add(i,row*8+6,{castle:"K"});
     if((w?s.cr.Q:s.cr.q)&&b[row*8]===R&&!b[row*8+1]&&!b[row*8+2]&&!b[row*8+3]&&!attacked(b,row*8+3,!w)&&!attacked(b,row*8+2,!w))add(i,row*8+2,{castle:"Q"});
    }
   }
  }else{
   const dirs=t==="b"?B_DIR:t==="r"?R_DIR:B_DIR.concat(R_DIR);
   for(const[dr,df]of dirs){let rr=r+dr,ff=f+df;while(on(rr,ff)){const t2=rr*8+ff,q=b[t2];if(q){if(isW(q)!==w)add(i,t2);break}if(!capsOnly)add(i,t2);rr+=dr;ff+=df}}
  }
 }
 return mv;
}
function make(s,m){
 const b=s.b.slice(),w=s.w;
 b[m.to]=m.promo||b[m.from];b[m.from]=null;
 if(m.ep)b[m.to+(w?8:-8)]=null;
 if(m.castle){const row=w?7:0;if(m.castle==="K"){b[row*8+5]=b[row*8+7];b[row*8+7]=null}else{b[row*8+3]=b[row*8];b[row*8]=null}}
 const cr={...s.cr};
 const p=m.piece;
 if(p==="K"){cr.K=cr.Q=false}if(p==="k"){cr.k=cr.q=false}
 for(const sq of[m.from,m.to]){if(sq===63)cr.K=false;if(sq===56)cr.Q=false;if(sq===7)cr.k=false;if(sq===0)cr.q=false}
 return {b,w:!w,cr,ep:m.dbl?(m.from+m.to)/2:-1,hm:(p.toLowerCase()==="p"||m.cap)?0:s.hm+1,fm:s.fm+(w?0:1)};
}
function legal(s,capsOnly){
 return pseudo(s,capsOnly).filter(m=>{const n=make(s,m);return !attacked(n.b,kingSq(n.b,s.w),!s.w)});
}
function perft(s,d){if(d===0)return 1;let n=0;for(const m of legal(s))n+=perft(make(s,m),d-1);return n}

function insufficient(b){
 const ps=b.filter(Boolean).map(p=>p.toLowerCase()).filter(p=>p!=="k");
 return ps.length===0||(ps.length===1&&"bn".includes(ps[0]));
}
/* estado do jogo: null | {end:"mate"|"afogado"|"material"|"50"} */
function status(s){
 const ms=legal(s);
 if(!ms.length)return inCheck(s)?{end:"mate",winnerW:!s.w}:{end:"afogado"};
 if(insufficient(s.b))return {end:"material"};
 if(s.hm>=100)return {end:"50"};
 return null;
}

/* ---------- avaliação (centésimos de peão, do ponto de vista das brancas) ---------- */
const PST={
 p:[0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
 n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
 b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
 r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
 q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
 k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
 ke:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]
};
function evaluate(s){
 let sc=0,mat=0;
 for(const p of s.b)if(p&&!"kK".includes(p))mat+=VAL[p.toLowerCase()];
 const endg=mat<2600;
 for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const t=p.toLowerCase(),w=isW(p);
  const tbl=t==="k"&&endg?PST.ke:PST[t];const idx=w?i:(7-(i>>3))*8+(i&7);
  const v=VAL[t]+tbl[idx];sc+=w?v:-v}
 return sc;
}
const MATE=100000;
function order(ms){
 return ms.map(m=>({m,k:(m.cap?10*VAL[m.cap.toLowerCase()]-VAL[m.piece.toLowerCase()]/10:0)+(m.promo?800:0)})).sort((a,b)=>b.k-a.k).map(x=>x.m);
}
let nodes=0,deadline=Infinity,aborted=false;
function quies(s,a,bt,qd){
 nodes++;
 const stand=(s.w?1:-1)*evaluate(s);
 if(stand>=bt)return bt;if(stand>a)a=stand;
 if(qd>6)return a;
 for(const m of order(legal(s,true))){
  const v=-quies(make(s,m),-bt,-a,qd+1);
  if(v>=bt)return bt;if(v>a)a=v;
 }
 return a;
}
function negamax(s,d,a,bt,ply,useQ){
 nodes++;
 if((nodes&1023)===0&&Date.now()>deadline){aborted=true;return 0}
 if(d===0)return useQ?quies(s,a,bt,0):(s.w?1:-1)*evaluate(s);
 const ms=legal(s);
 if(!ms.length)return inCheck(s)?-MATE+ply:0;
 if(s.hm>=100||insufficient(s.b))return 0;
 for(const m of order(ms)){
  const v=-negamax(make(s,m),d-1,-bt,-a,ply+1,useQ);
  if(aborted)return 0;
  if(v>=bt)return bt;if(v>a)a=v;
 }
 return a;
}
/* nota de cada lance legal (do ponto de vista de quem joga) */
function scoreMoves(s,d,useQ,timeMs){
 deadline=timeMs?Date.now()+timeMs:Infinity;aborted=false;nodes=0;
 const out=[];
 for(const m of order(legal(s))){
  const v=-negamax(make(s,m),d-1,-MATE-1,MATE+1,1,useQ);
  if(aborted)return null;
  out.push({m,v});
 }
 out.sort((x,y)=>y.v-x.v);
 return out;
}
/* lance do computador conforme o nível */
const LEVELS=[
 {n:"Nível 1 · Primeiros passos",d:1,q:false,noise:160,desc:"Joga solto e erra bastante. Para aquecer."},
 {n:"Nível 2 · Aprendiz",d:2,q:true,noise:70,desc:"Já protege as peças, mas ainda deixa escapar coisas."},
 {n:"Nível 3 · Clube",d:2,q:true,noise:20,desc:"Pune peça solta. Pede atenção a cada lance."},
 {n:"Nível 4 · Forte",d:3,q:true,noise:0,desc:"Enxerga combinações curtas."},
 {n:"Nível 5 · Desafio",d:4,q:true,noise:0,desc:"Pensa mais fundo. Pode demorar uns segundos."}
];
function bestMove(s,lvl){
 const L=LEVELS[lvl];let res=null;
 if(L.d>=4){
  res=scoreMoves(s,3,true);
  const deeper=scoreMoves(s,4,true,3000);if(deeper)res=deeper;
 }else res=scoreMoves(s,L.d,L.q);
 if(!res||!res.length)return null;
 if(L.noise){
  const scored=res.map(x=>({m:x.m,v:x.v+(Math.random()*2-1)*L.noise}));
  scored.sort((a,b)=>b.v-a.v);
  if(Math.abs(res[0].v)>MATE-100&&res[0].v>0)return res[0].m; // nunca perde um mate
  return scored[0].m;
 }
 return res[0].m;
}

/* ---------- notação em português: R rei, D dama, T torre, B bispo, C cavalo ---------- */
const PT_LET={k:"R",q:"D",r:"T",b:"B",n:"C",p:""};
const PT_NOME={k:"rei",q:"dama",r:"torre",b:"bispo",n:"cavalo",p:"peão"};
function san(s,m){
 if(m.castle)return (m.castle==="K"?"O-O":"O-O-O")+suffix(s,m);
 const t=m.piece.toLowerCase();let o=PT_LET[t];
 if(t!=="p"){
  const others=legal(s).filter(x=>x.to===m.to&&x.piece===m.piece&&x.from!==m.from);
  if(others.length){if(others.every(x=>(x.from&7)!==(m.from&7)))o+=FILES[m.from&7];else if(others.every(x=>(x.from>>3)!==(m.from>>3)))o+=8-(m.from>>3);else o+=sqName(m.from)}
 }
 if(m.cap){if(t==="p")o+=FILES[m.from&7];o+="x"}
 o+=sqName(m.to);
 if(m.promo)o+="="+PT_LET[m.promo.toLowerCase()];
 return o+suffix(s,m);
}
function suffix(s,m){const n=make(s,m);if(!inCheck(n))return "";return legal(n).length?"+":"#"}

root.Chess={start,fromFEN,toFEN,legal,make,status,inCheck,attacked,attackers,evaluate,scoreMoves,bestMove,perft,san,sqName,sqIdx,isW,VAL,LEVELS,PT_NOME,MATE};
})(typeof window!=="undefined"?window:globalThis);
