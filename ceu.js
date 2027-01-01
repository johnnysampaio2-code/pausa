/* Céu — Pausa do Johnny.
   Aprender a ler o céu e se orientar por ele ao longo de 2027.
   Tudo abre sem internet (lições, cálculo do Sol, Lua e Cruzeiro do Sul, pontos com GPS,
   última previsão guardada). Só o Windy ao vivo, o mapa e a atualização da previsão precisam de internet. */
(function(){
const LS="pz-ceu";
const ld=()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}};
const sv=o=>localStorage.setItem(LS,JSON.stringify(o));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- 52 LIÇÕES (1 por semana) ----------
   Cada tema: {t: título, f: fonte, l: [[título, html, prática], ...]} */
const TEMAS=[
{t:"O Sol: seu primeiro ponteiro",f:"Observatório Nacional (ON/MCTI), efemérides; NOAA Solar Calculator; Manual de orientação (Exército Brasileiro, C 21-26)",l:[
["Onde o Sol nasce de verdade",`<ul><li>O Sol só nasce exatamente no leste em dois dias do ano: por volta de 20 de março e 22 de setembro (equinócios).</li><li>No inverno (junho) ele nasce mais para o nordeste. No verão (dezembro), mais para o sudeste. Em Minas, a diferença chega a uns 25° para cada lado.</li><li>O pôr do Sol faz o mesmo espelhado: noroeste em junho, sudoeste em dezembro.</li><li>Então “o Sol nasce no leste” é um bom começo, mas com erro que muda com o mês. A tela <b>Agora no céu</b> mostra o rumo exato de hoje.</li></ul>`,
"Três dias nesta semana, olhe onde o Sol nasce ou se põe a partir do mesmo lugar (janela, varanda). Marque com um ponto fixo (uma árvore, um prédio). Confira na tela Agora no céu o rumo do dia."],
["A sombra do graveto",`<ul><li>Finque um graveto reto no chão, em terreno plano. Marque a ponta da sombra com uma pedrinha.</li><li>Espere 15 minutos. Marque a nova ponta da sombra.</li><li>A linha da 1ª pedra para a 2ª aponta para o <b>leste</b> (a sombra anda ao contrário do Sol). A 1ª pedra é o oeste.</li><li>Fique com o pé esquerdo na 1ª pedra e o direito na 2ª: você está olhando para o <b>norte</b>. Atrás de você, o sul.</li><li>Funciona em qualquer lugar do mundo e em qualquer mês. Erra pouco perto do meio da manhã e do meio da tarde.</li></ul>`,
"Faça o graveto uma vez nesta semana (quintal, praça, trilha). Depois compare com o app Bússola do iPhone (veja a lição da semana 11, sobre norte verdadeiro)."],
["O Sol do meio-dia e o Trópico",`<ul><li>No Brasil ao sul do Trópico de Capricórnio (São Paulo para baixo), o Sol do meio-dia fica sempre ao <b>norte</b>. Sua sombra aponta para o sul.</li><li>Em Minas (cerca de 20° sul) isso vale quase o ano todo. Mas entre o fim de novembro e o fim de janeiro o Sol do meio-dia passa quase em cima da cabeça, e até um pouco ao sul. Nesses dias a sombra some ou aponta para o norte.</li><li>Por isso, no verão mineiro, prefira a sombra do graveto (lição anterior) ao “Sol do meio-dia está ao norte”.</li><li>“Meio-dia solar” quase nunca é 12h00 no relógio. Em Minas costuma cair entre 11h50 e 12h20. A tela Agora no céu mostra.</li></ul>`,
"Num dia desta semana, por volta do meio-dia solar, olhe sua sombra. Ela está curta? Para que lado aponta? Anote no diário do céu."],
["Quanto falta para o Sol se pôr",`<ul><li>Estique o braço, mão deitada, dedos juntos. Encaixe a mão entre a base do Sol e o horizonte.</li><li>Cada dedo vale cerca de 15 minutos. A mão inteira (4 dedos), perto de 1 hora.</li><li>É um cálculo grosseiro: serve para decidir “dá tempo de voltar antes de escurecer?”. Na região dos trópicos o Sol desce quase reto, então funciona razoavelmente bem.</li><li>Nunca olhe direto para o Sol. Olhe para o lado dele, de relance.</li><li>Depois do pôr do Sol ainda há uns 20 a 25 minutos de luz útil (crepúsculo).</li></ul>`,
"Uma tarde nesta semana, meça com a mão. Anote sua estimativa e o horário real do pôr do Sol (está na tela Agora no céu)."]]},

{t:"Cruzeiro do Sul",f:"Observatório Nacional (ON/MCTI), “Orientação pelo céu”; Mourão, R. R. F., Manual do Astrônomo Amador; Manual de orientação (Exército Brasileiro)",l:[
["Achar a cruz",`<ul><li>O Cruzeiro do Sul é uma cruz pequena (cabe na sua mão esticada) de 4 estrelas fortes e uma quinta mais fraca, a <b>Intrometida</b>, fora do centro.</li><li>A estrela do pé da cruz (Acrux) é a mais brilhante. A do topo (Gacrux) é meio alaranjada.</li><li>Procure para o lado sul do céu. Entre março e setembro ela aparece bem alta no começo da noite. Entre dezembro e fevereiro ela só sobe mais tarde, baixa no sudeste.</li><li>Use a tela <b>Agora no céu</b>: o desenho mostra onde a cruz está neste momento, olhando para o sul.</li></ul>`,
"Numa noite limpa desta semana, ache a cruz sem olhar o app. Depois confira no desenho."],
["A Falsa Cruz e os ponteiros",`<ul><li>Existe uma <b>Falsa Cruz</b>: maior, menos brilhante, sem a quinta estrela. Ela fica a oeste do Cruzeiro verdadeiro (mais para a direita quando você olha para o sul).</li><li>O truque para não errar: duas estrelas muito brilhantes, lado a lado, ao leste da cruz. São <b>Alfa e Beta do Centauro</b>, os “ponteiros”. Elas apontam para o Cruzeiro verdadeiro.</li><li>Alfa do Centauro é o sistema estelar mais perto do Sol (uns 4,4 anos-luz).</li></ul>`,
"Ache os dois ponteiros e siga a linha deles até a cruz. Tente achar também a Falsa Cruz."],
["Do Cruzeiro até o Sul",`<ol><li>Pegue o braço maior da cruz: do topo (Gacrux) até o pé (Acrux).</li><li>Prolongue essa linha, a partir do pé, cerca de <b>4,5 vezes</b> o tamanho da cruz. Ali está o <b>polo sul celeste</b>, um ponto vazio do céu que não se mexe.</li><li>Confira com os ponteiros: trace uma linha entre Alfa e Beta do Centauro; do meio dela, saia uma linha perpendicular em direção à cruz. Onde ela cruza o prolongamento da cruz, é o polo.</li><li>Desça reto do polo até o horizonte: ali é o <b>sul</b>. Escolha uma árvore ou morro nessa direção para guardar.</li></ol><p>O polo fica acima do horizonte na mesma altura da sua latitude: em Minas, uns 20° (dois punhos fechados).</p>`,
"Ache o sul pelo Cruzeiro e marque um ponto na paisagem. No dia seguinte, confira com a sombra do graveto."],
["A cruz gira: um relógio de estrelas",`<ul><li>Ao longo da noite a cruz gira em volta do polo sul, no sentido horário, como um ponteiro. Dá uma volta a cada dia (23h56).</li><li>Ela pode estar de pé, deitada ou de cabeça para baixo. O método do polo funciona em qualquer posição.</li><li>A cada mês, a mesma posição acontece 2 horas mais cedo. Por isso no verão você vê a cruz tarde da noite, e no inverno logo depois de escurecer.</li><li>Em Minas a cruz não fica visível a noite toda: em parte da noite ela se esconde abaixo do horizonte, no sul. Aí use os ponteiros ou espere.</li></ul>`,
"Olhe a cruz duas vezes na mesma noite, com 2 horas de diferença. Desenhe as duas posições."]]},

{t:"Medir, caminhar e voltar",f:"Manual de orientação (Exército Brasileiro, C 21-26); Confederação Brasileira de Orientação (CBO); Apple, Suporte da Bússola do iPhone",l:[
["Medir o céu com a mão",`<p>Com o braço bem esticado:</p><ul><li><b>Dedo mínimo</b>: cerca de 1°.</li><li><b>Três dedos do meio juntos</b>: cerca de 5°.</li><li><b>Punho fechado</b>: cerca de 10°.</li><li><b>Mão aberta</b> (polegar ao mínimo): cerca de 20°.</li></ul><p>Do horizonte até em cima da cabeça são 90° (uns 9 punhos). O Cruzeiro do Sul tem uns 6° de altura. O polo sul fica a uns 20° do horizonte em Minas.</p>`,
"Meça com a mão a altura da Lua ou de uma estrela e compare com a altura que a tela Agora no céu mostra."],
["Andar reto numa direção",`<ul><li>Depois de achar a direção (pelo Sol, pela cruz), escolha um <b>ponto de referência distante</b> nela: uma árvore diferente, um morro, uma torre.</li><li>Ande até ele. Ao chegar, escolha o próximo ponto na mesma direção. Sem referência, quase todo mundo anda em círculos.</li><li>Conte passos: a cada 2 passos (passo duplo), um adulto anda perto de 1,5 m no plano. Meça o seu: conte os passos duplos em 100 m.</li><li>No mato fechado, use referências mais próximas.</li></ul>`,
"Meça seu passo duplo em 100 m (pista, rua com número de metros no app Mapas). Anote no diário."],
["Norte verdadeiro e norte da bússola",`<ul><li>O Sol e as estrelas mostram o <b>norte verdadeiro</b> (o eixo da Terra).</li><li>A bússola aponta para o <b>norte magnético</b>. No Sudeste do Brasil a diferença é grande: por volta de 21° a 23°. A agulha aponta a oeste do norte verdadeiro.</li><li>No iPhone: Ajustes &gt; Bússola &gt; ligue <b>Usar Norte Verdadeiro</b>. Assim o app Bússola conversa com o céu.</li><li>Com bússola de verdade, some essa diferença ou use um mapa com a declinação marcada.</li></ul>`,
"Ligue o Norte Verdadeiro no iPhone. Ache o sul pelo Sol e confira no app Bússola."],
["Voltar pelo mesmo caminho",`<ul><li>O rumo de volta é o rumo de ida mais (ou menos) 180°. Foi para o norte (0°)? Volta para o sul (180°). Foi para 60°? Volta para 240°.</li><li>Antes de sair do carro ou da trilha principal, marque o ponto no app (tela <b>Meus pontos</b>). O GPS do iPhone funciona sem internet.</li><li>A tela mostra a distância e o rumo para voltar, e traduz o rumo em céu: “o Sol está à sua direita”, “o sul fica um pouco à esquerda”.</li><li>Olhe para trás de vez em quando na ida: o caminho visto na volta parece outro.</li></ul>`,
"Numa caminhada curta, marque o ponto de saída e, na volta, tente achar o rumo pelo Sol antes de olhar a seta."]]},

{t:"A Lua",f:"Observatório Nacional (ON/MCTI), fases da Lua; Royal Observatory Greenwich, “The Moon”; NASA Moon facts",l:[
["As fases e o “C”",`<ul><li>A Lua não tem luz própria: o lado iluminado sempre aponta para o Sol.</li><li>Aqui no hemisfério sul, a Lua <b>crescente</b> tem forma de <b>C</b> (iluminada à esquerda). A minguante parece um D virado. No hemisfério norte é o contrário.</li><li>Perto do equador e nos trópicos, a Lua fina muitas vezes aparece deitada, como um sorriso, logo depois do pôr do Sol.</li><li>Ciclo completo: cerca de 29,5 dias.</li></ul>`,
"Olhe a Lua em 3 noites desta semana e desenhe a forma. Ela está crescendo ou diminuindo?"],
["Onde a Lua está em cada fase",`<ul><li><b>Crescente</b>: aparece à tarde e no começo da noite, no oeste, depois do Sol.</li><li><b>Cheia</b>: nasce no leste na hora em que o Sol se põe no oeste e fica no céu a noite toda.</li><li><b>Minguante</b>: nasce de madrugada no leste e ainda aparece de manhã.</li><li><b>Nova</b>: está junto do Sol, não dá para ver. É a melhor semana para ver estrelas.</li></ul>`,
"Sem olhar o app, diga em que fase a Lua está só pela hora e lugar em que ela aparece. Depois confira."],
["A Lua atrasa 50 minutos por dia",`<ul><li>A Lua nasce, em média, uns 50 minutos mais tarde a cada dia.</li><li>Se hoje ela nasceu às 19h, daqui a uma semana vai nascer perto da 1h da manhã.</li><li>Isso ajuda a planejar trilha noturna: Lua cheia dá luz a noite toda; minguante só depois da meia-noite.</li></ul>`,
"Anote a hora em que vê a Lua nascer (ou a altura dela numa hora fixa) em 2 dias seguidos."],
["Achar direção pela Lua",`<ul><li>O lado iluminado da Lua aponta para onde o Sol está (ou acabou de se pôr). Lua crescente depois do pôr do Sol: o lado claro aponta para o <b>oeste</b>.</li><li>Lua cheia à meia-noite solar fica no ponto mais alto do caminho dela, sobre a linha norte-sul. No verão ela fica bem ao norte; no inverno, quase em cima da cabeça, um pouco ao sul.</li><li>Lua cheia nasce no leste quando o Sol se põe no oeste: um par de referências grátis.</li><li>A Lua é <b>aproximada</b>: use para confirmar, e a cruz ou o Sol para decidir.</li></ul>`,
"Numa noite de Lua crescente, aponte o oeste pelo lado iluminado e confira com o pôr do Sol do mesmo dia."]]},

{t:"Outras estrelas e planetas",f:"Observatório Nacional (ON/MCTI); União Astronômica Internacional (IAU), constelações; NASA, “Night Sky Network”",l:[
["Três Marias: o leste e o oeste",`<ul><li>As Três Marias (cinturão de Órion) são três estrelas iguais em fila.</li><li>A primeira delas (Mintaka) está quase exatamente no equador do céu. Por isso as Três Marias <b>nascem no leste</b> e <b>se põem no oeste</b>, com erro pequeno, em qualquer época.</li><li>Aparecem à noite de dezembro a abril. No verão mineiro ficam no alto, perto do meio da noite.</li></ul>`,
"Numa noite desta semana, ache as Três Marias e veja em que direção elas estão. Se estiverem baixas, é o leste ou o oeste."],
["Escorpião e o inverno",`<ul><li>No inverno (junho a agosto), a constelação do <b>Escorpião</b> fica bem alta à noite: uma curva de estrelas com uma estrela vermelha no “coração”, <b>Antares</b>.</li><li>Quando o Escorpião está alto, o Cruzeiro do Sul está a sudoeste, e a Via Láctea passa por cima da sua cabeça.</li><li>No verão, o Escorpião só aparece de madrugada.</li></ul>`,
"Se estiver em mês de Escorpião, ache Antares. Se não, use o desenho do app para saber quando ele volta."],
["Estrela ou planeta?",`<ul><li>Estrelas piscam (cintilam) porque são um ponto de luz e o ar mexe a luz. Planetas quase não piscam: têm um disquinho.</li><li>Vênus é o ponto mais brilhante depois da Lua: aparece só perto do pôr ou do nascer do Sol (“estrela d'alva”).</li><li>Júpiter é muito brilhante e pode ficar no céu a noite toda. Marte é alaranjado.</li><li>Planetas andam sempre perto da mesma faixa do céu por onde o Sol e a Lua passam.</li><li>A Estrela Polar <b>não</b> aparece em Minas: fica abaixo do horizonte norte.</li></ul>`,
"Ache um ponto muito brilhante que não pisca. É um planeta? Qual?"],
["Enxergar no escuro",`<ul><li>O olho leva de 20 a 30 minutos para se adaptar ao escuro. Uma olhada no celular claro estraga parte disso.</li><li>Use luz vermelha (lanterna com filtro, ou o iPhone em Ajustes &gt; Acessibilidade &gt; Tela &gt; Filtros de Cor &gt; Filtro de Cor, vermelho).</li><li>Olhe “de lado”: estrelas fracas aparecem melhor com o canto do olho.</li><li>Céu de cidade esconde a maioria das estrelas. Na trilha, longe das luzes, o céu muda completamente.</li></ul>`,
"Numa noite, fique 20 minutos sem tela olhando o céu. Conte quantas estrelas vê dentro do Cruzeiro (de 4 a 5 é céu claro)."]]},

{t:"Nuvens altas: o recado de longe",f:"Organização Meteorológica Mundial (OMM), Atlas Internacional de Nuvens; INMET, Glossário; Met Office (Reino Unido), “Cloud spotting guide”",l:[
["Cirrus: os fios lá no alto",`<ul><li>Nuvens finas, brancas, em fios ou “cabelos”, bem altas (acima de 6 km). São feitas de gelo.</li><li>Sozinhas e paradas, costumam significar tempo bom.</li><li>Se aumentam e vão cobrindo o céu, muitas vezes avisam que um sistema de chuva vem chegando em 1 a 2 dias.</li><li>Elas mostram a direção do vento lá no alto pelo sentido dos fios.</li></ul>`,
"Fotografe um céu com cirrus. Anote se choveu nos 2 dias seguintes."],
["Cirrostratus e o halo",`<ul><li>Um véu branco, fininho, que deixa o Sol ou a Lua aparecerem, às vezes com um <b>anel em volta</b> (halo de 22°, uma mão aberta de raio).</li><li>O halo é luz passando por cristais de gelo.</li><li>Ditado: “Lua com anel, chuva a granel”. Tem alguma base (o véu costuma vir na frente de frentes e sistemas de chuva), mas não é garantia: muitas vezes não chove. <b>Evidência fraca a moderada.</b></li></ul>`,
"Se vir um halo no Sol ou na Lua, anote e veja se chove em até 24 horas."],
["Cirrocumulus: o céu “empedrado”",`<ul><li>Bolinhas brancas pequenas e altas, em filas, como escamas de peixe.</li><li>Ditado: “céu pedrento, chuva ou vento”. De novo: às vezes sim, às vezes não.</li><li>Elas mostram instabilidade no alto. Sozinhas não decidem nada; junte com vento e outras nuvens.</li></ul>`,
"Aprenda a diferença: bolinhas pequenas (cirrocumulus, lá em cima) e bolas maiores (altocumulus, mais baixo). Punho fechado: se cada bolinha é menor que o dedo mínimo, é cirrocumulus."],
["A sequência da mudança",`<p>Um sinal sozinho engana. O que vale é a <b>sequência</b>:</p><ol><li>Cirrus aparecendo e aumentando.</li><li>Véu de cirrostratus (halo).</li><li>O véu engrossa, o Sol fica como atrás de um vidro fosco (altostratus).</li><li>Nuvens baixando e escurecendo: chuva em horas.</li></ol><p>Quando você vê essa escada descendo ao longo de um dia, a chance de chuva é bem maior do que por um sinal só.</p>`,
"Escolha um dia e olhe o céu de manhã, à tarde e à noite. Anote as nuvens. Tente prever o dia seguinte e confira."]]},

{t:"Nuvens médias e baixas",f:"OMM, Atlas Internacional de Nuvens; INMET, Glossário",l:[
["Altocumulus e altostratus",`<ul><li><b>Altocumulus</b>: “carneirinhos” médios, bolas cinza e brancas em grupos.</li><li>Altocumulus de manhã num dia quente e úmido pode anunciar trovoada à tarde.</li><li><b>Altostratus</b>: uma camada cinza que cobre o céu. O Sol aparece como uma mancha clara, sem sombra nítida. Muitas vezes vem antes de chuva contínua.</li></ul>`,
"Ache um dia de altostratus: olhe se sua sombra fica apagada."],
["Stratus e neblina",`<ul><li><b>Stratus</b>: camada baixa, cinza, sem forma, que pode esconder o alto dos morros. Neblina é um stratus no chão.</li><li>Neblina de manhã no vale, depois de noite limpa e sem vento, costuma se desfazer até o meio da manhã e dar lugar a dia bom.</li><li>Na serra, neblina esconde referências: é hora de usar o rumo e os pontos marcados.</li></ul>`,
"Numa manhã de neblina, anote a hora que ela some. E como ficou o dia."],
["Stratocumulus",`<ul><li>Camada baixa de bolas cinza grandes (cada uma do tamanho do seu punho ou maior), com pedaços de céu azul.</li><li>Comum no inverno e depois de frente fria. Pode dar garoa, raramente chuva forte.</li></ul>`,
"Tente diferenciar stratocumulus (baixo, bolas grandes) de altocumulus (mais alto, bolas menores)."],
["Nimbostratus: chuva que não para",`<ul><li>Camada grossa, escura, sem forma, que cobre tudo e dá chuva contínua por horas.</li><li>Diferente da pancada de verão: não tem trovão nem bigorna. Chuva mais constante, mais fraca, mais longa.</li><li>Na trilha, chuva longa molha tudo e esfria: roupa seca no saco estanque.</li></ul>`,
"Num dia de chuva contínua, olhe o céu: é uma camada só? Tem trovão?"]]},

{t:"Nuvens que crescem",f:"OMM, Atlas Internacional de Nuvens; INPE/CPTEC, “Pancadas de chuva”; ELAT/INPE, Grupo de Eletricidade Atmosférica",l:[
["Cumulus de tempo bom",`<ul><li>Bolas brancas de algodão, base reta, espalhadas no céu azul.</li><li>Aparecem de manhã com o calor e somem no fim da tarde. Se ficam baixas e pequenas, o dia segue bom.</li><li>A base reta marca a altura em que o ar esfria o suficiente para virar nuvem.</li></ul>`,
"Observe cumulus numa manhã: anote a hora que aparecem e se crescem."],
["Quando o algodão vira torre",`<ul><li>Se antes do meio-dia os cumulus já estão crescendo para cima, com topos em “couve-flor” (<b>cumulus congestus</b>), há grande chance de pancada à tarde.</li><li>Sinal que vale: crescimento rápido para o alto. Em 30 a 60 minutos uma torre pode virar tempestade.</li><li>Na trilha: viu torres crescendo cedo, planeje estar fora do alto do morro e do rio até as 13h.</li></ul>`,
"Num dia quente e úmido, olhe o céu às 10h e às 12h. As nuvens cresceram para cima?"],
["Cumulonimbus e a bigorna",`<ul><li>A nuvem de tempestade: enorme, escura na base, com o topo espalhado em forma de <b>bigorna</b> (topo achatado).</li><li>Traz raio, vento forte, chuva forte e às vezes granizo.</li><li>A bigorna se espalha para o lado em que a tempestade vai. Se ela aponta para você, a tempestade vem na sua direção.</li><li>Base escura com “cortina” de chuva embaixo: ali já está chovendo forte.</li></ul>`,
"Fotografe (de longe e em segurança) uma nuvem de tempestade. Ache a bigorna e para onde ela aponta."],
["A hora da pancada em Minas",`<ul><li>No verão de Minas (outubro a março), o calor da manhã e a umidade formam pancadas quase sempre entre <b>13h e 19h</b>.</li><li>Por isso trilha de verão: saia cedo, esteja no ponto mais alto de manhã e de volta até o começo da tarde.</li><li>No inverno (maio a setembro) é seco: tempestade é rara, mas o frio de madrugada e o vento na serra pesam mais.</li></ul>`,
"Nesta semana, anote a hora das chuvas onde você mora. Bate com a janela 13h–19h?"]]},

{t:"Vento",f:"Escala Beaufort (Met Office/OMM); INMET, Glossário; Whiteman, C. D., Mountain Meteorology (Oxford, 2000)",l:[
["De onde vem o vento",`<ul><li>O nome do vento é de <b>onde ele vem</b>. Vento sul vem do sul (e vai para o norte).</li><li>Para sentir: fique parado, vire o rosto até o vento bater igual nas duas orelhas. Você está olhando para de onde ele vem.</li><li>Fumaça, bandeira, grama alta e nuvens baixas mostram a direção.</li></ul>`,
"Três vezes nesta semana, descubra de onde vem o vento e anote (use o sul pelo Sol para dar o nome)."],
["A força do vento sem aparelho",`<p>Escala Beaufort, versão terra:</p><ul><li><b>0–1</b>: fumaça sobe reta ou quase.</li><li><b>2–3</b>: folhas fazem barulho; bandeirinha estica.</li><li><b>4</b>: galhos pequenos mexem, levanta poeira (20–28 km/h).</li><li><b>5–6</b>: galhos grandes balançam, difícil segurar guarda-chuva (29–49 km/h).</li><li><b>7–8</b>: árvores inteiras balançam, difícil andar, galhos quebram (50–74 km/h). Em trilha de crista, hora de descer.</li></ul>`,
"Dê uma nota de 0 a 8 para o vento em 3 dias e compare com a previsão guardada no app."],
["Brisa de vale e de montanha",`<ul><li>De dia, o Sol esquenta as encostas e o ar <b>sobe</b> pelo vale (brisa de vale). Por isso nuvens se formam no topo dos morros à tarde.</li><li>À noite, o ar frio <b>desce</b> e se junta no fundo do vale (brisa de montanha). O fundo do vale é o lugar mais frio e úmido de madrugada.</li><li>Acampar: nem no topo (vento e raio), nem no fundo do vale (frio, umidade e cabeça d'água). Meia encosta.</li></ul>`,
"Se estiver num lugar com morro, note de manhã cedo e à tarde para onde vai o vento."],
["Vento no alto e nuvens de capuz",`<ul><li>A cada 100 m de subida, a temperatura cai uns 0,6 °C. Num topo de 1.500 m pode estar 5 °C mais frio que na cidade, e o vento piora a sensação.</li><li>Nuvem parada em forma de disco ou “capuz” em cima de um pico (<b>lenticular</b>) mostra vento forte lá em cima, mesmo com calmaria embaixo.</li><li>Nuvem rasgando rápido no topo do morro: vento forte na crista.</li></ul>`,
"Antes da próxima trilha de serra, calcule: altitude do topo menos altitude da cidade, vezes 0,6 °C por 100 m. Leve agasalho para isso."]]},

{t:"Raio e tempestade",f:"ELAT/INPE, Grupo de Eletricidade Atmosférica (proteção contra raios); NOAA/National Weather Service, Lightning Safety; Corpo de Bombeiros MG, cabeça d'água",l:[
["Contar segundos: a que distância está",`<ul><li>Viu o relâmpago? Conte os segundos até o trovão. <b>Segundos ÷ 3 = distância em km</b>.</li><li>Ouviu trovão, você já está ao alcance de um raio (eles caem até 15 km longe da tempestade).</li><li>Menos de 30 segundos (10 km): procure abrigo agora.</li><li>Espere <b>30 minutos</b> depois do último trovão para sair.</li></ul><p>O Brasil é um dos países com mais raios do mundo. Veja também o tópico “Raio e tempestade” da Biblioteca de preparo.</p>`,
"Na próxima trovoada, conte os segundos e calcule a distância. A tempestade está chegando ou indo?"],
["Quando voltar da trilha",`<p>Volte ou mude o plano se:</p><ul><li>As nuvens crescem em torres antes do meio-dia.</li><li>O céu escurece rápido a oeste ou sudoeste.</li><li>O vento muda de repente e esfria (rajada que vem antes da tempestade).</li><li>Você ouve o primeiro trovão.</li></ul><p>A decisão mais segura é a de <b>antes</b>: quem decide cedo não precisa correr.</p>`,
"Escreva no diário sua regra de volta (ex.: “primeiro trovão, desço”) e leve na próxima trilha."],
["Onde ficar e onde não ficar",`<ul><li>Lugar mais seguro: construção fechada ou carro fechado (de lata, janelas fechadas).</li><li>Saia de topo de morro, crista, campo aberto, água, e de perto de árvore isolada, cerca de arame e torre.</li><li>Sem abrigo: desça para terreno mais baixo (mas não para leito de rio), espalhe o grupo uns 15 m entre as pessoas.</li><li>Agachar com pés juntos é só o último recurso: não deixa você seguro.</li></ul>`,
"Na próxima trilha, aponte no caminho onde seria o abrigo mais próximo em caso de tempestade."],
["Depois da chuva: cabeça d'água",`<ul><li>Chuva forte na cabeceira de um rio pode fazer a água subir em minutos, mesmo com sol onde você está. É a <b>cabeça d'água</b>, comum em cachoeiras de Minas.</li><li>Sinais: água ficando barrenta, galhos e folhas descendo, barulho mais forte, nível subindo.</li><li>Viu um sinal: saia da água e do leito na hora, para o alto, pelo lado em que você está.</li><li>Em dia de pancada, não fique em cachoeira à tarde.</li></ul>`,
"Antes de entrar numa cachoeira, olhe o céu rio acima. Tem nuvem carregada lá?"]]},

{t:"Frentes e mudanças de tempo",f:"INPE/CPTEC, “Frentes frias”; INMET; Met Office, folclore do tempo (“Red sky at night”)",l:[
["Frente fria no Sudeste",`<ul><li>Frentes frias chegam ao Sudeste vindas do <b>sul e sudoeste</b>.</li><li>Antes: calor abafado, vento de norte ou noroeste, nuvens altas chegando do sudoeste.</li><li>Na passagem: vento vira para sul ou sudeste, temperatura cai, chuva e às vezes trovoada.</li><li>Depois: céu limpo, ar seco, frio principalmente de madrugada.</li></ul>`,
"Quando a previsão anunciar frente fria, observe os sinais um dia antes e no dia."],
["Céu vermelho",`<ul><li>Ditado: “céu vermelho à tarde, bom tempo amanhã; céu vermelho de manhã, chuva”.</li><li>Faz algum sentido onde o tempo anda de oeste para leste (céu limpo no oeste à tarde deixa o Sol avermelhar as nuvens).</li><li>No Brasil tropical isso vale pouco. <b>Evidência fraca.</b> Use só junto com outros sinais.</li></ul>`,
"Anote as tardes de céu vermelho desta semana e o tempo do dia seguinte."],
["Orvalho e noite limpa",`<ul><li>Noite limpa e sem vento esfria rápido: aparece orvalho na grama de manhã. Geralmente o dia seguinte é bom.</li><li>Sem orvalho numa manhã que era para ter: pode haver nuvem ou vento chegando.</li><li>Noite limpa de inverno em vale: geada em lugar alto de Minas é possível.</li><li>Acampar em noite limpa: mais frio. Em noite nublada: mais quente.</li></ul>`,
"Três manhãs, veja se tem orvalho e compare com o céu da noite anterior."],
["Juntar os sinais",`<p>Nenhum sinal sozinho é confiável. Faça uma conta simples:</p><ul><li>Cada sinal de piora vale 1 ponto: nuvens altas aumentando, halo, torres crescendo cedo, vento virando, calor abafado.</li><li>Cada sinal de tempo bom tira 1: orvalho de manhã, cumulus pequenos, céu limpo no oeste à tarde.</li><li>3 ou mais pontos: prepare-se para chuva. Com a previsão na mão, confira.</li></ul>`,
"Faça a conta por 5 dias e compare com o que aconteceu. Quantas você acertou?"]]},

{t:"Ditados, mitos e a previsão",f:"Met Office, “Weather lore”; Organização Meteorológica Mundial; Windy.com (modelos ECMWF, GFS)",l:[
["O musgo não aponta o sul",`<ul><li>“O musgo cresce do lado sul da árvore”: <b>mito</b> para orientação. Ele cresce onde é mais úmido e sombreado, que muda com o terreno, as árvores em volta e o vento.</li><li>Formigueiros, cupinzeiros e “lado mais verde”: também não servem.</li><li>Confie no céu (Sol, cruz, Três Marias) e nos pontos marcados.</li></ul>`,
"Na próxima trilha, olhe 5 árvores com musgo e veja para que lado ele está. Bate?"],
["Animais e o tempo",`<ul><li>Formigas em fila, andorinhas voando baixo, sapos cantando: muitos ditados.</li><li>Alguns têm explicação (insetos voam mais baixo com ar úmido, e as aves vão atrás), mas são sinais fracos e tardios.</li><li><b>Evidência fraca.</b> Servem como curiosidade, não como decisão.</li></ul>`,
"Escolha um ditado de animal e teste por 2 semanas no diário."],
["Como ler a previsão (Windy)",`<ul><li>Camada <b>Vento</b>: setas e cor. Veja rajadas no alto do morro, não só na cidade.</li><li>Camada <b>Chuva</b>: mm por hora. Acima de 5 mm/h é chuva forte.</li><li>Camada <b>CAPE</b> (energia para tempestade) e <b>Raios</b>: CAPE alto (acima de 1.000) à tarde = risco de trovoada.</li><li>Veja a previsão de 2 modelos (ECMWF e GFS). Se concordam, confie mais.</li><li>Quanto mais longe a data, menos confiável: até 3 dias é bom; 7 dias é tendência.</li></ul>`,
"Antes de um fim de semana, abra a previsão no app e anote o que espera. Depois compare com o céu."],
["Previsão e céu juntos",`<ul><li>A previsão diz o que deve acontecer na região. O céu mostra o que está acontecendo <b>onde você está, agora</b>.</li><li>Na trilha, quando o céu contradiz a previsão, <b>o céu manda</b>.</li><li>Antes de sair: leia a previsão e guarde uma cópia no app (funciona offline). Durante: olhe o céu de 30 em 30 minutos.</li></ul>`,
"Na próxima trilha, faça uma parada a cada 30 minutos só para olhar o céu por 1 minuto."]]},

{t:"Tudo junto",f:"Revisão das lições anteriores",l:[
["Orientação de dia, sem app",`<ul><li>Sombra do graveto, Sol do meio-dia (lembre do verão mineiro), nascer e pôr do Sol com o erro do mês.</li><li>Faça tudo sem o app e só depois confira.</li></ul>`,
"Ache o sul de dia por 2 métodos e anote quantos graus cada um errou (use o treino Achar o sul)."],
["Orientação à noite, sem app",`<ul><li>Cruzeiro e ponteiros até o polo. Três Marias para leste e oeste. Lua como confirmação.</li><li>Faça no escuro, com olho adaptado, sem celular.</li></ul>`,
"Ache o sul à noite por 2 métodos e confira no treino."],
["Planejar uma trilha pelo tempo",`<ol><li>2 dias antes: previsão (vento, chuva, CAPE).</li><li>Na véspera: guarde a previsão no app e marque o ponto de partida.</li><li>No dia, cedo: olhe o céu (cumulus crescendo? cirrus aumentando?).</li><li>Regra de volta escrita. Hora limite para estar fora do alto.</li></ol>`,
"Planeje uma trilha real com esse roteiro."],
["Seu ano de céu",`<ul><li>Releia seu diário do céu. Quais sinais funcionaram onde você vive?</li><li>Escolha 3 que mais acertaram: eles são seus.</li><li>O app continua com você, mas agora o celular pode ficar no bolso.</li></ul>`,
"Escreva no diário seus 3 sinais mais confiáveis e seus 2 métodos preferidos para achar o sul."]]}
];
const LICOES=[];TEMAS.forEach((t,ti)=>t.l.forEach((l,li)=>LICOES.push({ti,li,tema:t.t,f:t.f,t:l[0],h:l[1],p:l[2]})));

