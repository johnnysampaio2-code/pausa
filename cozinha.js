/* Cozinha — Pausa do Johnny.
   Da estação (o que está no auge no mês), Sem ideia (3 perguntas e um sorteio),
   Tenho isso aqui (marca o que tem e vê o que dá pra fazer), Ciência (por que funciona).
   Tudo abre sem internet. Só o "Pensar junto" (conversa com IA) precisa da versão online.
   Receitas e textos escritos para o app, com palavras próprias. Livros usados só como referência de técnica. */
(function(){
const LS="pz-coz";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>{try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

/* ---------- INGREDIENTES ----------
   chave: [nome, grupo]. Grupos: f fruta, l legume, v verdura/erva, p proteína, g grão/massa, d laticínio, o outros */
const ING={
abacate:["abacate","f"],abacaxi:["abacaxi","f"],acerola:["acerola","f"],banana:["banana","f"],caju:["caju","f"],caqui:["caqui","f"],kiwi:["kiwi","f"],goiaba:["goiaba","f"],jabuticaba:["jabuticaba","f"],laranja:["laranja","f"],limao:["limão","f"],mamao:["mamão","f"],manga:["manga","f"],maracuja:["maracujá","f"],maca:["maçã","f"],melancia:["melancia","f"],melao:["melão","f"],mexerica:["mexerica","f"],morango:["morango","f"],pera:["pera","f"],uva:["uva","f"],coco:["coco","f"],
abobora:["abóbora","l"],abobrinha:["abobrinha","l"],batata:["batata","l"],"batata-doce":["batata-doce","l"],berinjela:["berinjela","l"],beterraba:["beterraba","l"],cara:["cará","l"],cenoura:["cenoura","l"],chuchu:["chuchu","l"],ervilha:["ervilha","l"],inhame:["inhame","l"],jilo:["jiló","l"],mandioca:["mandioca","l"],mandioquinha:["mandioquinha","l"],pepino:["pepino","l"],pimentao:["pimentão","l"],quiabo:["quiabo","l"],tomate:["tomate","l"],vagem:["vagem","l"],milho:["milho verde","l"],cebola:["cebola","l"],alho:["alho","l"],gengibre:["gengibre","l"],cogumelo:["cogumelo","l"],
alface:["alface","v"],acelga:["acelga","v"],agriao:["agrião","v"],brocolis:["brócolis","v"],couve:["couve","v"],"couve-flor":["couve-flor","v"],espinafre:["espinafre","v"],repolho:["repolho","v"],rucula:["rúcula","v"],"cheiro-verde":["cheiro-verde","v"],coentro:["coentro","v"],manjericao:["manjericão","v"],hortela:["hortelã","v"],"alho-poro":["alho-poró","v"],
ovo:["ovo","p"],frango:["frango","p"],"carne-moida":["carne moída","p"],carne:["carne (bife/cubos)","p"],peixe:["peixe (filé)","p"],sardinha:["sardinha","p"],atum:["atum em lata","p"],feijao:["feijão","p"],lentilha:["lentilha","p"],"grao-de-bico":["grão-de-bico","p"],
arroz:["arroz","g"],macarrao:["macarrão","g"],pao:["pão","g"],aveia:["aveia","g"],tapioca:["goma de tapioca","g"],flocao:["flocão de milho","g"],"farinha-mandioca":["farinha de mandioca","g"],"farinha-trigo":["farinha de trigo","g"],pipoca:["milho de pipoca","g"],fuba:["fubá","g"],
queijo:["queijo","d"],iogurte:["iogurte natural","d"],leite:["leite","d"],manteiga:["manteiga","d"],
castanha:["castanha","o"],amendoim:["amendoim","o"],mel:["mel","o"],canela:["canela","o"],tahine:["tahine","o"],"molho-tomate":["tomate pelado/passata","o"],
sal:["sal","b"],azeite:["azeite","b"],oleo:["óleo","b"],pimenta:["pimenta-do-reino","b"],vinagre:["vinagre","b"],acucar:["açúcar","b"],louro:["louro","b"]
};
const BASICO=Object.keys(ING).filter(k=>ING[k][1]==="b").concat(["cebola","alho"]);
const GRUPOS=[["p","Proteínas"],["l","Legumes"],["v","Verduras e ervas"],["f","Frutas"],["g","Grãos e massas"],["d","Laticínios"],["o","Outros"]];

/* ---------- ÉPOCA (Sudeste) ----------
   Meses de preço favorável no entreposto de São Paulo, média 2023–2025 (Ceagesp, Seção de Economia, 2026).
   Preço baixo no atacado = muita oferta = época boa. Vale como referência para MG, SP, RJ e ES.
   chave: [meses, dica de preparo] */
const EPOCA={
abacate:[[2,3,4,5,6],"Maduro quando cede de leve ao apertar perto do cabo. Salgado com limão vira guacamole; doce com cacau vira creme."],
abacaxi:[[6,7,8,9,10,11],"Grelhado na frigideira bem quente fica caramelado. Tem uma enzima (bromelina) que amacia carne, mas talha leite e gelatina se estiver cru."],
acerola:[[1,2,3,12],"Bata com água e pouco açúcar e tome logo: a vitamina C se perde com o tempo e o calor."],
banana:[[1,2,4,5,6],"Casca com pintas pretas = mais doce, ótima para panqueca e bolo. Assada com canela vira sobremesa sem açúcar."],
caju:[[8,9,10],"O pseudofruto dá suco e cajuína. A castanha crua não se come: precisa ser torrada por quem sabe."],
caqui:[[4,5,6],"Espere ficar bem mole para tirar o travo (taninos). Come de colher, gelado."],
goiaba:[[1,2,3,4,5,6],"Uma das frutas com mais vitamina C. Vai bem em salada com queijo minas e folhas."],
jabuticaba:[[1,9,10,11],"Dura pouco depois de colhida. O que sobrar vira geleia com a casca, que dá a cor."],
kiwi:[[2,3,4,5,6,7],"Amacia carne como o abacaxi. Não misture cru com iogurte muito antes de comer: amarga."],
laranja:[[4,5,6,7,8],"As raspas da casca (sem a parte branca) perfumam bolo, molho e arroz."],
limao:[[1,5,6,8,9],"Role na pia apertando antes de cortar: solta mais suco. Raspas dão aroma sem acidez."],
mamao:[[1,5,6,9,10,11,12],"A semente moída tem gosto de pimenta-do-reino. Verde, dá doce ralado e refogado."],
manga:[[1,10,11,12],"No auge do verão. Vai em salada com pimenta e coentro, ou congelada em pedaços vira sorvete de liquidificador."],
maracuja:[[1,4,5,6,7,8],"A polpa com sementes dá molho agridoce para peixe e salada."],
maca:[[3,4,6,7],"Assada com canela no forno ou na air fryer. Com limão não escurece depois de cortada."],
melancia:[[1,6,7,9,10,11],"Com hortelã e limão vira suco sem açúcar. Com queijo e pimenta-do-reino vira salada."],
melao:[[1,2,10,11,12],"Cheire a base: perfumado = maduro. Vai bem com presunto cru ou hortelã."],
mexerica:[[4,5,6,7,8],"Fruta de inverno, fácil de levar na bolsa."],
morango:[[1,8,9,10],"Lave só na hora de comer, com o cabinho: guarda melhor."],
pera:[[1,6,11,12],"Cozida em fogo baixo com canela e cravo vira sobremesa."],
uva:[[7,8,9],"Congelada vira petisco gelado. Assada com frango dá molho agridoce."],
coco:[[7,8,9,10,11],"Coco fresco ralado na hora é outro sabor. A água é boa para hidratar depois do treino no calor."],
goma:[[],""],
abobora:[[6,7,8,9,11,12],"Cabotiá assada com casca fica doce (caramelização). Sopa, purê, quibebe e nhoque."],
abobrinha:[[2,9,10,11,12],"Fogo alto e pouco tempo: grelhada fica firme. Salgue só no fim para não soltar água."],
batata:[[8,9,10,11,12],"Cozinhe começando na água fria para cozinhar por igual. Para purê, asterix; para fritar, inglesa."],
"batata-doce":[[2,3,5,6,7,12],"Assada inteira no forno fica mais doce que cozida: o calor lento transforma amido em açúcar."],
berinjela:[[2,3,4,5,12],"Assada inteira direto no fogo vira babaganuche defumado. Em rodelas, pincele azeite e leve ao forno."],
beterraba:[[8,9,10,11],"Assada embrulhada no papel-alumínio concentra o doce. As folhas refogam como couve."],
cara:[[5,6,7,8,9,10],"Cozido e amassado engrossa caldo sem farinha."],
cenoura:[[1,2,3,4,5,6,7,8,9,10,11,12],"Tem o ano todo. Assada com cominho, ralada crua na salada ou no bolo."],
chuchu:[[5,6,7,8,11],"Refogado com alho e cheiro-verde, ou em cubos no ensopado: pega o gosto do caldo."],
ervilha:[[6,7,8,9,10],"Fresca cozinha em 3 a 5 minutos. Passou disso, fica farinhenta."],
gengibre:[[4,5,7,8,9],"Ralado congelado dura meses. Vai em sopa, chá, refogado e suco."],
inhame:[[4,5,6,7,8],"Cozido com casca e descascado depois, vira purê ou sopa cremosa."],
jilo:[[1,2,3,4,5,12],"Sal e um pouco de vinagre por 20 minutos tiram parte do amargor. Frito ou refogado."],
mandioca:[[3,4,5,6],"Cozinhe até rachar. Um pouco de água fria no meio do cozimento ajuda a amolecer por igual."],
mandioquinha:[[1,2,3,11,12],"Cozinha rápido (10 a 15 min). Creme de mandioquinha é o caldo mais fácil que existe."],
pepino:[[1,4,5,11,12],"Com sal por 10 min e escorrido, fica crocante em salada (osmose)."],
pimentao:[[1,5,12],"Tostado na chama até a casca queimar, descascado, fica doce e defumado."],
quiabo:[[1,2,3,12],"Para não babar: fogo alto, quiabo bem seco e sem tampa; limão ou vinagre ajudam."],
tomate:[[1,8,10,11,12],"Fora da geladeira fica mais saboroso. Maduro e barato, vira molho para congelar."],
vagem:[[1,2,9,11,12],"Escalde 3 min e jogue em água gelada: fica verde e crocante."],
milho:[[1,2,3,4,5],"Verão é época de pamonha, curau e milho cozido. Cozinhe sem sal na água, que endurece o grão."],
cebola:[[8,9,10,11,12],"Fogo baixo e paciência (20 a 30 min) = cebola caramelizada, doce."],
alho:[[1,2,3,10,11,12],"Picado e descansado 10 min antes de ir ao fogo forma mais alicina (aroma e compostos ativos)."],
alface:[[6,7,8,9,10,12],"Folhas verdes gostam de frio: no inverno ficam mais crocantes e baratas."],
acelga:[[6,7,8,9,10,12],"Talo e folha têm tempos diferentes: o talo vai primeiro."],
agriao:[[7,8,9,10,12],"Salada com laranja, ou sopa com batata."],
brocolis:[[6,7,8,9,10,11],"Vapor de 4 a 5 minutos: verde vivo. O talo descascado é tão bom quanto a flor."],
couve:[[8,9,10],"Cortada bem fina e refogada rápido no alho. Crua em tiras finas vai na salada."],
"couve-flor":[[7,8,9,10,11],"Assada em floretes com azeite fica dourada e doce. Ralada vira 'arroz' de couve-flor."],
espinafre:[[7,8,9,10],"Reduz muito no fogo: um maço vira um prato pequeno."],
repolho:[[7,8,9,10,11],"Barato e dura semanas na geladeira. Refogado, salada com limão ou chucrute."],
rucula:[[6,7,8,9],"Folha picante, vai crua no fim, sobre a massa ou a pizza."],
"cheiro-verde":[[7,8,9,10],"Salsa em época boa no inverno. Guarde em pote com papel-toalha."],
coentro:[[8,9,12],"Use também os talos, que têm mais aroma."],
hortela:[[1,8,9,10,11,12],"Suco, tabule, chá. Rasgue com a mão para não escurecer."],
manjericao:[[1,2,3,4],"Erva de verão. Vai no fim, fora do fogo, para não perder o aroma."],
"alho-poro":[[8,9,10,11,12],"Lave bem entre as camadas. Refogado devagar, fica doce."],
ovo:[[1,9,10,11,12],"Ovo tem o ano todo; estes meses costumam ter o melhor preço."],
sardinha:[[5,6,7,8,9],"Peixe barato e rico em ômega-3. Fresca, vai assada ou na frigideira."],
peixe:[[6,7,8,9,10,11],"Corvina, pescada e tainha estão no auge no inverno (Sudeste)."],
amendoim:[[4,8,9,10,11,12],"Torre no forno a 180 °C por 15 a 20 min, mexendo no meio."]
};
delete EPOCA.goma;

/* ---------- RECEITAS ----------
   [id, nome, refeição (c café, a almoço/jantar, l lanche), minutos, [precisa], [opcional], [passos], ciência] */
const R=[
["ovos-mexidos","Ovos mexidos cremosos","c",8,["ovo","manteiga"],["queijo","cheiro-verde"],["Bata 2 ou 3 ovos com uma pitada de sal só até misturar.","Derreta a manteiga em fogo baixo.","Junte os ovos e mexa devagar com espátula, puxando do fundo.","Tire do fogo ainda um pouco molhados: o calor da panela termina o ponto."],"ovo"],
["omelete","Omelete de legumes","c",12,["ovo"],["tomate","cebola","espinafre","queijo","abobrinha","cogumelo"],["Refogue rápido os legumes picados em um fio de azeite e tire da frigideira.","Bata 2 ovos com sal e pimenta.","Despeje na frigideira quente untada, espalhe e baixe o fogo.","Quando a borda firmar, ponha os legumes numa metade e dobre."],"ovo"],
["tapioca","Tapioca com ovo e queijo","c",10,["tapioca","ovo"],["queijo","tomate"],["Peneire a goma numa frigideira antiaderente fria, numa camada fina.","Leve ao fogo médio até os grãos grudarem (1 a 2 min).","Vire, recheie com ovo mexido e queijo e dobre."],"amido"],
["cuscuz","Cuscuz de milho com ovo","c",15,["flocao","ovo"],["manteiga","queijo","cebola"],["Hidrate o flocão com água e sal até parecer areia molhada. Descanse 10 min.","Ponha na cuscuzeira sem apertar e cozinhe no vapor por 10 min.","Sirva com manteiga e ovo frito ou mexido por cima."],"amido"],
["mingau","Mingau de aveia com banana","c",8,["aveia","leite","banana"],["canela","mel","castanha"],["Leve 1 xícara de leite e 4 colheres de aveia ao fogo, mexendo.","Quando engrossar (3 a 4 min), junte metade da banana amassada.","Sirva com o resto da banana em rodelas, canela e castanha."],"amido"],
["panqueca-banana","Panqueca de banana e aveia","c",12,["banana","ovo","aveia"],["canela","mel"],["Amasse 1 banana madura, junte 1 ovo e 2 colheres de aveia.","Pingue colheradas na frigideira untada em fogo médio-baixo.","Vire quando aparecerem bolhinhas. Mais 1 minuto do outro lado."],"maillard"],
["pao-ovo","Pão na chapa com ovo","c",8,["pao","ovo","manteiga"],["queijo","tomate"],["Passe manteiga no pão e doure na frigideira.","Frite o ovo no mesmo lugar, gema mole.","Monte com sal e pimenta."],"maillard"],
["iogurte-fruta","Iogurte com fruta da estação","c",4,["iogurte"],["aveia","mel","castanha","banana","manga","mamao","morango"],["No pote, ponha o iogurte natural.","Pique a fruta da estação por cima.","Aveia e castanha dão crocância."],""],
["crepioca","Crepioca","c",8,["ovo","tapioca"],["queijo","tomate","frango"],["Bata 1 ovo com 2 colheres de goma e sal.","Despeje na frigideira untada, fogo médio, e espalhe.","Vire, recheie e dobre."],"amido"],
["vitamina","Vitamina de banana com aveia","c",4,["banana","leite"],["aveia","mamao","canela","castanha"],["Bata tudo no liquidificador com 1 banana por copo.","Banana congelada deixa cremosa sem gelo."],""],
["ovo-cozido","Ovo cozido no ponto certo","c",12,["ovo"],[],["Ponha os ovos na água já fervendo, com cuidado.","6 min = gema mole; 8 min = cremosa; 10 min = firme.","Jogue em água gelada na hora: para o cozimento e descasca fácil."],"ovo"],
["mamao-bowl","Mamão com iogurte e castanha","c",4,["mamao","iogurte"],["castanha","aveia","mel"],["Corte meio mamão e tire as sementes.","Recheie com iogurte, castanha picada e aveia."],""],
["arroz","Arroz soltinho","a",25,["arroz"],["cebola","alho","louro"],["Refogue alho e cebola no óleo e junte o arroz cru. Mexa 1 a 2 min até os grãos ficarem opacos.","Junte água fervendo (quase 2 por 1) e sal.","Fogo baixo, tampa entreaberta, até secar (15 a 18 min).","Desligue, tampe e descanse 5 min antes de mexer."],"amido"],
["feijao","Feijão de panela de pressão","a",60,["feijao"],["cebola","alho","louro"],["Deixe de molho 8 a 12 h e descarte a água.","Cozinhe na pressão com água nova (3 dedos acima) e louro por 25 a 30 min depois de pegar pressão.","Refogue alho e cebola, junte uma concha de feijão, amasse e volte tudo para a panela. Ferva 10 min com sal."],"feijao"],
["lentilha","Lentilha refogada","a",30,["lentilha"],["cenoura","cebola","alho","louro","cheiro-verde"],["Não precisa de molho. Lave e cozinhe em água com louro por 15 a 20 min (firme, não desmanchando).","Refogue cebola, alho e cenoura em cubos.","Junte a lentilha escorrida, sal e um pouco da água do cozimento."],"feijao"],
["grao-abobora","Grão-de-bico ensopado com abóbora","a",40,["grao-de-bico","abobora"],["tomate","cebola","alho","gengibre","coentro"],["Use grão-de-bico cozido (de molho 12 h e 20 min na pressão) ou em lata.","Refogue cebola, alho e gengibre, junte tomate picado.","Junte abóbora em cubos e o grão-de-bico com um pouco de água. Tampe e cozinhe 15 min.","Termine com coentro."],"feijao"],
["frango-grelhado","Frango grelhado suculento","a",20,["frango"],["limao","alho"],["Abra o filé para ficar da mesma espessura. Tempere com sal 15 min antes (ou na véspera).","Seque bem com papel. Frigideira bem quente com fio de óleo.","Não mexa por 4 min. Vire e faça mais 3 a 4 min.","Descanse 5 min antes de cortar."],"descanso"],
["sobrecoxa-batata","Sobrecoxa assada com batata","a",55,["frango","batata"],["alho","limao","cebola"],["Tempere a sobrecoxa com sal, alho e limão.","Numa assadeira, batata em gomos com azeite e sal, frango por cima com a pele para cima.","Forno a 220 °C por 40 a 45 min, sem cobrir, até a pele dourar."],"maillard"],
["frango-quiabo","Frango com quiabo","a",50,["frango","quiabo"],["cebola","alho","tomate","cheiro-verde"],["Doure o frango em pedaços na panela, aos poucos.","Refogue cebola, alho e tomate no fundo da panela. Junte água e o frango, cozinhe 25 min.","À parte, refogue o quiabo em fogo alto, sem tampa, até parar de babar.","Junte o quiabo no fim e o cheiro-verde."],"maillard"],
["carne-moida","Carne moída com legumes","a",25,["carne-moida"],["cenoura","abobrinha","chuchu","tomate","cebola","alho"],["Aqueça bem a panela e doure a carne sem mexer muito, até pegar cor.","Junte cebola e alho, depois os legumes em cubos pequenos.","Tomate picado e um pouco de água. Cozinhe 10 min."],"maillard"],
["picadinho","Picadinho com cenoura e batata","a",60,["carne","batata","cenoura"],["cebola","alho","tomate","louro"],["Doure a carne em cubos em levas, sem amontoar.","Refogue cebola e alho, junte tomate, louro e água até cobrir.","Cozinhe tampado 30 min (ou 15 na pressão). Junte batata e cenoura e cozinhe até ficarem macias."],"maillard"],
["bife-acebolado","Bife acebolado","a",20,["carne","cebola"],["alho"],["Bife fino, seco no papel, sal na hora.","Frigideira muito quente, 1 a 2 min de cada lado. Reserve.","Na mesma frigideira, cebola em rodelas em fogo médio até dourar. Raspe o fundo com um pouco de água e volte o bife."],"maillard"],
["peixe-assado","Peixe assado com limão","a",25,["peixe","limao"],["tomate","cebola","batata","cheiro-verde"],["Tempere o filé com sal e limão (no máximo 15 min antes, senão o ácido 'cozinha' a carne).","Forre a assadeira com rodelas de tomate e cebola, peixe por cima, fio de azeite.","Forno a 200 °C por 15 a 20 min, até lascar com o garfo."],"proteina"],
["sardinha","Sardinha na frigideira","a",20,["sardinha"],["limao","farinha-trigo"],["Limpe a sardinha (ou compre limpa), tempere com sal e limão.","Passe de leve na farinha e bata o excesso.","Frigideira quente com óleo, 3 min de cada lado."],"maillard"],
["arroz-atum","Arroz de atum com legumes","a",20,["arroz","atum"],["ervilha","cenoura","tomate","cebola","cheiro-verde"],["Aproveite arroz pronto.","Refogue cebola e cenoura ralada, junte tomate e ervilha.","Misture o atum escorrido e o arroz até aquecer. Cheiro-verde no fim."],""],
["macarrao-alho","Macarrão alho e óleo com brócolis","a",20,["macarrao","alho","brocolis"],["pimenta","queijo"],["Cozinhe o macarrão em bastante água com sal. Nos últimos 3 min, junte o brócolis.","Em fogo baixo, aqueça azeite com alho fatiado até dourar de leve.","Escorra guardando 1 xícara da água. Misture tudo com um pouco da água até ficar brilhante."],"emulsao"],
["macarrao-tomate","Macarrão com molho de tomate fresco","a",30,["macarrao","tomate"],["alho","cebola","manjericao","queijo"],["Rale os tomates maduros (descarte a pele).","Doure alho no azeite, junte o tomate e sal. Cozinhe 15 min, até engrossar.","Misture o macarrão al dente com um pouco da água do cozimento. Manjericão fora do fogo."],"emulsao"],
["molho-tomate","Molho de tomate para congelar","a",50,["tomate"],["cebola","alho","louro","acucar"],["Época de tomate barato: 2 kg de tomate maduro picado.","Refogue cebola e alho, junte tomate, louro e sal.","Fogo baixo, tampa entreaberta, 40 min. Bata se quiser liso.","Congele em potes: dura 3 meses."],"acido"],
["macarrao-abobrinha","Macarrão com abobrinha e limão","a",20,["macarrao","abobrinha"],["limao","alho","queijo","hortela"],["Rale a abobrinha no ralo grosso.","Doure alho no azeite, junte a abobrinha em fogo alto por 2 min.","Misture o macarrão, raspas e suco de limão e queijo."],""],
["arroz-abobora","Arroz cremoso de abóbora","a",35,["arroz","abobora"],["cebola","queijo","manteiga","cheiro-verde"],["Refogue cebola, junte o arroz e mexa 1 min.","Junte a abóbora em cubos pequenos e água quente aos poucos, mexendo sempre, por 18 a 20 min.","A abóbora desmancha e deixa cremoso. Termine com manteiga e queijo fora do fogo."],"amido"],
["sopa-legumes","Sopa de legumes","a",35,["cenoura","batata"],["chuchu","abobrinha","couve","cebola","alho","macarrao","frango"],["Refogue cebola e alho.","Junte os legumes mais duros primeiro (batata, cenoura), água e sal.","Depois de 10 min, os macios (abobrinha, chuchu). Couve só no fim."],""],
["caldo-verde","Caldo verde","a",35,["batata","couve"],["cebola","alho"],["Cozinhe batatas com cebola e alho em água com sal até desmancharem.","Bata para ficar um creme.","Volte ao fogo e junte a couve cortada bem fina por 2 min. Fio de azeite."],"clorofila"],
["sopa-abobora","Sopa de abóbora com gengibre","a",30,["abobora"],["gengibre","cebola","alho","coco"],["Refogue cebola, alho e gengibre.","Junte a abóbora em cubos e água até cobrir. Cozinhe 20 min.","Bata e acerte o sal. Leite de coco deixa mais cremosa."],""],
["creme-mandioquinha","Creme de mandioquinha","a",25,["mandioquinha"],["cebola","alho","frango","cheiro-verde"],["Cozinhe a mandioquinha com cebola em água com sal por 12 a 15 min.","Bata com parte da água até ficar cremoso.","Frango desfiado e cheiro-verde por cima."],"amido"],
["pure","Purê de batata","a",30,["batata","leite","manteiga"],[],["Cozinhe as batatas com casca, começando na água fria com sal.","Descasque ainda quentes e amasse com garfo ou espremedor (liquidificador deixa grudento).","Junte manteiga e depois leite quente aos poucos."],"amido"],
["batata-doce","Batata-doce assada","a",50,["batata-doce"],["alho","canela"],["Lave, corte em palitos ou deixe inteira.","Azeite e sal. Forno a 200 °C: palitos 30 min, inteira 45 a 60 min.","Inteira fica mais doce: o calor lento dá tempo para a enzima transformar amido em açúcar."],"amido"],
["mandioca","Mandioca cozida na manteiga","a",40,["mandioca"],["manteiga","alho"],["Descasque, tire o fio do meio e corte em pedaços.","Cozinhe em água com sal até rachar (pressão: 15 min).","Escorra e passe na manteiga com alho dourado."],"amido"],
["legumes-assados","Legumes assados no forno","a",40,["abobora"],["cenoura","beterraba","cebola","berinjela","abobrinha","batata","pimentao","alho"],["Corte os legumes em pedaços parecidos.","Espalhe numa assadeira grande, sem amontoar, com azeite e sal.","Forno a 220 °C por 30 a 35 min, virando no meio."],"maillard"],
["abobrinha-grelhada","Abobrinha grelhada","a",10,["abobrinha"],["alho","limao","hortela"],["Corte em fatias no comprido.","Frigideira bem quente com fio de azeite, 2 min de cada lado.","Sal, limão e hortelã só no fim."],"osmose"],
["berinjela-assada","Berinjela assada","a",35,["berinjela"],["alho","tomate","queijo"],["Corte em rodelas ou ao meio, faça cortes em xadrez na polpa.","Pincele azeite, sal e alho.","Forno a 220 °C por 25 a 30 min, até ficar macia e dourada."],"maillard"],
["couve-refogada","Couve refogada","a",6,["couve","alho"],[],["Corte a couve bem fininha.","Doure o alho no óleo, junte a couve e o sal.","Mexa por 1 a 2 min, só até murchar. Passou disso, fica verde-oliva."],"clorofila"],
["farofa","Farofa de ovo e cenoura","a",15,["farinha-mandioca","ovo"],["cenoura","cebola","manteiga","cheiro-verde"],["Doure a cebola na manteiga, junte a cenoura ralada.","Mexa os ovos na panela até firmar.","Junte a farinha aos poucos, mexendo até tostar de leve."],"maillard"],
["salada-grao","Salada de grão-de-bico","a",15,["grao-de-bico","tomate"],["pepino","cebola","cheiro-verde","hortela","limao"],["Grão-de-bico cozido e frio.","Pique tomate, pepino e cebola.","Tempere com limão, azeite, sal e ervas. Fica melhor depois de 20 min."],"emulsao"],
["salada-folhas","Salada de folhas com vinagrete","a",10,["alface"],["tomate","cebola","pepino","rucula","agriao","limao","vinagre"],["Lave e seque bem as folhas (folha molhada não pega tempero).","Vinagrete: 1 parte de vinagre ou limão, 3 de azeite, sal. Bata com garfo.","Tempere só na hora de comer."],"emulsao"],
["tutu","Tutu de feijão","a",20,["feijao","farinha-mandioca"],["cebola","alho","couve","ovo"],["Bata o feijão pronto com o caldo.","Refogue cebola e alho, junte o feijão batido.","Junte a farinha aos poucos, mexendo, até engrossar. Sirva com couve e ovo."],"amido"],
["fritata","Fritata de forno","a",30,["ovo"],["batata","espinafre","cebola","queijo","abobrinha","tomate"],["Refogue os legumes numa frigideira que vá ao forno.","Bata 6 ovos com sal e queijo e despeje por cima.","Fogo baixo 5 min e depois forno a 180 °C por 10 a 12 min."],"ovo"],
["escondidinho","Escondidinho de carne moída","a",60,["mandioca","carne-moida"],["cebola","alho","tomate","queijo","manteiga"],["Cozinhe a mandioca e amasse com manteiga e um pouco da água.","Refogue a carne moída com cebola, alho e tomate.","Carne no fundo, purê por cima, queijo. Forno 220 °C por 15 min."],"maillard"],
["quibebe","Quibebe (purê de abóbora)","a",30,["abobora"],["cebola","alho","cheiro-verde"],["Refogue cebola e alho, junte a abóbora em cubos e um pouco de água.","Tampe e cozinhe até desmanchar (15 min).","Amasse com a colher e acerte o sal."],""],
["chuchu","Chuchu refogado","a",15,["chuchu"],["alho","cebola","tomate","cheiro-verde"],["Descasque (com fio de óleo nas mãos, a seiva não gruda) e corte em cubos.","Refogue alho e cebola, junte o chuchu e sal.","Tampe, fogo baixo, 8 a 10 min. Ele solta a própria água."],"osmose"],
["vagem","Vagem com alho","a",12,["vagem","alho"],[],["Ferva a vagem 3 min em água com sal.","Jogue em água gelada e escorra.","Doure alho no azeite e passe a vagem 1 min."],"clorofila"],
["brocolis","Brócolis no vapor com alho","a",10,["brocolis"],["alho","limao"],["Floretes e talo descascado em pedaços.","Vapor por 4 a 5 min: verde vivo e firme.","Azeite com alho dourado, sal e gotas de limão na hora de servir."],"clorofila"],
["ensopado-frango","Ensopado de frango com legumes","a",45,["frango"],["batata","cenoura","chuchu","tomate","cebola","alho","cheiro-verde"],["Doure o frango em pedaços aos poucos.","Refogue cebola, alho e tomate no fundo, raspando.","Volte o frango com água, cozinhe 15 min. Junte os legumes e mais 15 min."],"maillard"],
["pipoca","Pipoca de panela","l",8,["pipoca","oleo"],["manteiga"],["Panela com 2 colheres de óleo e 3 grãos. Quando estourarem, junte meia xícara de milho.","Tampe, fogo médio, balance a panela de vez em quando.","Desligue quando o estouro ficar espaçado (2 s). Sal no fim."],"pressao"],
["homus","Homus","l",10,["grao-de-bico"],["tahine","limao","alho"],["Bata grão-de-bico cozido (ainda morno) com limão, alho, tahine e sal.","Junte água gelada aos poucos até ficar bem liso.","Sirva com azeite e pão ou legumes crus."],"emulsao"],
["guacamole","Guacamole","l",10,["abacate"],["limao","tomate","cebola","coentro"],["Amasse o abacate com garfo, deixando pedaços.","Junte limão, sal, cebola e tomate picados, coentro.","O limão segura a cor por algumas horas."],"acido"],
["sanduiche","Sanduíche natural de frango","l",15,["pao","frango"],["cenoura","iogurte","alface","tomate"],["Frango cozido e desfiado.","Misture com iogurte, cenoura ralada e sal.","Monte no pão com folhas e tomate."],""],
["banana-assada","Banana assada com canela","l",15,["banana"],["canela","castanha","iogurte"],["Banana com casca, faça um corte no comprido.","Forno ou air fryer a 200 °C por 12 a 15 min.","Abra, canela e castanha. Fica doce sem açúcar."],"caramelo"],
["maca-assada","Maçã assada","l",30,["maca"],["canela","mel","aveia"],["Tire o miolo da maçã.","Recheie com aveia, canela e um fio de mel.","Forno a 180 °C por 25 min."],"caramelo"],
["torrada-abacate","Pão com abacate e ovo","l",10,["pao","abacate"],["ovo","limao","tomate"],["Toste o pão.","Amasse o abacate com limão e sal por cima.","Ovo cozido ou frito por cima."],""],
["salada-frutas","Salada de frutas da estação","l",10,["banana"],["manga","mamao","laranja","uva","morango","melao","abacaxi","iogurte"],["Pique as frutas da época (veja a aba Da estação).","Suco de laranja por cima segura a cor e dispensa açúcar.","Iogurte e aveia se quiser mais sustância."],"acido"],
["amendoim","Amendoim torrado","l",20,["amendoim"],["sal"],["Espalhe o amendoim cru numa assadeira.","Forno a 180 °C por 15 a 20 min, mexendo na metade.","Esfrie: fica crocante só depois de frio."],"maillard"],
["ovo-cuscuz-legume","Cuscuz de milho com legumes","a",25,["flocao"],["cenoura","tomate","cebola","milho","ovo","sardinha","cheiro-verde"],["Refogue cebola, tomate, cenoura ralada e milho.","Junte o flocão hidratado e misture.","Cozinhe no vapor 10 min. Ovo cozido ou sardinha por cima."],"amido"],
["bolinho-arroz","Bolinho de arroz assado","l",35,["arroz","ovo"],["queijo","cheiro-verde","cenoura","farinha-trigo"],["Misture arroz pronto com ovo, queijo e cheiro-verde.","Se estiver mole, um pouco de farinha.","Bolinhas na assadeira untada, forno a 200 °C por 20 a 25 min."],"amido"]
];

/* ---------- CIÊNCIA ---------- [id, título, html, fonte] */
const CI=[
["maillard","Por que dourar dá sabor (reação de Maillard)",`<ul><li>Acima de uns 140 °C, proteínas e açúcares da superfície do alimento reagem e formam centenas de compostos de aroma e cor marrom. É o gosto de pão tostado, carne selada, café.</li><li>Água atrapalha: enquanto tem água na superfície, ela não passa de 100 °C. Por isso <b>seque a carne</b> antes e <b>não amontoe</b> a panela (vira cozido, não dourado).</li><li>"Selar para segurar o suco" é mito: a crosta não impede a carne de perder água. Ela existe pelo sabor.</li></ul>`,"McGee, H. On Food and Cooking (2004); Wolke, R. O que Einstein disse a seu cozinheiro"],
["caramelo","Caramelização",`<ul><li>É o açúcar sozinho se quebrando com o calor (acima de uns 160 °C para o açúcar comum). Diferente do Maillard, não precisa de proteína.</li><li>Cebola, banana, abóbora e batata-doce têm açúcar próprio: assadas devagar ficam doces e douradas sem açúcar a mais.</li></ul>`,"McGee (2004)"],
["amido","O que acontece com o amido",`<ul><li>Arroz, batata, mandioca e tapioca têm grãos de amido. Com água e calor (uns 60 a 70 °C) eles incham e soltam moléculas que engrossam (gelatinização).</li><li>Refogar o arroz cru antes de pôr água cobre os grãos de gordura e deixa mais soltinho. Mexer o tempo todo faz o oposto: solta amido e fica cremoso (risoto).</li><li>Batata no liquidificador fica grudenta: as lâminas rompem as células e soltam amido demais.</li><li>Batata-doce assada devagar fica mais doce: uma enzima transforma parte do amido em maltose enquanto a temperatura sobe.</li><li>Arroz e batata que esfriam na geladeira formam <b>amido resistente</b>, que o intestino digere mais devagar (efeito pequeno na glicemia, evidência moderada).</li></ul>`,"McGee (2004); Sonia et al. 2015 (amido resistente)"],
["ovo","O ponto do ovo",`<ul><li>A clara começa a firmar por volta de 62 °C e a gema por volta de 65 a 70 °C. Por isso o fogo baixo dá ovo mexido cremoso: você controla o ponto.</li><li>Fogo alto expulsa a água das proteínas: o ovo fica borrachudo e solta líquido.</li><li>Anel verde na gema do ovo cozido é ferro + enxofre por cozimento demais. Não faz mal, mas é sinal de passar do ponto. A água gelada no fim evita.</li></ul>`,"McGee (2004)"],
["feijao","Feijão de molho e os gases",`<ul><li>Feijão e grão-de-bico têm açúcares (rafinose, estaquiose) que não digerimos: as bactérias do intestino fermentam e fazem gases.</li><li>O molho de 8 a 12 h com troca de água tira parte deles e encurta o cozimento. Reduz, não elimina.</li><li>Sal na água do molho amacia a casca (troca de íons), contrário ao mito de que endurece.</li><li>Lentilha não precisa de molho: é fina e cozinha rápido.</li></ul>`,"McGee (2004); Embrapa Arroz e Feijão"],
["clorofila","Por que a couve fica cinza",`<ul><li>O verde vem da clorofila. Calor longo e ácido trocam o magnésio dela por hidrogênio, e o verde vira oliva.</li><li>Cozimento curto, panela destampada (deixa os ácidos voláteis saírem) e limão só na hora de servir mantêm o verde.</li><li>Água gelada depois de escaldar para o cozimento na hora.</li></ul>`,"McGee (2004); Wolke, pigmentos vegetais"],
["emulsao","Emulsão: por que a água do macarrão ajuda",`<ul><li>Óleo e água não se misturam. Uma emulsão junta os dois em gotinhas com ajuda de um "emulsificante".</li><li>A água do macarrão tem amido solto, que segura o azeite: o molho fica brilhante e gruda na massa em vez de ficar oleoso.</li><li>No vinagrete, bater forte quebra o azeite em gotinhas; mostarda ou mel seguram a mistura por mais tempo.</li><li>No homus, o tahine e a água gelada fazem o mesmo papel: creme liso.</li></ul>`,"McGee (2004); Wolke, 'a compulsão da emulsão'"],
["descanso","Por que deixar a carne descansar",`<ul><li>Logo depois do fogo, o líquido está solto e quente no centro. Cortar na hora derrama mais caldo no prato.</li><li>5 minutos de descanso deixam a temperatura igualar e as fibras segurarem parte do líquido. O efeito é real, mas menor do que se diz.</li><li>Sal antes (15 min a 1 dia) ajuda mais: dissolve parte das proteínas e a carne retém mais água.</li></ul>`,"McGee (2004); Kenji López-Alt, The Food Lab (2015)"],
["proteina","Ácido 'cozinha' o peixe",`<ul><li>Limão e vinagre mudam a forma das proteínas, como o calor faz. É assim que o ceviche fica opaco sem fogo.</li><li>Peixe muito tempo no limão antes de assar fica farinhento. Tempere pouco antes.</li><li>Peixe está pronto por volta de 55 a 60 °C no centro: lasca com o garfo e fica opaco.</li></ul>`,"McGee (2004)"],
["osmose","Sal puxa água (osmose)",`<ul><li>Sal na superfície de legumes aguados (abobrinha, pepino, berinjela, chuchu) puxa a água de dentro das células.</li><li>Salgar antes e escorrer deixa o pepino crocante. Salgar a abobrinha no começo da grelha faz ela cozinhar na própria água: salgue no fim.</li></ul>`,"McGee (2004); Wolke, osmose"],
["acido","Limão segura a cor",`<ul><li>Abacate, maçã e banana escurecem porque uma enzima (polifenoloxidase) reage com o oxigênio.</li><li>O ácido do limão e da laranja freia essa enzima. Filme plástico encostado na superfície também, tirando o ar.</li><li>No molho de tomate, a acidez já é alta; uma pitada de açúcar só equilibra o sabor.</li></ul>`,"McGee (2004)"],
["pressao","Por que a pipoca estoura",`<ul><li>Dentro de cada grão tem um pouco de água presa numa casca dura. Aquecida, vira vapor e a pressão sobe até uns 9 atmosferas, a uns 180 °C.</li><li>A casca rompe e o amido, já cozido pelo vapor, se expande em espuma e seca na hora.</li><li>A panela de pressão usa a mesma física: a água ferve a uns 120 °C e tudo cozinha mais rápido.</li></ul>`,"Hoseney et al. 1983, Cereal Chemistry; McGee (2004)"],
["alho","Alho: esperar 10 minutos",`<ul><li>A alicina, que dá o cheiro forte, só se forma quando o alho é cortado ou amassado (enzima + oxigênio).</li><li>Esperar uns 10 minutos antes do fogo deixa formar mais, porque o calor desliga a enzima.</li><li>Alho queimado amarga: doure em fogo baixo e tire assim que ficar dourado-claro.</li></ul>`,"Song & Milner 2001, J Nutr"],
["faca","Corte e segurança",`<ul><li>Faca afiada é mais segura que faca cega: escorrega menos.</li><li>Mão de apoio em "garra", pontas dos dedos para dentro, nó dos dedos guiando a lâmina.</li><li>Tábua firme: um pano úmido embaixo impede de escorregar.</li><li>Carne crua e salada: tábuas diferentes, ou lave bem entre um e outro.</li></ul>`,"Anvisa, Cartilha de boas práticas; Guia Alimentar para a População Brasileira (MS, 2014)"]
];

/* ---------- LÓGICA ---------- */
const mesAtual=()=>new Date().getMonth()+1;
const naEpoca=(k,m)=>EPOCA[k]&&EPOCA[k][0].includes(m);
const nm=k=>ING[k]?ING[k][0]:k;
function faltam(r,tem,basico){const s=new Set(tem);if(basico)BASICO.forEach(b=>s.add(b));return r[4].filter(k=>!s.has(k))}
function usa(r,tem){const s=new Set(tem);return r[4].concat(r[5]).filter(k=>s.has(k))}

/* ---------- CSS ---------- */
const CSS=`.cz{position:fixed;inset:0;z-index:10000;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);overflow-y:auto;-webkit-overflow-scrolling:touch}
.cz *{box-sizing:border-box}
.cz>div{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.cz h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}
.cz h3{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;color:#6d5f50;margin:12px 0 0}
.cz p,.cz li{font-size:14px;line-height:1.45;color:#4f4439}.cz p{margin:0}
.cz ul,.cz ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
.cz .cz-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.cz .cz-tabs{display:flex;gap:6px;overflow-x:auto;position:sticky;top:0;background:var(--paper,#efe6d6);padding:6px 0;z-index:2}
.cz .cz-tabs button{flex:0 0 auto;border:1px solid #c9bba4;background:transparent;border-radius:20px;padding:8px 12px;font:700 12px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.cz .cz-tabs button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.cz .cz-card{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
.cz .cz-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer;width:100%}
.cz .cz-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:10px;font:700 12px var(--f-mono,monospace);cursor:pointer}
.cz .cz-n{font-size:12px;color:#6d5f50}
.cz .cz-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px}
.cz .cz-chips{display:flex;flex-wrap:wrap;gap:6px}
.cz .cz-chips button{width:auto;flex:0 0 auto;margin:0;border:1px solid #c9bba4;background:#f6efe1;border-radius:18px;padding:7px 11px;font-size:13px;color:var(--ink,#2a2320);cursor:pointer;min-height:36px}
.cz .cz-chips button.on{background:#4f7a3a;border-color:#4f7a3a;color:#fff}
.cz .cz-chips button.ep::after{content:" ●";color:#4f7a3a;font-size:10px}
.cz .cz-chips button.on.ep::after{color:#fff}
.cz .cz-q{display:flex;flex-direction:column;gap:8px}
.cz .cz-q .op{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.cz .cz-q .op button{width:auto;margin:0;border:1px solid #c9bba4;background:#f6efe1;border-radius:12px;padding:12px 6px;font:700 13px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.cz .cz-q .op button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.cz .cz-r{width:100%;margin:0;background:#f6efe1;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;cursor:pointer;border:1px solid transparent;text-align:left;color:inherit;font:inherit}
.cz .cz-r:hover{border-color:#c9bba4}
.cz .cz-r b{font-size:15px}
.cz .cz-r small{font-size:12px;color:#6d5f50}
.cz .cz-r .ok{color:#4f7a3a;font-weight:700}
.cz .cz-r .fx{color:#8a2f1b}
.cz .cz-lista{display:flex;flex-direction:column;gap:8px}
.cz .cz-ep{display:flex;flex-direction:column;gap:8px}
.cz .cz-ep div{background:#f6efe1;border-radius:12px;padding:10px 12px}
.cz .cz-ep b{display:block;font-size:15px;margin-bottom:2px}
.cz .cz-mes{display:flex;align-items:center;gap:8px}
.cz .cz-mes button{width:44px;height:44px;border-radius:50%;border:1px solid #c9bba4;background:#f6efe1;font-size:18px;cursor:pointer;color:var(--ink,#2a2320)}
.cz .cz-mes b{flex:1;text-align:center;font-family:var(--f-display,Georgia,serif);font-size:20px}
.cz input,.cz select,.cz textarea{font:16px inherit;padding:10px;border-radius:10px;border:1px solid #c9bba4;background:#fffaf0;color:var(--ink,#2a2320);width:100%}
.cz textarea{min-height:80px;resize:vertical}
.cz details{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:10px 12px}
.cz summary{font:700 14px var(--f-mono,monospace);cursor:pointer}
.cz details>div{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.cz details>div.cz-chips{flex-direction:row;gap:6px}
.cz .cz-chat{display:flex;flex-direction:column;gap:8px}
.cz .cz-chat .eu{align-self:flex-end;background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border-radius:12px 12px 2px 12px;padding:8px 12px;max-width:85%;white-space:pre-wrap;font-size:14px}
.cz .cz-chat .ia{align-self:flex-start;background:#f6efe1;border-radius:12px 12px 12px 2px;padding:8px 12px;max-width:95%;white-space:pre-wrap;font-size:14px;line-height:1.45}
.cz .cz-rc{position:fixed;inset:0;z-index:10001;background:rgba(20,15,10,.5);display:flex;align-items:flex-end;justify-content:center}
.cz .cz-rc>div{background:var(--paper,#efe6d6);width:100%;max-width:640px;max-height:88vh;overflow-y:auto;border-radius:18px 18px 0 0;padding:16px 16px calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px}
.cz .cz-r.ft,.cz .cz-ep div.ft{display:flex;flex-direction:row;align-items:center;gap:10px}
.cz .cz-r>span,.cz .cz-ep div>span{display:flex;flex-direction:column;gap:4px;min-width:0}
.cz .cz-th{width:68px;height:68px;flex:0 0 68px;object-fit:cover;border-radius:10px;background:#d8ccb6}
.cz .cz-mi{width:24px;height:24px;border-radius:50%;object-fit:cover;vertical-align:middle;margin:-4px 6px -4px -5px}
.cz .cz-hero{margin:0;display:flex;flex-direction:column;gap:4px}
.cz .cz-hero img{width:100%;max-height:260px;object-fit:cover;border-radius:14px;background:#d8ccb6}
.cz .cz-hero figcaption,.cz .cz-cr{font-size:10.5px;color:#6d5f50}
.cz .cz-hero a,.cz .cz-cr a{color:inherit}
@media (min-width:900px){.cz>div{max-width:980px;padding-left:32px;padding-right:32px}
.cz .cz-lista{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
.cz .cz-ep{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.cz .cz-duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.cz .cz-rc{align-items:center}.cz .cz-rc>div{border-radius:18px}.cz .cz-b{max-width:420px}}`;

/* ---------- FOTOS ---------- */
const FT=()=>window.cozinhaFotos||{};
const fotoKey=k=>FT()[k]?k:"";
const rFoto=r=>FT()["r-"+r[0]]?["r-"+r[0],0]:(()=>{const k=r[4].find(x=>FT()[x]);return k?[k,1]:null})();
const img=(k,cls)=>k?`<img class="${cls}" src="cozinha/${k}.jpg" alt="" loading="lazy" decoding="async">`:"";
const creditos=()=>{const ks=Object.keys(FT());if(!ks.length)return"";return `<details class="cz-cr"><summary>Créditos das fotos (${ks.length})</summary><div>${ks.map(k=>`<span>${esc(k.startsWith("r-")?(R.find(r=>"r-"+r[0]===k)||[0,k])[1]:nm(k))}: ${credito(k)}</span>`).join("")}</div></details>`};
const credito=k=>{const f=FT()[k];if(!f)return"";const u="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(f[2].replace(/ /g,"_"));return `Foto: ${esc(f[0])}, ${esc(f[1])}, via <a href="${u}" target="_blank" rel="noopener">Wikimedia Commons</a>`};

/* ---------- RECEITA (janela) ---------- */
function abreReceita(root,id,tem){
 const r=R.find(x=>x[0]===id);if(!r)return;const m=mesAtual();const s=new Set(tem||[]);
 const li=k=>`<li>${esc(nm(k))}${naEpoca(k,m)?' <span class="cz-n">(na época)</span>':''}${s.has(k)?' ✓':''}</li>`;
 const ci=CI.find(c=>c[0]===r[7]);
 const w=document.createElement("div");w.className="cz-rc";
 const rf=rFoto(r);
 w.innerHTML=`<div><button class="cz-x" data-fx>FECHAR ✕</button>${rf?`<figure class="cz-hero">${img(rf[0],"")}<figcaption>${rf[1]?"Ingrediente principal. ":""}${credito(rf[0])}</figcaption></figure>`:""}<h2>${esc(r[1])}</h2><p class="cz-n">${r[3]} min · ${{c:"café da manhã",a:"almoço ou jantar",l:"lanche"}[r[2]]}</p>
 <h3>PRECISA</h3><ul>${r[4].map(li).join("")}</ul>${r[5].length?`<h3>SE TIVER</h3><ul>${r[5].map(li).join("")}</ul>`:""}
 <h3>COMO FAZ</h3><ol>${r[6].map(p=>`<li>${esc(p)}</li>`).join("")}</ol>
 ${ci?`<div class="cz-card"><b>Por que funciona: ${esc(ci[1])}</b>${ci[2]}<p class="cz-f">${esc(ci[3])}</p></div>`:""}</div>`;
 w.onclick=e=>{if(e.target.closest("a"))return;if(e.target===w||e.target.closest("[data-fx]"))w.remove()};
 root.appendChild(w);
}
function cartao(r,tem,basico){
 const m=mesAtual();const ep=r[4].concat(r[5]).filter(k=>naEpoca(k,m));
 let linha="";
 if(tem){const f=faltam(r,tem,basico);linha=f.length?`<small class="fx">Falta: ${esc(f.map(nm).join(", "))}</small>`:`<small class="ok">Dá pra fazer agora</small>`}
 const rf=rFoto(r);
 return `<button class="cz-r${rf?" ft":""}" data-r="${r[0]}">${rf?img(rf[0],"cz-th"):""}<span><b>${esc(r[1])}</b><small>${r[3]} min${ep.length?" · na época: "+esc(ep.slice(0,3).map(nm).join(", ")):""}</small>${linha}</span></button>`;
}

/* ---------- ABA: DA ESTAÇÃO ---------- */
function abaEstacao(c,root){
 const o=ld();let m=o.mes||mesAtual();
 const cidade=o.cidade||"Contagem (MG)";
 const draw=()=>{
  const itens=Object.keys(EPOCA).filter(k=>naEpoca(k,m));
  const g=gr=>itens.filter(k=>ING[k][1]===gr||(gr==="p"&&["ovo","sardinha","peixe"].includes(k))||(gr==="o"&&k==="amendoim"));
  const rs=R.map(r=>[r,r[4].concat(r[5]).filter(k=>naEpoca(k,m)).length]).filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const bloco=(t,ks)=>ks.length?`<h3>${t}</h3><div class="cz-ep">${ks.map(k=>`<div class="${fotoKey(k)?"ft":""}">${img(fotoKey(k),"cz-th")}<span><b>${esc(nm(k))}</b><span class="cz-n">${esc(EPOCA[k][1])}</span></span></div>`).join("")}</div>`:"";
  c.innerHTML=`<div class="cz-card"><label class="cz-n" for="cz-cid">Onde estou</label><input id="cz-cid" value="${esc(cidade)}" placeholder="Cidade">
  <p class="cz-n">A época vem da tabela de preços do maior entreposto do Sudeste (Ceagesp). Vale para MG, SP, RJ e ES: Contagem, BH, São João del-Rei, Embu-Guaçu. Fora do Sudeste as épocas mudam e o app ainda não tem essa tabela.</p></div>
  <div class="cz-mes"><button data-m="-1" aria-label="Mês anterior">‹</button><b>${MES[m-1]}${m===mesAtual()?" (agora)":""}</b><button data-m="1" aria-label="Próximo mês">›</button></div>
  ${bloco("FRUTAS",g("f"))}${bloco("LEGUMES",g("l"))}${bloco("VERDURAS E ERVAS",g("v"))}${bloco("PROTEÍNAS E OUTROS",g("p").concat(g("o")))}
  ${rs.length?`<h3>RECEITAS QUE APROVEITAM ${MES[m-1].toUpperCase()}</h3><div class="cz-lista">${rs.map(x=>cartao(x[0])).join("")}</div>`:""}
  <p class="cz-f">Fonte: Ceagesp, Seção de Economia e Desenvolvimento. Sazonalidade de preço 2023–2025 (2026). Meses de preço favorável no atacado = época de muita oferta. Dicas de preparo: texto próprio, com base em McGee, On Food and Cooking. Fotos: Wikimedia Commons, licenças livres.</p>${creditos()}`;
 };
 draw();
 c.onclick=e=>{const b=e.target.closest("[data-m]");if(b){m=(m+ +b.dataset.m+11)%12+1;const x=ld();x.mes=m===mesAtual()?0:m;sv(x);draw();return}
  const r=e.target.closest("[data-r]");if(r)abreReceita(root,r.dataset.r)};
 c.onchange=e=>{if(e.target.id==="cz-cid"){const x=ld();x.cidade=e.target.value.trim();sv(x)}};
}

/* ---------- ABA: SEM IDEIA ---------- */
function abaSemIdeia(c,root){
 const Q=[["t","Quanto tempo você tem?",[["15","até 15 min"],["30","até 30 min"],["60","tenho tempo"]]],
  ["r","Que refeição é?",[["c","café"],["a","almoço / jantar"],["l","lanche"]]],
  ["e","Usar o que está na época?",[["s","sim"],["n","tanto faz"],["x","me surpreenda"]]]];
 const o=ld();const esc2=o.esc||{};let vistos=[];
 const draw=res=>{
  c.innerHTML=`<p>Três toques e o app escolhe um prato. Não gostou? "Outra".</p>
  ${Q.map(q=>`<div class="cz-q"><b>${q[1]}</b><div class="op">${q[2].map(a=>`<button data-q="${q[0]}" data-v="${a[0]}" class="${esc2[q[0]]===a[0]?"on":""}">${a[1]}</button>`).join("")}</div></div>`).join("")}
  <button class="cz-b" data-sort>Sortear prato</button><div data-res style="display:flex;flex-direction:column;gap:8px">${res||""}</div>`;
 };
 const sorteia=()=>{
  const m=mesAtual();
  let p=R.filter(r=>(!esc2.t||r[3]<=+esc2.t)&&(!esc2.r||r[2]===esc2.r));
  if(esc2.e==="s"){const e=p.filter(r=>r[4].concat(r[5]).some(k=>naEpoca(k,m)));if(e.length)p=e}
  if(!p.length)return `<p class="cz-n">Nada com esse tempo. Tente "até 30 min".</p>`;
  let q=p.filter(r=>!vistos.includes(r[0]));if(!q.length){vistos=[];q=p}
  const r=q[Math.floor(Math.random()*q.length)];vistos.push(r[0]);
  return `<div class="cz-card"><span class="cz-n">Que tal:</span>${cartao(r)}<div style="display:flex;gap:8px"><button class="cz-b2" data-out style="flex:1">Outra</button><button class="cz-b2" data-ver="${r[0]}" style="flex:1">Ver receita</button></div></div>`;
 };
 draw();
 c.onclick=e=>{const b=e.target.closest("[data-q]");
  if(b){esc2[b.dataset.q]=esc2[b.dataset.q]===b.dataset.v?"":b.dataset.v;const x=ld();x.esc=esc2;sv(x);const res=c.querySelector("[data-res]").innerHTML;draw(res);return}
  if(e.target.closest("[data-sort]")||e.target.closest("[data-out]")){c.querySelector("[data-res]").innerHTML=sorteia();return}
  const v=e.target.closest("[data-ver]")||e.target.closest("[data-r]");if(v)abreReceita(root,v.dataset.ver||v.dataset.r)};
}

/* ---------- ABA: TENHO ISSO AQUI ---------- */
function abaTenho(c,root){
 const o=ld();let tem=o.tem||[];let basico=o.basico!==false;const m=mesAtual();
 const salva=()=>{const x=ld();x.tem=tem;x.basico=basico;sv(x)};
 const lista=()=>{
  if(!tem.length)return `<p class="cz-n">Marque o que tem em casa. Os pratos aparecem aqui, primeiro os que dão pra fazer agora.</p>`;
  const rs=R.map(r=>[r,faltam(r,tem,basico).length,usa(r,tem).length]).filter(x=>x[2]>0&&x[1]<=2).sort((a,b)=>a[1]-b[1]||b[2]-a[2]);
  if(!rs.length)return `<p class="cz-n">Nenhum prato com esses itens ainda. Tente o "Pensar junto" abaixo ou marque mais coisas.</p>`;
  return `<div class="cz-lista">${rs.map(x=>cartao(x[0],tem,basico)).join("")}</div>`;
 };
 const conta=()=>{const n=R.filter(r=>usa(r,tem).length&&!faltam(r,tem,basico).length).length;return tem.length?`Dá pra fazer ${n} prato${n===1?"":"s"} agora · ver ↓`:"Ver o que dá pra fazer ↓"};
 const atual=()=>{c.querySelector("[data-l]").innerHTML=lista();c.querySelector("[data-ir]").textContent=conta()};
 const draw=()=>{
  c.innerHTML=`<div class="cz-duo"><div style="display:flex;flex-direction:column;gap:10px">
  <label class="cz-n" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="cz-bas" ${basico?"checked":""} style="width:auto"> Tenho o básico (sal, óleo, azeite, alho, cebola, vinagre, pimenta, açúcar, louro)</label>
  <p class="cz-n">● = está na época em ${MES[m-1]}.</p><button class="cz-b2" data-ir>${conta()}</button>
  ${GRUPOS.map(g=>`<details ${g[0]==="p"||g[0]==="l"?"open":""}><summary>${g[1]}</summary><div class="cz-chips">${Object.keys(ING).filter(k=>ING[k][1]===g[0]).map(k=>`<button data-i="${k}" class="${tem.includes(k)?"on":""} ${naEpoca(k,m)?"ep":""}">${img(fotoKey(k),"cz-mi")}${esc(nm(k))}</button>`).join("")}</div></details>`).join("")}
  <button class="cz-b2" data-limpa>Limpar tudo</button></div>
  <div style="display:flex;flex-direction:column;gap:10px"><h3>O QUE DÁ PRA FAZER</h3><div data-l>${lista()}</div>
  <div class="cz-card" data-pj><b>Pensar junto</b><div data-pjc></div></div></div></div>`;
  pensarJunto(c.querySelector("[data-pjc]"),()=>tem,()=>basico);
 };
 draw();
 c.onclick=e=>{const b=e.target.closest("[data-i]");
  if(b){const k=b.dataset.i;tem=tem.includes(k)?tem.filter(x=>x!==k):tem.concat(k);b.classList.toggle("on");salva();atual();return}
  if(e.target.closest("[data-ir]")){c.querySelector("[data-l]").scrollIntoView({behavior:"smooth",block:"start"});return}
  if(e.target.closest("[data-limpa]")){tem=[];salva();draw();return}
  const r=e.target.closest("[data-r]");if(r)abreReceita(root,r.dataset.r,tem)};
 c.onchange=e=>{if(e.target.id==="cz-bas"){basico=e.target.checked;salva();atual()}};
}

/* ---------- PENSAR JUNTO (IA, só online no app do Claude) ---------- */
function pensarJunto(el,getTem,getBas){
 const off=`<p class="cz-n">Conversar com a IA sobre seus ingredientes funciona na versão online do app (o link do Claude). Aqui, sem ela, use a lista ao lado: ela funciona sem internet.</p>`;
 el.innerHTML=`<p class="cz-n">Procurando…</p>`;
 const cl=window.claude;
 if(!cl||!cl.use){el.innerHTML=off;return}
 cl.use("sample").then(sample=>{
  if(!sample){el.innerHTML=off;return}
  const hist=[];
  el.innerHTML=`<p class="cz-n">Conte o que tem e o que está com vontade. A IA conhece o que você marcou e o que está na época.</p>
  <div class="cz-chat" data-ch></div><textarea id="cz-pj" placeholder="Ex.: tenho frango, abobrinha e 20 minutos. Algo diferente?"></textarea><button class="cz-b" data-env>Pensar junto</button>`;
  const ch=el.querySelector("[data-ch]"),ta=el.querySelector("#cz-pj"),bt=el.querySelector("[data-env]");
  const bolha=(cls,t)=>{const d=document.createElement("div");d.className=cls;d.textContent=t;ch.appendChild(d);return d};
  bt.onclick=async()=>{
   const txt=ta.value.trim();if(!txt)return;ta.value="";bolha("eu",txt);
   const m=mesAtual();const ep=Object.keys(EPOCA).filter(k=>naEpoca(k,m)).map(nm).join(", ");
   const sys=`Você ajuda Johnny a decidir o que cozinhar em casa. Responda em português do Brasil, direto, frases curtas, sem markdown (sem asteriscos nem #). Dê 2 ou 3 ideias de pratos simples de comida de verdade, cada uma com ingredientes e passos curtos numerados, e uma linha "Por que funciona" com a ciência da técnica principal quando fizer sentido. Prefira o que ele tem e o que está na época. Não recomende suplementos. Ingredientes marcados no app: ${getTem().map(nm).join(", ")||"nenhum"}. ${getBas()?"Tem o básico (sal, óleo, azeite, alho, cebola, vinagre, pimenta, açúcar, louro).":""} Está em ${MES[m-1]}, Sudeste do Brasil. Na época agora: ${ep}.`;
   hist.push({role:"user",content:txt});
   const msgs=[{role:"user",content:sys+"\n\nPedido: "+hist[0].content}].concat(hist.slice(1));
   const d=bolha("ia","Pensando…");bt.disabled=true;
   try{const r=await sample(msgs,{cache:false,modelTier:"default",onText:({text})=>{d.textContent=text}});d.textContent=r.text;hist.push({role:"assistant",content:r.text})}
   catch(err){hist.pop();d.textContent=err&&err.code==="rate_limited"?"Muitas perguntas seguidas. Espere um pouco e tente de novo.":err&&err.code==="not_granted"?"A IA não foi liberada nesta página.":"Não consegui falar com a IA agora. Confira a internet."}
   bt.disabled=false;
  };
 }).catch(()=>{el.innerHTML=off});
}

/* ---------- ABA: CIÊNCIA ---------- */
function abaCiencia(c){
 c.innerHTML=`<p>Por que as coisas acontecem na panela. Cada receita aponta para um destes.</p>
 <div class="cz-lista">${CI.map(x=>`<details id="cz-ci-${x[0]}"><summary>${esc(x[1])}</summary><div>${x[2]}<p class="cz-f">${esc(x[3])}</p></div></details>`).join("")}</div>
 <p class="cz-f">Textos próprios. Referências: Harold McGee, On Food and Cooking (2004); Robert Wolke, O que Einstein disse a seu cozinheiro; J. Kenji López-Alt, The Food Lab (2015); Guia Alimentar para a População Brasileira (Ministério da Saúde, 2014).</p>`;
}


/* ---------- APRENDER: trilhas de técnica ----------
   Texto próprio. Cada trilha: [id, nome, descrição, fontes, [[título, html, prática], ...]] */
const TR=[
["cozinha","Técnica de cozinha","O básico que todo cozinheiro treina: organizar, cortar, controlar o fogo e temperar.","Harold McGee, On Food and Cooking (2004); J. Kenji López-Alt, The Food Lab (2015); Guia Alimentar para a População Brasileira (MS, 2014); Anvisa, boas práticas na cozinha",[
["Mise en place: tudo no lugar",`<ul><li>Antes de acender o fogo, leia a receita inteira, separe e corte tudo em potinhos ou num prato.</li><li>Com tudo pronto, o fogo não espera por você: nada queima enquanto você pica a cebola.</li><li>Tenha sempre à mão: um pote para lixo, um pano úmido, sal num potinho (pegar com os dedos dá mais controle que o saleiro).</li><li>Limpe enquanto cozinha: o que não está em uso volta para a pia.</li></ul>`,"Na próxima receita, deixe tudo cortado e separado antes de ligar o fogão. Compare o estresse com o normal."],
["Faca e cortes básicos",`<ul><li><b>Pegada</b>: segure o cabo bem perto da lâmina, com o polegar e o indicador pinçando a lâmina. Dá controle.</li><li><b>Mão de apoio em garra</b>: dedos curvados, o nó dos dedos guia a faca.</li><li><b>Cubos</b>: fatias, depois tiras, depois cubos. Pequenos e iguais (brunoise, 3 mm) cozinham por igual.</li><li><b>Julienne</b>: palitos finos (cenoura, pimentão).</li><li><b>Chiffonade</b>: folhas enroladas como charuto e cortadas bem finas (couve, manjericão).</li><li><b>Cebola</b>: corte ao meio pela raiz, deixe a raiz segurando as camadas, faça cortes no comprido e depois na transversal.</li></ul>`,"Pique uma cebola inteira em cubos pequenos sem pressa. Repita por uma semana: velocidade vem sozinha."],
["Calor seco e calor úmido",`<ul><li><b>Seco</b> (grelhar, selar, assar, fritar): passa dos 100 °C, doura (Maillard) e dá crosta. Bom para cortes macios e legumes.</li><li><b>Úmido</b> (cozinhar, vapor, ensopar): fica perto dos 100 °C, não doura, amacia. Bom para grãos, leguminosas e cortes duros.</li><li><b>Combinado</b> (braseado): doura primeiro no seco, depois cozinha devagar em pouco líquido com tampa. É o segredo do picadinho e da carne de panela.</li><li>Fervura forte x fervura leve (bolhinhas pequenas): carne e caldo ficam melhores na leve; a forte endurece proteína e turva o caldo.</li></ul>`,"Faça o mesmo legume de dois jeitos (cenoura cozida e cenoura assada) e prove a diferença."],
["Panela quente, gordura e ponto de fumaça",`<ul><li>Aqueça a panela primeiro, depois a gordura, depois o alimento. Panela fria = comida gruda e cozinha na própria água.</li><li>Teste: uma gota de água dança na panela quente.</li><li>Cada gordura aguenta uma temperatura antes de soltar fumaça e amargar: manteiga (baixa, queima rápido), azeite extravirgem (média), óleos refinados (alta, bons para selar).</li><li>Manteiga + um fio de óleo aguenta um pouco mais de calor e mantém o sabor.</li><li>Não amontoe: pouca coisa por vez, com espaço entre os pedaços.</li></ul>`,"Sele 4 pedaços de frango numa frigideira grande e depois 10 numa pequena. Veja qual doura."],
["Temperar: sal, ácido e provar",`<ul><li>Sal em camadas: um pouco no começo (entra no alimento), acerte no fim.</li><li>Prove em todas as etapas. Faltou "alguma coisa"? Quase sempre é sal ou ácido.</li><li>Ácido (limão, vinagre, tomate) clareia o sabor e corta gordura. Entra no fim.</li><li>Ervas frescas delicadas (salsa, coentro, manjericão) no fim; ervas secas e duras (louro, alecrim, tomilho) no começo.</li><li>Pimenta-do-reino moída na hora tem muito mais aroma.</li></ul>`,"Prove um feijão antes e depois de umas gotas de limão. Sinta o que muda."],
["Caldos caseiros",`<ul><li>Caldo de legumes: aparas (casca de cebola e cenoura, talos de salsa, pontas de alho-poró) + água fria + louro. 40 minutos em fogo baixo, coe.</li><li>Caldo de frango: carcaça ou asas, água fria para cobrir, cebola, cenoura, louro. 2 a 3 horas em fervura leve, tirando a espuma. Coe e tire a gordura depois de frio.</li><li>Comece na água fria: as proteínas saem devagar e o caldo fica limpo.</li><li>Sem sal: o sal vai no prato final. Congele em forminhas de gelo.</li></ul>`,"Junte aparas de legumes num saco no congelador por uma semana e faça um caldo no domingo."],
["Molhos básicos",`<ul><li><b>Redução</b>: depois de dourar carne, junte um pouco de líquido (água, caldo) e raspe o fundo da panela. Aquilo grudado é sabor.</li><li><b>Roux</b>: partes iguais de manteiga e farinha cozidas 2 min, depois leite aos poucos = bechamel (molho branco).</li><li><b>Emulsão</b>: vinagrete (1 de ácido para 3 de azeite), maionese (gema segura o óleo).</li><li><b>Molho de tomate</b>: tomate maduro, tempo e fogo baixo. Um pouco de gordura carrega os aromas.</li><li>Molho engrossou demais? Um pouco de água ou caldo. Ralo? Mais tempo destampado.</li></ul>`,"Depois de um bife, faça um molho na mesma frigideira com meia xícara de água e raspe o fundo."],
["Grãos e leguminosas: medidas",`<ul><li>Arroz branco: 1 de arroz para 1,5 a 2 de água. Integral: 1 para 2,5 e mais tempo.</li><li>Macarrão: 1 litro de água por 100 g, sal na água (ela deve ter gosto de mar fraco). Al dente = firme no centro.</li><li>Feijão e grão-de-bico: molho de 8 a 12 h, descarta a água. Lentilha não precisa.</li><li>Quinoa: lave bem (tira o amargor), 1 para 2 de água, 15 min.</li><li>Cuscuz de milho: hidrata, descansa 10 min e vai ao vapor.</li></ul>`,"Cozinhe macarrão e prove a cada minuto depois de 6 min. Descubra o seu al dente."],
["Assar: temperatura e ponto",`<ul><li>Legumes: forno alto (200 a 220 °C), espaço na assadeira, azeite e sal. Virar na metade.</li><li>Carnes grandes: forno médio para cozinhar por igual, alto no fim para dourar.</li><li>Termômetro culinário é a ferramenta que mais melhora o resultado. Frango: 74 °C no ponto mais grosso. Carne bovina ao ponto: uns 60 °C. Peixe: 55 a 60 °C.</li><li>Descanso de 5 a 10 min antes de cortar.</li></ul>`,"Se tiver termômetro, meça o frango quando achar que está pronto. Se não, corte o mais grosso e olhe se o suco sai claro."],
["Guardar e reaproveitar com segurança",`<ul><li>Comida cozida vai para a geladeira em até 2 horas. Potes rasos esfriam mais rápido.</li><li>Na geladeira: 3 a 4 dias. No congelador: 2 a 3 meses com boa qualidade.</li><li>Descongele na geladeira, não na pia.</li><li>Arroz pronto parado em temperatura ambiente pode desenvolver uma bactéria (Bacillus cereus): esfrie rápido.</li><li>Sobras viram outra refeição: arroz vira bolinho, feijão vira tutu, legume assado vira sopa.</li></ul>`,"Cozinhe arroz e feijão em dobro no domingo e congele porções para a semana."]
]],
["cafe","Café","Do grão à xícara: origem, torra, moagem, proporção e métodos. Tem uma calculadora logo abaixo.","Italian Coffee, Treinamento e formação de baristas (apostila); Specialty Coffee Association (SCA), Brewing Control Chart e protocolo de preparo; Embrapa Café; McGee (2004)",[
["Do fruto à xícara",`<ul><li>Café é a semente do fruto do cafeeiro. O fruto maduro é vermelho ou amarelo (cereja).</li><li>Duas espécies dominam: <b>arábica</b> (mais aroma e acidez, menos cafeína) e <b>canéfora</b> (robusta e conilon: mais corpo, amargor e cafeína).</li><li>O Brasil é o maior produtor do mundo. Minas tem regiões famosas: Sul de Minas, Cerrado Mineiro, Matas de Minas e Chapada de Minas.</li><li>Processos depois da colheita: <b>natural</b> (seca com a fruta: mais doce e corpo), <b>lavado</b> (tira a polpa: mais limpo e ácido), <b>cereja descascado</b> (meio-termo, muito usado no Brasil).</li></ul>`,"Leia o pacote do seu café: espécie, região, processo e data de torra. Anote."],
["Torra",`<ul><li>Torrar transforma o grão verde: açúcares caramelizam, surgem centenas de aromas (Maillard), o grão perde água e fica quebradiço.</li><li><b>Clara</b>: mais acidez e notas de fruta. <b>Média</b>: equilíbrio, chocolate e caramelo. <b>Escura</b>: amargor, corpo, notas tostadas; esconde defeitos.</li><li>Café recém-torrado solta gás. O melhor sabor costuma vir entre 5 dias e 1 mês depois da torra.</li><li>Prefira pacote com data de torra, não só validade.</li></ul>`,"Prove lado a lado um café de torra média e um de torra escura, coados do mesmo jeito."],
["Moagem",`<ul><li>Quanto mais fino, mais rápido a água extrai. Cada método pede uma moagem:</li><li>Espresso: fino. Moka: fino a médio. Coado/V60: médio (açúcar cristal). Prensa francesa: grosso (sal grosso). Cold brew: bem grosso.</li><li>Moer na hora muda tudo: o aroma começa a sumir em minutos depois de moído.</li><li>Moedor de mó (pedras ou discos) dá grãos do mesmo tamanho; moedor de lâmina quebra desigual.</li></ul>`,"Se tiver moedor, moa na hora e compare com café moído há uma semana."],
["Proporção, água e temperatura",`<ul><li>Ponto de partida para coado: <b>1 g de café para 15 a 17 g de água</b> (cerca de 60 g por litro).</li><li>Água entre <b>90 e 96 °C</b>: ferveu, espere 30 a 60 segundos.</li><li>Água filtrada faz diferença: cloro e excesso de minerais estragam o sabor.</li><li>Use balança: colher engana, porque torras diferentes têm pesos diferentes.</li></ul>`,"Use a calculadora abaixo e faça um coado pesando café e água."],
["Coado no filtro de papel",`<ol><li>Molhe o filtro com água quente (tira gosto de papel e aquece o suporte). Descarte essa água.</li><li>Café moído médio no filtro, faça um buraquinho no meio.</li><li><b>Pré-infusão</b>: despeje água só para molhar tudo (o dobro do peso do café) e espere 30 a 40 s. O café "estufa" soltando gás.</li><li>Despeje o resto devagar, em círculos, sem bater direto no papel.</li><li>Tempo total: 2min30 a 3min30. Mais rápido = fraco e ácido (moa mais fino). Mais lento = amargo (moa mais grosso).</li></ol>`,"Faça um coado cronometrando. Ajuste a moagem até cair entre 2min30 e 3min30."],
["Prensa francesa e moka",`<ul><li><b>Prensa</b>: moagem grossa, 1 para 15, água a 93 °C. Mexa, tampe e espere 4 min. Quebre a crosta, tire a espuma de cima e desça o êmbolo devagar. Sirva tudo logo, senão continua extraindo.</li><li><b>Moka</b> (cafeteira italiana): água quente até a válvula, café fino sem apertar, fogo médio-baixo, tampa aberta. Quando começar a espirrar e clarear, tire do fogo e passe a base na água fria.</li><li>Moka não faz espresso de verdade (pouca pressão), mas faz um café forte e encorpado.</li></ul>`,"Faça um café na prensa ou na moka seguindo os tempos. Prove e anote."],
["Espresso: os números",`<ul><li>Receita de referência: <b>18 g de café</b> fino, <b>cerca de 36 g</b> na xícara (1 para 2), em <b>25 a 30 segundos</b>, com 9 bar de pressão e água a uns 93 °C.</li><li>Saiu rápido e azedo: moa mais fino. Saiu lento e amargo: moa mais grosso. Mude uma coisa por vez.</li><li>Distribua e compacte o café por igual (tamper reto). Canais no pó fazem a água passar por um lado só.</li><li>Crema é o gás do café fresco preso em espuma: bom sinal de frescor, não de qualidade sozinho.</li></ul>`,"Se tiver máquina, pese a dose e a bebida e cronometre 3 extrações mudando só a moagem."],
["Leite vaporizado e cappuccino",`<ul><li>Leite bem gelado, jarra de inox até pouco abaixo do bico.</li><li>Bico do vapor logo abaixo da superfície: um "tsss" suave puxa ar e faz espuma. Depois afunde um pouco e deixe girar para virar microespuma lisa.</li><li>Pare entre <b>55 e 65 °C</b> (a jarra fica quente demais para segurar a mão). Acima de 70 °C o leite perde doçura e a espuma desmancha.</li><li>Bata a jarra na bancada e gire para tirar bolhas. Despeje sobre o espresso.</li><li>Sem máquina: aqueça o leite e bata na prensa francesa subindo e descendo o êmbolo.</li></ul>`,"Faça espuma de leite na prensa francesa e monte um cappuccino caseiro."],
["Provar café como barista",`<ul><li>Quatro coisas: <b>acidez</b> (vivacidade, como fruta), <b>doçura</b>, <b>corpo</b> (peso na boca), <b>amargor</b>.</li><li><b>Subextraído</b>: azedo, salgado, ralo. Água passou rápido ou moagem grossa.</li><li><b>Superextraído</b>: amargo, seco, adstringente. Demorou demais ou moagem fina.</li><li>Prove quente, morno e frio: com a temperatura caindo aparecem sabores novos.</li></ul>`,"Prove seu café em 3 temperaturas e escreva uma palavra para cada uma."],
["Guardar café",`<ul><li>Inimigos: ar, luz, calor e umidade.</li><li>Pote fechado e opaco, em armário. Compre para 2 a 4 semanas.</li><li>Geladeira não: o café pega cheiro e umidade. Congelador só para grãos fechados, em porções, sem descongelar e recongelar.</li></ul>`,"Passe seu café para um pote fechado e opaco, longe do fogão."]
]],
["drinks","Drinks com e sem álcool","Coquetelaria em casa: utensílios, gelo, as 4 técnicas, equilíbrio e clássicos. Cada lição tem versão sem álcool.","Diageo Bar Academy, Shakers Army: guia completo da coquetelaria (2021); Profissionaliza+, Apostila de Bartender (2026); International Bartenders Association (IBA), coquetéis oficiais",[
["Utensílios e medidas em casa",`<ul><li><b>Coqueteleira</b> (um pote com tampa que veda bem serve), <b>dosador</b> (25 e 50 ml), <b>colher bailarina</b> (ou colher comprida), <b>socador</b>, <b>peneira fina</b>.</li><li>Medida manda: coquetel é receita de proporção. Sem dosador: 1 colher de sopa = 15 ml.</li><li>Copos: baixo (old fashioned), longo (highball), taça (martini/coupe). Gele o copo antes, no congelador ou com gelo e água.</li></ul>`,"Separe o que você já tem em casa que faz as vezes de coqueteleira, dosador e socador."],
["Gelo é ingrediente",`<ul><li>O gelo gela e também dilui: a água que solta faz parte da receita (uns 20 a 30% em drinks batidos).</li><li>Gelo grande derrete devagar: bom para drinks servidos no copo (negroni, old fashioned).</li><li>Gelo pequeno ou picado derrete rápido: bom para caipirinha e mojito.</li><li>Gelo com gosto de geladeira estraga o drink. Forminha fechada, água filtrada.</li><li>Gelo transparente: congele água numa caixa térmica pequena aberta dentro do congelador (congela de cima para baixo e empurra o ar para o fundo).</li></ul>`,"Faça gelo em forma grande (ou pote de margarina) e compare com gelo pequeno no mesmo drink."],
["As 4 técnicas",`<ul><li><b>Montar</b>: direto no copo com gelo (gin tônica, cuba libre). Só bebidas leves e fáceis de misturar.</li><li><b>Mexer</b>: no copo de mistura com gelo, 20 a 30 s com a colher, e coar. Para drinks só de bebidas, sem suco (negroni, martini): gela sem turvar.</li><li><b>Bater</b>: na coqueteleira com muito gelo, 10 a 15 s com força. Para drinks com suco, ovo ou xarope grosso: mistura, gela e areja.</li><li><b>Macerar</b>: socar fruta ou folha no fundo do copo (caipirinha, mojito). Hortelã se aperta de leve, não se tritura (amarga).</li></ul>`,"Faça uma limonada de dois jeitos: só mexida e batida na coqueteleira. Sinta a textura."],
["Equilíbrio: forte, doce e azedo",`<ul><li>A maioria dos coquetéis equilibra três coisas: base (álcool ou, sem álcool, chá, café, suco, água com gás), doce e azedo.</li><li>Fórmula sour clássica: <b>2 partes de base, 1 de azedo (limão), 1 de doce (xarope)</b>. Ajuste a gosto.</li><li><b>Xarope simples</b>: açúcar e água em partes iguais, mexa até dissolver. Dura 2 semanas na geladeira. Variações: com gengibre, canela, casca de laranja, mel (mel 2 para água 1).</li><li>Limão espremido na hora. Suco de caixinha muda tudo.</li></ul>`,"Faça xarope simples e um de gengibre. Teste a fórmula 2-1-1 com chá gelado como base."],
["Caipirinha do jeito certo",`<ul><li>Único coquetel brasileiro na lista oficial da IBA. Base: cachaça.</li><li>Meio limão tahiti em gomos, <b>sem o miolo branco</b> (ele amarga). 2 colheres de açúcar. Macere só para soltar suco.</li><li>Gelo picado ou pequeno até a boca, 50 ml de cachaça, mexa.</li><li>Troque a fruta conforme a estação: maracujá, tangerina, caju, abacaxi com hortelã (veja a aba Da estação).</li><li><b>Sem álcool</b>: mesma maceração, gelo, e complete com água com gás ou tônica. Fica um "limão espumante" ótimo.</li></ul>`,"Faça a versão sem álcool com uma fruta da estação."],
["Clássicos mexidos e montados",`<ul><li><b>Gin tônica</b> (montado): copo cheio de gelo, 50 ml de gin, 150 a 200 ml de tônica gelada pela colher, casca de limão. Botânicos: pepino, alecrim, pimenta-rosa.</li><li><b>Negroni</b> (mexido): gin, vermute tinto e bitter em partes iguais (30 ml cada), mexido com gelo, servido no copo baixo com gelo grande e casca de laranja.</li><li><b>Moscow mule</b> (montado): vodca, suco de limão, completa com cerveja de gengibre.</li><li><b>Sem álcool</b>: "tônica botânica" (tônica, pepino, alecrim, casca de limão, gelo). "Mule" sem álcool: limão, xarope de gengibre e água com gás.</li></ul>`,"Monte a tônica botânica sem álcool e brinque com um botânico diferente por semana."],
["Clássicos batidos",`<ul><li><b>Daiquiri</b>: 50 ml de rum branco, 25 ml de limão, 15 a 20 ml de xarope. Bata com gelo e coe na taça gelada.</li><li><b>Whisky sour</b>: 50 ml de uísque, 25 de limão, 20 de xarope (clara opcional para espuma: bata primeiro sem gelo).</li><li><b>Mojito</b> (macerado e montado): hortelã e açúcar amassados de leve, limão, rum, gelo, completa com água com gás.</li><li><b>Sem álcool</b>: "sour" de chá preto gelado ou chá de hibisco na mesma proporção 2-1-1. Mojito sem álcool: mesmo preparo, sem rum, com mais água com gás.</li></ul>`,"Bata um sour de hibisco (sem álcool) e ajuste até achar o seu equilíbrio."],
["Drinks com café",`<ul><li><b>Espresso tônica</b>: copo com gelo, 100 ml de tônica gelada, espresso ou café bem forte por cima devagar. Faz camadas.</li><li><b>Cold brew</b>: 1 parte de café moído grosso para 8 de água fria, 12 a 18 h na geladeira, coe. Dilua a gosto. Menos ácido e amargo.</li><li><b>Espresso martini</b>: vodca, licor de café e espresso fresco, batidos com força para fazer espuma.</li><li><b>Sem álcool</b>: cold brew com xarope de canela e casca de laranja, batido com gelo.</li></ul>`,"Deixe um cold brew na geladeira hoje à noite e prove amanhã."],
["Decorar e servir",`<ul><li>Decoração tem função: casca de limão ou laranja torcida sobre o copo solta óleos e perfuma o primeiro gole.</li><li>Use um descascador e tire só a parte colorida da casca.</li><li>Borda de sal ou açúcar: passe limão só na parte de fora da borda.</li><li>Copo gelado, gelo novo para servir (nunca o da coqueteleira), e sirva na hora.</li></ul>`,"Faça uma casca torcida de laranja e sinta o perfume antes e depois."]
]]
];

const MET={coado:["Coado (filtro de papel)",16,"média (açúcar cristal)","90–96 °C","2min30 a 3min30"],prensa:["Prensa francesa",15,"grossa (sal grosso)","93 °C","4 min"],moka:["Moka (italiana)",10,"fina a média","água já quente na base","até clarear"],cold:["Cold brew",8,"bem grossa","água fria","12 a 18 h na geladeira"]};
function calcCafe(){const o=ld();const k=o.met||"coado",ml=o.ml||300;const m=MET[k];const g=Math.round(ml/m[1]);
 return `<div class="cz-card" data-calc><b>Calculadora de café</b><div class="cz-q"><div class="op" style="grid-template-columns:repeat(2,minmax(0,1fr))">${Object.keys(MET).map(x=>`<button data-met="${x}" class="${x===k?"on":""}">${MET[x][0]}</button>`).join("")}</div></div>
 <label class="cz-n" for="cz-ml">Quanto de bebida (ml)</label><input id="cz-ml" type="number" inputmode="numeric" min="50" max="2000" step="50" value="${ml}">
 <div class="cz-ep" style="grid-template-columns:repeat(2,minmax(0,1fr));display:grid;gap:6px"><div><b>${g} g</b><span class="cz-n">de café (≈ ${Math.max(1,Math.round(g/6))} colher${Math.round(g/6)>1?"es":""} de sopa rasa${Math.round(g/6)>1?"s":""})</span></div><div><b>${ml} ml</b><span class="cz-n">de água (1 para ${m[1]})</span></div><div><b>Moagem</b><span class="cz-n">${m[2]}</span></div><div><b>Água e tempo</b><span class="cz-n">${m[3]} · ${m[4]}</span></div></div></div>`}
const fig=(t,i)=>{const F=window.cozinhaFigs;return F&&F[t+":"+i]?`<div style="background:#f6efe1;border-radius:12px;padding:6px">${F[t+":"+i]}</div>`:""};
function abaAprender(c){
 const o=ld();let t=o.trilha||"cozinha";
 const draw=()=>{const x=ld();const f=x.feitas||{};const tr=TR.find(z=>z[0]===t);const n=tr[4].filter((_,i)=>f[t+":"+i]).length;
  const N=tr[4].length,cur=tr[4].findIndex((_,i)=>!f[t+":"+i]);
  const niv=i=>i<Math.ceil(N/3)?"Básico":i<Math.ceil(2*N/3)?"Intermediário":"Avançado";
  const passo=cur<0?`<div class="cz-card"><b>Trilha completa ✓</b><p>Você passou pelos ${N} passos. Volte às lições quando quiser revisar.</p></div>`:
  `<div class="cz-card" style="border:2px solid var(--ink,#2a2320)"><span class="cz-n">Seu próximo passo · ${cur+1} de ${N} · ${niv(cur)}</span><h2 style="font-size:20px">${esc(tr[4][cur][0])}</h2>${fig(t,cur)}${tr[4][cur][1]}
  <div class="cz-card" style="background:#f6efe1"><b>Prática</b><p>${esc(tr[4][cur][2])}</p><button class="cz-b" data-fz="${cur}">Consegui, abrir o próximo passo</button></div></div>`;
  c.innerHTML=`<div class="cz-q"><div class="op">${TR.map(z=>`<button data-t="${z[0]}" class="${z[0]===t?"on":""}">${z[1].replace(" com e sem álcool","")}</button>`).join("")}</div></div>
  <p>${esc(tr[2])} Um passo por vez, do básico ao avançado: o próximo abre quando você marca que conseguiu.</p>
  <div style="display:flex;gap:4px">${tr[4].map((_,i)=>`<div title="${i+1}" style="flex:1;height:10px;border-radius:5px;background:${f[t+":"+i]?"#4f7a3a":i===cur?"var(--ink,#2a2320)":"#d8cab2"}"></div>`).join("")}</div><div class="cz-n">${n} de ${N} passos feitos</div>
  ${t==="cafe"?calcCafe():""}${passo}
  <h3>TODOS OS PASSOS (PARA CONSULTA)</h3>
  <div class="cz-lista">${tr[4].map((l,i)=>`<details><summary>${f[t+":"+i]?"✓":i===cur?"→":"·"} ${i+1}. ${esc(l[0])} <span class="cz-n">${niv(i)}</span></summary><div>${fig(t,i)}${l[1]}<div class="cz-card" style="background:#f6efe1"><b>Prática</b><p>${esc(l[2])}</p>${f[t+":"+i]?`<button class="cz-b2" data-fz="${i}">Desmarcar</button>`:""}</div></div></details>`).join("")}</div>
  <p class="cz-f">Texto próprio, com base em: ${esc(tr[3])}.${t==="drinks"?" Bebida alcoólica só para maiores de 18. Se beber, não dirija.":""}</p>`};
 draw();
 c.onclick=e=>{const b=e.target.closest("[data-t]");if(b){t=b.dataset.t;const x=ld();x.trilha=t;sv(x);draw();return}
  const m=e.target.closest("[data-met]");if(m){const x=ld();x.met=m.dataset.met;sv(x);c.querySelector("[data-calc]").outerHTML=calcCafe();return}
  const z=e.target.closest("[data-fz]");if(z){const x=ld();x.feitas=x.feitas||{};const k=t+":"+z.dataset.fz;if(x.feitas[k])delete x.feitas[k];else x.feitas[k]=Date.now();sv(x);const op=[...c.querySelectorAll("details")].map(d=>d.open);draw();c.querySelectorAll("details").forEach((d,i)=>d.open=op[i]);const pc=c.closest(".cz");if(pc&&!z.classList.contains("cz-b2"))pc.scrollTo({top:0,behavior:"smooth"})}};
 c.oninput=e=>{if(e.target.id==="cz-ml"){const v=+e.target.value;if(v>=50&&v<=2000){const x=ld();x.ml=v;sv(x);c.querySelector("[data-calc]").outerHTML=calcCafe();const i=c.querySelector("#cz-ml");i.focus()}}};
}

/* ---------- ABRIR ---------- */
function abrir(aba){
 if(!document.getElementById("cz-css")){const s=document.createElement("style");s.id="cz-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="cz";
 m.innerHTML=`<div><button class="cz-x" data-x>FECHAR ✕</button><h2>Cozinha</h2><p>O que está na época, ideia para quando der branco, o que fazer com o que tem em casa, e trilhas de técnica (cozinha, café e drinks). Abre sem internet.</p>
 <div class="cz-tabs"><button data-a="tenho">Tenho isso aqui</button><button data-a="ideia">Sem ideia</button><button data-a="epoca">Da estação</button><button data-a="ciencia">Ciência</button><button data-a="aprender">Aprender técnica</button></div><div data-c style="display:flex;flex-direction:column;gap:12px"></div></div>`;
 document.body.appendChild(m);
 const c=m.querySelector("[data-c]");
 const T={aprender:abaAprender,tenho:abaTenho,ideia:abaSemIdeia,epoca:abaEstacao,ciencia:abaCiencia};
 const vai=a=>{if(!T[a])a="tenho";m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a===a));c.onclick=null;c.onchange=null;c.oninput=null;
  T[a](c,m);const o=ld();o.aba=a;sv(o)};
 m.querySelector(".cz-tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(b){vai(b.dataset.a);m.scrollTo(0,0)}};
 m.querySelector("[data-x]").onclick=()=>m.remove();
 vai(aba||ld().aba||"tenho");
}
/* guarda as fotos para abrir sem internet (só na versão instalada, uma vez por versão das fotos) */
function guardaFotos(){try{if(!("serviceWorker" in navigator)||!navigator.serviceWorker.controller||!navigator.onLine)return;const ks=Object.keys(FT());const v="f"+ks.length;if(localStorage.getItem("pz-coz-fotos")===v)return;let i=0;const vai=()=>{if(i>=ks.length){localStorage.setItem("pz-coz-fotos",v);return}fetch("cozinha/"+ks[i++]+".jpg").catch(()=>{}).then(()=>setTimeout(vai,150))};setTimeout(vai,3000)}catch(e){}}
window.cozinhaAbrir=a=>{abrir(a);guardaFotos()};
window.cozinhaDados={R,ING,EPOCA,CI,TR,faltam}; // para testes
})();
