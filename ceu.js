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
[0,"Betelgeuse, Rigel e Sirius","Ache de novo as Três Marias. De um lado delas há uma estrela alaranjada (Betelgeuse); do outro, uma branco-azulada (Rigel). Siga a linha das Três Marias para o lado que desce até a estrela mais brilhante da noite: Sirius.","Você aponta as três e sabe dizer qual é a alaranjada.","Estrela ou planeta?",["betel","rigel","sirius"]],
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
 if(at<n){const t=TRI[at],li=licIdx(t[4]);
  h+=`<div class="cu-card cu-now"><span class="cu-sem">NÍVEL ${t[0]+1} · ${esc(NIV[t[0]].toUpperCase())}</span><h4 style="font-size:17px">${esc(t[1])}</h4><p><b>Faça (10 min):</b> ${esc(t[2])}</p>${ondeAgora(t[5])}<div class="cu-pr"><b>Como saber que conseguiu:</b> ${esc(t[3])}</div><button class="cu-b" data-ok>✓ Consegui</button>${li>=0?`<button class="cu-b2" data-lic="${li}">Ler mais: ${esc(t[4])}</button>`:""}<p class="cu-n">Não deu hoje? Tudo bem: o passo espera por você.</p></div>`}
 else h+=`<div class="cu-card cu-now"><h4 style="font-size:17px">Você completou o caminho!</h4><p>Agora o céu é seu. As lições continuam para consulta, e o treino e os pontos seguem funcionando.</p></div>`;
 NIV.forEach((nv,ni)=>{const it=TRI.map((t,i)=>[t,i]).filter(x=>x[0][0]===ni);const feitos=it.filter(x=>d[x[1]]).length;
  h+=`<details${it.some(x=>x[1]===at)?" open":""}><summary>${feitos===it.length?"✓ ":""}Nível ${ni+1} · ${esc(nv)} (${feitos}/${it.length})</summary><div>${it.map(([t,i])=>`<div class="cu-pt"><span style="${i>at?"opacity:.45":""}">${d[i]?"✓":i===at?"→":"🔒"} ${esc(t[1])}</span>${d[i]?`<button class="cu-b2" data-un="${i}">Refazer</button>`:""}</div>`).join("")}</div></details>`});
 el.innerHTML=h;
 el.onclick=e=>{const o=ld();o.trilha=o.trilha||{};
  if(e.target.closest("[data-ok]")){o.trilha[at]=Date.now();sv(o);abaComece(el,irLicao);el.closest(".cu").scrollTo(0,0);return}
  const u=e.target.closest("[data-un]");if(u){const k=+u.dataset.un;for(const j in o.trilha)if(+j>=k)delete o.trilha[j];sv(o);return abaComece(el,irLicao)}
  const l=e.target.closest("[data-lic]");if(l)irLicao(+l.dataset.lic)};
}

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
.cu .cu-bar{height:8px;border-radius:6px;background:#d6c8b0;overflow:hidden}.cu .cu-bar i{display:block;height:100%;background:var(--rust,#b4552f)}
.cu .cu-now{border:2px solid var(--rust,#b4552f)}
.cu .cu-sem{font-size:11px;font-weight:700;font-family:var(--f-mono,monospace);color:var(--rust,#b4552f)}
@media (min-width:900px){.cu>div{max-width:880px;padding-left:32px;padding-right:32px}.cu .cu-kv{grid-template-columns:repeat(4,1fr)}.cu .cu-dias{grid-template-columns:repeat(4,1fr)}.cu svg{max-height:340px}.cu iframe{height:480px}.cu .cu-b{max-width:420px}}`;

/* ---------- TELAS ---------- */


function abaLicoes(el,alvo){
 const o=ld(),f=o.feitas||{},n=Object.keys(f).length,at=alvo==null?-1:alvo;
 let h=`<p class="cu-n">As 52 lições para consultar quando quiser, em qualquer ordem. O passo a passo está em <b>Comece por aqui</b>. ${n} de 52 práticas feitas.</p>`;
 TEMAS.forEach((t,ti)=>{h+=`<details${Math.floor(at/4)===ti?" open":""}><summary>${ti+1}. ${esc(t.t)}</summary><div>`;
  t.l.forEach((l,li)=>{const i=ti*4+li;h+=`<details${i===at?" open data-alvo":""}><summary>${f[i]?"✓ ":""}Lição ${i+1} · ${esc(l[0])}</summary><div>${l[1]}<div class="cu-pr"><b>Prática:</b> ${esc(LICOES[i].p)}</div><label class="cu-l"><input type="checkbox" data-f="${i}"${f[i]?" checked":""}> <span>Fiz a prática</span></label></div></details>`});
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
 <div class="cu-tabs"><button data-a="comece">Comece por aqui</button><button data-a="licoes">Lições</button><button data-a="agora">Agora no céu</button><button data-a="pontos">Pontos</button><button data-a="prev">Previsão e mapa</button></div><div data-c style="display:flex;flex-direction:column;gap:12px"></div></div>`;
 document.body.appendChild(m);
 const c=m.querySelector("[data-c]");
 const vai=(a,arg)=>{m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a===a));c.onclick=null;c.onchange=null;
  if(a==="comece")abaComece(c,i=>{m.querySelectorAll("[data-a]").forEach(b=>b.classList.toggle("on",b.dataset.a==="licoes"));c.onclick=null;abaLicoes(c,i)});
  else if(a==="licoes")abaLicoes(c,arg);else ({agora:abaAgora,pontos:abaPontos,prev:abaPrev}[a])(c);const o=ld();o.aba=a;sv(o)};
 m.querySelector(".cu-tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(b){vai(b.dataset.a);m.scrollTo(0,0)}};
 m.querySelector("[data-x]").onclick=()=>m.remove();
 const o0=ld(),fim=Object.keys(o0.trilha||{}).length>=TRI.length;vai(aba||(!fim?"comece":(o0.aba||"comece")));
}
window.ceuAbrir=abrir;
window.ceuCalc={sol,lua,altaz,faseLua,eventosSol,EST,carta,rumo,dist}; // para testes
})();