/* ---------- ASTRONOMIA (cálculo próprio, sem internet) ---------- */
const R=Math.PI/180,D=180/Math.PI;
const nrm=a=>((a%360)+360)%360;
const dias=dt=>dt.getTime()/86400000-10957.5; // dias desde J2000.0
function sol(dt){const n=dias(dt),L=nrm(280.460+0.9856474*n),g=nrm(357.528+0.9856003*n)*R;
 const lam=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*R,eps=(23.439-0.0000004*n)*R;
 return{ra:nrm(Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam))*D),dec:Math.asin(Math.sin(eps)*Math.sin(lam))*D,lon:lam*D}}
function lua(dt){const n=dias(dt),T=n/36525,s=x=>Math.sin(x*R);
 const lam=218.32+481267.881*T+6.29*s(135.0+477198.87*T)-1.27*s(259.3-413335.36*T)+0.66*s(235.7+890534.22*T)+0.21*s(269.9+954397.74*T)-0.19*s(357.5+35999.05*T)-0.11*s(186.5+966404.03*T);
 const bet=5.13*s(93.3+483202.02*T)+0.28*s(228.2+960400.89*T)-0.28*s(318.3+6003.15*T)-0.17*s(217.6-407332.21*T);
 const eps=23.439*R,l=lam*R,b=bet*R;
 const ra=Math.atan2(Math.sin(l)*Math.cos(eps)-Math.tan(b)*Math.sin(eps),Math.cos(l))*D;
 const dec=Math.asin(Math.sin(b)*Math.cos(eps)+Math.cos(b)*Math.sin(eps)*Math.sin(l))*D;
 return{ra:nrm(ra),dec,lon:nrm(lam)}}
function altaz(ra,dec,dt,lat,lon){const n=dias(dt),lst=nrm(280.46061837+360.98564736629*n+lon),H=(lst-ra)*R,f=lat*R,d=dec*R;
 const alt=Math.asin(Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(H));
 const az=Math.atan2(-Math.cos(d)*Math.sin(H),Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.cos(H)*Math.sin(f));
 return{alt:alt*D,az:nrm(az*D)}}
