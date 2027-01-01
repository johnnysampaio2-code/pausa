/* Biblioteca de preparo e sobrevivência — Pausa do Johnny.
   Guia essencial escrito em português, guardado no app (abre sem internet),
   + catálogo com links para InfoAlfasa, Sobrevivencialismo e Ready.gov (precisa de internet). */
(function(){
const D="https://drive.google.com/file/d/";
const IA="https://www.infoalfasa.com.br/p/";
const SV="https://sobrevivencialismo.com/";

/* ---------- GUIA ESSENCIAL (offline) ----------
   Cada tópico: [id, título, html, fonte] */
const GUIA=[
["calma","Primeiro: calma e PARE",`
<p>Em qualquer emergência, antes de agir: <b>P</b>are, <b>A</b>valie (respire e olhe em volta), <b>R</b>aciocine (o que é mais urgente?), <b>E</b>xecute uma coisa de cada vez.</p>
<ul><li>Respire devagar: solte o ar mais longo do que puxa (puxa 4, solta 6) por 1 a 2 minutos. Respiração lenta reduz a ativação do corpo e ajuda a pensar.</li>
<li>Prioridade: 1) segurança (saia do perigo), 2) pedir ajuda, 3) sangramento e respiração de quem está ferido, 4) abrigo, 5) água, 6) comida.</li>
<li>Não se culpe no meio da crise. Foque no próximo passo que está no seu controle.</li>
<li>Quem estudou antes entra menos em pânico. Ler este guia com calma hoje já conta.</li></ul>`,
"Sobrevivencialismo, “Manter a calma” (2026); Zaccaro et al. 2018, revisão sobre respiração lenta"],

["numeros","Telefones e alertas no Brasil",`
<ul><li><b>192</b> SAMU · <b>193</b> Bombeiros · <b>199</b> Defesa Civil · <b>190</b> Polícia Militar.</li>
<li><b>Alerta da Defesa Civil por SMS:</b> mande seu CEP para <b>40199</b> (grátis). Chega aviso de chuva forte, enchente e deslizamento.</li>
<li>O iPhone também recebe o “Defesa Civil Alerta” na tela. Deixe ligado em Ajustes &gt; Notificações &gt; Alertas de Emergência.</li>
<li>Ao ligar: diga o que aconteceu, onde (ponto de referência) e quantas pessoas. Siga o que o atendente pedir e não desligue primeiro.</li>
<li>Sem sinal para ligar? Tente SMS: às vezes passa com sinal fraco. Suba para um ponto mais alto.</li></ul>`,
"Defesa Civil Nacional (40199); Ministério da Saúde"],

["comer","O que comer numa emergência",`
<p><b>Água vem antes da comida.</b> Uma pessoa saudável aguenta semanas sem comer, mas só cerca de 3 dias sem água. Sem água, coma pouco: digerir gasta água, principalmente proteína (carne, peixe, castanha). Prefira carboidrato (biscoito, fruta, rapadura).</p>
<h4>Regra de ouro para plantas e frutos do mato</h4>
<ul><li><b>Só coma o que você reconhece com 100% de certeza.</b> Na dúvida, não coma. Intoxicação no mato é pior do que fome.</li>
<li><b>Nunca coma cogumelo do mato.</b> Alguns matam e se parecem com os comestíveis.</li>
<li>Evite planta com seiva leitosa (látex), cheiro de amêndoa amarga, folhas em grupos de três, frutos que você não conhece (mesmo se bichos comem) e tudo muito amargo ou que arde na boca.</li>
<li>Plantas tóxicas comuns no Brasil: mamona, comigo-ninguém-pode, espirradeira, copo-de-leite, mandioca-brava crua.</li></ul>
<h4>O que costuma ser seguro no Brasil</h4>
<ul><li>Frutas que você já conhece bem: banana, goiaba, manga, maracujá, pitanga, jabuticaba, caju (a castanha crua queima: só torrada).</li>
<li>Peixe, ave e caça pequena: sempre bem cozidos.</li>
<li>Insetos (cupim, larva de coqueiro, gafanhoto sem asas e patas): ricos em proteína, sempre cozidos ou torrados. Evite os coloridos, peludos ou com cheiro forte.</li>
<li>Mandioca: só a mansa e bem cozida.</li></ul>
<h4>Na mochila, para não depender do mato</h4>
<ul><li>Leve comida densa em energia e que não estraga: castanhas, pasta de amendoim, rapadura, barra de cereal, frutas secas, queijo curado, biscoito.</li>
<li>Com o que você leva, divida em porções para os dias que pode ficar. Comer um pouco várias vezes ajuda a manter o calor do corpo.</li></ul>
<p class="bz-n">O “teste universal de comestibilidade” dos manuais militares leva mais de 24 horas e tem risco. Só em último caso, sem nenhuma outra opção.</p>`,
"Manual de sobrevivência do Exército dos EUA (FM 21-76, no catálogo); Manual técnico de plantas comestíveis (InfoAlfasa); Ministério da Saúde/Sinitox (plantas tóxicas)"],

["cobrir","Como se cobrir: roupa e calor do corpo",`
<p>O corpo perde calor por 4 caminhos: <b>vento</b>, <b>contato com o chão</b> frio ou molhado, <b>roupa molhada</b> e <b>radiação</b> (cabeça e pescoço descobertos). Proteja os 4.</p>
<h4>Vista em camadas</h4>
<ul><li><b>Camada de baixo:</b> tecido sintético (dry-fit) ou lã, que seca rápido. <b>Evite algodão</b> (camiseta e jeans): molhado, ele gela e não seca.</li>
<li><b>Camada do meio:</b> fleece, blusa de lã ou jaqueta fofa. Várias camadas finas aquecem mais que uma grossa.</li>
<li><b>Camada de fora:</b> corta-vento ou capa de chuva.</li>
<li>Gorro ou capuz, e algo no pescoço. Meia seca de reserva num saco plástico.</li></ul>
<h4>Regra do FRIO (do manual militar)</h4>
<ul><li><b>Limpo:</b> roupa suja de suor e terra aquece menos.</li>
<li><b>Sem suar:</b> ao andar ou trabalhar, tire uma camada antes de suar. Suor molha a roupa e depois gela.</li>
<li><b>Folgado e em camadas:</b> roupa apertada corta a circulação e aquece menos.</li>
<li><b>Seco:</b> troque a roupa molhada assim que puder. Seque a que molhou perto do fogo ou no corpo, por baixo de outra.</li></ul>
<h4>Improviso</h4>
<ul><li><b>Manta térmica:</b> enrole no corpo com o lado brilhante virado para você. Pode ir por baixo da jaqueta. Corte um buraco para a cabeça e vira poncho.</li>
<li>Saco de lixo grande: capa de chuva e corta-vento (buraco para a cabeça, nunca cubra o rosto).</li>
<li>Folhas secas ou jornal entre duas camadas de roupa isolam bem.</li>
<li>Sente sobre a mochila, nunca direto no chão.</li></ul>
<h4>No calor e no sol</h4>
<ul><li>Cubra a pele com roupa clara, leve e folgada, manga comprida e chapéu de aba. Protege mais que pele exposta.</li>
<li>Pano molhado no pescoço e na cabeça ajuda a esfriar.</li></ul>`,
"Manual de sobrevivência do Exército dos EUA (FM 21-76, regra COLD); Sobrevivencialismo, “Quanto frio um ser humano aguenta?”; Ready.gov “Extreme heat”"],

["abrigo2","Como montar um abrigo, passo a passo",`
<p>Comece pelo menos <b>2 horas antes de escurecer</b>. No escuro tudo demora o triplo.</p>
<h4>1. Escolha o lugar</h4>
<ul><li>Chão plano, um pouco elevado e que não junta água.</li>
<li><b>Olhe para cima:</b> nada de galho seco pendurado nem árvore morta por perto.</li>
<li>Longe de leito de rio seco, beira de rio e fundo de vale: a água sobe rápido com chuva na cabeceira (tromba d’água).</li>
<li>Nem no topo do morro (vento e raio), nem no fundo do vale (frio e umidade). Meia encosta protegida é o melhor.</li>
<li>Sem formigueiro, cupinzeiro nem trilha de bicho. Perto de água, mas a uns 60 metros dela.</li>
<li>Se o resgate vai procurar você, fique perto de um lugar aberto onde possa fazer sinal.</li></ul>
<h4>2. Com lona ou capa (o mais rápido)</h4>
<ul><li><b>Em A:</b> estique uma corda entre duas árvores, na altura da cintura. Jogue a lona por cima e prenda as pontas no chão com estacas ou pedras. Serve para chuva.</li>
<li><b>Meia-água:</b> amarre só um lado da lona alto e desça o outro até o chão, com as costas do abrigo viradas para o vento. Faça a fogueira na frente, aberta.</li>
<li>Deixe a lona bem inclinada e esticada, para a chuva escorrer e não empoçar.</li></ul>
<h4>3. Sem lona: abrigo de folhas</h4>
<ul><li>Pegue um galho comprido e forte (um pouco maior que você). Apoie uma ponta numa forquilha, pedra ou toco na altura do quadril e a outra no chão.</li>
<li>Encoste galhos menores dos dois lados, como costelas, formando um túnel estreito: só cabe você deitado.</li>
<li>Cubra com muitas folhas, capim e ramos: quanto mais grosso, mais quente. Pelo menos um palmo e meio, o ideal é quase um braço de espessura.</li>
<li>Por cima, galhos finos para o vento não levar as folhas.</li></ul>
<h4>4. A cama (não pule esta parte)</h4>
<ul><li>O chão rouba mais calor que o ar. Faça uma cama de folhas secas, capim ou ramos com uns 20 a 30 cm de altura, que afunda quando você deita.</li>
<li>Tampe a entrada com a mochila ou um monte de folhas depois de entrar.</li></ul>
<h4>5. Teste</h4>
<ul><li>Deite antes de escurecer. Se pinga, se entra vento ou se sente o chão frio, corrija agora.</li></ul>
<p class="bz-n">Abrigo pequeno aquece mais rápido. Em parques e áreas protegidas, corte de vegetação é proibido fora de emergência real.</p>`,
"Manual de campanha (abrigo) do Exército Brasileiro; Série Ar Livre vol. 2 e Manual do escoteiro 7 (InfoAlfasa); FM 21-76"],

["abrigo","Frio e hipotermia",`
<ul><li>Em emergência, abrigo vem antes de comida. Regra aproximada dos 3: 3 minutos sem ar, 3 horas sem abrigo no frio intenso, 3 dias sem água, 3 semanas sem comida.</li>
<li>O chão rouba mais calor que o ar: isole o corpo com folhas secas, mochila ou galhos (uns 20 cm).</li>
<li>Proteja do vento e da chuva: lona ou manta térmica amarrada entre árvores, com inclinação para a água escorrer.</li>
<li>Abrigo pequeno aquece mais rápido. Roupa molhada tira calor: troque assim que puder.</li>
<li><b>Hipotermia:</b> tremor forte, mãos desajeitadas, fala enrolada, confusão. Tire a roupa molhada, agasalhe (cabeça também), manta térmica, bebida morna e doce se estiver acordado. Tremor que para com confusão é grave: 193.</li></ul>`,
"Manual de campanha (abrigo) do Exército Brasileiro e Série Ar Livre vol. 2 (InfoAlfasa); Sobrevivencialismo, “Quanto frio um ser humano aguenta?”"],

["radio","Radioamadorismo e comunicação de reserva",`
<p>Quando a internet e o celular caem (enchente, apagão, serra sem sinal), o rádio continua falando. Há três caminhos.</p>
<h4>1. Só ouvir (livre, sem licença)</h4>
<ul><li>Rádio AM/FM a pilha ou a manivela: recebe avisos da Defesa Civil e notícias.</li>
<li>Qualquer um pode ouvir as faixas de radioamador com um rádio receptor.</li></ul>
<h4>2. Walkie-talkie de uso livre</h4>
<ul><li>Rádios pequenos de baixa potência, com <b>selo da Anatel</b>, podem ser usados sem licença. Alcance curto: de algumas centenas de metros a 2 ou 3 km em campo aberto.</li>
<li>Bons para grupo na trilha ou família no mesmo bairro. Combine antes o canal e um horário para ligar.</li></ul>
<h4>3. Radioamador (precisa de licença da Anatel)</h4>
<ul><li>Alcance de dezenas de quilômetros com repetidoras, e muito mais em ondas curtas. Tem rede de emergência de radioamadores que ajuda a Defesa Civil em desastres.</li>
<li><b>Como tirar:</b> cadastro no site da Anatel, prova para o <b>COER</b> (Certificado de Operador de Estação de Radioamador) com legislação, técnica e ética operacional. Começa pela <b>classe C</b>. Aprovado, você pede a licença da estação e recebe seu indicativo (ex.: PY2…).</li>
<li>Para estudar: as apostilas e os testes de avaliação estão no catálogo abaixo (Radioamadorismo). Clubes como a LABRE dão curso e ajudam na prova.</li>
<li>Rádio muito vendido para começar: portátil de VHF/UHF (faixas de 2 m e 70 cm). Para transmitir, o aparelho precisa ser homologado pela Anatel.</li></ul>
<h4>Como falar no rádio</h4>
<ul><li>Escute antes de falar. Aperte, espere 1 segundo, fale curto, solte.</li>
<li>Diga quem chama e quem você quer: “PY2XXX chamando PY2YYY”.</li>
<li><b>Socorro por voz:</b> “MAYDAY, MAYDAY, MAYDAY”, quem você é, onde está, o que aconteceu, quantas pessoas, o que precisa. Repita até alguém responder. Em emergência real, qualquer pessoa pode pedir socorro em qualquer rádio.</li>
<li>Código Q mais usado: <b>QTH</b> local · <b>QSL</b> entendido · <b>QRZ</b> quem chama? · <b>QAP</b> na escuta · <b>QRM</b> interferência · <b>QRU</b> tem algo para mim?</li>
<li>Alfabeto fonético: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.</li>
<li>Números: fale um a um (“um, dois, meia” para 126; “meia” no lugar de seis evita confusão com três).</li></ul>`,
"Apostilas COER e LABRE, código Q e fonético (InfoAlfasa); Anatel (Regulamento do Serviço de Radioamador)"],

["defesa","Defesa pessoal: evitar, sair, se defender",`
<p>A melhor defesa é não estar lá na hora. A ordem é sempre: <b>evitar → sair → acalmar → só então se defender</b>.</p>
<h4>1. Evitar</h4>
<ul><li>Atenção ao redor: celular guardado ao andar na rua, sem fone nos dois ouvidos à noite.</li>
<li>Quem comete crime procura alvo fácil: distraído, sozinho, com objeto de valor à mostra, num lugar sem gente. Ande firme, olhe em volta, escolha rua movimentada e iluminada.</li>
<li>Confie no desconforto: se algo parece errado, atravesse, entre numa loja, mude o caminho. Sem vergonha.</li>
<li>Varie horários e trajetos se alguém pode estar observando você.</li></ul>
<h4>2. Assalto: não reaja</h4>
<ul><li>Se a pessoa está armada e quer só o objeto, <b>entregue</b>. Celular e dinheiro se recuperam. Estudos no Brasil mostram que reagir a assalto aumenta muito a chance de ser ferido ou morto.</li>
<li>Mãos à vista, movimentos lentos, avise antes de mexer (“vou pegar a carteira no bolso”). Não encare, não discuta.</li>
<li>Tenha uma carteira com pouco dinheiro para entregar.</li></ul>
<h4>3. Acalmar uma briga</h4>
<ul><li>Voz baixa e calma, frases curtas. Não ofenda, não desafie, deixe o outro sair “com razão”.</li>
<li>Mantenha distância maior que um braço e um passo. Mãos abertas na altura do peito, palmas para a frente (“calma, tá tudo bem”): parece passivo e protege o rosto.</li>
<li>Saia assim que puder. Ganhar a discussão não vale nada.</li></ul>
<h4>4. Se não tem saída e o ataque é contra você</h4>
<ul><li>O objetivo é só <b>criar uma brecha para fugir</b>, não vencer a luta.</li>
<li>Grite alto e curto (“SAI!”, “SOCORRO!”): assusta e chama atenção.</li>
<li>Proteja a cabeça. Alvos que abrem espaço: olhos, nariz, garganta, virilha, joelho. Depois corra para onde tem gente e ligue 190.</li>
<li>Se cair no chão: proteja a cabeça, pés virados para o agressor, chute e levante assim que puder.</li></ul>
<h4>O que diz a lei</h4>
<ul><li>Legítima defesa (Código Penal, art. 25): reagir a uma agressão injusta, que está acontecendo ou prestes a acontecer, usando <b>moderadamente</b> os meios necessários. Passou do necessário (atacar quem já fugiu ou caiu), vira crime.</li>
<li>Spray de pimenta é produto controlado no Brasil e faca para defesa traz risco legal e físico. Informe-se antes de carregar qualquer coisa.</li></ul>
<h4>Treino</h4>
<ul><li>Técnica só funciona no estresse se foi treinada com alguém. Um curso com professor (jiu-jítsu, krav magá, boxe ou curso de defesa pessoal) vale mais que ler. Programas de defesa com treino de conscientização e prática reduziram agressões em estudos controlados.</li></ul>`,
"Sobrevivencialismo, “Como os criminosos escolhem um alvo” e “Desescalada de conflitos” (2026); Código Penal, art. 25; Senn et al. 2015 (NEJM); estudos de letalidade em roubos no Brasil (Fórum Brasileiro de Segurança Pública)"],

["perdido","Perdido na trilha: fique e sinalize",`
<ul><li><b>Fique onde está</b>, a não ser que o lugar seja perigoso. É mais fácil o resgate achar quem está parado.</li>
<li><b>Regra do 3 = socorro:</b> 3 apitos de 1 segundo, pausa de 1 minuto, repita. À noite, a cada 15 a 20 minutos para poupar energia.</li>
<li><b>Espelho ou tela do celular:</b> no sol, 3 reflexos, pausa, repita. Comece assim que ouvir motor de avião ou helicóptero.</li>
<li><b>Sinais no chão</b> (pelo menos 3 m, cor que contraste): <b>V</b> = preciso de ajuda · <b>X</b> = preciso de ajuda médica · seta = fui nesta direção.</li>
<li><b>Fumaça:</b> de dia, folha verde ou capim úmido na fogueira faz fumaça branca. Três fogueiras em triângulo é o sinal máximo (só se for seguro, sem risco de incêndio).</li>
<li>Roupa colorida ou manta térmica aberta no lugar mais aberto.</li>
<li>Celular: economize bateria, ligue de tempos em tempos para ver sinal, tente SMS. Se precisar sair, deixe uma marca com direção, data e hora.</li></ul>`,
"Resumo de Sobrevivencialismo, “Maneiras de sinalizar” (2026); sinais terra-ar da OACI"],

["agua","Água: quanto guardar e como tratar",`
<ul><li>Água turva: deixe descansar e coe num pano limpo ou filtro de café <b>antes</b> de tratar.</li>
<li><b>Ferver (o mais seguro):</b> fervura forte por 1 minuto inteiro. Deixe esfriar. Passar de um pote para outro melhora o gosto.</li>
<li><b>Água sanitária (hipoclorito 2 a 2,5%, sem perfume, sem alvejante):</b> 2 gotas por litro, misture e espere 30 minutos. Deve ficar um leve cheiro de cloro.</li>
<li><b>Sol (SODIS):</b> garrafa PET transparente de até 2 L, água clara, deitada ao sol forte por 6 horas (2 dias se estiver nublado). Reserva, quando não há outro jeito.</li>
<li>Água de enchente não serve para beber nem tratada em casa.</li>
<li>Água que você mesmo engarrafou: troque a cada 6 meses. Garrafa de fábrica: guarde fechada, em lugar fresco e escuro.</li></ul>`,
"Ready.gov “Water”; Ministério da Saúde (2 gotas de hipoclorito 2,5%/L); OMS sobre SODIS"],

["socorro","Primeiros socorros essenciais",`
<p><b>Sempre:</b> veja se o lugar é seguro, ligue 192 e use luva ou saco plástico nas mãos se tiver.</p>
<h4>Sangramento forte</h4><ul><li>Pressione firme com pano limpo, direto no ferimento, por 10 minutos sem tirar para olhar. Se encharcar, ponha outro pano por cima.</li><li>Sangramento de braço ou perna que não para com pressão e ameaça a vida: torniquete 5 a 8 cm acima do ferimento (nunca em cima da articulação), aperte até parar e anote a hora.</li></ul>
<h4>Não respira ou não responde</h4><ul><li>Ligue 192 no viva-voz. Massagem no centro do peito, mãos sobrepostas, braços retos: 100 a 120 por minuto, afundando 5 a 6 cm. Não pare até o socorro chegar ou a pessoa reagir. Se houver desfibrilador (DEA), ligue e siga a voz.</li></ul>
<h4>Engasgo (adulto consciente que não consegue falar nem tossir)</h4><ul><li>Manobra de Heimlich: por trás, punho fechado acima do umbigo, a outra mão por cima, puxe para dentro e para cima com força, até sair. Se desmaiar: 192 e massagem cardíaca.</li></ul>
<h4>Queimadura</h4><ul><li>Água corrente fria (não gelada) por 20 minutos. Tire anel e relógio antes de inchar.</li><li>Cubra com plástico filme ou pano limpo. Não passe pasta de dente, manteiga, pó de café. Não estoure bolhas.</li><li>192 se for grande, no rosto, mãos, pés, genitais, ou se for elétrica ou química.</li></ul>
<h4>Corte, arranhão e perfuração</h4><ul><li>Lave muito com água e sabão, tire sujeira visível, cubra. Furo de prego ou arame parece pequeno mas pode ser fundo: procure atendimento.</li><li>Vacina antitetânica: reforço a cada 10 anos.</li></ul>
<h4>Torção e fratura</h4><ul><li>Suspeita de fratura: não tente pôr no lugar. Imobilize como está (tala com galho ou papelão e atadura) e leve para atendimento.</li><li>Torção: repouso, gelo enrolado em pano por 20 minutos, membro elevado.</li></ul>
<h4>Picada de cobra, escorpião ou aranha</h4><ul><li>Veja a tela <b>Trilha segura</b>: o que fazer e hospitais com soro perto de você.</li></ul>
<p class="bz-n">Isto não substitui um curso prático. Vale muito fazer um curso de primeiros socorros (Cruz Vermelha, SAMU, Bombeiros).</p>`,
"Ministério da Saúde; diretrizes AHA 2020/2025 de RCP; Stop the Bleed (ACS); Cruz Vermelha; Sociedade Brasileira de Queimaduras"],

["plano","Plano da família (15 minutos)",`
<ul><li>Dois pontos de encontro: um perto de casa e um fora do bairro.</li>
<li>Um contato de referência em outra cidade: todos avisam essa pessoa que estão bem.</li>
<li>Números importantes anotados em papel na carteira (o celular pode acabar a bateria).</li>
<li>Documentos (RG, CPF, plano de saúde, receitas) fotografados e numa pasta plástica pronta para pegar.</li>
<li>Saiba onde fechar o registro de água, o gás e desligar o disjuntor geral.</li>
<li>Remédios de uso contínuo: tenha reserva de pelo menos 2 semanas e a receita.</li></ul>`,
"Ready.gov, “Make a plan” (governo dos EUA), adaptado ao Brasil"],

["kit","Kit de emergência de casa",`
<ul><li><b>Água:</b> 4 litros por pessoa por dia (beber e higiene). Mínimo 3 dias; ideal 2 semanas em casa. No calor, pode dobrar.</li>
<li><b>Comida</b> que não estraga para vários dias (enlatados, grãos, aveia, castanhas, leite em pó) e abridor de lata manual.</li>
<li>Lanterna e pilhas extras · rádio a pilha ou a manivela · carregador portátil (power bank) carregado.</li>
<li>Kit de primeiros socorros · remédios de uso contínuo · apito · máscara PFF2.</li>
<li>Lona plástica, tesoura e fita adesiva larga · lenço umedecido, sacos de lixo e abraçadeiras.</li>
<li>Alicate ou chave inglesa (fechar gás e água) · mapa impresso da região · dinheiro trocado.</li>
<li>Guarde tudo em 1 ou 2 caixas fáceis de carregar. Revise a cada 6 meses: troque o que vence e a água que você mesmo engarrafou.</li></ul>`,
"Ready.gov, “Build a kit” (1 galão ≈ 4 L por pessoa por dia)"],

["mochila","Mochila da trilha: os 10 essenciais",`
<ol><li>Navegação: mapa offline no celular + mapa e bússola, se puder.</li><li>Lanterna de cabeça e pilhas.</li><li>Proteção solar: boné, óculos, protetor.</li><li>Primeiros socorros (gaze, esparadrapo, atadura, luvas).</li><li>Canivete ou faca.</li><li>Fogo: isqueiro + fósforo em saco plástico.</li><li>Abrigo: manta térmica ou anorak.</li><li>Comida extra.</li><li>Água extra (e um jeito de tratar).</li><li>Roupa extra seca.</li></ol>
<p>Mais: <b>apito</b> no peito e <b>avise alguém</b> do roteiro e da hora de volta. Se não voltar, essa pessoa aciona o 193.</p>`,
"The Mountaineers, “Ten Essentials”; Sobrevivencialismo"],

["enchente","Enchente",`
<ul><li><b>Nunca atravesse água corrente</b>, a pé ou de carro. 15 cm de água corrente derrubam um adulto; 30 cm arrastam um carro. Dê meia-volta.</li>
<li>Se a água começar a subir: vá para um lugar alto. Se for seguro, desligue a energia no disjuntor geral.</li>
<li>Não encoste em fios e postes. Água pode esconder buracos e bueiros abertos.</li>
<li>Depois: água e lama de enchente são contaminadas (risco de leptospirose). Use bota e luva na limpeza. Febre, dor no corpo e na panturrilha até 30 dias depois: procure atendimento e diga que teve contato com enchente.</li>
<li>Comida que encostou na água da enchente vai fora, mesmo embalada (exceto lata intacta, lavada e desinfetada).</li></ul>`,
"Ready.gov “Floods”; Ministério da Saúde (leptospirose)"],

["desliza","Deslizamento de terra",`
<p>Sinais de perigo: saia de casa já e ligue 199.</p>
<ul><li>Rachaduras novas em paredes, piso ou no terreno.</li><li>Portas e janelas que começam a emperrar.</li><li>Árvores, postes ou muros inclinando.</li><li>Água barrenta brotando do barranco, ou uma nascente que some de repente.</li><li>Estalos, ronco ou barulho de terra se mexendo.</li></ul>
<p>Em chuva forte e contínua em área de encosta, durma fora se a Defesa Civil avisar. Não volte para buscar coisas.</p>`,
"Defesa Civil; Ready.gov “Landslides”"],

["raio","Raio e tempestade",`
<ul><li><b>Regra dos 30:</b> se o trovão chega menos de 30 segundos depois do clarão, procure abrigo. Espere 30 minutos depois do último trovão para sair.</li>
<li>Abrigo seguro: prédio fechado ou carro de metal com janelas fechadas. Barraca, quiosque e ponto de ônibus não protegem.</li>
<li>Na trilha: saia de topo de morro e de campo aberto. Fique longe de árvore isolada, cerca de arame, água e objetos de metal.</li>
<li>Em grupo, espalhem-se a alguns metros uns dos outros.</li>
<li>Dentro de casa: evite banho e aparelhos ligados na tomada durante a tempestade.</li>
<li>Pessoa atingida por raio não fica com carga: pode tocar e socorrer. Sem respiração: 192 e massagem cardíaca.</li></ul>`,
"NOAA/National Weather Service; Ready.gov; INPE/ELAT"],

["calor","Calor forte e insolação",`
<ul><li><b>Insolação (grave):</b> pele quente e vermelha, muitas vezes sem suor, confusão, tontura ou desmaio. Ligue 192 e esfrie já: sombra, tire roupa, água fria no corpo todo, gelo no pescoço, axilas e virilha.</li>
<li><b>Exaustão pelo calor:</b> muito suor, palidez, cãibra, fraqueza, dor de cabeça, enjoo. Vá para lugar fresco, tire excesso de roupa, beba água ou isotônico. Se piorar ou passar de 1 hora, procure atendimento.</li>
<li>Em dias muito quentes, treine cedo ou dentro de casa e leve água.</li></ul>`,
"Ready.gov “Extreme heat”"],

["energia","Falta de energia",`
<ul><li>Geladeira fechada mantém a comida segura por cerca de 4 horas. Freezer cheio, cerca de 48 horas (meio cheio, 24 h). Abra o mínimo possível.</li>
<li><b>Nunca</b> use gerador, fogareiro, churrasqueira ou carvão dentro de casa ou na garagem: monóxido de carbono mata sem cheiro.</li>
<li>Desligue aparelhos da tomada para evitar pico quando a luz voltar. Deixe uma lâmpada ligada para saber quando voltou.</li>
<li>Prefira lanterna a vela.</li></ul>`,
"Ready.gov “Power outages”; FoodSafety.gov"],

["orienta","Orientação sem GPS",`
<ul><li><b>Antes de sair:</b> baixe o mapa offline da região (Apple Mapas ou Google Maps &gt; baixar mapa offline). O GPS do iPhone funciona sem internet.</li>
<li><b>Sol:</b> nasce mais ou menos a leste e se põe a oeste. No Brasil (hemisfério sul), perto do meio-dia o sol fica para o <b>norte</b>.</li>
<li><b>Cruzeiro do Sul (à noite):</b> prolongue o braço maior da cruz cerca de 4,5 vezes o tamanho dele. Desse ponto, desça reto até o horizonte: ali é o sul.</li>
<li>Siga rio ou córrego para baixo só se o terreno for seguro: costuma levar a estradas e casas, mas pode ter cachoeira e barranco.</li>
<li>Marque pontos de referência enquanto anda (e olhe para trás: o caminho de volta parece diferente).</li></ul>`,
"Manual de orientação com mapa e bússola (InfoAlfasa); Sobrevivencialismo, “Leitura de mapas” e “Navegação noturna”"],

["fogo","Fogo com segurança",`
<ul><li>Fogo precisa de 3 coisas: calor, combustível e ar.</li>
<li>Junte antes de acender, tudo seco: <b>isca</b> (capim seco, casca fina, algodão), <b>gravetos</b> (finos como palito, depois como lápis) e <b>lenha</b> (grossura do pulso).</li>
<li>Monte em forma de tenda com a isca no meio, acenda por baixo e sopre de leve na base.</li>
<li>Limpe 3 metros em volta (sem folha seca), longe de árvores e raízes. Nunca deixe o fogo sozinho.</li>
<li>Para apagar: água, mexa as cinzas, mais água, até ficar frio ao toque.</li>
<li>Em parques e unidades de conservação, fogueira costuma ser proibida. Veja a regra do local.</li></ul>`,
"Série Ar Livre vol. 14 e manuais de bushcraft (InfoAlfasa); ICMBio"],

["nos","4 nós que resolvem quase tudo",`
<ul><li><b>Nó direito:</b> une duas pontas de mesma grossura (atadura, amarrar pacote). Direita sobre esquerda e passa por baixo; depois esquerda sobre direita e passa por baixo.</li>
<li><b>Lais de guia:</b> laço fixo que não aperta (em volta da cintura, num tronco). Faça uma pequena volta na corda, passe a ponta por dentro dela (“o coelho sai da toca”), dê a volta atrás da corda principal (“contorna a árvore”) e volte pela mesma volta (“entra na toca”). Aperte.</li>
<li><b>Volta do fiel:</b> prende a corda num poste ou galho. Duas voltas cruzadas em volta do poste, com a ponta passando por baixo da segunda.</li>
<li><b>Nó de oito:</b> trava na ponta da corda para ela não escapar. Faça um laço, dê meia volta em torno da corda e passe a ponta pelo laço: fica um “8”.</li></ul>
<p class="bz-n">Para ver com desenhos: apostilas de nós na lista abaixo (Escotismo e Bushcraft).</p>`,
"Apostila de nós e amarras AR-38 e Série Ar Livre vol. 1 (InfoAlfasa)"],

["despensa","Despensa e conservação de alimentos",`
<ul><li>Base que dura: arroz, feijão, macarrão, aveia, farinha, enlatados (atum, sardinha, milho), óleo, sal, açúcar, leite em pó, castanhas.</li>
<li>Compre um pouco a mais do que já come e use em rodízio: o mais antigo sai primeiro.</li>
<li>Guarde em lugar fresco, seco e escuro, em pote fechado (protege de umidade e bichos).</li>
<li>Lata estufada, amassada na emenda, vazando ou com cheiro estranho: jogue fora sem provar. Conserva caseira mal feita pode causar botulismo.</li>
<li>Desidratar, congelar e embalar a vácuo aumentam a validade. Congelado depende de energia.</li></ul>`,
"Sobrevivencialismo, “Produtos básicos da despensa” (2026); manuais de conservação e desidratação (InfoAlfasa); Anvisa"],

];

/* ---------- COISAS PARA ARRUMAR (offline, texto próprio) ---------- */
const ARRUMAR=[
["seg","Antes de qualquer conserto",`
<ul><li><b>Elétrica:</b> desligue o disjuntor do circuito (ou o geral) e teste com a luz/aparelho antes de mexer. Chuveiro tem disjuntor próprio.</li>
<li><b>Água:</b> feche o registro do banheiro/cozinha ou o geral. Abra a torneira para sair a pressão.</li>
<li><b>Gás:</b> cheiro de gás = não acenda nada nem mexa em interruptor, abra janelas, feche o registro e ligue para a distribuidora ou 193.</li>
<li>Fotografe antes de desmontar: ajuda a montar de volta. Separe parafusos num pote, na ordem.</li>
<li>Ferramentas básicas: chaves de fenda e Phillips, alicate universal, chave inglesa, fita veda-rosca, fita isolante, estilete, trena, furadeira, buchas 6 e 8.</li></ul>`,
"Boas práticas gerais; NBR 5410 (instalações elétricas)"],
["ralo","Pia ou ralo entupido",`
<ol><li>Tire a água parada com um copo. Nunca use soda cáustica junto com outro produto.</li>
<li><b>Água quente:</b> 1 chaleira de água bem quente (não fervente em cano de PVC antigo) devagar no ralo. Resolve gordura leve.</li>
<li><b>Desentupidor de borracha:</b> tampe o ladrão da pia com pano molhado, cubra o ralo com a ventosa e bombeie firme 15 a 20 vezes.</li>
<li><b>Sifão:</b> ponha um balde embaixo, desrosqueie o copo do sifão com a mão, limpe, lave e rosqueie de volta sem forçar.</li>
<li>Bicarbonato (meia xícara) + vinagre (1 xícara), espere 15 min e jogue água quente: ajuda em sujeira leve e mau cheiro.</li>
<li>Não resolveu: arame ou mola desentupidora pelo ralo. Vaso sanitário: desentupidor próprio (com saia) e, se não sair, chame profissional.</li></ol>`,
"Baseado em guias do wikiHow (pt.wikihow.com) e iFixit; texto próprio"],
["torneira","Torneira pingando",`
<ol><li>Feche o registro e abra a torneira até parar de sair água.</li>
<li>Tire a tampinha do manípulo (puxe com estilete), solte o parafuso e tire a alavanca.</li>
<li>Com chave inglesa, desrosqueie a peça de dentro (castelo/mecanismo).</li>
<li>Torneira de rosca comum: troque a <b>borrachinha (vedante)</b> da ponta. Torneira de 1/4 de volta: troque o <b>reparo</b> inteiro. Leve a peça velha na loja para comprar igual.</li>
<li>Monte na ordem inversa, sem apertar demais, e abra o registro devagar.</li>
<li>Vaza pela base da torneira ou na rosca do cano: refaça com fita veda-rosca (5 a 7 voltas no sentido da rosca).</li></ol>`,
"Baseado em guias de hidráulica do wikiHow e iFixit; texto próprio"],
["descarga","Descarga que não para de correr",`
<ul><li><b>Caixa acoplada:</b> tire a tampa. Se a água passa pelo ladrão, a boia está alta: ajuste o parafuso/haste da boia para baixo. Se a água escorre para o vaso sem parar, a <b>comporta (borracha do fundo)</b> está gasta ou torta: troque (peça barata, encaixa sem ferramenta, com o registro fechado).</li>
<li>Corrente da alavanca muito curta segura a comporta aberta: deixe uma folga pequena.</li>
<li><b>Válvula de parede (Hydra):</b> se fica disparando, gire o parafuso de regulagem (sob a tampa) e, se não parar, troque o reparo. Feche o registro antes.</li>
<li>Teste de vazamento: pingue corante ou café na caixa e espere 15 min sem dar descarga. Se colorir o vaso, a comporta vaza.</li></ul>`,
"Baseado em guias do wikiHow e iFixit; texto próprio"],
["chuveiro","Chuveiro elétrico sem esquentar",`
<ol><li><b>Desligue o disjuntor do chuveiro.</b> Espere o chuveiro esfriar.</li>
<li>Confira se a chave está na posição inverno e se o disjuntor não desarmou.</li>
<li>Desrosqueie o chuveiro ou abra a tampa de trás. Resistência partida ou com ponto queimado: troque por uma <b>do mesmo modelo e voltagem</b> (127 V ou 220 V, veja na embalagem/no chuveiro).</li>
<li>Encaixe a resistência nova sem esticar a mola, feche, <b>abra a água primeiro</b> por 30 segundos e só então ligue o disjuntor. Resistência ligada sem água queima na hora.</li>
<li>Fio derretido, cheiro de queimado ou disjuntor que desarma sempre: chame eletricista (fio fino ou conexão ruim dá incêndio).</li></ol>`,
"Instruções de fabricantes de chuveiro; NBR 5410; texto próprio"],
["tomada","Tomada ou interruptor com mau contato",`
<ol><li>Desligue o disjuntor. Teste com um abajur ou chave de teste que está sem energia.</li>
<li>Tire o espelho e solte os parafusos do módulo.</li>
<li>Fio solto ou escurecido: corte a ponta ruim, descasque 1 cm e prenda firme no borne. Padrão de tomada: fase, neutro e terra (verde ou verde-amarelo, no pino do meio).</li>
<li>Módulo derretido ou frouxo: troque por um igual (10 A ou 20 A, confira).</li>
<li>Recoloque, ligue o disjuntor e teste. Na dúvida, eletricista.</li></ol>`,
"NBR 14136 (padrão de plugues e tomadas) e NBR 5410; texto próprio"],
["furar","Furar parede e pendurar coisas",`
<ul><li>Antes: não fure acima/abaixo de interruptores e tomadas (o cano e o fio correm na vertical) nem perto de pia e chuveiro. Um detector de metal/cabos ajuda.</li>
<li>Marque com lápis, use <b>broca de vídia</b> no tijolo/concreto (modo impacto) e broca do mesmo número da bucha (bucha 6 = broca 6).</li>
<li>Fure reto, um pouco mais fundo que a bucha. Limpe o pó, bata a bucha até ficar rente e aperte o parafuso.</li>
<li>Drywall (parede oca que soa “tum”): use bucha própria de drywall ou basculante. Para peso grande, prenda no montante de metal.</li>
<li>Azulejo: fita crepe em cima do X, comece sem impacto até passar o esmalte.</li></ul>`,
"Baseado em guias do wikiHow e iFixit; texto próprio"],
["porta","Porta rangendo, arrastando ou sem fechar",`
<ul><li><b>Rangendo:</b> óleo fino ou grafite em pó nas dobradiças; abra e feche várias vezes.</li>
<li><b>Arrastando no chão ou batendo em cima:</b> aperte os parafusos das dobradiças. Se o furo está espanado, coloque palitos com cola no furo, corte rente e parafuse de novo (ou parafuso mais longo).</li>
<li><b>Não trinca ao fechar:</b> a lingueta não encontra o furo. Solte a chapa do batente e desloque alguns milímetros, ou lime a abertura.</li>
<li>Madeira inchada de umidade: espere o tempo seco antes de lixar, senão fica folgada depois.</li></ul>`,
"Baseado em guias do wikiHow; texto próprio"],
["ziper","Zíper, botão e costura de emergência",`
<ul><li><b>Zíper emperrado:</b> passe grafite de lápis ou sabão seco nos dentes e mexa o cursor devagar. Dente torto: endireite com alicate.</li>
<li><b>Zíper que abre sozinho atrás do cursor:</b> aperte de leve as laterais do cursor com alicate, um pouco de cada lado, e teste.</li>
<li><b>Pregar botão:</b> linha dupla com nó na ponta, 6 a 8 passadas por cada par de furos, deixando um palito entre o botão e o tecido para dar folga. Tire o palito, enrole a linha 5 vezes embaixo do botão e arremate com nós no avesso.</li>
<li><b>Rasgo:</b> ponto atrás pelo avesso, pontos pequenos de 2 a 3 mm. Em tecido de barraca ou mochila: fita reparadora ou silver tape dos dois lados.</li></ul>`,
"Baseado em guias do wikiHow e iFixit (reparo de roupa e equipamento); texto próprio"],
["pneu","Pneu de bike furado (câmara)",`
<ol><li>Solte o freio (V-brake) se precisar e tire a roda (blocagem ou porca). Na traseira, coloque na catraca menor antes.</li>
<li>Esvazie tudo. Encaixe a espátula na borda do pneu, prenda num raio e passe a segunda espátula uns 10 cm adiante. Corra em volta até soltar um lado.</li>
<li>Tire a câmara. <b>Passe a mão com cuidado por dentro do pneu</b> para achar espinho, vidro ou arame: se não tirar, fura de novo.</li>
<li>Ache o furo enchendo um pouco a câmara e ouvindo (ou na água, onde faz bolha). Lixe em volta, passe cola, espere secar ao toque (~3 min) e aperte o remendo por 1 min. Ou troque por câmara nova do mesmo aro e bico (Presta ou Schrader).</li>
<li>Encha um pouco a câmara para ela pegar forma, coloque primeiro o bico, depois o resto dentro do pneu, e encaixe a borda com os polegares (sem espátula para não beliscar).</li>
<li>Encha até a pressão escrita na lateral do pneu, confira se a borda está alinhada dos dois lados, recoloque a roda e o freio.</li></ol>
<p class="bz-n">Tubeless: selante resolve furo pequeno sozinho (gire a roda). Furo maior: macarrão/plug de reparo.</p>`,
"Baseado em guias de bicicleta do iFixit, Instructables e wikiHow; texto próprio"],
["corrente","Bike: corrente, marcha e freio",`
<ul><li><b>Corrente seca ou rangendo:</b> limpe com pano (e desengraxante se muito suja), seque, uma gota de óleo de corrente em cada elo girando o pedal para trás, e tire o excesso com pano. Depois de pedal na lama, sempre.</li>
<li><b>Corrente caiu:</b> coloque na coroa da frente com a mão e gire o pedal para trás devagar.</li>
<li><b>Marcha pulando:</b> no câmbio traseiro, gire o ajuste do cabo (barril) meia volta por vez: anti-horário se demora a subir para a catraca maior, horário se demora a descer. Teste a cada meia volta.</li>
<li><b>Freio a disco fraco ou chiando:</b> pastilha gasta (menos de 1 mm) precisa trocar. Óleo na pastilha ou no disco estraga: limpe o disco com álcool isopropílico.</li>
<li><b>V-brake:</b> sapata gasta até a marca troca; encoste a sapata inteira no aro, um pouco mais fechada na frente.</li></ul>`,
"Baseado em guias de bicicleta do iFixit e Instructables; texto próprio"],
["celular","Celular: bateria, tela e água",`
<ul><li><b>Bateria do iPhone durando pouco:</b> veja em Ajustes &gt; Bateria &gt; Saúde. Abaixo de 80% vale trocar. Troca em casa exige kit e cuidado (bateria furada pega fogo): o iFixit tem guia com fotos para cada modelo.</li>
<li><b>Caiu na água:</b> desligue na hora, não carregue, não use secador. Seque por fora, tire capinha e chip e deixe em lugar ventilado por 24 a 48 h. Arroz não ajuda e solta pó.</li>
<li><b>Não carrega:</b> limpe a entrada com palito de madeira (sem metal), tire o fiapo de bolso. Teste outro cabo e outra tomada.</li>
<li><b>Tela rachada:</b> película por cima segura os cacos até a troca.</li>
<li><b>Travado:</b> iPhone 8 ou mais novo: aperte e solte volume +, depois volume −, depois segure o botão lateral até a maçã aparecer.</li></ul>`,
"Apple Suporte; guias do iFixit (pt.ifixit.com); texto próprio"],
["pc","Computador lento ou esquentando",`
<ul><li>Reinicie (não só feche a tampa). Atualize o sistema.</li>
<li>Veja o que está pesando: Mac &gt; Monitor de Atividade; Windows &gt; Ctrl+Shift+Esc.</li>
<li>Disco quase cheio deixa tudo lento: deixe pelo menos 15% livre.</li>
<li>Esquentando: use em superfície dura (não na cama), limpe as saídas de ar com pincel ou ar comprimido, com ele desligado.</li>
<li>Teclado com líquido: desligue, vire de cabeça para baixo e deixe secar 48 h antes de ligar.</li></ul>`,
"Apple e Microsoft Suporte; guias do iFixit; texto próprio"],
["panela","Casa: rejunte, mofo, cola e ferrugem",`
<ul><li><b>Mofo na parede:</b> água sanitária diluída (1 parte para 3 de água), com luva e janela aberta. Volta sempre? Procure a causa: infiltração, falta de ventilação.</li>
<li><b>Rejunte sujo ou soltando:</b> raspe o velho com ferramenta própria, aspire, aplique rejunte novo com desempenadeira de borracha em diagonal, limpe o excesso com esponja úmida antes de secar.</li>
<li><b>Silicone da pia/box velho:</b> corte com estilete, limpe com álcool, fita crepe nos dois lados, passe silicone novo e alise com dedo molhado em água e sabão. Tire a fita na hora.</li>
<li><b>Cola certa:</b> madeira = cola branca PVA (prensar 1 h); plástico/cerâmica pequena = cianoacrilato; peça que leva força ou preenche buraco = epóxi (massa ou duas bisnagas).</li>
<li><b>Ferrugem em ferramenta:</b> esponja de aço ou lixa, depois um fio de óleo.</li></ul>`,
"Baseado em guias do wikiHow e iFixit; texto próprio"],
["carro","Carro: bateria arriada e pneu furado",`
<ul><li><b>Chupeta:</b> carros desligados. Cabo vermelho no + da bateria boa e no + da arriada. Cabo preto no − da bateria boa e na <b>parte de metal do motor</b> do carro parado (longe da bateria). Ligue o carro bom, espere 3 min, dê partida no outro. Tire os cabos na ordem inversa. Rode 30 min.</li>
<li><b>Trocar pneu:</b> pisca-alerta, triângulo a 30 passos (mais em estrada), freio de mão e marcha. Afrouxe os parafusos meia volta com o carro no chão, levante no ponto do macaco (veja o manual), tire, troque, aperte em cruz, baixe e dê o aperto final.</li>
<li>Estepe fino (temporário): no máximo 80 km/h e até a borracharia.</li></ul>`,
"Manual do proprietário; Código de Trânsito Brasileiro (triângulo); texto próprio"],
];

/* ---------- COISAS PARA CONSTRUIR (offline, texto próprio) ---------- */
const CONSTRUIR=[
["horta","Horta em vaso ou garrafa PET",`
<ul><li>Lugar com pelo menos 4 a 6 horas de sol direto por dia.</li>
<li>Vaso com furo no fundo: 2 dedos de pedrinha ou argila expandida, manta ou pano, terra vegetal misturada com húmus (2 de terra para 1 de húmus).</li>
<li>Garrafa PET deitada: corte uma janela na lateral, fure o fundo para escorrer, pendure com arame na parede.</li>
<li>Fáceis para começar: cebolinha, salsinha, manjericão, hortelã (em vaso separado, ela domina), alface, rúcula, pimenta.</li>
<li>Rega: quando o dedo enfiado 2 cm na terra sair seco. Cedo ou no fim da tarde.</li>
<li>Reaproveitar: pé de cebolinha e alface com raiz num copo d’água brotam de novo.</li></ul>`,
"Embrapa Hortaliças; ideias do Instructables e wikiHow; texto próprio"],
["compost","Composteira caseira de baldes",`
<ol><li>3 baldes com tampa, iguais, que encaixam um no outro. Os dois de cima com furos no fundo (broca 6 a 8 mm, a cada 3 cm); o de baixo inteiro, com uma torneirinha perto do fundo.</li>
<li>No balde de cima: camada de restos (casca de fruta, legume, borra de café, casca de ovo) e cubra sempre com <b>material seco</b> (folha seca, serragem, papelão picado), em volume parecido.</li>
<li>Não coloque: carne, laticínio, gordura, fezes de animal, muito cítrico.</li>
<li>Cheiro ruim ou mosquinha = faltou seco. Muito seco e parado = borrife água.</li>
<li>Encheu: troque de lugar com o do meio e espere 60 a 90 dias. O líquido do balde de baixo é adubo: dilua 1 para 10 em água.</li></ol>`,
"Embrapa; guias do Instructables e wikiHow; texto próprio"],
["fogao","Fogareiro de lata a álcool (para trilha)",`
<ul><li>Duas latinhas de refrigerante. Corte o fundo das duas, a uns 3 cm de altura. Fure 16 a 24 furinhos com alfinete em volta da borda de cima de uma delas (a “tampa”).</li>
<li>Faça um furo maior (uns 5 mm) no centro da tampa para abastecer. Encaixe uma parte na outra (aperte a de baixo com alicate em volta para entrar).</li>
<li>Use com álcool 70% ou 92,8% (o 46° queima mal). Uns 30 ml fervem meio litro de água em poucos minutos.</li>
<li><b>Segurança:</b> só em chão de pedra ou terra limpa, longe de barraca e mato. A chama do álcool quase não aparece de dia. Nunca reabasteça com ele aceso ou quente. Tenha água por perto.</li></ul>`,
"Projeto clássico de “penny stove” / alcohol stove (Instructables); texto próprio"],
["filtro","Filtro de água de emergência (pré-filtro)",`
<ul><li>Garrafa PET de 2 L sem o fundo, de cabeça para baixo, com um pano limpo preso no gargalo.</li>
<li>Camadas, de baixo para cima: pano, carvão vegetal esmagado (sem cinza), areia fina lavada, areia grossa, pedrisco.</li>
<li>Passe a água duas vezes. Ela sai mais clara, mas <b>ainda não está segura para beber</b>: o filtro tira sujeira, não germes.</li>
<li>Depois, sempre: ferver 1 minuto ou 2 gotas de água sanitária por litro e esperar 30 min (veja “Água” no guia).</li></ul>`,
"OMS/CDC (filtração não desinfeta); ideias do Instructables; texto próprio"],
["prateleira","Prateleira simples de madeira",`
<ol><li>Tábua de pinus ou MDF de 18 mm, do comprimento que quiser (mais de 80 cm: 3 mãos-francesas).</li>
<li>Lixe (grão 120, depois 220) e passe verniz ou óleo. Espere secar.</li>
<li>Marque na parede com nível. Fure, bucha 8 e parafuso, para as mãos-francesas (veja “Furar parede”).</li>
<li>Apoie a tábua, fure de leve por baixo e prenda com parafuso curto (menor que a espessura da tábua).</li>
<li>Peso pesado (livros): mão-francesa a cada 50 a 60 cm.</li></ol>`,
"Baseado em projetos do Instructables e wikiHow; texto próprio"],
["pallet","Banco ou sofá de pallet",`
<ul><li>Pallet com carimbo <b>HT</b> (tratado com calor). Evite <b>MB</b> (brometo de metila, tóxico) e pallet manchado de óleo ou produto químico.</li>
<li>Tire pregos soltos, lixe bem (luva e máscara), passe verniz ou stain para área externa.</li>
<li>Banco: 2 pallets empilhados, parafusados entre si com parafuso de 8 cm. Encosto: meio pallet parafusado atrás.</li>
<li>Rodízios embaixo se quiser mover. Almofadas de espuma D28 por cima.</li></ul>`,
"Projetos do Instructables; norma ISPM 15 (marcação HT/MB); texto próprio"],
["vela","Lamparina e luz de emergência",`
<ul><li><b>Lamparina de óleo de cozinha:</b> pote de vidro com 3 dedos de óleo, pavio de algodão (barbante de algodão ou tira de camiseta 100% algodão) passado por um arame ou tampinha furada, com 1 cm para fora do óleo. Dura horas.</li>
<li><b>Lanterna que ilumina o quarto:</b> aponte a lanterna do celular para cima, dentro de uma garrafa com água (ou galão de leite vazio branco): vira luminária.</li>
<li>Chama: sempre sobre prato ou superfície que não queima, longe de cortina, fora do alcance de crianças e apagada antes de dormir.</li></ul>`,
"Ideias do Instructables e wikiHow; Ready.gov (prefira lanterna a vela); texto próprio"],
["suporte","Suporte de celular e carregador solar",`
<ul><li><b>Suporte de celular:</b> um prendedor de papel (binder clip) grande com as asas abertas em V, ou papelão dobrado em triângulo com um corte para o celular.</li>
<li><b>Carregar no sol:</b> compre um painel solar dobrável USB de 20 W ou mais (melhor que montar do zero). Ligue num power bank, não direto no celular: o sol oscila e o carregamento fica melhor.</li>
<li>Em emergência: carregador do carro com o motor ligado.</li></ul>`,
"Ideias do Instructables; texto próprio"],
["kitmochila","Kit de emergência em lata ou pochete",`
<ul><li>Lata ou pochete pequena que vai sempre na mochila da trilha.</li>
<li>Dentro: isqueiro + fósforos em saquinho, pedaço de vela, apito, manta térmica, 3 m de cordinha fina, 2 curativos e gaze, 2 comprimidos de remédio de uso pessoal, esparadrapo enrolado num lápis, lâmina ou canivete pequeno, saco plástico (carrega água), 2 balas de açúcar, papel com nome e telefone de contato.</li>
<li>Revise a cada 6 meses.</li></ul>`,
"Ideias do Instructables (“altoids survival kit”); Ready.gov; texto próprio"],
["nos2","Varal, rede e amarração com corda",`
<ul><li><b>Esticar corda entre árvores (varal ou lona):</b> volta do fiel numa árvore; na outra, “nó de caminhoneiro”: faça uma alça no meio da corda, passe a ponta em volta da árvore e volte pela alça, puxe para esticar e prenda com dois meio-nós.</li>
<li><b>Rede:</b> fita larga (não corda fina) em volta da árvore protege a casca. Pendure com ângulo de uns 30° e o fundo da rede na altura da cadeira.</li>
<li>Proteja a árvore: nunca prenda arame ou prego.</li></ul>`,
"Série Ar Livre vol. 1 e apostilas de nós (InfoAlfasa); texto próprio"],
];

/* ---------- CATÁLOGO (precisa de internet) ---------- */
const CAT=[
{t:"InfoAlfasa · Sobrevivência",u:IA+"sobrevivencia.html",it:[
["Manual de orientação com mapa e bússola",D+"0B1N3W5MhHVUSOXY5MkhzUmhOT2M/view?usp=sharing&resourcekey=0-2xaWscoYljfzVmVbhDjSBA"],
["Manual de sobrevivência",D+"0B1N3W5MhHVUSUDJOdEFGdWZJNDg/view?usp=sharing&resourcekey=0-8Mxx9lT6Cn1an8_80bxVnQ"],
["Captação emergencial e uso doméstico de água de chuva",D+"0B1N3W5MhHVUSb2Q1QjVWQk43N28/view?usp=sharing&resourcekey=0-WK7IobPj7F5iiAT5mWQgMw"],
["Segurança pessoal em áreas de alto risco",D+"0B1N3W5MhHVUSelFpRE81WVBqZmM/view?usp=sharing&resourcekey=0-odt_35Ph1uwvaZxQc-D2KQ"],
["Você é um sobrevivencialista de verdade? (Julio Lobo)",D+"0B1N3W5MhHVUSUGFfdkoxT3B1NE0/view?usp=sharing&resourcekey=0-_Bjgly2VkX5siKNMRliwdQ"],
["Autossuficiência para mil dias",D+"1VlwmPlFwThH6Xbcf1tf0_fVg8rlS4hAo/view?usp=sharing"],
["Caderno de consumo sustentável: construções",D+"1kecyio4ETBoi5jndKeF2ADH4XJkaqjRz/view?usp=sharing"],
["Curso de bioconstrução",D+"1DaInOCIpmVDdPcKpssyf8WQx9ZSODziD/view?usp=sharing"],
["Manual de sobrevivência completo (US Army)",D+"1HllswQTG4o6tuVJ64JJ2wb1PrBcWQmE_/view?usp=sharing"],
["Manual técnico de plantas comestíveis (identificação em campo)",D+"1hfrcFsrl_cfMb2EJqMjHhmCOw9cXk-m8/view?usp=sharing"],
["Sobrevivencialismo",D+"1C2HJIjHBXfJvs5TdhPrYfChznP-SNlL5/view?usp=sharing"],
["Guia básico de sobrevivência (Giuliano Toniolo) · livro à venda","https://loja.uiclap.com/titulo/ua34904/"]]},
{t:"InfoAlfasa · Primeiros socorros",u:IA+"primeiros-socorros.html",it:[
["Cartilha para tratamento de emergência das queimaduras",D+"1UR5NdHOiuog9b6UcpoU0aUsZvgV3d8IZ/view?usp=sharing"],
["Orientação para vítimas de queimaduras de 1º grau",D+"1mUaEFytv1VPWwaWEHNz3zW6k6mmtlT73/view?usp=sharing"],
["Orientação para vítimas de queimaduras de 2º grau",D+"1IYrt11OR8L9dajWLMwZtuA9Hug0FAt9z/view?usp=sharing"],
["Tratamento de emergência das queimaduras",D+"1_Iety8vp7gwzFBAH8gh-RDxqY0XFj5mu/view?usp=sharing"],
["Manual de diluição de medicamentos injetáveis (profissionais)",D+"0B1N3W5MhHVUSVlZBZUszTnNfdWs/view?usp=sharing&resourcekey=0-o17T6LaUNbmD03_ZN_HKkQ"]]},
{t:"InfoAlfasa · Preparação",u:IA+"preparacao.html",it:[
["Guia de mochilas improvisadas",D+"0B1N3W5MhHVUSd245YlFfd1FFdlk/view?usp=sharing&resourcekey=0-2Y0FSnxOc2_Q51An1ivbAw"],
["Conservação de alimentos",D+"1H2nmOe3WqN0QBJmLeHMoOJKt4fhFAHcq/view?usp=sharing"],
["Manual de desidratação de alimentos",D+"0B1N3W5MhHVUSTTNieDhOWlBlV3M/view?usp=sharing&resourcekey=0-V77dEKl9pA1w4531aNBptg"],
["Dossiê de alimentos desidratados",D+"1cUWYmIlk5mhDAw-jGPu3R2djSgSpVks0/view?usp=sharing"],
["Vegetais desidratados",D+"1pyWe8XqGUfWqtuRu4OOZLe08OZT4p-gO/view?usp=sharing"],
["A utilização de açúcar como conservante",D+"1XMnidH8UM6YePFa1rY3AVlI_PXDrpf-o/view?usp=sharing"],
["Captação emergencial de água de chuva",D+"1oTQaYvD7HBqbzsdovmIlaGJ9Eqizu-Le/view?usp=sharing"],
["Produção de carvão ativado a partir de resíduos vegetais",D+"15rsK1m32fMF3EOchYSnepfHlJVMsS9hT/view?usp=sharing"],
["Construção e instalação de aquecedor solar",D+"0B1N3W5MhHVUSZ1RINWRRNTBpdVk/view?usp=sharing&resourcekey=0-De9cREQazRn_O2p8Kd1xbA"],
["Construção de um biodigestor caseiro",D+"0B1N3W5MhHVUScTN5aEIzbWJLTk0/view?usp=sharing&resourcekey=0-W6VaYkWPLw6YQbfCd8HvPw"],
["Gerador eólico com motor de ventilador de teto",D+"1fdunJbtJgPf7VV3M4RIwAcR8l8abcbfD/view?usp=sharing"],
["Curso de bioconstrução",D+"0B1N3W5MhHVUSVjFxbDdLbGFEZHM/view?usp=sharing&resourcekey=0-djKD4HvdjjxD6ejCrOr-3A"],
["Anzóis: como escolher o anzol correto",D+"1HoFKNQzwlXPAX7vbafehUffWHBI5uWLe/view?usp=sharing"],
["Máscara improvisada de gás lacrimogêneo",D+"0B1N3W5MhHVUSX0E3c3pfc0k5bTg/view?usp=sharing&resourcekey=0-SbWgyXmSU9i6VJ54JM-eLg"],
["Simpósio sobre o descarte correto do óleo de cozinha",D+"1sQT4XQ-WsWgW_90BsZ2Ufy6I9sft_2c1/view?usp=sharing"]]},
{t:"InfoAlfasa · Bushcraft e artes mateiras",u:IA+"blog-page.html",it:[
["Manual de campanha (abrigo) do Exército Brasileiro",D+"0B1N3W5MhHVUSZFJsU1RCWE5iWlU/view?usp=sharing&resourcekey=0-u750AD7j7YKvkhAvmyBelA"],
["Apostila de nós e amarras (especialidade AR-38)",D+"1ghO0I-mlR5cQmemJYxlWwJyEtJvUt9Tj/view?usp=sharing"],
["Pegadas: série boas práticas, livro 3",D+"1BYiyVOmkihctcXiACxLbUii4Jq04wcBn/view?usp=sharing"],
["Bushcraft first aid (Dave Canterbury) · inglês",D+"1pwp0z9Da3ChiRHH4KICaT7dR3go7As7n/view?usp=sharing"],
["Essential bushcraft (Ray Mears) · inglês",D+"1Q0zBigGOaj2Pr5LpwmgGZ-L6ppWyhvBJ/view?usp=sharing"],
["Bushcraft: outdoor skills and wilderness survival (Mors Kochanski) · inglês",D+"1Qc38IkCz8n_BR--2VNZEiz5YaJUiPgAJ/view?usp=sharing"],
["Northern bushcraft (Mors Kochanski) · inglês",D+"1f4m_SCoyYYRYnUi9VLyBNOUZpcgGoFXm/view?usp=sharing"],
["Advanced bushcraft · inglês",D+"1e_kc7Wvhi12ksss0GVOukS2PsFnLZaPA/view?usp=sharing"],
["Bushcraft: the ultimate guide to survival in the wilderness · inglês",D+"1JIGZtBw3YMgtVgvC6ih2No1c08ozWcWx/view?usp=sharing"],
["Bushcraft & survival skills · inglês",D+"1N8e0f-dIDl7z0oCf7lcBlG3z2N2l5KqJ/view?usp=sharing"],
["Primitive skills and crafts · inglês",D+"1J6uQxBZNiGlObhltOTf3Rubn9GKM9hB2/view?usp=sharing"],
["Pioneering knots & lashings (Troop 24) · inglês",D+"1PN6SK9xL3-AC6pYXq07u9w1UOjVn8brM/view?usp=sharing"],
["Bush leatherwork (Ron Edwards) · inglês",D+"1QCLDU6RE9CjPrUH4sjOjmekwo2iZ6vjS/view?usp=sharing"],
["Spoon carving (Peter Follansbee) · inglês",D+"1qUDSV28gUajhGU-eisH8l5jfjrfAEfs1/view?usp=sharing"]]},
{t:"InfoAlfasa · Escotismo",u:IA+"blog-page_9.html",it:[
["Guia de identificação de pegadas",D+"0B1N3W5MhHVUSdnpLcTFzVFRoRkk/view?usp=sharing&resourcekey=0-jrys1R2K1pYsDoQLhpsEfw"],
["Manual do escoteiro 7: abrigos",D+"1eJ5L1qNVLRKhFncQ9Nh-3VbGIq3O-wWU/view?usp=sharing"],
["Curso técnico de nós e amarras",D+"12tMR92q2-rExYSgp_t-51_roqB_r2nvg/view?usp=sharing"],
["Manual de nós avançado (Daniel Maldonado)",D+"117DnBmYyr8xvKnyRkj9hgcPorqumjidT/view?usp=sharing"],
["Série Ar Livre 1: nós e amarras",D+"1XNFKhC6OiQKZFgF0w855drECIIBNiNXb/view?usp=sharing"],
["Série Ar Livre 2: abrigos e barracas",D+"0B1N3W5MhHVUSYXM3QVRmQlJVSW8/view?usp=sharing&resourcekey=0-pPV8TS8jdHFIyrxJ30IGHQ"],
["Série Ar Livre 3: ferramentas no campo",D+"1oauh10Eqpx8wwfBs02cI2yrL1alG_BM9/view?usp=sharing"],
["Série Ar Livre 4: balsas e canoas",D+"1O9D3DUHVrDsnj_okwK8k0EVqc9wp8d_7/view?usp=sharing"],
["Série Ar Livre 5: pontes",D+"1MbRh4AiW4S-PYhme74YtJJU9CyWaLNiT/view?usp=sharing"],
["Série Ar Livre 6: torres e mastros",D+"1D8BcVNu9Pg8Kt-zyWn0lYdVVWMqssWvC/view?usp=sharing"],
["Série Ar Livre 7: instalações no campo",D+"1WLfWgYJajQP3DZoMVqH3z_fW2YjEUi_s/view?usp=sharing"],
["Série Ar Livre 8: truques e habilidades",D+"0B1N3W5MhHVUSYkRaOGNDMTB2RFE/view?usp=sharing&resourcekey=0-TuuWXlagrPLy0rOGNFCSMw"],
["Série Ar Livre 9: atividades e jogos",D+"1bpkl3Nq9B8G_8R1vyQ_cLEyqe3D0w455/view?usp=sharing"],
["Série Ar Livre 10: instalações de cozinha",D+"1DjoEcIPKZ24khazYhzBage0d-5cb7Gzc/view?usp=sharing"],
["Série Ar Livre 11: trabalho com cabos",D+"1tEPK1iTCu8bJmnWVRYXy785Htppg-vgQ/view?usp=sharing"],
["Série Ar Livre 12: instalações de campo II",D+"17gjlmTQtUy_f_fHeV_GaU5TnaAVL-b8Z/view?usp=sharing"],
["Série Ar Livre 13: instalações de cozinha II",D+"1_knenvjZCL0HeS7F63o-GQgKzpvvimt3/view?usp=sharing"],
["Série Ar Livre 14: fogo e cozinha mateira",D+"0B1N3W5MhHVUSM1E3RS1kZWZUcGM/view?usp=sharing&resourcekey=0-gZ6SZYaC4jlb9ATo-LJlAA"],
["Guia de mochilas improvisadas",D+"12VMGm2E67USn93TgWfFvN7Jiod29vpFd/view?usp=sharing"],
["Manual do escoteiro mirim (3ª edição)",D+"0B1N3W5MhHVUSUWI0X3IyeGZuX00/view?usp=sharing&resourcekey=0-PJCjOxCOYkUQoWNqhyCtkw"],
["Biblioteca do escoteiro mirim",D+"1wyTqW3Q_KaPL_cnwZgaCdj-PstMwKKGv/view?usp=sharing"],
["Escotistas em ação",D+"1xx8umAEkgfTEp_nRvPNcYk3m6vOsPFQL/view?usp=sharing"],
["Estatuto 2018 da União dos Escoteiros do Brasil",D+"1b4H4avBEZ7VbuMA-6xqZqQ-V4F9GpGXr/view?usp=sharing"]]},
{t:"InfoAlfasa · Radioamadorismo",u:IA+"radioamadorismo.html",it:[
["Procedimento para obtenção do COER",D+"16IdYU64jYfi1dRXTeQmL7tx8OcqiUEnA/view?usp=sharing"],
["Apostila COER: rádio amador",D+"1abVcEUcN956PE9wl6g49l4M0k3_I41sQ/view?usp=sharing"],
["Apostila LABRE-DF: ética e técnica operacional",D+"1FlYTvIJewUFkfiP2RL4M6A87f2LByVR4/view?usp=sharing"],
["Código Q completo",D+"1kiEhFFD3bmGOChcGv_GbaspDHLzjrx5V/view?usp=sharing"],
["Código Q e código fonético",D+"1HLXfV_oxDNsCVzWRNChupfJ21qWdWl4L/view?usp=sharing"],
["Teste: legislação de telecomunicações",D+"1zMtKPE2B2UUHyU-NIXDKk8EmuJ9gd5ZI/view?usp=sharing"],
["Teste: radioeletricidade",D+"1cIvWeuwYFVve2qvqeYQVXEY4wdLcTj8i/view?usp=sharing"],
["Teste: técnica e ética operacional",D+"1g_Jv9CkT1WPsU_7dUJ8ZHtSdYmBa0fsM/view?usp=sharing"],
["Erratas das apostilas de exame",D+"1FKoUPZL4nzti3o2TGGSHopLRDoKBgwhU/view?usp=sharing"],
["Estatuto LABRE-RJ 2017",D+"10HBkQyvGP8bCqtihDywN7VNS8q4PFkPW/view?usp=sharing"],
["Manual do usuário Baofeng UV-5R",D+"1hwWNf4DdphZ3vLM2Eo7sG_5O8B32bVOj/view?usp=sharing"]]},
{t:"InfoAlfasa · Plantas e saúde natural",u:IA+"medicina-alternativa.html",nota:"Conteúdo tradicional, sem comprovação científica na maior parte. Não troque tratamento médico por ele.",it:[
["Manual técnico de plantas comestíveis (identificação em campo)",D+"0B1N3W5MhHVUSRGlPVUl3TVc4YVU/view?usp=sharing&resourcekey=0-hVc6rWLMB7_-dlLLO65c6g"],
["Frutíferas e plantas úteis na vida amazônica",D+"1TqEQk3TE-MuHUykrmKziJFHc08FWzwrs/view?usp=sharing"],
["Tratado das plantas medicinais mineiras, nativas e cultivadas",D+"0B1N3W5MhHVUSRlpWdUZKejNFdkE/view?usp=sharing&resourcekey=0-l9JN-8LeHuhXUUFSpCq_vg"],
["Plantas medicinais da Caatinga em remédios caseiros",D+"1wYTKPU7B5RN-Q--Ltchg7gJqSJSj8ddz/view?usp=sharing"],
["Cogumelos: compostos ativos para bioprodutos",D+"1QOM6kBGWLqr_X66zMFZZ1W_g5I-rN9dU/view?usp=sharing"],
["Common edible mushrooms (Christensen) · inglês",D+"15jO3ch3Sxa0GKc2i4Yd05zX1pOdWyMpU/view?usp=sharing"],
["O que é carvão ativado",D+"1HyOpVx9lAv4KI987_qDNCevH44C08fWx/view?usp=sharing"],
["Medicina alternativa de A a Z (6ª edição)",D+"1fGW3DU_b7xzjNq64URZ81LwhTSfchUjf/view?usp=sharing"]]},
{t:"InfoAlfasa · Criação de animais",u:IA+"criacao-de-animais.html",it:[
["Como criar codornas de forma prática",D+"0B1N3W5MhHVUSLWU2ZXpoTVpqY2c/view?usp=sharing&resourcekey=0-kl4tFh8faS8T8-ICqFDjIA"],
["Criação de abelhas sem ferrão",D+"1CIhASMFIN5j8pNRkPAkZHGY6JR23LRm5/view?usp=sharing"],
["Vida e criação de abelhas sem ferrão (Paulo Nogueira Neto)",D+"1Hm6S9y8Qm2F_IqtBYMBwbYiswZRlg0ma/view?usp=sharing"]]},
{t:"InfoAlfasa · Defesa pessoal e livros",u:IA+"livros.html",it:[
["Treinamento físico militar: lutas (C20-50)",D+"1V9GKQNl7NbuxipFy3C7GSUvbEmuLcJ7S/view?usp=sharing"],
["Defesa com facas",D+"0B1N3W5MhHVUSUGR1cEJmUFpFcjA/view?usp=sharing&resourcekey=0-jDXahmxQhxlXLRiYNr8mYQ"],
["Na natureza selvagem (Jon Krakauer)",D+"0B1N3W5MhHVUSVG5IVi1MdWRiLW8/view?usp=sharing&resourcekey=0-FaCmx8jCevgGOsV9BhQiQg"]]},
{t:"Sobrevivencialismo · artigos úteis",u:SV,it:[
["Maneiras de sinalizar para pedir ajuda em áreas selvagens",SV+"2026/08/18/maneiras-de-sinalizar-para-pedir-ajuda-em-areas-selvagens/"],
["Manter a calma: uma dica essencial para emergências",SV+"2026/12/15/manter-a-calma-uma-dica-essencial-para-emergencias/"],
["Produtos básicos da despensa",SV+"2026/12/31/produtos-basicos-da-despensa/"],
["Lesões que você realmente verá após um desastre",SV+"2026/09/03/lesoes-que-voce-realmente-vera-apos-um-desastre/"],
["Dicas de navegação noturna",SV+"2026/05/12/dicas-de-navegacao-noturna/"],
["Habilidades essenciais: leitura de mapas",SV+"2024/07/30/habilidades-essenciais-leitura-de-mapas/"],
["Quanto frio um ser humano consegue aguentar?",SV+"2024/07/09/quanto-frio-um-ser-humano-consegue-aguentar/"],
["Por que uma corda salva vidas em situações de sobrevivência",SV+"2024/06/18/por-que-uma-corda-salva-vidas-em-situacoes-de-sobrevivencia/"],
["A mentalidade das habilidades antes dos equipamentos",SV+"2024/09/24/a-mentalidade-das-habilidades-antes-dos-equipamentos/"],
["Como os criminosos realmente escolhem um alvo",SV+"2026/08/04/como-os-criminosos-realmente-escolhem-um-alvo/"],
["Desescalada de conflitos em situações de autodefesa",SV+"2026/10/30/desescalada-de-conflitos-em-situacoes-de-autodefesa-armada/"],
["Cicatrizes de treinamento médico",SV+"2026/11/18/cicatrizes-de-treinamento-medico/"],
["Grande parte da sua cadeia de suprimentos passa por um único edifício",SV+"2026/10/14/grande-parte-da-sua-cadeia-de-suprimentos-passa-por-um-unico-edificio/"]]},
{t:"Sobrevivencialismo · seções do site",u:SV,it:[
["Sobrevivência em selva",SV+"category/sobrevivencia-em-selva/"],
["Situações de emergência",SV+"category/situacoes-de-emergencia/"],
["Cuidados médicos",SV+"category/cuidados-medicos/"],
["Sobrevivência urbana",SV+"category/sobrevivencia-urbana/"],
["Armazenamento",SV+"category/sobrevivencia-urbana/armazenamento/"],
["Produção",SV+"category/sobrevivencia-urbana/producao/"],
["Preparado",SV+"category/preparado/"],
["Livros e resenhas",SV+"category/livros-e-resenhas/"]]},
{t:"Consertos e projetos · iFixit, wikiHow, Instructables",u:"https://pt.ifixit.com/",it:[
["iFixit em português: guias de conserto com fotos","https://pt.ifixit.com/"],
["iFixit: celulares (bateria, tela, entrada de carga)","https://pt.ifixit.com/Device/Phone"],
["iFixit: bicicletas","https://pt.ifixit.com/Device/Bicycle"],
["iFixit: Mac","https://pt.ifixit.com/Device/Mac"],
["wikiHow em português: página principal","https://pt.wikihow.com/P%C3%A1gina-principal"],
["Instructables: projetos para construir (inglês)","https://www.instructables.com/"],
["Instructables: oficina (workshop)","https://www.instructables.com/workshop/"],
["Instructables: ao ar livre (outside)","https://www.instructables.com/outside/"]]},
{t:"Ready.gov (governo dos EUA) · inglês",u:"https://www.ready.gov/",it:[
["Build a kit (kit de emergência)","https://www.ready.gov/kit"],
["Water (guardar e tratar água)","https://www.ready.gov/water"],
["Floods (enchente)","https://www.ready.gov/floods"],
["Extreme heat (calor extremo)","https://www.ready.gov/heat"]]},
];

const nz=s=>(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const esc=s=>(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const txt=h=>h.replace(/<[^>]+>/g," ");

const CSS=`.bz{position:fixed;inset:0;z-index:10000;background:var(--paper,#efe6d6);color:var(--ink,#2a2320);overflow-y:auto;-webkit-overflow-scrolling:touch}
.bz>div{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
.bz h2{font-family:var(--f-display,Georgia,serif);margin:0;font-size:24px}
.bz h3{font:700 12px var(--f-mono,monospace);letter-spacing:.08em;color:#6d5f50;margin:10px 0 0}
.bz h4{font:700 13px var(--f-mono,monospace);margin:10px 0 2px;color:var(--rust,#b4552f)}
.bz p{margin:0;font-size:14px;line-height:1.45;color:#4f4439}
.bz .bz-x{align-self:flex-end;background:none;border:0;font:700 14px var(--f-mono,monospace);color:var(--rust,#b4552f);cursor:pointer;padding:4px}
.bz .bz-sos{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.bz .bz-sos a{display:block;text-align:center;background:#a2432c;color:#fff;border-radius:12px;padding:10px 4px;font:700 16px var(--f-mono,monospace);text-decoration:none}
.bz .bz-sos a:nth-child(n+2){background:#2a2b31}
.bz .bz-sos small{display:block;font-size:10px;font-weight:400;opacity:.9}
.bz input{font:16px var(--f-mono,monospace);background:var(--paper2,#e2d5bf);color:var(--ink,#2a2320);border:1px solid #c9bba4;border-radius:10px;padding:10px;width:100%;box-sizing:border-box}
.bz details{background:var(--paper2,#e2d5bf);border:1px solid #c9bba4;border-radius:14px;padding:10px 12px}
.bz summary{font:700 14px var(--f-mono,monospace);cursor:pointer}
.bz details>div{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.bz ul,.bz ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.45}
.bz .bz-f{font-size:11px;color:#6d5f50;border-top:1px dashed #c9bba4;padding-top:6px;margin-top:4px}
.bz .bz-f b{font:700 10px var(--f-mono,monospace);background:#4f7a3a;color:#fff;border-radius:6px;padding:1px 5px;margin-right:4px}
.bz .bz-n{font-size:12px;color:#6d5f50}
.bz .bz-l{display:flex;flex-direction:column;gap:2px}
.bz .bz-l a{font-size:14px;color:var(--ink,#2a2320);text-decoration:none;padding:7px 0;border-bottom:1px solid #d6c8b0}
.bz .bz-l a::after{content:" ↗";color:var(--rust,#b4552f)}
.bz .bz-b{background:var(--ink,#2a2320);color:var(--paper,#efe6d6);border:0;border-radius:12px;padding:12px;font:700 13px var(--f-mono,monospace);cursor:pointer;width:100%}
.bz .bz-figs{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:2px 0 6px}
.bz .bz-fig{margin:0;display:flex;flex-direction:column;gap:4px}
.bz .bz-fig img{width:100%;border-radius:10px;display:block;aspect-ratio:4/3;object-fit:cover}
.bz .bz-fig figcaption{font-size:12px;line-height:1.35;color:#4f4439}
.bz .bz-fig small{display:block;font-size:10px;color:#8a7d6d}
.bz .bz-on{font:700 11px var(--f-mono,monospace);color:#6d5f50}
@media (min-width:900px){.bz>div{max-width:980px;padding-left:32px;padding-right:32px}.bz [data-g],.bz [data-a],.bz [data-b],.bz [data-c]{display:grid!important;grid-template-columns:1fr 1fr;align-items:start}.bz details[open]{grid-column:1/-1}}`;

function fig(id){const F=(window.BIB_IMG||{})[id];if(!F||!F.length)return"";
 return `<div class="bz-figs">${F.map(f=>`<figure class="bz-fig">${typeof f[0]==="string"?f[0]:`<img src="${f[0].img}" alt="${esc(f[1])}" loading="lazy">`}<figcaption>${f[1]}${f[0].cr?`<small>Foto: ${esc(f[0].cr)}</small>`:""}</figcaption></figure>`).join("")}</div>`}
function guiaHTML(q,G){
 G=G||GUIA;const L=q?G.filter(g=>nz(g[1]+" "+txt(g[2])).includes(q)):G;
 return L.length?L.map(g=>`<details${q?" open":""}><summary>${g[1]}</summary><div>${fig(g[0])}${g[2]}<p class="bz-f"><b>FONTE</b>${esc(g[3])}</p></div></details>`).join(""):`<p class="bz-n">Nada no guia com essa palavra.</p>`}
function catHTML(q){
 const out=CAT.map(c=>{const it=q?c.it.filter(i=>nz(i[0]+" "+c.t).includes(q)):c.it;if(!it.length)return"";
  return `<details${q?" open":""}><summary>${esc(c.t)} (${it.length})</summary><div>${c.nota?`<p class="bz-n">⚠ ${esc(c.nota)}</p>`:""}<div class="bz-l">${it.map(i=>`<a href="${esc(i[1])}" target="_blank" rel="noopener">${esc(i[0])}</a>`).join("")}</div><a class="bz-n" href="${esc(c.u)}" target="_blank" rel="noopener">Abrir a página no site ↗</a></div></details>`}).join("");
 return out||`<p class="bz-n">Nenhum material com essa palavra.</p>`}

function abrir(){
 if(!document.getElementById("bz-css")){const s=document.createElement("style");s.id="bz-css";s.textContent=CSS;document.head.appendChild(s)}
 const m=document.createElement("div");m.className="bz";
 const n=CAT.reduce((a,c)=>a+c.it.length,0);
 m.innerHTML=`<div>
 <button class="bz-x" data-x>FECHAR ✕</button>
 <h2>Biblioteca de preparo</h2>
 <p>Emergência e sobrevivência, coisas para arrumar e para construir. Os guias abrem sem internet.</p>
 <div class="bz-sos"><a href="tel:192">192<small>SAMU</small></a><a href="tel:193">193<small>Bombeiros</small></a><a href="tel:199">199<small>Def. Civil</small></a><a href="tel:190">190<small>Polícia</small></a></div>
 <button class="bz-b" data-tri>⚠ Picada de cobra ou escorpião · Trilha segura</button>
 <input type="search" placeholder="Buscar (ex.: água, torneira, pneu, horta)" data-q>
 <h3>GUIA ESSENCIAL · SEM INTERNET</h3>
 <div data-g style="display:flex;flex-direction:column;gap:10px"></div>
 <h3>COISAS PARA ARRUMAR · SEM INTERNET</h3>
 <div data-a style="display:flex;flex-direction:column;gap:10px"></div>
 <h3>COISAS PARA CONSTRUIR · SEM INTERNET</h3>
 <div data-b style="display:flex;flex-direction:column;gap:10px"></div>
 <h3>BUSCAR NOS SITES · PRECISA DE INTERNET</h3>
 <div class="bz-l" data-s></div>
 <h3>PDFS E ARTIGOS · PRECISA DE INTERNET</h3>
 <p class="bz-on" data-on></p>
 <div data-c style="display:flex;flex-direction:column;gap:10px"></div>
 <details><summary>Como guardar um PDF para ler sem internet</summary><div><ol><li>Com internet, toque no PDF da lista. Ele abre no Google Drive.</li><li>Toque nos três pontinhos ou em “Abrir em” / Baixar.</li><li>Toque em Compartilhar e escolha <b>Salvar em Arquivos</b> (ou abra no app <b>Livros</b>).</li><li>Depois ele abre sem internet no app Arquivos ou no Livros.</li></ol><p class="bz-n">Alguns links do Drive podem estar quebrados: o próprio InfoAlfasa avisa que uma mudança do Google quebrou parte deles.</p></div></details>
 <p class="bz-n">${n} links de InfoAlfasa, Sobrevivencialismo, Ready.gov, iFixit, wikiHow e Instructables. Os PDFs e artigos são dos autores e ficam nos sites deles. Os guias acima (emergência, arrumar e construir) são texto próprio, com a fonte de cada parte; nenhum texto ou imagem foi copiado dos sites. Não substitui curso prático de primeiros socorros.</p>
 </div>`;
 document.body.appendChild(m);
 const g=m.querySelector("[data-g]"),c=m.querySelector("[data-c]"),on=m.querySelector("[data-on]");
 const A=m.querySelector("[data-a]"),B=m.querySelector("[data-b]"),S=m.querySelector("[data-s]");
 const draw=v=>{const raw=v.trim(),q=nz(raw);g.innerHTML=guiaHTML(q);A.innerHTML=guiaHTML(q,ARRUMAR);B.innerHTML=guiaHTML(q,CONSTRUIR);c.innerHTML=catHTML(q);
  const e=encodeURIComponent(raw);
  S.innerHTML=raw?`<a href="https://pt.ifixit.com/Search?query=${e}" target="_blank" rel="noopener">Buscar “${esc(raw)}” no iFixit (consertos)</a><a href="https://pt.wikihow.com/wikiHowTo?search=${e}" target="_blank" rel="noopener">Buscar “${esc(raw)}” no wikiHow (como fazer)</a><a href="https://www.instructables.com/search/?q=${e}" target="_blank" rel="noopener">Buscar “${esc(raw)}” no Instructables (projetos, inglês)</a>`:`<p class="bz-n">Digite na busca lá em cima (ex.: “bateria iphone”, “torneira”, “banco de madeira”) e aparecem aqui os links para buscar no iFixit, no wikiHow e no Instructables.</p>`};
 on.textContent=navigator.onLine?"Você está com internet agora.":"Você está sem internet: os links só abrem quando voltar.";
 m.querySelector("[data-x]").onclick=()=>m.remove();
 m.querySelector("[data-tri]").onclick=()=>{m.remove();window.trilhaSegura&&window.trilhaSegura()};
 m.querySelector("[data-q]").oninput=e=>draw(e.target.value);
 draw("")}
window.bibliotecaPreparo=abrir;
})();