const hms=(h,m,s)=>(h+m/60+s/3600)*15,dms=(d,m,s)=>-(d+m/60+s/3600);
/* coordenadas J2000 (catálogo Hipparcos). Erro de precessão até 2027 < 0,4°, desprezível aqui. */
const EST={
 acrux:{n:"Acrux (pé)",ra:hms(12,26,35.9),dec:dms(63,5,57),m:0.8},
 gacrux:{n:"Gacrux (topo)",ra:hms(12,31,10.0),dec:dms(57,6,48),m:1.6},
 mimosa:{n:"Mimosa",ra:hms(12,47,43.3),dec:dms(59,41,19),m:1.3},
 delta:{n:"Pálida",ra:hms(12,15,8.7),dec:dms(58,44,56),m:2.8},
 intro:{n:"Intrometida",ra:hms(12,21,21.6),dec:dms(60,24,4),m:3.6},
 acen:{n:"Alfa do Centauro",ra:hms(14,39,36.5),dec:dms(60,50,2),m:-0.3},
 bcen:{n:"Beta do Centauro",ra:hms(14,3,49.4),dec:dms(60,22,23),m:0.6},
 mintaka:{n:"Três Marias",ra:hms(5,32,0.4),dec:-0.30,m:2.2},
 antares:{n:"Antares (Escorpião)",ra:hms(16,29,24.5),dec:dms(26,25,55),m:1.0},
 sirius:{n:"Sirius",ra:hms(6,45,8.9),dec:dms(16,42,58),m:-1.5},
 betel:{n:"Betelgeuse",ra:hms(5,55,10.3),dec:7.407,m:0.5},
 rigel:{n:"Rigel",ra:hms(5,14,32.3),dec:dms(8,12,6),m:0.1}};
function faseLua(dt){const e=nrm(lua(dt).lon-sol(dt).lon),ilum=(1-Math.cos(e*R))/2,cres=e<180;
 let nome;if(ilum<0.03)nome="Nova";else if(ilum>0.97)nome="Cheia";else if(ilum>0.45&&ilum<0.55)nome=cres?"Quarto crescente":"Quarto minguante";else nome=cres?(ilum<0.5?"Crescente fina":"Crescente gibosa"):(ilum<0.5?"Minguante fina":"Minguante gibosa");
 return{e,ilum,cres,nome}}
function eventosSol(dt,lat,lon){ // nascer, meio-dia solar, pôr (varre o dia a cada 2 min)
 const d0=new Date(dt);d0.setHours(0,0,0,0);let ant=null,nas=null,por=null,maxA=-99,meio=null;
 for(let m=0;m<=1440;m+=2){const t=new Date(d0.getTime()+m*60000),s=sol(t),a=altaz(s.ra,s.dec,t,lat,lon).alt;
  if(ant!==null){if(ant<-0.833&&a>=-0.833)nas=t;if(ant>=-0.833&&a<-0.833)por=t}if(a>maxA){maxA=a;meio=t}ant=a}
 return{nas,por,meio,maxA}}
const rumoNome=a=>["N","NNE","NE","ENE","L","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"][Math.round(nrm(a)/22.5)%16];
const hh=t=>t?t.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"—";
const difAng=(a,b)=>{let d=nrm(a-b);if(d>180)d-=360;return d}; // a relativo a b: + = à direita
function relSol(rumo,dt,lat,lon){ // traduz um rumo em "onde fica em relação ao Sol"
 const s=sol(dt),p=altaz(s.ra,s.dec,dt,lat,lon);if(p.alt<-3)return"";
 const d=difAng(rumo,p.az),a=Math.abs(Math.round(d)),pun=Math.round(a/10);
 if(a<8)return"Ande na direção do Sol.";if(a>172)return"Ande de costas para o Sol (Sol atrás de você).";
 return`Com o Sol à sua frente, vá ${a}° para a ${d>0?"direita":"esquerda"} (uns ${pun} punho${pun>1?"s":""} com o braço esticado).`}
function dist(a,b){const f1=a.lat*R,f2=b.lat*R,df=(b.lat-a.lat)*R,dl=(b.lon-a.lon)*R;
 const h=Math.sin(df/2)**2+Math.cos(f1)*Math.cos(f2)*Math.sin(dl/2)**2;return 6371000*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))}
function rumo(a,b){const f1=a.lat*R,f2=b.lat*R,dl=(b.lon-a.lon)*R;
 return nrm(Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))*D)}
const fmtD=m=>m<1000?Math.round(m)+" m":(m/1000).toFixed(m<10000?2:1).replace(".",",")+" km";

/* ---------- LOCAL ---------- */
const PADRAO={lat:-19.92,lon:-43.94,nome:"Belo Horizonte (padrão)"};
function local(){const o=ld();return o.loc||PADRAO}
function pegaGPS(cb,erro){if(!navigator.geolocation)return erro&&erro("Este aparelho não dá a localização.");
 navigator.geolocation.getCurrentPosition(p=>{const o=ld();o.loc={lat:p.coords.latitude,lon:p.coords.longitude,acc:Math.round(p.coords.accuracy),t:Date.now(),nome:"GPS"};sv(o);cb(o.loc)},
  e=>erro&&erro(e.code===1?"Localização negada. No iPhone: Ajustes > Privacidade > Serviços de Localização > Safari (ou o app) > Ao Usar.":"Não consegui o GPS agora. Tente em lugar aberto."),{enableHighAccuracy:true,timeout:20000,maximumAge:5000})}

/* ---------- DESENHO: céu olhando para o sul ---------- */
function carta(dt,lat,lon){
 const W=340,K=W/130,H=Math.round(62*K)+10,x=az=>W/2+difAng(az,180)*K,y=al=>H-10-al*K;
 const P={};for(const k in EST)P[k]=altaz(EST[k].ra,EST[k].dec,dt,lat,lon);
 const s=sol(dt),ps=altaz(s.ra,s.dec,dt,lat,lon),dia=ps.alt>-6;
 const vis=p=>p.alt>-2&&p.alt<62&&Math.abs(difAng(p.az,180))<65;
 let g=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;border-radius:12px;background:${dia?"#8fb3c9":"#15192a"}" role="img" aria-label="Céu olhando para o sul">`;
 g+=`<rect x="0" y="${H-10}" width="${W}" height="10" fill="#3b3326"/>`;
 [["SE",135],["SSE",157.5],["S",180],["SSO",202.5],["SO",225]].forEach(([t,a])=>{g+=`<text x="${x(a)}" y="${H-1}" fill="#efe6d6" font-size="9" text-anchor="middle" font-family="monospace">${t}</text>`});
 for(let a=10;a<=60;a+=10)g+=`<line x1="0" x2="${W}" y1="${y(a)}" y2="${y(a)}" stroke="#ffffff14"/>`;
 const pol={alt:Math.abs(lat)*(lat<0?1:-1),az:180};
 const cr=["acrux","gacrux","mimosa","delta","intro"];
 if(vis(P.acrux)&&vis(P.gacrux)){
  const x1=x(P.gacrux.az),y1=y(P.gacrux.alt),x2=x(P.acrux.az),y2=y(P.acrux.alt),xp=x(pol.az),yp=y(pol.alt);
  g+=`<line x1="${x1}" y1="${y1}" x2="${xp}" y2="${yp}" stroke="#e7c36a" stroke-dasharray="3 3" stroke-width="1"/>`;
  g+=`<line x1="${x(P.mimosa.az)}" y1="${y(P.mimosa.alt)}" x2="${x(P.delta.az)}" y2="${y(P.delta.alt)}" stroke="#e7c36a88"/>`;
  g+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e7c36a88"/>`}
 if(pol.alt>0){g+=`<circle cx="${x(180)}" cy="${y(pol.alt)}" r="4" fill="none" stroke="#e7c36a"/><line x1="${x(180)}" x2="${x(180)}" y1="${y(pol.alt)+5}" y2="${H-10}" stroke="#e7c36a" stroke-dasharray="2 3"/><text x="${x(180)+7}" y="${y(pol.alt)+3}" fill="#e7c36a" font-size="9" font-family="monospace">polo sul</text>`}
 for(const k of [...cr,"acen","bcen","antares","mintaka"]){const p=P[k];if(!vis(p))continue;const r=Math.max(1.8,4.2-EST[k].m*0.9);
  g+=`<circle cx="${x(p.az).toFixed(1)}" cy="${y(p.alt).toFixed(1)}" r="${r.toFixed(1)}" fill="${k==="antares"?"#ff9a7a":k==="gacrux"?"#ffd9a8":"#fff"}" opacity="${p.alt<0?0.35:1}"/>`;
  if(k==="gacrux")g+=`<text x="${x(p.az)+6}" y="${y(p.alt)-5}" fill="#e7c36a" font-size="9" font-family="monospace">Cruzeiro</text>`;if(k==="acen"||k==="antares"||k==="mintaka")g+=`<text x="${x(p.az)+5}" y="${y(p.alt)-4}" fill="#cfd6e6" font-size="8" font-family="monospace">${k==="acen"?"ponteiros":EST[k].n}</text>`}
 const ml=lua(dt),pm=altaz(ml.ra,ml.dec,dt,lat,lon);
 if(vis(pm))g+=`<circle cx="${x(pm.az)}" cy="${y(pm.alt)}" r="6" fill="#f4f0dc"/><text x="${x(pm.az)+8}" y="${y(pm.alt)+3}" fill="#f4f0dc" font-size="9" font-family="monospace">Lua</text>`;
 if(vis(ps))g+=`<circle cx="${x(ps.az)}" cy="${y(ps.alt)}" r="8" fill="#ffd34d"/>`;
 g+=`</svg>`;
 const cruzAlt=P.acrux.alt,alto=cruzAlt>0&&P.gacrux.alt>0;
 let txt;
 if(dia)txt="Agora é dia: as estrelas não aparecem. O desenho mostra onde elas estariam. Use o Sol (treino abaixo).";
 else if(alto)txt=`O Cruzeiro está a ${Math.round(cruzAlt)}° de altura (uns ${Math.max(1,Math.round(cruzAlt/10))} punho${Math.round(cruzAlt/10)>1?"s":""}), para o ${rumoNome(P.acrux.az)}. Siga a linha pontilhada até o polo e desça até o horizonte: ali é o sul.`;
 else txt=P.acen.alt>0?"A cruz está abaixo do horizonte agora. Os ponteiros (Alfa e Beta do Centauro) ainda aparecem: ela vai subir perto deles.":"A cruz e os ponteiros estão abaixo do horizonte agora. Use as Três Marias (leste/oeste) ou espere algumas horas.";
 return{svg:g,txt,P,ps,pm}}

/* ---------- PREVISÃO (Open-Meteo, guardada para offline) ---------- */
const WMO={0:"céu limpo",1:"quase limpo",2:"parcialmente nublado",3:"nublado",45:"neblina",48:"neblina com geada",51:"garoa fraca",53:"garoa",55:"garoa forte",61:"chuva fraca",63:"chuva",65:"chuva forte",80:"pancadas fracas",81:"pancadas",82:"pancadas fortes",95:"trovoada",96:"trovoada com granizo",99:"trovoada com granizo"};
function baixaPrev(loc){
 const u=`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat.toFixed(3)}&longitude=${loc.lon.toFixed(3)}&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,cape&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max&timezone=auto&forecast_days=4`;
 return fetch(u,{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const o=ld();o.prev={t:Date.now(),lat:loc.lat,lon:loc.lon,j};sv(o);return o.prev})}
function prevHTML(p){
 if(!p)return`<p class="cu-n">Nenhuma previsão guardada ainda. Com internet, toque em “Atualizar e guardar”.</p>`;
 const j=p.j,idade=(Date.now()-p.t)/3600000,dd=j.daily;
 const velha=idade>24?`<p class="cu-al">⚠ Esta previsão tem ${Math.round(idade/24)} dia(s). Quanto mais velha, menos confiável.</p>`:"";
 let h=`<p class="cu-n">Guardada em ${new Date(p.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})} · ${p.lat.toFixed(2)}, ${p.lon.toFixed(2)}</p>${velha}<div class="cu-dias">`;
 dd.time.forEach((d,i)=>{const dt=new Date(d+"T12:00");h+=`<div><b>${i===0?"Hoje":dt.toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit"})}</b><span>${WMO[dd.weather_code[i]]||"—"}</span><span>${Math.round(dd.temperature_2m_min[i])}° / ${Math.round(dd.temperature_2m_max[i])}°</span><span>chuva ${dd.precipitation_probability_max[i]??"—"}% · ${(dd.precipitation_sum[i]||0).toFixed(0)} mm</span><span>rajada ${Math.round(dd.wind_gusts_10m_max[i])} km/h</span></div>`});
 h+=`</div>`;
 // próximas horas com risco de trovoada
 const hr=j.hourly,ag=Date.now();let linhas="";
 for(let i=0;i<hr.time.length;i++){const t=new Date(hr.time[i]).getTime();if(t<ag-3600000||t>ag+36*3600000)continue;if(new Date(hr.time[i]).getHours()%3)continue;
  const cape=hr.cape[i]||0,tro=[95,96,99].includes(hr.weather_code[i])||cape>1000;
  linhas+=`<tr${tro?' class="cu-risco"':""}><td>${new Date(hr.time[i]).toLocaleString("pt-BR",{weekday:"short",hour:"2-digit"})}h</td><td>${Math.round(hr.temperature_2m[i])}°</td><td>${hr.precipitation_probability[i]??"—"}%</td><td>${Math.round(hr.wind_speed_10m[i])}/${Math.round(hr.wind_gusts_10m[i])} ${rumoNome(hr.wind_direction_10m[i])}</td><td>${Math.round(cape)}</td></tr>`}
 h+=`<details><summary>De 3 em 3 horas (próximas 36 h)</summary><div><table class="cu-t"><tr><th>hora</th><th>temp</th><th>chuva</th><th>vento/rajada km/h (de onde vem)</th><th>CAPE</th></tr>${linhas}</table><p class="cu-n">Linha vermelha: trovoada prevista ou CAPE acima de 1.000 (energia para tempestade).</p></div></details>`;
 return h}


/* ---------- MEUS PDFS (guardados só neste aparelho, IndexedDB) ---------- */
function idb(){return new Promise((ok,no)=>{if(!window.indexedDB)return no("sem");const r=indexedDB.open("pz-ceu-pdf",1);r.onupgradeneeded=()=>r.result.createObjectStore("pdf",{keyPath:"id"});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function pdfTx(modo,fn){return idb().then(db=>new Promise((ok,no)=>{const t=db.transaction("pdf",modo),st=t.objectStore("pdf"),r=fn(st);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)}))}
const pdfLista=()=>pdfTx("readonly",st=>st.getAll());
const pdfPoe=(f)=>pdfTx("readwrite",st=>st.put({id:Date.now()+"",nome:f.name.replace(/\.pdf$/i,""),tam:f.size,t:Date.now(),blob:f}));
const pdfTira=id=>pdfTx("readwrite",st=>st.delete(id));
function meusPdfs(box){
 box.innerHTML=`<p class="cu-n">Manuais em PDF que você escolher ficam guardados <b>só neste iPhone</b> e abrem sem internet. Eles não vão para o site do app (que é público).</p><label class="cu-b" style="text-align:center;display:block;box-sizing:border-box">📄 Escolher PDF do iPhone<input type="file" accept="application/pdf,.pdf" data-pf hidden></label><p class="cu-n" data-pm></p><div data-pl></div>`;
 const pm=box.querySelector("[data-pm]"),pl=box.querySelector("[data-pl]");
 const draw=()=>pdfLista().then(L=>{pl.innerHTML=L.length?L.map(x=>`<div class="cu-pt"><div><b>${esc(x.nome)}</b><br><span class="cu-n">${(x.tam/1048576).toFixed(1).replace(".",",")} MB</span></div><div style="display:flex;gap:6px"><button class="cu-b2" data-po="${x.id}">Abrir</button><button class="cu-b2" data-pd="${x.id}">✕</button></div></div>`).join(""):`<p class="cu-n">Nenhum PDF guardado.</p>`}).catch(()=>{pl.innerHTML=`<p class="cu-n">Este navegador não deixa guardar arquivos aqui. Use o app Arquivos ou Livros do iPhone.</p>`});
 box.querySelector("[data-pf]").onchange=e=>{const f=e.target.files[0];if(!f)return;pm.textContent="Guardando…";pdfPoe(f).then(()=>{pm.textContent="Guardado. Abre sem internet.";draw()}).catch(()=>pm.textContent="Não consegui guardar (pouco espaço?).")};
 pl.onclick=e=>{const d=e.target.closest("[data-pd]");if(d){if(confirm("Apagar este PDF do iPhone?"))pdfTira(d.dataset.pd).then(draw);return}
  const o=e.target.closest("[data-po]");if(!o)return;pdfLista().then(L=>{const x=L.find(y=>y.id===o.dataset.po);if(!x)return;const u=URL.createObjectURL(x.blob);const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)})};
 draw()}


/* ---------- COMECE POR AQUI: trilha por níveis ----------
   [nível, título, faça (10 min), como saber que conseguiu, título da lição para ler mais, estrelas para "onde olhar agora"] */
const NIV=["Primeiros olhares","Orientar-se","Lua, estrelas e planetas","Ler o tempo","Juntar tudo"];
const TRI=[
[0,"Ache as Três Marias","Numa noite limpa, saia por 10 minutos e olhe para o lado leste. Procure três estrelas iguais, em fila, bem juntinhas. Em janeiro, por volta das 21h, elas estão a nordeste, já altas.","Você consegue mostrar as Três Marias para alguém sem olhar o celular.","Três Marias: o leste e o oeste",["mintaka"]],
[0,"Betelgeuse, Rigel e Sirius","Ache de novo as Três Marias. De um lado delas há uma estrela alaranjada (Betelgeuse); do outro, uma branco-azulada (Rigel). Siga a linha das Três Marias para o lado que desce até a estrela mais brilhante da noite: Sirius.","Você aponta as três e sabe dizer qual é a alaranjada.","const:orion",["betel","rigel","sirius"]],
[0,"Veja o céu girar","Olhe as Três Marias e anote onde estão (perto de que árvore, prédio ou antena). Volte 2 horas depois, no mesmo lugar. Elas andaram para o oeste, como o Sol faz de dia.","Você percebeu sozinho que as estrelas nascem no leste e se põem no oeste.","A cruz gira: um relógio de estrelas",["mintaka"]],
[0,"Ache o Cruzeiro do Sul","Olhe para o sul. Procure uma cruz pequena de 4 estrelas e uma quinta mais fraca. Dois pontos muito brilhantes ao lado (os ponteiros) mostram o caminho. De dezembro a fevereiro ela só fica alta de madrugada; de abril a setembro, logo que escurece.","Você acha a cruz verdadeira e não confunde com a Falsa Cruz.","Achar a cruz",["acrux","acen"]],
[1,"Do Cruzeiro até o Sul","Prolongue o braço maior da cruz 4,5 vezes, a partir do pé. Desça reto até o horizonte. Marque uma árvore ou morro nessa direção.","No dia seguinte, a sombra do graveto confirma o sul que você marcou.","Do Cruzeiro até o Sul",["acrux"]],
[1,"A sombra do graveto","De dia, finque um graveto, marque a ponta da sombra, espere 15 minutos e marque de novo. A linha da 1ª para a 2ª marca aponta para o leste.","Você acha o norte e o sul só com um graveto e duas pedrinhas.","A sombra do graveto",[]],
[1,"Onde o Sol nasce hoje","Olhe onde o Sol nasce ou se põe de um lugar fixo. Confira em Agora no céu o rumo exato de hoje.","Você sabe que o Sol só nasce exato no leste em março e setembro, e para que lado ele está desviado neste mês.","Onde o Sol nasce de verdade",[]],
[1,"Meça o céu com a mão","Braço esticado: dedo mínimo 1°, três dedos 5°, punho 10°, mão aberta 20°. Meça a altura da Lua ou de uma estrela e compare com o app.","Sua medida bate com o app com erro de até 10° (um punho).","Medir o céu com a mão",[]],
[1,"Treino: ache o sul com erro pequeno","Na aba Agora no céu, faça o treino Achar o sul, de dia pelo Sol ou de noite pelo Cruzeiro.","Seu erro fica abaixo de 20° em dois treinos seguidos.","Norte verdadeiro e norte da bússola",[]],
[1,"Marque um ponto e volte","Numa caminhada curta, marque o ponto de saída na aba Pontos. Na volta, tente achar o rumo pelo Sol antes de olhar o app.","Você voltou ao ponto usando o céu e o app só confirmou.","Voltar pelo mesmo caminho",[]],
[2,"As fases e o C","Olhe a Lua em 3 noites diferentes e desenhe a forma.","Você diz se a Lua está crescendo (C) ou minguando (D) só de olhar.","As fases e o “C”",[]],
[2,"Onde a Lua está","Sem olhar o app, diga a fase da Lua só pela hora e pelo lugar em que ela aparece. Depois confira.","Você acerta a fase em 2 de 3 tentativas.","Onde a Lua está em cada fase",[]],
[2,"Planeta ou estrela?","Procure um ponto muito brilhante que não pisca. Veja se ele anda perto da faixa por onde passam o Sol e a Lua.","Você reconhece Vênus ou Júpiter quando aparecem.","Estrela ou planeta?",[]],
[2,"Enxergar no escuro","Fique 20 minutos sem tela olhando o céu. Conte as estrelas do Cruzeiro.","Você viu a Intrometida (a quinta estrela da cruz).","Enxergar no escuro",["acrux"]],
[3,"Cumulus de tempo bom","Olhe o céu às 10h e às 15h. Procure as bolas de algodão de base reta.","Você reconhece cumulus e sabe que, pequenos, indicam dia bom.","Cumulus de tempo bom",[]],
[3,"Nuvens altas","Procure fios brancos lá no alto (cirrus) e um véu com anel em volta do Sol ou da Lua (halo).","Você separa nuvem alta (fios, véu) de nuvem baixa (bolas grandes, cinza).","Cirrus: os fios lá no alto",[]],
[3,"Quando o algodão vira torre","Num dia quente, compare as nuvens às 10h e ao meio-dia. Estão crescendo para cima?","Você previu uma pancada da tarde pelo crescimento das nuvens de manhã.","Quando o algodão vira torre",[]],
[3,"De onde vem o vento","Vire o rosto até o vento bater igual nas duas orelhas. Dê o nome pelo rumo (vento sul vem do sul).","Você acerta a direção do vento comparando com a previsão guardada.","De onde vem o vento",[]],
[3,"Conte os segundos do trovão","Na próxima trovoada, conte do relâmpago ao trovão e divida por 3.","Você sabe dizer se a tempestade está chegando ou indo.","Contar segundos: a que distância está",[]],
[3,"Sua regra de volta","Escreva no diário do céu sua regra para abandonar a trilha (ex.: primeiro trovão, desço).","A regra está escrita e você a levou na trilha.","Quando voltar da trilha",[]],
[4,"Junte os sinais","Faça a conta de sinais de piora e de tempo bom por 5 dias.","Você acertou a previsão do dia seguinte em pelo menos 3 dos 5 dias.","Juntar os sinais",[]],
[4,"Leia a previsão","Antes de um fim de semana, abra Previsão e mapa: vento, chuva e CAPE. Guarde a cópia offline.","Você explica para alguém o que a previsão diz para o sábado.","Como ler a previsão (Windy)",[]],
[4,"Planeje uma trilha pelo tempo","Use o roteiro: previsão 2 dias antes, cópia guardada na véspera, céu de manhã cedo, regra de volta e hora limite.","Você fez uma trilha real seguindo o roteiro.","Planejar uma trilha pelo tempo",[]],
[4,"Prova final: o sul sem app","Ache o sul de dia por 2 métodos e à noite por 2 métodos, sem celular. Só depois confira.","Nas quatro vezes, erro menor que 20°. O céu agora é seu.","Seu ano de céu",[]]];
function ondeAgora(keys){if(!keys.length)return"";const loc=local(),dt=new Date();
 const P=keys.map(k=>{const a=altaz(EST[k].ra,EST[k].dec,dt,loc.lat,loc.lon);return a.alt>3?`${EST[k].n}: ${Math.round(a.alt)}° de altura, para o ${rumoNome(a.az)}`:`${EST[k].n}: abaixo do horizonte agora`});
 const s=sol(dt),ps=altaz(s.ra,s.dec,dt,loc.lat,loc.lon);
 return`<p class="cu-n"><b>Onde olhar agora:</b> ${P.map(esc).join(" · ")}${ps.alt>-6?" (agora é dia: use o horário da noite)":""}.</p>`}
const licIdx=t=>LICOES.findIndex(l=>l.t===t);
function abaComece(el,irLicao){
 const o=ld(),d=(o.trilha||{}),n=TRI.length;let at=0;while(at<n&&d[at])at++;
 const pct=Math.round(at/n*100);
 let h=`<div class="cu-card"><span class="cu-sem">SEU CAMINHO · PASSO ${Math.min(at+1,n)} DE ${n}</span><div class="cu-bar"><i style="width:${pct}%"></i></div><p class="cu-n">Do zero ao céu de trilha, em ${NIV.length} níveis. Um passo de cada vez, uns 10 minutos cada. O próximo abre quando você marca que conseguiu.</p></div>`;
 if(at<n){const t=TRI[at],li=t[4].startsWith("const:")?-2:licIdx(t[4]);
  h+=`<div class="cu-card cu-now"><span class="cu-sem">NÍVEL ${t[0]+1} · ${esc(NIV[t[0]].toUpperCase())}</span><h4 style="font-size:17px">${esc(t[1])}</h4>${fig(FIG_TRI[at])}<p><b>Faça (10 min):</b> ${esc(t[2])}</p>${ondeAgora(t[5])}<div class="cu-pr"><b>Como saber que conseguiu:</b> ${esc(t[3])}</div><button class="cu-b" data-ok>✓ Consegui</button>${li>=0?`<button class="cu-b2" data-lic="${li}">Ler mais: ${esc(t[4])}</button>`:li===-2?`<button class="cu-b2" data-cons="${t[4].slice(6)}">Ler mais: Órion e Sirius a fundo</button>`:""}<p class="cu-n">Não deu hoje? Tudo bem: o passo espera por você.</p></div>`}
 else h+=`<div class="cu-card cu-now"><h4 style="font-size:17px">Você completou o caminho!</h4><p>Agora o céu é seu. As lições continuam para consulta, e o treino e os pontos seguem funcionando.</p></div>`;
 NIV.forEach((nv,ni)=>{const it=TRI.map((t,i)=>[t,i]).filter(x=>x[0][0]===ni);const feitos=it.filter(x=>d[x[1]]).length;
  h+=`<details${it.some(x=>x[1]===at)?" open":""}><summary>${feitos===it.length?"✓ ":""}Nível ${ni+1} · ${esc(nv)} (${feitos}/${it.length})</summary><div>${it.map(([t,i])=>`<div class="cu-pt"><span style="${i>at?"opacity:.45":""}">${d[i]?"✓":i===at?"→":"🔒"} ${esc(t[1])}</span>${d[i]?`<button class="cu-b2" data-un="${i}">Refazer</button>`:""}</div>`).join("")}</div></details>`});
 el.innerHTML=h;
 el.onclick=e=>{const o=ld();o.trilha=o.trilha||{};
  if(e.target.closest("[data-ok]")){o.trilha[at]=Date.now();sv(o);abaComece(el,irLicao);el.closest(".cu").scrollTo(0,0);return}
  const u=e.target.closest("[data-un]");if(u){const k=+u.dataset.un;for(const j in o.trilha)if(+j>=k)delete o.trilha[j];sv(o);return abaComece(el,irLicao)}
  const l=e.target.closest("[data-lic]");if(l)irLicao(+l.dataset.lic);const cs=e.target.closest("[data-cons]");if(cs)irLicao("const:"+cs.dataset.cons)};
}

/* ---------- FIGURAS (desenho próprio em SVG, funcionam sem internet) ---------- */
const NT="#15192a",DI="#9cc3dc",CH="#3b3326",OU="#e7c36a";
const F=(bg,inner,leg)=>`<figure class="cu-figw"><svg viewBox="0 0 320 160" class="cu-fig" role="img" aria-label="${leg||""}"><rect width="320" height="160" rx="12" fill="${bg}"/>${inner}</svg>${leg?`<figcaption>${leg}</figcaption>`:""}</figure>`;
const T=(x,y,t,c="#fff",s=10,a="middle",w=400)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="${w}" text-anchor="${a}" font-family="ui-monospace,Menlo,monospace">${t}</text>`;
const S=(x,y,r=2.2,c="#fff")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const L=(x1,y1,x2,y2,c="#fff",w=1.5,d="",arr=false)=>{let h="";if(arr){const a=Math.atan2(y2-y1,x2-x1),k=5+w*1.5,p=(t)=>`${(x2-k*Math.cos(a+t)).toFixed(1)},${(y2-k*Math.sin(a+t)).toFixed(1)}`;h=`<path d="M${x2},${y2}L${p(.45)}L${p(-.45)}z" fill="${c}"/>`}
 return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""} stroke-linecap="round"/>`+h};
const G=(y=138,c=CH)=>`<rect x="0" y="${y}" width="320" height="${160-y}" fill="${c}"/>`;
const SUN=(x,y,r=11)=>`<circle cx="${x}" cy="${y}" r="${r+5}" fill="#ffd34d44"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd34d"/>`;
const PUF=(x,y,w,h,c="#fff",o=1)=>{let g="";const n=Math.max(3,Math.round(w/14));for(let i=0;i<n;i++){const cx=x-w/2+w*(i+.5)/n,r=h*(.45+.35*Math.sin(i*1.7+1)**2);g+=`<circle cx="${cx.toFixed(1)}" cy="${(y-r*.4).toFixed(1)}" r="${r.toFixed(1)}" fill="${c}" opacity="${o}"/>`}return g+`<rect x="${x-w/2}" y="${y-h*.35}" width="${w}" height="${h*.55}" rx="${h*.25}" fill="${c}" opacity="${o}"/>`};
const MOON=(x,y,r,k,c="#f4f0dc",bg=NT)=>{/* k: -1..1, >0 crescente (C, lado esquerdo claro no hemisfério sul) */if(Math.abs(k)>=0.98)return`<circle cx="${x}" cy="${y}" r="${r}" fill="${k>0?c:"#2b3045"}" stroke="#555a70" stroke-width=".6"/>`;
 const lit=k>0?-1:1,f=1-Math.abs(k)*2;return`<circle cx="${x}" cy="${y}" r="${r}" fill="#2b3045"/><path d="M${x},${y-r} A${r},${r} 0 0 ${lit>0?1:0} ${x},${y+r} A${Math.abs(f*r)},${r} 0 0 ${(f>0)===(lit>0)?0:1} ${x},${y-r}z" fill="${c}"/>`};
const TREE=(x,y,h=30,c="#2f5a35")=>`<rect x="${x-2}" y="${y-h*.35}" width="4" height="${h*.35}" fill="#5b4330"/><circle cx="${x}" cy="${y-h*.6}" r="${h*.33}" fill="${c}"/>`;
const MAN=(x,y,c="#2a2320")=>`<circle cx="${x}" cy="${y-26}" r="4" fill="${c}"/><path d="M${x},${y-22}v12M${x},${y-10}l-5,10M${x},${y-10}l5,10M${x-6},${y-18}h12" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const HILL=(c="#4a5a3a")=>`<path d="M0,140 Q60,95 120,130 T240,110 T320,125 V160 H0z" fill="${c}"/>`;
/* Cruzeiro do Sul, de pé, olhando para o sul (leste à esquerda) */
function CRUZ(cx,cy,k=1,rot=0,rot0=null){const P={g:[0,-40],a:[4,38],m:[-24,-2],d:[24,-8],e:[14,16]},r=rot*Math.PI/180,
 p=v=>{const x=v[0]*k,y=v[1]*k;return[cx+x*Math.cos(r)-y*Math.sin(r),cy+x*Math.sin(r)+y*Math.cos(r)]};
 const g=p(P.g),a=p(P.a),m=p(P.m),d=p(P.d),e=p(P.e);
 return{svg:L(...g,...a,OU+"88",1)+L(...m,...d,OU+"88",1)+S(...g,2.6*k**.3,"#ffd9a8")+S(...a,3.2*k**.3)+S(...m,2.9*k**.3)+S(...d,2.1*k**.3)+S(...e,1.5*k**.3),g,a,m,d,e}}
const FIG={
cruzeiro:()=>{const c=CRUZ(170,80,1.3);return F(NT,c.svg+T(c.g[0]+10,c.g[1]-4,"Gacrux (topo)",OU,9,"start")+T(c.a[0]+10,c.a[1]+10,"Acrux (pé, a mais forte)",OU,9,"start")+T(c.m[0]-8,c.m[1]+4,"Mimosa",OU,9,"end")+T(c.e[0]+8,c.e[1]+6,"Intrometida",OU+"cc",8,"start")+S(62,70,3.6)+S(92,62,3)+T(77,95,"ponteiros",OU,9)+G(150),"O Cruzeiro: 4 estrelas fortes e a Intrometida. Os ponteiros (Alfa e Beta do Centauro) ficam ao lado, do lado leste.")},
falsa:()=>{const c=CRUZ(110,78,1.1);const f=[[225,38],[230,118],[200,74],[262,70]];return F(NT,c.svg+S(30,70,3.6)+S(55,62,3)+L(36,68,80,72,OU,1,"3 3",true)+f.map(p=>S(p[0],p[1],1.8,"#cfd6e6")).join("")+L(225,38,230,118,"#cfd6e655",1)+L(200,74,262,70,"#cfd6e655",1)+T(110,150,"Cruzeiro verdadeiro",OU,9)+T(230,150,"Falsa Cruz",'#cfd6e6',9)+T(42,95,"ponteiros",OU,8),"A Falsa Cruz é maior, mais apagada e sem a quinta estrela. Os ponteiros apontam só para a verdadeira.")},
cruzsul:()=>{const c=CRUZ(40,38,.56,-70),px=c.a[0]+(c.a[0]-c.g[0])*4.5,py=c.a[1]+(c.a[1]-c.g[1])*4.5;
 return F(NT,c.svg+L(...c.a,px,py,OU,1.5,"4 3")+`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="none" stroke="${OU}" stroke-width="1.5"/>`+T(px-8,py-9,"polo sul do céu",OU,9,"end")+L(px,py+6,px,137,OU,1.5,"2 3",true)+G(140)+T(px,154,"SUL",OU,11,"middle",700)+T(40,82,"Cruzeiro",OU,9)+T((c.a[0]+px)/2,(c.a[1]+py)/2-8,"4,5 × o tamanho da cruz",OU,9,"middle",700),"Prolongue o braço maior da cruz (do topo para o pé) 4,5 vezes. Ali é o polo sul do céu. Desça reto até o horizonte: é o Sul.")},
cruzgira:()=>{let g=`<circle cx="160" cy="80" r="3" fill="none" stroke="${OU}"/>`+T(160,96,"polo",OU,8);[0,90,180,270].forEach((r,i)=>{const a=(r-90)*Math.PI/180,c=CRUZ(160+70*Math.cos(a)*1.3,80+55*Math.sin(a),.45,r+180);g+=c.svg+""});return F(NT,g+`<path d="M220,30 A80,60 0 0 1 250,70" stroke="${OU}88" fill="none"/>`,"A cruz gira em volta do polo sul, como um ponteiro de relógio (sentido horário). De pé, deitada ou de cabeça para baixo, o método do polo funciona.")},
solnasce:()=>F(DI,G(120,"#6d7f4a")+`<path d="M40,120 Q160,-20 280,120" stroke="#fff8" fill="none" stroke-dasharray="3 3"/>`+SUN(70,112,8)+SUN(160,114,8)+SUN(250,112,8)+T(70,140,"junho: NE",'#fff',9)+T(160,140,"mar/set: L",'#fff',9,'middle',700)+T(250,140,"dezembro: SE",'#fff',9)+T(160,155,"olhando para o leste",'#fff',8),"O Sol só nasce exato no leste nos equinócios. Em junho nasce mais para o nordeste; em dezembro, mais para o sudeste."),
graveto:()=>F("#d9c9a8",`<rect x="0" y="0" width="320" height="160" rx="12" fill="#cdb892"/>`+L(160,120,160,60,"#5b4330",4)+L(160,120,95,138,"#5b433066",6)+L(160,120,120,146,"#5b433044",6)+S(95,138,5,"#777")+S(120,146,5,"#777")+T(88,130,"1ª",'#2a2320',10,'end',700)+T(128,156,"2ª",'#2a2320',10,'start',700)+L(95,138,120,146,"#a2432c",2,"",true)+L(60,110,250,110,"#2a2320",1,"3 3")+T(260,114,"L",'#a2432c',12,'start',700)+T(50,114,"O",'#2a2320',12,'end',700)+T(230,40,"15 min depois, a sombra anda",'#2a2320',9),"Marque a ponta da sombra, espere 15 min e marque de novo. Da 1ª para a 2ª pedra = leste. Pé esquerdo na 1ª, direito na 2ª: você olha para o norte."),
solmeio:()=>F(DI,G(130,"#6d7f4a")+MAN(110,130)+L(110,130,110,130,"#000")+`<path d="M40,130 Q110,20 180,130" stroke="#fff9" fill="none" stroke-dasharray="3 3"/>`+SUN(140,52,9)+L(110,130,80,136,"#00000055",5)+T(140,30,"inverno: Sol ao norte",'#fff',9)+MAN(240,130)+SUN(242,22,9)+L(240,130,246,132,"#00000055",5)+T(250,48,"dez–jan: quase em cima",'#fff',9)+T(160,152,"meio-dia solar em Minas",'#fff',8),"Em Minas o Sol do meio-dia fica ao norte quase o ano todo. De fim de novembro a fim de janeiro passa quase em cima da cabeça."),
maosol:()=>F("#f2b46b",G(125,"#5b4a3a")+SUN(170,78,10)+`<g fill="#e8c2a0" stroke="#8a6a50" stroke-width="1">${[0,1,2,3].map(i=>`<rect x="146" y="${92+i*8}" width="60" height="8" rx="4"/>`).join("")}</g>`+T(215,100,"1 dedo ≈ 15 min",'#2a2320',10,'start',700)+T(215,115,"4 dedos ≈ 1 hora",'#2a2320',10,'start',700)+T(160,148,"braço esticado, mão deitada",'#fff',9),"Encaixe a mão entre o Sol e o horizonte: cada dedo vale uns 15 minutos até o pôr do Sol."),
maograus:()=>F("#efe6d6",[["dedo mínimo","1°",40],["3 dedos","5°",110],["punho","10°",190],["mão aberta","20°",270]].map(([n,g,x],i)=>`<rect x="${x-[5,14,18,30][i]}" y="40" width="${[10,28,36,60][i]}" height="${[38,38,34,44][i]}" rx="6" fill="#e8c2a0" stroke="#8a6a50"/>`+T(x,110,g,'#a2432c',18,'middle',700)+T(x,128,n,'#2a2320',9)).join("")+T(160,150,"com o braço bem esticado",'#6d5f50',9),"Sua mão é uma régua de ângulos no céu."),
andar:()=>F(DI,HILL()+TREE(270,118,40,"#1f4a2a")+MAN(60,140)+L(70,125,255,105,"#a2432c",1.5,"5 4",true)+T(265,70,"ponto distante",'#2a2320',9)+T(120,150,"ande até ele e escolha o próximo",'#fff',9),"Escolha um ponto de referência distante na direção certa e ande até ele."),
bussola:()=>F("#efe6d6",`<circle cx="160" cy="80" r="58" fill="#fff" stroke="#2a2320" stroke-width="2"/>`+L(160,80,160,28,"#2a2320",2.5,"",true)+L(160,80,139,32,"#a2432c",2.5,"",true)+T(160,20,"N verdadeiro (céu)",'#2a2320',9)+T(120,28,"N da bússola",'#a2432c',9,'end')+T(156,60,"≈22°",'#a2432c',10,'end',700)+T(160,152,"no Sudeste a agulha aponta ~22° a oeste",'#6d5f50',9),"O céu mostra o norte verdadeiro; a bússola, o magnético. No iPhone, ligue Ajustes > Bússola > Norte Verdadeiro."),
voltar:()=>F(DI,HILL()+S(60,120,6,"#a2432c")+T(60,140,"carro",'#fff',9)+L(66,116,240,60,"#2a2320",2,"",true)+L(236,72,72,126,"#a2432c",2,"4 3",true)+T(170,70,"ida: 60°",'#2a2320',10,'middle',700)+T(130,120,"volta: 240°",'#a2432c',10,'middle',700),"O rumo de volta é o de ida mais ou menos 180°."),
fases:()=>F(NT,[[-1,"nova"],[.25,"crescente"],[.5,"quarto cresc."],[.98,"cheia"],[-.5,"quarto ming."],[-.25,"minguante"]].map(([k,n],i)=>MOON(32+i*51,70,17,k)+T(32+i*51,106,n,'#cfd6e6',8)).join("")+T(83,40,"C = crescente",OU,10,'middle',700)+T(262,40,"minguante",OU,10,'middle',700)+T(160,140,"aqui no hemisfério sul",'#cfd6e6',9),"Aqui no sul, a Lua crescente tem forma de C (clara à esquerda)."),
lualugar:()=>F("#2b3a5a",G(120,"#2a2a2a")+MOON(50,95,10,.3)+T(50,136,"crescente",'#fff',9,'middle',700)+T(50,149,"oeste, à noitinha",'#fff',8)+MOON(160,40,12,.98)+T(160,136,"cheia",'#fff',9,'middle',700)+T(160,149,"a noite toda",'#fff',8)+MOON(270,95,10,-.3)+T(270,136,"minguante",'#fff',9,'middle',700)+T(270,149,"leste, madrugada",'#fff',8),"Cada fase aparece numa hora e num lado do céu."),
luaatrasa:()=>F(NT,[0,1,2].map(i=>`<circle cx="${70+i*90}" cy="70" r="26" fill="none" stroke="#cfd6e6"/>`+L(70+i*90,70,70+i*90,52,"#cfd6e6",2)+L(70+i*90,70,70+i*90+Math.cos((i*25-90+180)*Math.PI/180)*0+14*Math.sin((i*25+190)*Math.PI/180),70-14*Math.cos((i*25+190)*Math.PI/180),OU,2)+T(70+i*90,112,["hoje 19h","amanhã 19h50","depois 20h40"][i],'#cfd6e6',9)).join("")+T(160,140,"a Lua nasce ~50 min mais tarde por dia",OU,9),"A Lua nasce uns 50 minutos mais tarde a cada dia."),
luadir:()=>F("#2b3a5a",G(125,"#2a2a2a")+`<circle cx="40" cy="128" r="12" fill="#ff9a4d"/>`+T(60,150,"Sol se pôs (oeste)",'#fff',8,'start')+MOON(170,60,18,.2)+L(150,66,60,118,OU,1.5,"3 3",true)+T(200,32,"lado claro aponta",OU,9,'start')+T(200,44,"para o Sol",OU,9,'start'),"O lado iluminado da Lua aponta para onde o Sol está ou acabou de se pôr."),
orion:()=>{const d=new Date();if(d.getHours()<4)d.setDate(d.getDate()-1);d.setHours(21,0,0,0);return `<figure class="cu-figw">${desenhaCons("orion",d,"diagrama",true,true).svg}<figcaption>Órion como fica no seu céu hoje às 21h: as Três Marias no meio, Betelgeuse (laranja) e Rigel (azulada) em cantos opostos, e a linha tracejada até Sirius.</figcaption></figure>`;const b=[[150,78],[160,72],[170,66]];return F(NT,b.map(p=>S(...p,2.6)).join("")+S(128,118,3.4,"#ffad6b")+S(190,28,3.4,"#cfe1ff")+S(120,40,2.2)+S(198,110,2.2)+L(150,78,70,124,OU+"aa",1,"3 3",true)+S(64,128,4.2,"#e6f0ff")+T(64,148,"Sirius",OU,10,'middle',700)+T(178,62,"Três Marias",OU,10,'start',700)+T(128,136,"Betelgeuse",'#ffad6b',9)+T(200,22,"Rigel",'#cfe1ff',9,'start')+T(250,110,"Órion aparece",'#cfd6e6',8)+T(250,122,"'de cabeça para baixo'",'#cfd6e6',8)+T(250,134,"aqui no sul",'#cfd6e6',8),"Três Marias em fila. De um lado, Betelgeuse (alaranjada); do outro, Rigel (azulada). Siga a fila para achar Sirius, a estrela mais brilhante.")},
escorpiao:()=>{const p=[[60,40],[80,52],[100,60],[125,75],[145,92],[160,110],[180,122],[205,124],[225,112],[230,95]];return F(NT,`<polyline points="${p.map(x=>x.join(",")).join(" ")}" fill="none" stroke="${OU}66"/>`+p.map((x,i)=>S(...x,i===3?3.6:2,i===3?"#ff9a7a":"#fff")).join("")+T(140,70,"Antares",'#ff9a7a',10,'start',700)+T(230,140,"o ferrão",OU,9),"Escorpião, alto nas noites de inverno, com Antares (vermelha) no coração.")},
planeta:()=>F(NT,S(100,70,3)+L(100,55,100,85,"#fff8",1)+L(85,70,115,70,"#fff8",1)+T(100,110,"estrela: pisca",'#cfd6e6',10)+S(220,70,5,"#fff3d6")+T(220,110,"planeta: luz firme",'#cfd6e6',10)+T(160,140,"Vênus e Júpiter: os mais brilhantes",OU,9),"Estrelas piscam; planetas quase não piscam."),
escuro:()=>F(NT,Array.from({length:40},(_,i)=>S((i*73)%300+10,(i*37)%100+8,(i%5)/3+.6)).join("")+`<circle cx="160" cy="125" r="14" fill="#a2432c"/>`+T(160,150,"luz vermelha · 20–30 min no escuro",'#ffb0a0',9),"O olho leva 20 a 30 minutos para se adaptar. Use luz vermelha."),
cirrus:()=>F("#6fa8dc",[30,80,140,200].map((x,i)=>`<path d="M${x},${40+i*10} q30,-20 70,-6 q-20,8 -10,20" stroke="#fff" stroke-width="3" fill="none" opacity=".85" stroke-linecap="round"/>`).join("")+T(160,140,"CIRRUS · fios de gelo, acima de 6 km",'#fff',10,'middle',700),"Cirrus: fios finos, bem altos. Se aumentarem e cobrirem o céu, pode vir mudança em 1 a 2 dias."),
halo:()=>F("#a9c4d8",`<rect width="320" height="160" rx="12" fill="#ffffff33"/>`+SUN(160,70,8)+`<circle cx="160" cy="70" r="48" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`+T(160,140,"CIRROSTRATUS com halo (anel de 22°)",'#2a2320',10,'middle',700),"Véu branco fino com anel em volta do Sol ou da Lua. Às vezes vem antes da chuva; evidência fraca a moderada."),
cirrocumulus:()=>F("#6fa8dc",Array.from({length:42},(_,i)=>`<circle cx="${30+(i%14)*19+(Math.floor(i/14)%2)*9}" cy="${35+Math.floor(i/14)*14}" r="5" fill="#fff" opacity=".9"/>`).join("")+T(160,140,"CIRROCUMULUS · bolinhas pequenas, em filas",'#fff',10,'middle',700),"Céu empedrado: bolinhas pequenas e altas, menores que o dedo mínimo."),
sequencia:()=>F("#efe6d6",[["#6fa8dc",1],["#8fb0c8",2],["#a0aab4",3],["#6a7078",4]].map(([c,n],i)=>`<rect x="${10+i*76}" y="20" width="70" height="90" rx="8" fill="${c}"/>`+(i==0?`<path d="M${25},50 q20,-12 40,-2" stroke="#fff" stroke-width="2" fill="none"/>`:i==1?`<circle cx="${10+76+35}" cy="55" r="18" fill="none" stroke="#fff" stroke-width="2"/>`+S(121,55,4,"#ffd34d"):i==2?`<rect x="${10+152}" y="35" width="70" height="30" fill="#ffffff55"/>`+S(197,55,6,"#fff8"):PUF(10+228+35,55,60,22,"#444a52"))+T(45+i*76,128,["cirrus","véu/halo","sol fosco","nuvens baixas"][i],'#2a2320',9)).join("")+L(40,145,280,145,"#a2432c",2,"",true)+T(160,158,"horas → chuva",'#a2432c',8),"A escada da mudança: nuvens altas que engrossam e baixam ao longo do dia."),
altocumulus:()=>F("#7fb0d8",Array.from({length:16},(_,i)=>PUF(35+(i%8)*36+(Math.floor(i/8))*14,40+Math.floor(i/8)*30,26,12,"#eef2f6",.95)).join("")+T(160,140,"ALTOCUMULUS · carneirinhos médios",'#fff',10,'middle',700),"Altocumulus: bolas médias em grupos. De manhã, num dia abafado, podem anunciar trovoada à tarde."),
stratus:()=>F("#b9c2c9",`<rect x="0" y="20" width="320" height="60" fill="#9aa4ad"/>`+`<path d="M0,135 Q60,70 120,120 T240,100 T320,115 V160 H0z" fill="#6f7f66"/>`+`<rect x="0" y="95" width="320" height="30" fill="#ffffff88"/>`+T(160,150,"STRATUS e neblina",'#2a2320',10,'middle',700),"Camada baixa e cinza, esconde o alto dos morros. Neblina é stratus no chão."),
stratocumulus:()=>F("#9fb6c8",Array.from({length:6},(_,i)=>PUF(30+i*54,60+(i%2)*12,60,28,"#c9d0d6")).join("")+T(160,140,"STRATOCUMULUS · bolas grandes, baixas",'#2a2320',10,'middle',700),"Bolas cinza grandes com pedaços de azul. Comum no inverno."),
nimbostratus:()=>F("#5f6770",`<rect x="0" y="10" width="320" height="60" fill="#4b525a"/>`+Array.from({length:40},(_,i)=>L(8+i*8,75+(i%3)*4,2+i*8,120+(i%4)*3,"#c9d3dd88",1)).join("")+G(130,"#3a4038")+T(160,148,"NIMBOSTRATUS · chuva contínua, sem trovão",'#fff',10,'middle',700),"Camada grossa e escura: chuva por horas, mais fraca e constante."),
cumulus:()=>F("#5fa3dc",PUF(80,70,60,24)+PUF(210,55,70,26)+PUF(150,95,40,16)+G(135,"#6d7f4a")+T(160,152,"CUMULUS · tempo bom",'#fff',10,'middle',700),"Bolas de algodão de base reta. Pequenas e espalhadas: dia bom."),
congestus:()=>F("#5fa3dc",PUF(160,110,110,30)+PUF(160,80,80,34)+PUF(160,50,56,30)+G(135,"#6d7f4a")+T(250,40,"cresce",'#fff',10,'middle',700)+L(250,110,250,50,"#fff",2,"",true)+T(160,152,"CUMULUS CONGESTUS · torre antes do meio-dia",'#fff',9,'middle',700),"Algodão que cresce para cima de manhã: grande chance de pancada à tarde."),
cumulonimbus:()=>F("#7a9cbc",`<path d="M70,30 H250 Q220,40 190,48 L185,110 H135 L130,48 Q100,40 70,30z" fill="#e8ecf0"/>`+PUF(160,110,120,30,"#8a9098")+Array.from({length:12},(_,i)=>L(115+i*8,120,110+i*8,140,"#dfe6ee99",1)).join("")+`<path d="M200,112 l-8,14 h8 l-6,14" stroke="#ffe066" stroke-width="2" fill="none"/>`+L(250,30,300,30,"#2a2320",1.5,"",true)+T(275,22,"vai para lá",'#2a2320',8)+T(160,20,"bigorna",'#2a2320',9,'middle',700)+T(160,154,"CUMULONIMBUS · tempestade",'#fff',10,'middle',700),"A nuvem de tempestade, com topo em bigorna. A bigorna aponta para onde ela vai."),
pancada:()=>F("#efe6d6",`<circle cx="100" cy="80" r="52" fill="#fff" stroke="#2a2320" stroke-width="2"/>`+`<path d="M100,80 L${100+52*Math.sin(13/12*Math.PI*1)},${80-52*Math.cos(13/12*Math.PI)} A52,52 0 0 1 ${100+52*Math.sin(19/12*Math.PI)},${80-52*Math.cos(19/12*Math.PI)} z" fill="#a2432c88"/>`+T(100,84,"13h–19h",'#2a2320',11,'middle',700)+PUF(240,60,70,24,"#8a9098")+`<path d="M240,80 l-8,14 h8 l-6,14" stroke="#e0a800" stroke-width="2" fill="none"/>`+T(240,140,"verão de Minas",'#2a2320',10),"No verão mineiro, as pancadas quase sempre vêm entre 13h e 19h. Saia cedo."),
vento:()=>F(DI,G(130,"#6d7f4a")+MAN(160,130)+[0,1,2].map(i=>L(40,60+i*18,120,60+i*18,"#fff",2,"",true)).join("")+T(80,45,"vento SUL",'#fff',10,'middle',700)+T(80,120,"vem do sul",'#fff',9)+L(250,130,250,70,"#5b4330",2)+`<path d="M250,70 l40,8 l-40,8z" fill="#a2432c"/>`+T(250,150,"o nome é de onde ele VEM",'#fff',9),"O vento tem o nome de onde ele vem. Vire o rosto até ele bater igual nas duas orelhas."),
beaufort:()=>F(DI,G(135,"#6d7f4a")+[[0,"0–1"],[10,"2–3"],[25,"4"],[45,"5–6"],[65,"7–8"]].map(([a,n],i)=>`<g transform="rotate(${a} ${40+i*60} 132)">${TREE(40+i*60,132,42)}</g>`+T(40+i*60,150,n,'#fff',10,'middle',700)).join("")+T(160,22,"escala Beaufort: árvores dobrando",'#2a2320',9),"Dê nota ao vento pelo que as árvores fazem: de folhas mexendo (2–3) a árvores inteiras balançando (7–8)."),
brisa:()=>F(DI,`<path d="M0,140 L90,50 L160,140 L230,50 L320,140 V160 H0z" fill="#6d7f4a"/>`+SUN(40,30,8)+L(150,130,100,70,"#fff",2,"",true)+T(80,110,"dia: sobe",'#fff',9,'end',700)+`<circle cx="290" cy="28" r="9" fill="#f4f0dc"/>`+L(240,70,180,130,"#cfe1ff",2,"",true)+T(250,110,"noite: desce",'#2a2320',9,'start',700)+T(160,152,"fundo do vale: mais frio de madrugada",'#fff',8),"De dia o ar sobe pelas encostas; de noite o ar frio desce e se junta no fundo do vale."),
lenticular:()=>F("#5fa3dc",`<path d="M60,140 L160,55 L260,140z" fill="#6b6b6b"/><path d="M140,72 L160,55 L180,72z" fill="#fff"/>`+`<ellipse cx="160" cy="40" rx="70" ry="10" fill="#fff"/><ellipse cx="160" cy="32" rx="50" ry="7" fill="#fff" opacity=".9"/>`+[0,1].map(i=>L(10,20+i*14,70,20+i*14,"#fff",2,"",true)).join("")+T(160,152,"nuvem de capuz: vento forte no alto",'#fff',9,'middle',700),"Nuvem parada em disco sobre um pico mostra vento forte lá em cima."),
trovao:()=>F("#4b525a",`<path d="M80,20 l-14,40 h14 l-10,36" stroke="#ffe066" stroke-width="3" fill="none"/>`+T(80,120,"relâmpago",'#fff',9)+`<circle cx="200" cy="60" r="30" fill="none" stroke="#fff"/>`+T(200,66,"15 s",'#fff',14,'middle',700)+T(200,120,"÷ 3 = 5 km",'#ffe066',12,'middle',700)+T(160,148,"menos de 30 s: abrigo já",'#fff',9),"Conte os segundos do relâmpago ao trovão e divida por 3: é a distância em km."),
regra:()=>F("#efe6d6",`<rect x="90" y="20" width="140" height="100" rx="10" fill="#fff" stroke="#a2432c" stroke-width="3"/>`+T(160,50,"MINHA REGRA",'#a2432c',11,'middle',700)+T(160,72,"1º trovão:",'#2a2320',11)+T(160,90,"eu desço",'#2a2320',13,'middle',700)+T(160,145,"decida antes de precisar",'#6d5f50',9),"Escreva antes da trilha quando você volta. Decidir cedo evita correr."),
abrigo:()=>F("#7a8896",G(130,"#5b6b4a")+`<rect x="30" y="95" width="50" height="35" fill="#d8cbb4"/><path d="M25,95 L55,75 L85,95z" fill="#a2432c"/>`+T(55,150,"casa ✓",'#cfffbf',10,'middle',700)+`<rect x="115" y="108" width="50" height="16" rx="6" fill="#4a6a8a"/><circle cx="125" cy="126" r="5" fill="#222"/><circle cx="155" cy="126" r="5" fill="#222"/>`+T(140,150,"carro ✓",'#cfffbf',10,'middle',700)+TREE(220,130,46)+`<path d="M232,60 l-6,14 h6 l-4,12" stroke="#ffe066" stroke-width="2" fill="none"/>`+T(220,150,"árvore ✗",'#ffb0a0',10,'middle',700)+`<path d="M260,130 L285,95 L310,130z" fill="#6b6b6b"/>`+T(285,150,"topo ✗",'#ffb0a0',10,'middle',700),"Abrigo seguro: casa ou carro fechado. Nunca árvore isolada, topo de morro ou água."),
cabeca:()=>F("#8fb0c8",`<path d="M0,60 Q80,40 160,70 T320,60 V160 H0z" fill="#6d7f4a"/><path d="M0,110 Q80,95 160,115 T320,105 V160 H0z" fill="#7a5a3a"/><path d="M0,95 Q80,80 160,100 T320,90 V110 Q240,125 160,115 T0,110z" fill="#a0784a"/>`+PUF(270,25,80,22,"#5a616a")+L(40,100,40,80,"#fff",2,"",true)+T(50,78,"água sobe e fica barrenta",'#fff',9,'start',700)+T(160,150,"saia da água e do leito: para o alto",'#fff',9,'middle',700),"Chuva na cabeceira faz o rio subir em minutos, mesmo com sol onde você está."),
frente:()=>F(DI,`<path d="M40,130 Q120,60 200,40" stroke="#2f6bc2" stroke-width="3" fill="none"/>`+[0.15,0.4,0.65,0.9].map(t=>{const x=40+160*t,y=130-90*t;return`<path d="M${x},${y} l10,8 l-12,4z" fill="#2f6bc2"/>`}).join("")+L(60,40,130,80,"#2a2320",2,"",true)+T(60,30,"vem do sudoeste",'#2a2320',9)+T(305,100,"antes: abafado",'#a2432c',9,'end')+T(305,114,"depois: frio, seco",'#2f6bc2',9,'end')+T(160,152,"frente fria no Sudeste",'#2a2320',10,'middle',700),"Frentes frias chegam do sul e sudoeste: antes, calor abafado; depois, céu limpo e frio."),
vermelho:()=>F("#e0734a",`<rect width="320" height="70" rx="12" fill="#f4a261"/>`+PUF(90,50,80,14,"#ff8c6b")+PUF(230,40,90,14,"#ff7a6b")+`<circle cx="160" cy="125" r="18" fill="#ffd34d"/>`+G(125,"#3b2a26")+T(160,150,"céu vermelho: evidência fraca",'#fff',10,'middle',700),"O ditado do céu vermelho vale pouco no Brasil tropical."),
orvalho:()=>F("#cfe0c8",`<path d="M0,140 ${Array.from({length:40},(_,i)=>`L${i*8},${110+(i%2)*25}`).join(" ")} L320,140 V160 H0z" fill="#4f7a3a"/>`+[30,70,120,170,220,265,300].map((x,i)=>`<circle cx="${x}" cy="${112+(i%3)*4}" r="3.5" fill="#e6f6ff" stroke="#8ab"/>`).join("")+T(160,40,"orvalho de manhã",'#2a2320',11,'middle',700)+T(160,58,"= noite limpa e calma: dia costuma ser bom",'#2a2320',9),"Orvalho na grama de manhã mostra que a noite foi limpa e sem vento."),
sinais:()=>F("#efe6d6",`<rect x="60" y="70" width="200" height="8" fill="#2a2320"/><path d="M160,78 l-12,40 h24z" fill="#2a2320"/>`+`<rect x="70" y="40" width="60" height="30" rx="6" fill="#a2432c"/>`+T(100,60,"+ piora",'#fff',10,'middle',700)+`<rect x="190" y="50" width="60" height="20" rx="6" fill="#4f7a3a"/>`+T(220,64,"− bom",'#fff',10,'middle',700)+T(160,145,"3 pontos ou mais: prepare-se",'#2a2320',10,'middle',700),"Some os sinais de piora e tire os de tempo bom. Três ou mais: prepare-se para chuva."),
musgo:()=>F("#8fae7a",`<rect x="140" y="20" width="40" height="120" fill="#6b4e35"/>`+[[142,60],[172,90],[145,110],[176,40]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="12" fill="#3f7a2a"/>`).join("")+T(160,152,"musgo não aponta o sul",'#2a2320',10,'middle',700)+T(240,80,"?",'#a2432c',40,'middle',700),"O musgo cresce onde é úmido e sombreado, não para o sul. É mito."),
animais:()=>F("#d8c8a0",[0,1,2,3,4].map(i=>`<ellipse cx="${60+i*30}" cy="${110-i*4}" rx="6" ry="4" fill="#3a2a1a"/><circle cx="${67+i*30}" cy="${109-i*4}" r="3" fill="#3a2a1a"/>`).join("")+`<path d="M220,60 q10,-10 20,0 q10,-10 20,0" stroke="#2a2320" stroke-width="2" fill="none"/>`+T(160,145,"sinais de animais: evidência fraca",'#2a2320',10,'middle',700),"Formigas, andorinhas, sapos: curiosidade, não decisão."),
windy:()=>F("#1c2a3a",Array.from({length:6},(_,r)=>Array.from({length:9},(_,c)=>{const x=20+c*34,y=20+r*20,a=-20+r*8+c*3;return`<g transform="rotate(${a} ${x} ${y})">${L(x-8,y,x+8,y,["#4fc3f7","#81c784","#ffd54f","#ff8a65"][(r+c)%4],2,"",true)}</g>`}).join("")).join("")+`<rect x="20" y="130" width="280" height="22" rx="6" fill="#ffffffdd"/>`+T(160,145,"camadas: vento · chuva · CAPE · raios",'#1c2a3a',9,'middle',700),"No Windy, troque as camadas: vento, chuva, CAPE (energia para tempestade) e raios."),
ceuapp:()=>F(DI,HILL()+MAN(110,140)+`<rect x="180" y="40" width="40" height="70" rx="6" fill="#2a2320"/><rect x="184" y="46" width="32" height="56" fill="#9cc3dc"/>`+T(200,128,"previsão",'#fff',9)+L(110,100,80,50,"#fff",1.5,"3 3",true)+T(70,40,"céu agora",'#fff',9)+T(160,152,"quando discordam, o céu manda",'#fff',9,'middle',700),"A previsão diz o que deve acontecer; o céu mostra o que está acontecendo agora, onde você está."),
treino:()=>F(DI,G(130,"#6d7f4a")+MAN(160,130)+SUN(260,50,10)+`<path d="M160,80 A40,40 0 0 0 120,110" stroke="#a2432c" stroke-width="2" fill="none"/>`+T(112,80,"gire até o sul",'#2a2320',9,'end',700)+T(160,152,"depois confira no app",'#fff',9),"Fique de frente para o Sol ou para a cruz, gire até onde acha que é o sul e confira o erro."),
pontos:()=>F(DI,HILL()+`<path d="M60,112 c0,-12 16,-12 16,0 c0,8 -8,14 -8,20 c0,-6 -8,-12 -8,-20z" fill="#a2432c"/>`+T(68,150,"carro",'#fff',9)+MAN(250,140)+L(240,118,80,112,"#fff",2,"4 3",true)+T(160,100,"1,2 km · 265°",'#2a2320',10,'middle',700),"Marque o ponto com o GPS (funciona sem internet) e o app mostra distância e rumo para voltar."),
plano:()=>F("#efe6d6",[["2 dias antes","previsão"],["véspera","guardar cópia"],["de manhã","olhar o céu"],["na trilha","regra de volta"]].map(([a,b],i)=>`<circle cx="${40+i*80}" cy="60" r="16" fill="#2a2320"/>`+T(40+i*80,65,i+1,'#efe6d6',12,'middle',700)+T(40+i*80,95,a,'#a2432c',9,'middle',700)+T(40+i*80,110,b,'#2a2320',9)).join("")+L(58,60,262,60,"#2a2320",1,"3 3"),"Roteiro para planejar a trilha pelo tempo."),
diario:()=>F("#efe6d6",`<rect x="80" y="20" width="160" height="110" rx="6" fill="#fff" stroke="#c9bba4"/>`+[0,1,2,3,4].map(i=>L(95,45+i*16,225,45+i*16,"#d6c8b0",1)).join("")+T(100,42,"10h cumulus crescendo",'#2a2320',8,'start')+T(100,58,"vento norte",'#2a2320',8,'start')+T(100,74,"15h choveu ✓",'#4f7a3a',8,'start',700)+T(160,150,"diário do céu",'#2a2320',10,'middle',700),"Anote o que viu e o que aconteceu depois. É assim que você descobre seus sinais.")};
/* figura de cada lição (52, na ordem) e de cada passo do Comece por aqui (24) */
const FIG_LIC=["solnasce","graveto","solmeio","maosol","cruzeiro","falsa","cruzsul","cruzgira","maograus","andar","bussola","voltar","fases","lualugar","luaatrasa","luadir","orion","escorpiao","planeta","escuro","cirrus","halo","cirrocumulus","sequencia","altocumulus","stratus","stratocumulus","nimbostratus","cumulus","congestus","cumulonimbus","pancada","vento","beaufort","brisa","lenticular","trovao","regra","abrigo","cabeca","frente","vermelho","orvalho","sinais","musgo","animais","windy","ceuapp","graveto","cruzsul","plano","diario"];
const FIG_TRI=["orion","orion","cruzgira","cruzeiro","cruzsul","graveto","solnasce","maograus","treino","pontos","fases","lualugar","planeta","escuro","cumulus","cirrus","congestus","vento","trovao","regra","sinais","windy","plano","cruzsul"];
const fig=k=>FIG[k]?FIG[k]():"";

/* ---------- CONSTELAÇÕES (cálculo real do céu, sem internet) ---------- */
/* [nome, AR graus J2000, Dec, magnitude, cor] — catálogo Hipparcos/Yale, arredondado */
const EST2={
 betel:["Betelgeuse",88.793,7.407,0.5,"#ffad6b"],rigel:["Rigel",78.634,-8.202,0.13,"#cfe1ff"],bellatrix:["Bellatrix",81.283,6.350,1.64,"#dce8ff"],saiph:["Saiph",86.939,-9.670,2.06,"#dce8ff"],
 alnitak:["Alnitak",85.190,-1.943,1.77,"#e4edff"],alnilam:["Alnilam",84.053,-1.202,1.69,"#e4edff"],mintaka:["Mintaka",83.002,-0.299,2.23,"#e4edff"],meissa:["Meissa",83.784,9.934,3.33,"#e4edff"],
 m42:["Nebulosa de Órion",83.822,-5.391,4.0,"#f3c6e8"],iota:["Hatysa",83.858,-5.910,2.77,"#e4edff"],cori:["c Ori",83.845,-4.838,4.6,"#fff"],eta:["η Ori",81.119,-2.397,3.36,"#e4edff"],tau:["τ Ori",79.402,-6.844,3.6,"#e4edff"],
 pi1:["π1",73.563,10.151,4.65,"#fff"],pi2:["π2",72.653,8.900,4.35,"#fff"],pi3:["π3",72.460,6.961,3.19,"#fff"],pi4:["π4",71.376,5.605,3.69,"#fff"],pi5:["π5",72.802,2.441,3.72,"#fff"],pi6:["π6",73.724,1.714,4.47,"#ffd9b0"],
 mu:["μ",90.596,9.648,4.12,"#fff"],nu:["ν",91.893,14.768,4.42,"#fff"],xi:["ξ",92.985,14.209,4.45,"#fff"],chi1:["χ1",88.596,20.276,4.39,"#fff"],chi2:["χ2",90.012,20.138,4.63,"#fff"],
 phi1:["φ1",83.705,9.490,4.4,"#fff"],phi2:["φ2",84.227,9.291,4.1,"#ffd9b0"],
 sirius:["Sirius",101.287,-16.716,-1.46,"#f4f8ff"],mirzam:["Mirzam",95.675,-17.956,1.98,"#dce8ff"],adhara:["Adhara",104.656,-28.972,1.5,"#dce8ff"],wezen:["Wezen",107.098,-26.393,1.83,"#fff3d6"],
 procyon:["Prócion",114.825,5.225,0.34,"#fff8e8"],aldebaran:["Aldebarã",68.980,16.509,0.85,"#ffb27a"],alcyone:["Plêiades",56.871,24.105,2.87,"#dce8ff"],
 arneb:["Arneb",83.183,-17.822,2.58,"#fff3d6"],nihal:["Nihal",82.061,-20.759,2.84,"#ffe8c0"]};
const vec=(alt,az)=>[Math.cos(alt*R)*Math.sin(az*R),Math.cos(alt*R)*Math.cos(az*R),Math.sin(alt*R)];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nor=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
function sep(k1,k2){const a=EST2[k1],b=EST2[k2],v=(ra,de)=>[Math.cos(de*R)*Math.cos(ra*R),Math.cos(de*R)*Math.sin(ra*R),Math.sin(de*R)];return Math.acos(Math.min(1,dot(v(a[1],a[2]),v(b[1],b[2]))))*D}
const CONS={
orion:{nome:"Órion e Sirius",centro:"alnilam",estacao:"Verão: ao anoitecer de novembro a abril",
 linhas:[["betel","meissa"],["meissa","bellatrix"],["betel","alnitak"],["bellatrix","mintaka"],["alnitak","alnilam"],["alnilam","mintaka"],["alnitak","saiph"],["mintaka","rigel"],["saiph","rigel"],["betel","bellatrix"],["cori","m42"],["m42","iota"],["bellatrix","pi3"],["pi1","pi2"],["pi2","pi3"],["pi3","pi4"],["pi4","pi5"],["pi5","pi6"],["betel","mu"],["mu","xi"],["xi","nu"],["nu","chi1"],["chi1","chi2"],["mirzam","sirius"],["sirius","adhara"],["adhara","wezen"],["wezen","sirius"]],
 rotulos:["betel","rigel","bellatrix","saiph","sirius"],cinto:["mintaka","alnilam","alnitak"],salto:["mintaka","alnitak","sirius"],
 estrelas:[["Três Marias","Alnitak, Alnilam e Mintaka (al-ni-TÁK, al-ni-LÃ, min-TÁ-ka)","o cinturão do caçador; três estrelas azuladas quase iguais em fila"],["Betelgeuse","be-tel-JÊU-ze","alaranjada: supergigante vermelha, fria (~3.600 °C na superfície) e enorme: no lugar do Sol, engoliria Marte e talvez Júpiter"],["Rigel","RÍ-jel","branco-azulada: supergigante quente (~12.000 °C), dezenas de milhares de vezes mais luminosa que o Sol"],["Bellatrix e Saiph","be-LA-triks, SÁIF","os outros dois cantos da ampulheta"],["Sirius","SÍ-rius","a estrela mais brilhante do céu noturno, branca, a só 8,6 anos-luz: é brilhante porque está perto"],["Nebulosa de Órion","na espada","a mancha no meio dos 3 pontinhos da espada: um berçário de estrelas a ~1.350 anos-luz. Com binóculo já aparece"]],
 usos:["<b>Leste e oeste:</b> Mintaka, a primeira das Três Marias, está quase em cima do equador do céu. Por isso as Três Marias nascem praticamente no ponto leste e se põem no ponto oeste, em qualquer lugar do Brasil.","<b>Calendário sem calendário:</b> Três Marias subindo no leste logo depois do pôr do Sol = fim de novembro a dezembro. Altas ao anoitecer = janeiro a março. Nascendo no leste só de madrugada, antes do Sol = julho e agosto. Em maio e junho Órion está perto do Sol e some.","<b>Régua para outras estrelas:</b> a fila das Três Marias aponta para Sirius de um lado e para Aldebarã e as Plêiades do outro.","<b>Quando ele some:</b> nas noites de inverno use o Cruzeiro do Sul e o Escorpião."],
 passos:["<b>Ache o cinto.</b> No começo da noite de verão, olhe para o leste/nordeste e procure três estrelas iguais em fila.","<b>Confira as cores.</b> Em volta delas há um retângulo (uma ampulheta). Num canto, a alaranjada Betelgeuse; no canto oposto, na diagonal, a azulada Rigel.","<b>Salte para Sirius.</b> Use a fila como régua: vá de Mintaka para Alnitak e continue na mesma direção até a estrela mais brilhante de todas. São uns dois punhos além do cinto.","<b>Bônus com binóculo:</b> aponte para o pontinho do meio da espada. A mancha é a Nebulosa de Órion."],
 fonte:"Posições: catálogo Hipparcos (ESA) calculadas no app; distâncias e temperaturas: Joyce et al. 2020 (ApJ), Harper et al. 2017 (AJ), Przybilla et al. 2006; Montargès et al. 2021 (Nature), o Grande Escurecimento; Observatório Nacional; Afonso, G. B., astronomia indígena (Homem Velho)."}};
function camadasOrion(){const cinto=sep("alnitak","mintaka"),salto=sep("alnitak","sirius"),br=sep("betel","rigel"),tri=[sep("betel","sirius"),sep("sirius","procyon"),sep("procyon","betel")].map(x=>Math.round(x));
 return[
 ["a) Astronomia e navegação",`<ul><li><b>Perspectiva 3D:</b> as estrelas do desenho não estão juntas. Sirius está a 8,6 anos-luz; Betelgeuse a uns 550 a 720 (as medições discordam); Rigel a uns 860; Alnilam talvez a mais de 1.200. Vemos um desenho porque estão na mesma linha de visão.</li><li><b>Cor é temperatura:</b> estrela alaranjada é mais fria (Betelgeuse, ~3.600 °C); azulada é mais quente (Rigel, ~12.000 °C). O Sol fica no meio (~5.500 °C).</li><li><b>Betelgeuse vai explodir</b> como supernova em algum momento dos próximos ~100 mil anos. Sem risco para a Terra. Poderá brilhar como a Lua em quarto e ser vista de dia por semanas. Em 2019–2020 ela escureceu muito: foi uma nuvem de poeira que ela mesma soltou, não a explosão.</li><li><b>Rigel</b> é jovem (uns 8 milhões de anos) e dezenas de milhares de vezes mais luminosa que o Sol.</li><li><b>Navegação:</b> Três Marias nascem no leste e se põem no oeste; Órion cruza o céu pelo norte, alto; seu ponto mais alto marca a linha norte-sul.</li></ul>`],
 ["b) Geometria do céu",`<ul><li>O cinto mede uns <b>${cinto.toFixed(1).replace(".",",")}°</b> de ponta a ponta (um pouco mais que três dedos juntos com o braço esticado).</li><li>De Alnitak até Sirius são uns <b>${Math.round(salto)}°</b>: cerca de ${Math.round(salto/cinto)} vezes o tamanho do cinto.</li><li>Betelgeuse e Rigel estão a uns <b>${Math.round(br)}°</b> uma da outra, na diagonal da ampulheta.</li><li><b>Grande Triângulo:</b> Betelgeuse, Sirius e Prócion formam um triângulo quase equilátero (lados de ${tri.join("°, ")}°).</li><li>As Três Marias ficam sobre o equador celeste: o mesmo círculo que, projetado, passa pelo ponto leste e pelo ponto oeste do horizonte.</li></ul>`],
 ["c) Harmonia e ciclos",`<ul><li>A Terra gira 360° em 23 h 56 min em relação às estrelas: o céu anda <b>15° por hora</b> (um punho e meio).</li><li>Por isso cada estrela nasce <b>~4 minutos mais cedo</b> a cada dia: 2 horas por mês, um dia inteiro por ano. É esse atraso que faz Órion sair das noites de inverno e voltar no verão.</li><li>Os antigos estudavam astronomia junto com aritmética, geometria e música: o <b>Quadrivium</b> (nome dado por Boécio, séc. VI). Pitágoras e, depois, Kepler (<i>Harmonices Mundi</i>, 1619) buscaram proporções musicais nos movimentos do céu. É história da ideia, não física atual: hoje explicamos os ciclos pela gravidade.</li><li>Ritmo para treinar o ouvido do céu: olhe Órion às 21h e de novo às 23h. Andou 30° para oeste (três punhos).</li></ul>`],
 ["d) Mitologia e astrologia (símbolo, não ciência)",`<ul><li><b>Grego:</b> Órion, o caçador, morto por um escorpião. Foram postos em lados opostos do céu: quando o Escorpião nasce, Órion se põe. Isso é real no céu: estão a quase 180° um do outro.</li><li><b>Tupi-guarani:</b> a constelação do <b>Homem Velho</b> usa estrelas de Órion e de Touro (as Plêiades no penacho). Aparecer ao anoitecer, no fim de dezembro, marcava para os povos do sul o começo do verão, e no norte o começo das chuvas.</li><li><b>Egito:</b> Sirius (Sopdet) aparecendo antes do Sol, no leste, anunciava a cheia do Nilo e o ano novo.</li><li><b>Nomes árabes:</b> Betelgeuse vem de <i>yad al-jawzā'</i> (a mão de al-Jawzā', lido errado na Idade Média); Rigel, de <i>rijl</i> (pé); Alnilam, “o colar”; Alnitak e Mintaka, “o cinturão”; Saiph, “a espada”. Bellatrix é latim: “a guerreira”. Sirius vem do grego <i>seírios</i>, “ardente”.</li><li><b>Astrologia:</b> Órion não é do zodíaco (o Sol não passa por ele). Na astrologia, as estrelas fixas ganharam significados simbólicos; Sirius era associada a honra e ao calor do verão do hemisfério norte. Os signos tropicais estão hoje deslocados uns 24° das constelações por causa da precessão dos equinócios (ciclo de ~26 mil anos). Não há comprovação científica de que as estrelas influenciem a personalidade ou os fatos: aqui entra só como história e cultura.</li></ul>`]]}

/* desenha a constelação como ela está no seu céu, na hora escolhida (projeção estereográfica) */
function desenhaCons(id,dt,modo,linhasOn,mini){
 const C=CONS[id],loc=local(),W=340,H=mini?210:260,FOV=mini?66:70;
 const P={};for(const k in EST2){const e=EST2[k];P[k]=altaz(e[1],e[2],dt,loc.lat,loc.lon)}
 const c0=P[C.centro],azc=c0.az,vh=FOV*H/W,altc=Math.max(vh/2-6,Math.min(c0.alt-8,80));
 const f=vec(altc,azc);let r=crs(f,[0,0,1]);r=Math.hypot(...r)<1e-6?[1,0,0]:nor(r);const u=crs(r,f);
 const sc=(W/2)/(2*Math.tan(FOV/4*R)),cx=W/2,cy=H/2;
 const pr=(alt,az)=>{const p=vec(alt,az),zc=dot(p,f);if(zc<-0.2)return null;const k=2/(1+zc);return[cx+sc*k*dot(p,r),cy-sc*k*dot(p,u)]};
 const real=modo==="real",bg=real?"#05070d":"#0b132b";
 let g=`<svg viewBox="0 0 ${W} ${H}" class="cu-fig" role="img" aria-label="${esc(C.nome)} no seu céu"><defs><radialGradient id="cuGl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" rx="12" fill="${bg}"/>`;
 if(real){let s=7;for(let i=0;i<160;i++){s=(s*9301+49297)%233280;const x=s/233280*W;s=(s*9301+49297)%233280;const y=s/233280*H;s=(s*9301+49297)%233280;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.3+s/233280*0.6).toFixed(2)}" fill="#fff" opacity="${(0.25+s/233280*0.5).toFixed(2)}"/>`}}
 // horizonte
 let hz=[];for(let a=0;a<=360;a+=3){const p=pr(0,a);if(p)hz.push(p)}
 const hzIn=hz.filter(p=>p[1]>-50&&p[1]<H+50&&p[0]>-50&&p[0]<W+50);
 if(hzIn.length>1){g+=`<path d="M${hzIn.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" L")} L${W+60},${H+60} L-60,${H+60}z" fill="${real?"#0b0e0a":"#2a2a22"}"/>`;
  [["N",0],["NE",45],["L",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]].forEach(([t,a])=>{const p=pr(0,a);if(p&&p[0]>10&&p[0]<W-10&&p[1]<H-4)g+=`<text x="${p[0].toFixed(1)}" y="${Math.min(H-6,p[1]+14).toFixed(1)}" fill="${OU}" font-size="11" font-weight="700" text-anchor="middle" font-family="ui-monospace,Menlo,monospace">${t}</text>`})}
 const hzVis=hzIn.some(p=>p[1]<H-2);
 if(!hzVis)g+=`<rect x="0" y="${H-22}" width="${W}" height="22" fill="#2a2a22" opacity=".85"/><text x="${W/2}" y="${H-7}" fill="${OU}" font-size="10" font-weight="700" text-anchor="middle" font-family="ui-monospace,Menlo,monospace">↓ horizonte ${Math.round(c0.alt)}° abaixo · olhe para ${rumoNome(c0.az)} (${Math.round(c0.az)}°)</text>`;
 const Q={};for(const k in P){const p=P[k];Q[k]=p.alt>-10?pr(p.alt,p.az):null}
 if(!real||linhasOn){const lc=real?"#7fd3ff55":"#7fd3ffaa";C.linhas.forEach(([a,b])=>{if(Q[a]&&Q[b])g+=`<line x1="${Q[a][0].toFixed(1)}" y1="${Q[a][1].toFixed(1)}" x2="${Q[b][0].toFixed(1)}" y2="${Q[b][1].toFixed(1)}" stroke="${lc}" stroke-width="1"/>`});
  const [s1,s2,s3]=C.salto.map(k=>Q[k]);if(s1&&s2&&s3){g+=`<line x1="${s2[0].toFixed(1)}" y1="${s2[1].toFixed(1)}" x2="${s3[0].toFixed(1)}" y2="${s3[1].toFixed(1)}" stroke="${OU}" stroke-width="1.4" stroke-dasharray="5 4"/>`}}
 for(const k in P){const q=Q[k];if(!q||q[0]<-5||q[0]>W+5||q[1]<-5||q[1]>H+5)continue;const e=EST2[k],m=e[3],rad=Math.max(0.7,(mini?2.6:3.2)-m*0.62);
  if(k==="m42"){g+=`<ellipse cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" rx="3.5" ry="2.5" fill="#f3c6e8" opacity="${real?.45:.7}"/>`;continue}
  if(real&&m<2.2)g+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(rad*3).toFixed(1)}" fill="url(#cuGl)" opacity=".35"/>`;
  g+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${rad.toFixed(1)}" fill="${e[4]}"${P[k].alt<0?' opacity=".3"':""}/>`}
 if(!real){const cc=Q[C.centro]||[W/2,H/2];C.rotulos.forEach(k=>{const q=Q[k];if(!q)return;let dx=q[0]-cc[0],dy=q[1]-cc[1];const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;const lx=q[0]+dx*12,ly=q[1]+dy*12+4,an=dx>0.3?"start":dx<-0.3?"end":"middle";if(q[0]>0&&q[0]<W&&q[1]>0&&q[1]<H)g+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${an}" fill="${k==="betel"?"#ffad6b":k==="rigel"?"#cfe1ff":k==="sirius"?OU:"#cfd6e6"}" font-size="${k==="sirius"?11:10}" font-weight="${k==="sirius"?700:400}" font-family="ui-monospace,Menlo,monospace">${EST2[k][0]}</text>`});
  const b=Q.alnilam;if(b)g+=`<text x="${(b[0]+9).toFixed(1)}" y="${(b[1]+14).toFixed(1)}" fill="${OU}" font-size="10" font-weight="700" font-family="ui-monospace,Menlo,monospace">Três Marias</text>`}
 const sp=sol(dt),ps=altaz(sp.ra,sp.dec,dt,loc.lat,loc.lon);
 if(ps.alt>-6)g+=`<rect width="${W}" height="${H}" rx="12" fill="#9cc3dc" opacity=".55"/><text x="${W/2}" y="22" fill="#15192a" font-size="11" font-weight="700" text-anchor="middle" font-family="ui-monospace,Menlo,monospace">é dia neste horário: as estrelas não aparecem</text>`;
 g+=`</svg>`;
 const ca=P[C.centro];
 const txt=ca.alt>3?`${C.cinto?"As Três Marias":"O centro"} estão a ${Math.round(ca.alt)}° de altura (uns ${Math.max(1,Math.round(ca.alt/10))} punhos), rumo ${Math.round(ca.az)}° (${rumoNome(ca.az)}). Sirius: ${P.sirius.alt>0?Math.round(P.sirius.alt)+"°, "+rumoNome(P.sirius.az):"abaixo do horizonte"}.`:"Neste horário Órion está abaixo do horizonte.";
 return{svg:g,txt}}
function mesesVisivel(id){const C=CONS[id],loc=local(),M=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],e=EST2[C.centro];
 return M.map((m,i)=>{const d=new Date(new Date().getFullYear(),i,15,21,0);const a=altaz(e[1],e[2],d,loc.lat,loc.lon).alt;return[m,a]})}
function abaConst(el,id){
 id=id||"orion";const C=CONS[id],o=ld();let modo=o.cmodo||"diagrama",lin=o.clin!==false,hora=o.chora||"21";
 const hoje21=()=>{const d=new Date();if(d.getHours()<4)d.setDate(d.getDate()-1);d.setHours(21,0,0,0);return d};
 const draw=()=>{const dt=hora==="agora"?new Date():hoje21(),r=desenhaCons(id,dt,modo,lin,false);
  el.querySelector("[data-cv]").innerHTML=r.svg;el.querySelector("[data-ct]").textContent=(hora==="agora"?"Agora: ":"Hoje às 21h: ")+r.txt;
  el.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===modo));el.querySelectorAll("[data-h]").forEach(b=>b.classList.toggle("on",b.dataset.h===hora));
  el.querySelector("[data-lw]").hidden=modo!=="real";const x=ld();x.cmodo=modo;x.clin=lin;x.chora=hora;sv(x)};
 const mv=mesesVisivel(id);
 el.innerHTML=`<div class="cu-card"><span class="cu-sem">CONSTELAÇÕES · ${esc(C.estacao.toUpperCase())}</span><h4 style="font-size:18px">${esc(C.nome)}</h4>
 <div class="cu-seg"><button data-m="diagrama">Diagrama</button><button data-m="real">Céu real</button><span style="flex:1"></span><button data-h="21">21h hoje</button><button data-h="agora">Agora</button></div>
 <div data-cv></div><label class="cu-l" data-lw hidden><input type="checkbox" data-lin${lin?" checked":""}> <span>Mostrar as linhas por cima</span></label>
 <p class="cu-n" data-ct></p><p class="cu-n">Desenho calculado para o seu lugar e a hora escolhida, com o horizonte embaixo. “Céu real” é uma simulação com o brilho e a cor de cada estrela (não é foto).</p></div>
 <h3>PRA QUE SERVE</h3><div class="cu-card"><ul>${C.usos.map(u=>`<li>${u}</li>`).join("")}</ul></div>
 <h3>AS ESTRELAS</h3><div class="cu-card">${C.estrelas.map(s=>`<p><b>${esc(s[0])}</b> <span class="cu-n">(${esc(s[1])})</span><br>${esc(s[2])}</p>`).join("")}</div>
 <h3>PASSO A PASSO · 10 MIN À NOITE</h3><div class="cu-card"><ol>${C.passos.map(p=>`<li>${p}</li>`).join("")}</ol></div>
 <h3>QUANDO APARECE (ÀS 21H, NO SEU LUGAR)</h3><div class="cu-card"><div class="cu-mes">${mv.map(([m,a])=>`<div><i style="height:${Math.max(0,Math.round(a))}px;background:${a>30?"var(--rust,#b4552f)":a>0?"#d9a27a":"#d6c8b0"}"></i><span>${m}</span></div>`).join("")}</div><p class="cu-n">Altura do cinto às 21h no dia 15 de cada mês. Barra vazia = abaixo do horizonte nesse horário.</p></div>
 <details><summary>Ler mais · 4 camadas (Quadrivium)</summary><div>${camadasOrion().map(([t,h])=>`<h4>${t}</h4>${h}`).join("")}</div></details>
 <p class="cu-f"><b>FONTE</b>${esc(C.fonte)}</p>
 <h3>PRÓXIMAS CONSTELAÇÕES</h3><div class="cu-card"><p class="cu-n">Cruzeiro do Sul e Centauro · Escorpião e Antares · Touro, Aldebarã e as Plêiades · Cão Maior · as 12 do zodíaco · Ema e Homem Velho (tupi-guarani). Entram aqui no mesmo formato.</p></div>`;
 el.onclick=e=>{const m=e.target.closest("[data-m]");if(m){modo=m.dataset.m;return draw()}const h=e.target.closest("[data-h]");if(h){hora=h.dataset.h;return draw()}};
 el.onchange=e=>{if(e.target.closest("[data-lin]")){lin=e.target.checked;draw()}};
 draw()}

/* ---------- ESTILO ---------- */
const CSS=`.cu{position:fixed;inset:0;z-index:10000;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);overflow-y:auto;-webkit-overflow-scrolling:touch}
.cu>div{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.cu h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}
.cu h3{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;color:#6d5f50;margin:12px 0 0}
.cu h4{font:700 13px var(--f-mono,monospace);margin:6px 0 2px;color:var(--rust,#b4552f)}
.cu p,.cu li{font-size:14px;line-height:1.45;color:#4f4439}.cu p{margin:0}
.cu ul,.cu ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
.cu .cu-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.cu .cu-card{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
.cu .cu-tabs{display:flex;gap:6px;overflow-x:auto;position:sticky;top:0;background:var(--paper,#efe6d6);padding:6px 0;z-index:2}
.cu .cu-tabs button{flex:0 0 auto;border:1px solid #c9bba4;background:transparent;border-radius:20px;padding:7px 12px;font:700 12px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}
.cu .cu-tabs button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.cu .cu-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer;width:100%}
.cu .cu-b2{background:transparent;color:var(--ink,#2a2320);border:1px solid var(--ink,#2a2320);border-radius:12px;padding:10px;font:700 12px var(--f-mono,monospace);cursor:pointer}
.cu .cu-n{font-size:12px;color:#6d5f50}
.cu .cu-al{font-size:13px;color:#8a2f1b;font-weight:700}
.cu .cu-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px}
.cu .cu-f b{font:700 10px var(--f-mono,monospace);background:#4f7a3a;color:#fff;border-radius:6px;padding:1px 5px;margin-right:4px}
.cu .cu-pr{background:#f6efe1;border-left:3px solid var(--rust,#b4552f);padding:8px 10px;border-radius:8px;font-size:14px}
.cu .cu-kv{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.cu .cu-kv div{background:#f6efe1;border-radius:10px;padding:8px}
.cu .cu-kv small{display:block;font:700 10px var(--f-mono,monospace);color:#6d5f50;letter-spacing:.05em}
.cu .cu-kv b{font-size:16px}
.cu details{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:10px 12px}
.cu summary{font:700 14px var(--f-mono,monospace);cursor:pointer}
.cu details>div{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.cu .cu-l{display:flex;gap:8px;align-items:flex-start}
.cu .cu-l input[type=checkbox]{width:20px;height:20px;margin-top:1px}
.cu input[type=text],.cu input[type=number],.cu textarea{font:16px var(--f-mono,monospace);background:#f6efe1;color:var(--ink,#2a2320);border:1px solid #c9bba4;border-radius:10px;padding:9px;width:100%;box-sizing:border-box}
.cu input[type=range]{width:100%}
.cu .cu-dias{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.cu .cu-dias div{background:#f6efe1;border-radius:10px;padding:8px;display:flex;flex-direction:column;font-size:12px;gap:2px}
.cu .cu-t{width:100%;border-collapse:collapse;font:11px var(--f-mono,monospace)}
.cu .cu-t td,.cu .cu-t th{padding:4px 3px;border-bottom:1px solid #d6c8b0;text-align:left}
.cu .cu-risco td{color:#8a2f1b;font-weight:700}
.cu .cu-pt{display:flex;justify-content:space-between;gap:8px;align-items:center;border-bottom:1px solid #d6c8b0;padding:8px 0}
.cu .cu-seta{font-size:42px;line-height:1;display:inline-block;transition:transform .2s}
.cu iframe{width:100%;height:340px;border:0;border-radius:12px;background:#ddd}
.cu .cu-figw{margin:0;display:flex;flex-direction:column;gap:4px}.cu .cu-fig{width:100%;display:block;border-radius:12px}.cu figcaption{font-size:12px;color:#6d5f50;line-height:1.35}
@media (min-width:900px){.cu .cu-fig{max-height:300px}}
.cu .cu-seg{display:flex;gap:6px;flex-wrap:wrap}.cu .cu-seg button{border:1px solid #c9bba4;background:transparent;border-radius:16px;padding:6px 10px;font:700 11px var(--f-mono,monospace);color:var(--ink,#2a2320);cursor:pointer}.cu .cu-seg button.on{background:var(--ink,#2a2320);color:var(--paper,#efe6d6)}
.cu .cu-mes{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;align-items:end;height:100px}.cu .cu-mes div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font:10px var(--f-mono,monospace);color:#6d5f50}.cu .cu-mes i{display:block;width:100%;border-radius:4px 4px 0 0;max-height:80px}
.cu .cu-bar{height:8px;border-radius:6px;background:#d6c8b0;overflow:hidden}.cu .cu-bar i{display:block;height:100%;background:var(--rust,#b4552f)}
.cu .cu-now{border:2px solid var(--rust,#b4552f)}
.cu .cu-sem{font-size:11px;font-weight:700;font-family:var(--f-mono,monospace);color:var(--rust,#b4552f)}
@media (min-width:900px){.cu>div{max-width:880px;padding-left:32px;padding-right:32px}.cu .cu-kv{grid-template-columns:repeat(4,1fr)}.cu .cu-dias{grid-template-columns:repeat(4,1fr)}.cu svg{max-height:340px}.cu iframe{height:480px}.cu .cu-b{max-width:420px}}`;

/* ---------- TELAS ---------- */


function abaLicoes(el,alvo){
 const o=ld(),f=o.feitas||{},n=Object.keys(f).length,at=alvo==null?-1:alvo;
 let h=`<p class="cu-n">As 52 lições para consultar quando quiser, em qualquer ordem. O passo a passo está em <b>Comece por aqui</b>. ${n} de 52 práticas feitas.</p>`;
 TEMAS.forEach((t,ti)=>{h+=`<details${Math.floor(at/4)===ti?" open":""}><summary>${ti+1}. ${esc(t.t)}</summary><div>`;
  t.l.forEach((l,li)=>{const i=ti*4+li;h+=`<details${i===at?" open data-alvo":""}><summary>${f[i]?"✓ ":""}Lição ${i+1} · ${esc(l[0])}</summary><div>${fig(FIG_LIC[i])}${l[1]}<div class="cu-pr"><b>Prática:</b> ${esc(LICOES[i].p)}</div><label class="cu-l"><input type="checkbox" data-f="${i}"${f[i]?" checked":""}> <span>Fiz a prática</span></label></div></details>`});
  h+=`<p class="cu-f"><b>FONTE</b>${esc(t.f)}</p></div></details>`});
 h+=`<h3>DIÁRIO DO CÉU</h3><div class="cu-card"><p class="cu-n">Anote o que viu (nuvens, vento, Lua) e o que aconteceu depois. É assim que você descobre quais sinais funcionam onde você vive.</p><textarea rows="3" data-dtxt placeholder="Ex.: 10h cumulus crescendo, vento norte. Choveu às 15h."></textarea><button class="cu-b" data-dsv>Guardar anotação</button><div data-dl></div></div><h3>MEUS MANUAIS · SÓ NESTE IPHONE, SEM INTERNET</h3><div class="cu-card" data-mp></div>`;
 el.innerHTML=h;meusPdfs(el.querySelector("[data-mp]"));
 const drawD=()=>{const d=(ld().diario||[]).slice().reverse();el.querySelector("[data-dl]").innerHTML=d.length?d.slice(0,30).map(x=>`<p class="cu-n" style="border-top:1px solid #d6c8b0;padding-top:6px"><b>${new Date(x.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</b> · ${esc(x.s)}</p>`).join(""):""};
 drawD();
 el.onchange=e=>{const c=e.target.closest("[data-f]");if(!c)return;const o=ld();o.feitas=o.feitas||{};if(c.checked)o.feitas[c.dataset.f]=Date.now();else delete o.feitas[c.dataset.f];sv(o)};
 const tg=el.querySelector("[data-alvo]");if(tg)setTimeout(()=>tg.scrollIntoView({block:"start"}),50);
 el.querySelector("[data-dsv]").onclick=()=>{const t=el.querySelector("[data-dtxt]"),s=t.value.trim();if(!s)return;const o=ld();o.diario=o.diario||[];o.diario.push({t:Date.now(),s});sv(o);t.value="";drawD()};
}

function abaAgora(el){
 const loc=local(),dt=new Date(),s=sol(dt),ps=altaz(s.ra,s.dec,dt,loc.lat,loc.lon),ev=eventosSol(dt,loc.lat,loc.lon);
 const ml=lua(dt),pm=altaz(ml.ra,ml.dec,dt,loc.lat,loc.lon),fl=faseLua(dt),c=carta(dt,loc.lat,loc.lon);
 const sN=ev.nas&&(()=>{const p=sol(ev.nas);return altaz(p.ra,p.dec,ev.nas,loc.lat,loc.lon).az})();
 const sP=ev.por&&(()=>{const p=sol(ev.por);return altaz(p.ra,p.dec,ev.por,loc.lat,loc.lon).az})();
 const sulSombra=ev.maxA>0?(()=>{const p=sol(ev.meio);return altaz(p.ra,p.dec,ev.meio,loc.lat,loc.lon).az})():null;
 el.innerHTML=`<div class="cu-card"><p class="cu-n">Local: ${esc(loc.nome==="GPS"?`GPS (${loc.lat.toFixed(3)}, ${loc.lon.toFixed(3)}), ${new Date(loc.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}`:loc.nome)}. O GPS do iPhone funciona sem internet.</p><button class="cu-b2" data-gps>Usar minha localização agora</button><p class="cu-n" data-ge></p></div>
 <h3>OLHANDO PARA O SUL, AGORA</h3>
 <div class="cu-card">${c.svg}<p>${esc(c.txt)}</p><p class="cu-n">Desenho calculado no próprio app (sem internet). Faixa de baixo = horizonte; cada linha clara = 10° (um punho).</p></div>
 <h3>SOL HOJE</h3>
 <div class="cu-kv"><div><small>NASCE</small><b>${hh(ev.nas)}</b><br><span class="cu-n">rumo ${sN!=null?Math.round(sN)+"° ("+rumoNome(sN)+")":"—"}</span></div><div><small>SE PÕE</small><b>${hh(ev.por)}</b><br><span class="cu-n">rumo ${sP!=null?Math.round(sP)+"° ("+rumoNome(sP)+")":"—"}</span></div>
 <div><small>MEIO-DIA SOLAR</small><b>${hh(ev.meio)}</b><br><span class="cu-n">altura ${Math.round(ev.maxA)}°, ${sulSombra==null?"—":Math.abs(difAng(sulSombra,0))<90?"Sol ao norte: sombra para o sul":"Sol ao sul: sombra para o norte"}</span></div><div><small>AGORA</small><b>${ps.alt>0?Math.round(ps.alt)+"° de altura":"abaixo do horizonte"}</b><br><span class="cu-n">${ps.alt>0?"rumo "+Math.round(ps.az)+"° ("+rumoNome(ps.az)+")":""}</span></div></div>
 <h3>LUA HOJE</h3>
 <div class="cu-kv"><div><small>FASE</small><b>${fl.nome}</b><br><span class="cu-n">${Math.round(fl.ilum*100)}% iluminada${fl.cres&&fl.ilum>0.03&&fl.ilum<0.97?" · forma de C":(!fl.cres&&fl.ilum>0.03&&fl.ilum<0.97?" · forma de D":"")}</span></div><div><small>AGORA</small><b>${pm.alt>0?Math.round(pm.alt)+"° de altura":"abaixo do horizonte"}</b><br><span class="cu-n">${pm.alt>0?"rumo "+Math.round(pm.az)+"° ("+rumoNome(pm.az)+")":""}</span></div></div>
 <h3>TREINO: ACHAR O SUL SEM O APP</h3>
 <div class="cu-card" data-tr></div>
 <p class="cu-n">Rumo em graus: 0° = norte, 90° = leste, 180° = sul, 270° = oeste. Tudo em norte verdadeiro. Cálculo aproximado (erro de 1° no Sol e nas estrelas, até 1° a 2° na Lua).</p>`;
 el.querySelector("[data-gps]").onclick=()=>{const ge=el.querySelector("[data-ge]");ge.textContent="Buscando o GPS…";pegaGPS(()=>abaAgora(el),m=>ge.textContent=m)};
 treino(el.querySelector("[data-tr]"),loc,c,ps);
}

function treino(box,loc,c,ps){
 const dia=ps.alt>3,noite=ps.alt<-12,crux=c.P.acrux.alt>5&&c.P.gacrux.alt>5;
 if(!dia&&!(noite&&crux)){box.innerHTML=`<p>${ps.alt>-12&&ps.alt<=3?"Crepúsculo: o Sol já está baixo demais e as estrelas ainda não aparecem bem. Volte quando escurecer.":"Agora o Cruzeiro do Sul não está alto o bastante. Volte mais tarde ou treine de dia com o Sol."}</p>`;return}
 const ref=dia?{n:"Sol",az:ps.az}:{n:"pé do Cruzeiro (Acrux)",az:c.P.acrux.az};
 box.innerHTML=`<p><b>1.</b> Fique de frente para o <b>${ref.n}</b>.</p><p><b>2.</b> Sem olhar o app, gire o corpo até onde você acha que é o <b>sul</b>. Quanto você girou? Use a mão (punho = 10°).</p>
 <p><b>3.</b> Diga aqui: o sul fica a <b data-v>0</b>° para a <b data-lado>direita</b> do ${ref.n}.</p>
 <input type="range" min="-180" max="180" step="5" value="0" data-r><div style="display:flex;justify-content:space-between" class="cu-n"><span>← esquerda</span><span>direita →</span></div>
 <button class="cu-b" data-ok>Conferir</button><div data-res></div>`;
 const r=box.querySelector("[data-r]");
 r.oninput=()=>{const v=+r.value;box.querySelector("[data-v]").textContent=Math.abs(v);box.querySelector("[data-lado]").textContent=v<0?"esquerda":"direita"};
 box.querySelector("[data-ok]").onclick=()=>{const certo=difAng(180,ref.az),chute=+r.value,erro=Math.abs(difAng(chute,certo));
  const nota=erro<=15?"Ótimo! Na trilha isso já te leva para o lado certo.":erro<=35?"Bom começo. Com mais prática fica abaixo de 15°.":"Ainda longe. Releia a lição e tente de novo.";
  const o=ld();o.treinos=o.treinos||[];o.treinos.push({t:Date.now(),ref:dia?"sol":"cruz",erro:Math.round(erro)});sv(o);
  const ult=o.treinos.slice(-5).map(x=>x.erro+"°").join(", ");
  box.querySelector("[data-res]").innerHTML=`<div class="cu-pr">O sul fica a <b>${Math.abs(Math.round(certo))}° para a ${certo<0?"esquerda":"direita"}</b> do ${ref.n}. Você errou por <b>${Math.round(erro)}°</b>. ${nota}</div><p class="cu-n">Seus últimos treinos: ${ult}.</p>`}}

function abaPontos(el){
 const o=ld(),pts=o.pontos||[];
 el.innerHTML=`<div class="cu-card"><p>Marque o carro, a entrada da trilha ou o acampamento. Na volta, o app mostra a distância, o rumo e onde isso fica em relação ao Sol. <b>Funciona sem internet</b> (o GPS do iPhone não usa dados).</p>
 <input type="text" placeholder="Nome do ponto (ex.: carro, cachoeira)" data-nm><button class="cu-b" data-add>📍 Marcar onde estou</button><p class="cu-n" data-pe></p></div>
 <div class="cu-card" data-vai hidden></div>
 <div data-lista>${pts.length?pts.map((p,i)=>`<div class="cu-pt"><div><b>${esc(p.n)}</b><br><span class="cu-n">${new Date(p.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})} · ${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}</span></div><div style="display:flex;gap:6px"><button class="cu-b2" data-ir="${i}">Voltar</button><button class="cu-b2" data-del="${i}">✕</button></div></div>`).join(""):`<p class="cu-n">Nenhum ponto marcado.</p>`}</div>
 <details><summary>Como ir sem seta de bússola</summary><div><ol><li>Toque em Voltar no ponto. O app lê seu GPS e diz o rumo (ex.: 200°).</li><li>Ele traduz em céu: “com o Sol à sua frente, vá 60° para a esquerda”.</li><li>Escolha um ponto distante nessa direção e ande até ele. Toque em Atualizar a cada parada.</li><li>Se quiser usar bússola: app Bússola do iPhone com Norte Verdadeiro ligado.</li></ol></div></details>`;
 const pe=el.querySelector("[data-pe]");
 el.querySelector("[data-add]").onclick=()=>{pe.textContent="Buscando o GPS…";pegaGPS(l=>{const o=ld();o.pontos=o.pontos||[];o.pontos.push({n:el.querySelector("[data-nm]").value.trim()||"Ponto "+(o.pontos.length+1),lat:l.lat,lon:l.lon,acc:l.acc,t:Date.now()});sv(o);abaPontos(el)},m=>pe.textContent=m)};
 el.querySelector("[data-lista]").onclick=e=>{const d=e.target.closest("[data-del]");if(d){const o=ld();o.pontos.splice(+d.dataset.del,1);sv(o);return abaPontos(el)}
  const b=e.target.closest("[data-ir]");if(!b)return;const alvo=ld().pontos[+b.dataset.ir],v=el.querySelector("[data-vai]");v.hidden=false;
  const mostra=()=>{v.innerHTML=`<p class="cu-n">Buscando o GPS…</p>`;pegaGPS(l=>{const d=dist(l,alvo),rb=rumo(l,alvo),dt=new Date(),rs=relSol(rb,dt,l.lat,l.lon);
   v.innerHTML=`<h4>Até ${esc(alvo.n)}</h4><div class="cu-kv"><div><small>DISTÂNCIA</small><b>${fmtD(d)}</b></div><div><small>RUMO</small><b>${Math.round(rb)}° (${rumoNome(rb)})</b></div></div>${rs?`<div class="cu-pr">${esc(rs)}</div>`:`<p>É noite: o rumo ${Math.round(rb)}° fica ${Math.abs(Math.round(difAng(rb,180)))}° ${difAng(rb,180)>0?"à direita":"à esquerda"} do sul (visto de frente para o sul). Ache o sul pelo Cruzeiro.</p>`}<p class="cu-n">Precisão do GPS: ±${l.acc||"?"} m.${d<(l.acc||20)?" Você já está praticamente no ponto.":""}</p><button class="cu-b2" data-up>Atualizar</button>`;
   v.querySelector("[data-up]").onclick=mostra},m=>v.innerHTML=`<p class="cu-al">${esc(m)}</p>`)};
  mostra();v.scrollIntoView({behavior:"smooth"})}}

function abaPrev(el){
 const loc=local(),o=ld();
 const wUrl=`https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km%2Fh&zoom=8&overlay=wind&product=ecmwf&level=surface&lat=${loc.lat.toFixed(3)}&lon=${loc.lon.toFixed(3)}&detailLat=${loc.lat.toFixed(3)}&detailLon=${loc.lon.toFixed(3)}&detail=true&message=true`;
 const d=0.08,bb=[loc.lon-d,loc.lat-d*0.8,loc.lon+d,loc.lat+d*0.8].map(x=>x.toFixed(4)).join(",");
 const oUrl=`https://www.openstreetmap.org/export/embed.html?bbox=${bb}&layer=mapnik&marker=${loc.lat.toFixed(5)},${loc.lon.toFixed(5)}`;
 const on=navigator.onLine;
 el.innerHTML=`<p class="cu-n">${on?"Você está com internet.":"Você está sem internet: aparece só a previsão guardada."} Local: ${esc(loc.nome==="GPS"?"sua última posição do GPS":loc.nome)}.</p>
 <h3>PREVISÃO GUARDADA · FUNCIONA SEM INTERNET</h3>
 <div class="cu-card"><div data-pv>${prevHTML(o.prev)}</div><button class="cu-b" data-at>Atualizar e guardar (precisa de internet)</button><p class="cu-n" data-pm></p><p class="cu-n">Guarde antes de sair para a trilha. Dados: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0), modelos de vários institutos.</p></div>
 <h3>WINDY AO VIVO · PRECISA DE INTERNET</h3>
 <div class="cu-card">${on?`<iframe src="${wUrl}" loading="lazy" title="Windy"></iframe>`:`<p>Sem internet, o Windy não carrega. Use a previsão guardada acima.</p>`}<p class="cu-n">Troque as camadas no próprio mapa (vento, chuva, CAPE, raios). Veja a lição “Como ler a previsão (Windy)”. <a href="https://www.windy.com/${loc.lat.toFixed(3)}/${loc.lon.toFixed(3)}" target="_blank" rel="noopener">Abrir no Windy ↗</a></p></div>
 <h3>MAPA · PRECISA DE INTERNET</h3>
 <div class="cu-card">${on?`<iframe src="${oUrl}" loading="lazy" title="Mapa OpenStreetMap"></iframe>`:`<p>Sem internet, o mapa não carrega. Seus pontos marcados e a seta de volta continuam funcionando (aba Pontos).</p>`}<p class="cu-n">© colaboradores do <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>. <a href="https://www.openstreetmap.org/#map=14/${loc.lat.toFixed(4)}/${loc.lon.toFixed(4)}" target="_blank" rel="noopener">Abrir no OpenStreetMap ↗</a></p>
 <details><summary>Por que o mapa não fica offline aqui?</summary><div><p>As regras do OpenStreetMap proíbem baixar o mapa em massa para usar sem internet a partir do servidor deles. Para ter mapa offline na trilha, use o app <b>Organic Maps</b> (grátis, sem anúncios, feito com os dados do OpenStreetMap): baixe a região em casa, com Wi-Fi, e ele funciona sem sinal. Link: <a href="https://organicmaps.app/" target="_blank" rel="noopener">organicmaps.app ↗</a></p><p>O Windy também não guarda previsão offline em sites. Por isso o app guarda a própria cópia da previsão (acima).</p></div></details></div>`;
 const pm=el.querySelector("[data-pm]");
 el.querySelector("[data-at]").onclick=()=>{pm.textContent="Baixando…";baixaPrev(local()).then(p=>{el.querySelector("[data-pv]").innerHTML=prevHTML(p);pm.textContent="Guardada. Agora abre mesmo sem internet."}).catch(()=>pm.textContent="Não consegui baixar. Confira a internet.")};
 // atualiza sozinho se estiver com internet e a cópia tiver mais de 3 h
 if(on&&(!o.prev||Date.now()-o.prev.t>3*3600000))baixaPrev(loc).then(p=>{const x=el.querySelector("[data-pv]");if(x)x.innerHTML=prevHTML(p)}).catch(()=>{});
}

function abrir(aba){
 if(!document.getElementById("cu-css")){const s=document.createElement("style");s.id="cu-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="cu";
 m.innerHTML=`<div><button class="cu-x" data-x>FECHAR ✕</button><h2>Céu</h2><p>Ler o tempo e se orientar pelo céu, do zero, um passo de cada vez. Tudo abre sem internet, menos o Windy e o mapa.</p>
 <div class="cu-tabs"><button data-a="comece">Comece por aqui</button><button data-a="const">Constelações</button><button data-a="licoes">Lições</button><button data-a="agora">Agora no céu</button><button data-a="pontos">Pontos</button><button data-a="prev">Previsão e mapa</button></div><div data-c style="display:flex;flex-direction:column;gap:12px"></div></div>`;
 document.body.appendChild(m);
 const c=m.querySelector("[data-c]");
 const vai=(a,arg)=>{m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a===a));c.onclick=null;c.onchange=null;
  if(a==="comece")abaComece(c,i=>{if(typeof i==="string"){vai("const",i.slice(6));return m.scrollTo(0,0)}m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a==="licoes"));c.onclick=null;abaLicoes(c,i)});
  else if(a==="licoes")abaLicoes(c,arg);else if(a==="const")abaConst(c,arg);else ({agora:abaAgora,pontos:abaPontos,prev:abaPrev}[a])(c);const o=ld();o.aba=a;sv(o)};
 m.querySelector(".cu-tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(b){vai(b.dataset.a);m.scrollTo(0,0)}};
 m.querySelector("[data-x]").onclick=()=>m.remove();
 const o0=ld(),fim=Object.keys(o0.trilha||{}).length>=TRI.length;vai(aba||(!fim?"comece":(o0.aba||"comece")));
}
window.ceuAbrir=abrir;
window.ceuCalc={sol,lua,altaz,faseLua,eventosSol,EST,carta,rumo,dist}; // para testes
})();
