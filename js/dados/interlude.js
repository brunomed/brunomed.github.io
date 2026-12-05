const CORES = [
  { nome: "Pinho", hex: "#2F5D50", papel: "ação — acento de todo botão, estado ativo e chip do dia", curto: "ação" },
  { nome: "Pinho fundo", hex: "#1F4A3F", papel: "botão pressionado e sombra do botão", curto: "botão pressionado" },
  { nome: "Mar", hex: "#2D5D5B", papel: "atmosfera — gradiente, água e mapa, nunca ação", curto: "atmosfera" },
  { nome: "Off-white", hex: "#F2F1ED", papel: "fundo, uns 60% da tela", curto: "fundo" },
  { nome: "Âmbar", hex: "#D9A441", papel: "valor — preço e nota, nunca texto corrido", curto: "valor" },
  { nome: "Tinta", hex: "#16201C", papel: "texto, um verde quase preto", curto: "texto" }
];
var stdin_default = {
  id: "interlude",
  nome: "Interlude",
  nomeCurto: "Interlude",
  frase: "Dirigi o design e a pesquisa de UX do nosso TCC na UnB, um app de roteiros de viagem.",
  papel: "Design e pesquisa de UX, TCC em dupla",
  ano: "2025 – 2026",
  amostra: "#2F5D50",
  fatos: [
    { rotulo: "Papel", valor: "Design, pesquisa de UX e a descoberta regional de lugares" },
    { rotulo: "Período", valor: "TCC1 em 2025, TCC2 aprovado em 20/10/2026" },
    { rotulo: "Time", valor: "Em dupla, com um colega de Engenharia de Software" },
    { rotulo: "Pilha", valor: "Figma, React Native, Expo, Fastify, OR-Tools" }
  ],
  hero: {
    titulo: "A regra do algoritmo virou interface.",
    linha: "Um app que monta roteiros de viagem dentro do horário real de cada lugar. O design e a pesquisa de UX são meus.",
    midia: {
      tipo: "vivo",
      alt: "Exemplo recriado com os tokens do Interlude, como simulação da regra do solver: um dia de roteiro com as paradas ligadas pela trilha tracejada. Ao simular que um lugar fecha naquele dia, a parada sai da linha, a trilha se redesenha, os horários se acomodam e a visita vai pra outro dia com vaga, ou fica não alocada. Ao lado, o calendário de novembro com o dia da troca de cidade como um círculo dividido.",
      html: () => pecaTrilha(),
      liga: (raiz, ctx) => ligaTrilha(raiz, ctx)
    }
  },
  // Capítulos (casca v4, 04/12): a ordem conta a história. A direção de cor (o problema do roxo e a decisão do pinho),
  // duas decisões de interface (o círculo dividido e as etapas reais), o problema da busca resolvido (~300 km) e,
  // por fim, como as 20 telas foram feitas (o resultado: 20 de 21 aprovadas). As duas telas de celular ficam longe
  // uma da outra (02 e 05), e a paleta fica longe da folha do sistema, que mostra as mesmas cores.
  provas: [
    {
      tipo: "sistema",
      titulo: "Do roxo com cara de IA ao pinho",
      texto: "A primeira direção, escura e roxa, tinha cara de IA e saiu. Depois vieram um estilo Apple, quatro paletas em paralelo, o coral, o azul tinta e o sage, até o pinho. Cada decisão de cor, borda e raio tem uma pesquisa de IHC por trás.",
      // (o ponto final separa a fonte dos "Papéis: …" que a casca junta no mesmo balão)
      fonte: "Histórico de iterações e pesquisas de cor, borda e raio do TCC, lidos em 03/12/2026."
    },
    {
      tipo: "tela",
      titulo: "A regra do modelo virou um círculo",
      texto: "No dia da troca de cidade há check-out numa e check-in na outra. Decidi mostrar esse dia no calendário como um círculo dividido nas cores dos dois destinos: a regra do modelo vira forma.",
      fonte: "Registro do redesign, jul/2026, lido em 03/12/2026",
      midia: {
        tipo: "imagem",
        src: "midia/interlude/conceito-datas.webp",
        largura: 741,
        altura: 1600,
        alt: "Conceito da tela de datas, gerado com IA sob minha direção: calendário de novembro com Santiago em verde pinho e Puerto Natales em verde-mar, e o dia 14, da troca de cidade, como um círculo dividido entre as duas cores."
      }
    },
    {
      tipo: "vivo",
      titulo: "No lugar do spinner, as etapas reais",
      texto: "Troquei o spinner da tela de geração pelas etapas que o solver cumpre de verdade: quem espera vê o que está sendo resolvido.",
      fonte: "Registro do redesign, jul/2026 (tela Gerando), lido em 03/12/2026",
      alt: "Exemplo lado a lado: a mesma espera com um spinner e com as três etapas do solver, que vão ganhando check enquanto o anel enche.",
      html: () => pecaGera(),
      liga: (raiz, ctx) => ligaGera(raiz, ctx)
    },
    {
      tipo: "numero",
      titulo: "~300 km",
      texto: "separam Punta Arenas de Torres del Paine, e a busca por raio nunca achava o parque. A solução foi uma passada de busca por texto com viés de região, ancorada na primeira hospedagem do trecho, o mesmo ponto de onde o solver parte.",
      fonte: "Histórico do app, 10 e 16/06/2026, lido em 03/12/2026"
    },
    {
      tipo: "tela",
      titulo: "20 telas com IA, com a minha régua",
      texto: "O Claude escrevia o prompt a partir do manual de marca e da tela real do código; eu gerava, reprovava, corrigia ponto a ponto e ajustava no Figma. 20 de 21 telas saíram aprovadas.",
      fonte: "Registro do redesign, jul/2026, lido em 03/12/2026",
      midia: {
        tipo: "imagem",
        src: "midia/interlude/conceito-resultado.webp",
        largura: 741,
        altura: 1600,
        alt: "Conceito da tela de resultado, gerado com IA sob minha direção: chips de dia com o Dia 2 em verde pinho, mapa com a rota numerada de 1 a 4 e a linha do tempo com 01 às 09:00, um almoço tracejado às 12:30 e 02 às 14:00."
      }
    }
  ],
  processo: [
    { titulo: "Maio", texto: "Comparei 14 apps de viagem numa tabela de copiar, evitar e superar." },
    { titulo: "Maio e junho", texto: "Descartei o roxo escuro e o estilo Apple, testei paletas em paralelo e fechei no pinho." },
    { titulo: "Julho", texto: "Dirigi o redesign de 20 telas com IA e ajustei no Figma." },
    { titulo: "Setembro", texto: "Testei 6 apps no emulador com Paris em 3 dias. Um marcou um museu no dia em que ele fecha." },
    { titulo: "Outubro", texto: "Defendemos o TCC2 em dupla e fomos aprovados em 20/10/2026." }
  ],
  sistema: {
    cores: CORES,
    tipo: {
      familia: "Urbanist e Inter",
      pesos: "Urbanist 700 nos títulos e números, Inter 400 no texto e 600 no botão",
      obs: "Sem serifa de propósito: Playfair, Cormorant e Righteous foram testadas e saíram. Rótulo pequeno em Inter 600, caixa alta e tracking largo."
    },
    forma: {
      raio: "pílula no botão (999 px), 16 a 22 px no card, 28 px no topo da folha",
      borda: "1 px de hairline #E3E2DC",
      sombra: "tinta a 5%, deslocada 2 px, só no que está elevado",
      degrau: "0",
      obs: "Vidro só sobre foto, mapa ou gradiente. No off-white liso, card branco sólido"
    },
    gesto: "A trilha: um tracejado sinuoso que só aparece onde há caminho de verdade, entre paradas numeradas 01, 02, 03."
  },
  linhas: {
    cor: "off-white #F2F1ED, ação em pinho #2F5D50",
    tipo: "Urbanist 700 nos títulos, Inter 400 no texto",
    forma: "botão em pílula, card de 22 px, hairline de 1 px",
    conteudo: "a trilha do dia, o calendário com o círculo dividido e as etapas do solver"
  },
  miniatura: () => `<div class="mini mini-interlude">
  <div class="mini-nav"><i></i><i></i><i></i></div>
  <span class="mini-titulo">Interlude</span>
  <div class="mini-pe"><span class="mini-botao"></span><span class="mini-interlude-trilha" aria-hidden="true"><b></b><i></i><b></b><i></i><b></b></span></div>
</div>`,
  pecaViva: {
    id: "interlude-trilha",
    ideia: "Simulação da regra do solver: o visitante simula que o lugar de uma parada está fechado naquele dia e vê a parada sair da linha, a trilha tracejada se redesenhar pelo comprimento entre as que ficaram, os horários se acomodarem e a parada voar pro chip de outro dia, onde reaparece; ao lado, o calendário mostra o dia da troca de cidade como um círculo dividido. É a cara do Interlude porque mostra o que ele resolve (o quando, não só o onde) e porque a regra do solver vira forma na tela."
  },
  fontes: [
    { familia: "Urbanist", peso: 700, arquivo: "fontes/urbanist/urbanist-latin-var.woff2" },
    { familia: "Inter", peso: 400, arquivo: "fontes/inter/inter-latin-var.woff2" },
    { familia: "Inter", peso: 600, arquivo: "fontes/inter/inter-latin-var.woff2" }
  ],
  css: `
/* ── Miniatura do frame: três nós e a trilha ────────────────────────────────────────────────── */
.mini-interlude-trilha { display: flex; align-items: center; width: 46%; }
.mini-interlude-trilha b { flex: none; display: block; width: 11px; height: 11px; border-radius: 50%;
  border: 1.5px solid var(--c-acento); background: var(--c-superficie); }
.mini-interlude-trilha b:first-child { background: var(--c-acento); }
.mini-interlude-trilha i { flex: 1; height: 0; border-top: 2px dashed rgba(47, 93, 80, 0.35); margin: 0 2px; }
.mini-interlude-trilha i:nth-of-type(1) { translate: 0 -3px; }
.mini-interlude-trilha i:nth-of-type(2) { translate: 0 3px; }

/* ── Peça do hero: o dia de roteiro ─────────────────────────────────────────────────────────── */
.moldura:has(> .peca-interlude) { aspect-ratio: auto; background: #F2F1ED; }
.peca-interlude { container: pi / inline-size; position: relative; isolation: isolate; display: grid; gap: 14px; align-content: safe center;
  height: 100%; padding: 18px; background: #F2F1ED; color: #16201C; font: 400 14px/1.4 "Inter", system-ui, sans-serif; text-align: left; }
.peca-interlude button { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
.peca-interlude .pi-topo { display: flex; align-items: center; gap: 10px; min-width: 0; }
.peca-interlude .pi-voltar { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid #E3E2DC; background: #FFFFFF; color: #16201C; }
.peca-interlude .pi-voltar svg, .peca-interlude .pi-fecha svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8;
  stroke-linecap: round; stroke-linejoin: round; }
.peca-interlude .pi-titulo { display: grid; gap: 1px; margin: 0; min-width: 0; }
.peca-interlude .pi-titulo b { font: 700 16px/1.15 "Urbanist", system-ui, sans-serif; letter-spacing: -0.01em; }
.peca-interlude .pi-titulo small { font-size: 12px; line-height: 1.25; color: #5C6A64; }
.peca-interlude .pi-exemplo { margin-left: auto; flex: none; padding: 3px 9px; border: 1px solid #E3E2DC; border-radius: 999px;
  font: 600 11px/1.2 "Inter", system-ui, sans-serif; color: #5C6A64; }
.peca-interlude .pi-corpo { --pi-passo: 80; --pi-alt: 50; --pi-cx: 64; --pi-r: 14; --pi-rv: 8; --pi-chip: 70;
  display: grid; grid-template-columns: minmax(0, 1fr) 184px; gap: 14px; align-items: start; }
.peca-interlude .pi-dia { display: grid; gap: 12px; min-width: 0; }

/* os chips de dia: o pine é uma pílula só que anda até o dia escolhido */
.peca-interlude .pi-dias { position: relative; display: flex; gap: 6px; }
.peca-interlude .pi-marca { position: absolute; z-index: 1; left: 0; top: 0; width: 64px; height: 44px; border-radius: 16px;
  background: #2F5D50; box-shadow: 0 7px 14px rgba(31, 74, 63, 0.18); pointer-events: none; }
.peca-interlude .pi-chip { position: relative; flex: 0 0 64px; display: grid; place-items: center; height: 44px; padding: 0;
  border: 1px solid #E3E2DC; border-radius: 16px; background: #FFFFFF; cursor: pointer;
  transition: border-color .2s cubic-bezier(0.32, 0.72, 0, 1), color .25s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude .pi-chip > span { position: relative; z-index: 2; display: grid; gap: 1px; justify-items: center; }
.peca-interlude .pi-chip b { font: 700 14px/1.1 "Urbanist", system-ui, sans-serif; }
.peca-interlude .pi-chip small { font-size: 11px; line-height: 1.2; color: #5C6A64; transition: color .25s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude .pi-chip:hover { border-color: #9AA7A1; }
.peca-interlude .pi-chip[aria-pressed="true"] { border-color: transparent; color: #FFFFFF; cursor: default; }
.peca-interlude .pi-chip[aria-pressed="true"] small { color: #E4ECE8; }
.peca-interlude .pi-chip:focus-visible, .peca-interlude .pi-fecha:focus-visible, .peca-interlude .pi-aviso button:focus-visible,
.peca-interlude .pi-d:focus-visible { outline: 2px solid #2F5D50; outline-offset: 2px; }
.peca-interlude .pi-ponto { position: absolute; z-index: 2; top: 5px; right: 5px; width: 6px; height: 6px; border-radius: 50%;
  background: #2F5D50; opacity: 0; scale: .3; transition: opacity .25s cubic-bezier(0.32, 0.72, 0, 1), scale .3s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude .pi-chip[aria-pressed="true"] .pi-ponto { background: #FFFFFF; }
.peca-interlude .pi-chip.pi-recebe .pi-ponto { opacity: 1; scale: 1; }

/* a linha do dia: horário, nó numerado, cartão; a trilha corre por baixo dos nós */
.peca-interlude .pi-linha { position: relative; height: 290px; }
.peca-interlude .pi-trilha { position: absolute; inset: 0; z-index: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.peca-interlude .pi-seg-t { fill: none; stroke: rgba(47, 93, 80, 0.35); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 6 9; }
.peca-interlude .pi-seg-m { fill: none; stroke: #FFFFFF; stroke-width: 12; stroke-dasharray: 1 1; }
.peca-interlude .pi-lista { position: relative; z-index: 1; height: 100%; margin: 0; padding: 0; list-style: none; }
.peca-interlude .pi-parada { position: absolute; left: 0; right: 0; top: 0; height: 50px; display: grid;
  grid-template-columns: 42px 32px minmax(0, 1fr); column-gap: 6px; align-items: center; }
.peca-interlude .pi-hora, .peca-interlude .pi-no, .peca-interlude .pi-card small, .peca-interlude .pg-t { display: grid; overflow: hidden; }
.peca-interlude .pi-hora > *, .peca-interlude .pi-no > *, .peca-interlude .pi-card small > * { grid-area: 1 / 1; }
.peca-interlude .pi-hora { font: 500 12px/16px "Inter", system-ui, sans-serif; color: #5C6A64; font-variant-numeric: tabular-nums; }
.peca-interlude .pi-no { justify-self: center; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 1.5px solid #2F5D50;
  background: #FFFFFF; color: #2F5D50; font: 700 11px/1 "Urbanist", system-ui, sans-serif;
  transition: background-color .2s cubic-bezier(0.32, 0.72, 0, 1), color .2s cubic-bezier(0.32, 0.72, 0, 1), border-color .2s; }
.peca-interlude .pi-no--vazio { width: 16px; height: 16px; border-color: #9AA7A1; }
.peca-interlude .pi-card { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 8px; height: 50px;
  min-width: 0; padding: 0 9px 0 14px; border-radius: 16px; border: 1px solid #E3E2DC; background: #FFFFFF;
  box-shadow: 0 2px 7px rgba(22, 32, 28, 0.05); transition: border-color .2s cubic-bezier(0.32, 0.72, 0, 1), background-color .2s; }
.peca-interlude .pi-txt { display: grid; gap: 3px; min-width: 0; }
.peca-interlude .pi-card strong { font: 700 14px/1.15 "Urbanist", system-ui, sans-serif; white-space: nowrap; }
.peca-interlude .pi-card small { font-size: 12px; line-height: 15px; color: #5C6A64; white-space: nowrap; }
.peca-interlude .pi-parada:hover .pi-card, .peca-interlude .pi-parada:focus-within .pi-card { border-color: #2F5D50; }
.peca-interlude .pi-parada:not(.pi-parada--almoco):hover .pi-no { background: #2F5D50; color: #FFFFFF; }
.peca-interlude .pi-card--tracejado { grid-template-columns: minmax(0, 1fr); border: 1.5px dashed rgba(154, 167, 161, 0.6);
  background: transparent; box-shadow: none; }
.peca-interlude .pi-parada--almoco:hover .pi-card { border-color: rgba(154, 167, 161, 0.9); }
.peca-interlude .pi-fecha { position: relative; display: grid; place-items: center; width: 30px; height: 30px; padding: 0;
  border: 1px solid #E3E2DC; border-radius: 50%; background: #FFFFFF; color: #5C6A64; cursor: pointer;
  transition: color .2s cubic-bezier(0.32, 0.72, 0, 1), border-color .2s, background-color .2s, scale .12s; }
.peca-interlude .pi-fecha::before { content: ""; position: absolute; inset: -7px; }
.peca-interlude .pi-fecha:hover, .peca-interlude .pi-fecha:focus-visible { color: #2F5D50; border-color: #2F5D50; background: #E4ECE8; }
.peca-interlude .pi-fecha:active { scale: .94; }
.peca-interlude .pi-parada--fechada .pi-card { background: #F2F1ED; border-style: dashed; border-color: #9AA7A1; box-shadow: none; }
.peca-interlude .pi-parada--fechada strong { color: #5C6A64; text-decoration: line-through; text-decoration-color: #9AA7A1; }
.peca-interlude .pi-parada--fechada .pi-fecha { visibility: hidden; }
.peca-interlude .pi-parada--fechada .pi-no { border-color: #9AA7A1; color: #5C6A64; background: #F2F1ED; }
.peca-interlude .pi-fantasma { position: absolute; z-index: 6; margin: 0; pointer-events: none; transform-origin: 50% 50%; }
.peca-interlude .pi-placas { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.peca-interlude .pi-placa { position: absolute; left: calc(var(--pi-cx) * 1px + 30px); padding: 3px 8px; rotate: var(--g, 2deg); transform-origin: 0 50%;
  border-radius: 8px; border: 1px solid #E3E2DC; background: #F7EDD4; color: #8A6419; font: 600 11px/1.1 "Inter", system-ui, sans-serif; white-space: nowrap; }
/* a dica cabe no vão de 30 px entre a linha do Mercado e a do almoço, sem encostar em nenhum cartão */
.peca-interlude .pi-dica { position: absolute; z-index: 4; right: 0; padding: 4px 9px; border-radius: 9px; background: #16201C; color: #FFFFFF;
  font: 600 11.5px/1.2 "Inter", system-ui, sans-serif; white-space: nowrap; box-shadow: 0 6px 14px rgba(22, 32, 28, 0.16);
  opacity: 0; visibility: hidden; pointer-events: none; }
.peca-interlude .pi-dica::before { content: ""; position: absolute; top: -3px; right: 20px; width: 7px; height: 7px; rotate: 45deg; background: #16201C; border-radius: 1.5px; }
.peca-interlude .pi-dica--on { opacity: 1; visibility: visible; }
/* o aviso tem a altura de três linhas reservada: aparecer "Ver o Dia 3" e "Desfazer" não empurra a página */
.peca-interlude .pi-aviso { display: flex; align-items: center; min-height: 66px; margin: 0; padding: 8px 12px;
  border-radius: 14px; background: rgba(228, 236, 232, 0); color: #5C6A64; font: 500 12px/1.35 "Inter", system-ui, sans-serif;
  transition: background-color .3s cubic-bezier(0.32, 0.72, 0, 1), color .3s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude .pi-aviso-in { display: block; min-width: 0; }
.peca-interlude .pi-aviso--on { background: #E4ECE8; color: #2F5D50; }
.peca-interlude .pi-acoes { display: inline-flex; align-items: center; gap: 12px; vertical-align: top; white-space: nowrap; }
.peca-interlude .pi-aviso button:not(.info) { padding: 0; border: 0; background: none; color: #16201C; font: inherit; font-weight: 600;
  text-decoration: underline; text-underline-offset: 3px; text-decoration-color: rgba(22, 32, 28, 0.35); cursor: pointer; white-space: nowrap; }
.peca-interlude .pi-aviso button:not(.info):hover { text-decoration-color: currentColor; }
.peca-interlude .pi-aviso button[hidden] { display: none; }
.peca-interlude .pi-aviso .info { width: 22px; height: 16px; margin: 0 -2px 0 -4px; color: #5C6A64; }
/* área de toque de 44 px nos (i): o ::before passa da caixa desenhada */
.peca-interlude .pi-aviso .info { position: relative; } .peca-interlude .pi-aviso .info::before { content: ""; position: absolute; inset: -14px -10px; }
.peca-interlude .pi-aviso--on .info { color: #2F5D50; }
.peca-interlude .pi-aviso .info:focus-visible { outline: 2px solid #2F5D50; outline-offset: 1px; }
/* a visita que não coube em dia nenhum fica embaixo, tracejada e sem trilha, como o "não atribuído" do grafo do app */
.peca-interlude .pi-parada--fora .pi-card { border-color: rgba(154, 167, 161, 0.75); }
.peca-interlude .pi-parada--fora strong { color: #5C6A64; }
.peca-interlude .pi-parada--fora .pi-no { border-style: dashed; background: transparent; }

/* o calendário: Santiago em pine, Puerto Natales em verde-mar, o dia 14 dividido entre os dois */
.peca-interlude .pi-lado { display: grid; gap: 12px; min-width: 0; }
.peca-interlude .pi-cal { padding: 12px 10px; border: 1px solid #E3E2DC; border-radius: 18px; background: #FFFFFF; box-shadow: 0 2px 7px rgba(22, 32, 28, 0.05); }
.peca-interlude .pi-mes { margin: 0 0 8px; text-align: center; font: 700 13px/1.2 "Urbanist", system-ui, sans-serif; }
.peca-interlude .pi-sem, .peca-interlude .pi-semana { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.peca-interlude .pi-sem { margin-bottom: 2px; text-align: center; font: 600 10px/16px "Inter", system-ui, sans-serif; color: #5C6A64; }
.peca-interlude .pi-d { position: relative; display: grid; place-items: center; height: 26px; padding: 0; border: 0; background: none;
  font: 500 11px/1 "Inter", system-ui, sans-serif; color: #16201C; font-variant-numeric: tabular-nums; }
.peca-interlude button.pi-d { cursor: pointer; }
.peca-interlude .pi-faixa { position: absolute; left: 0; right: 0; top: calc(50% - 12px); height: 24px; transform-origin: 0 50%; }
.peca-interlude .pi-d--a .pi-faixa { background: #E4ECE8; }
.peca-interlude .pi-d--b .pi-faixa { background: #DFEAE7; }
.peca-interlude .pi-d--ida .pi-faixa { left: 50%; }
.peca-interlude .pi-d--volta .pi-faixa { right: 50%; }
.peca-interlude .pi-d--troca .pi-faixa { background: linear-gradient(90deg, #E4ECE8 50%, #DFEAE7 50%); }
.peca-interlude .pi-num { position: relative; z-index: 1; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%;
  transition: box-shadow .25s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude .pi-d--ida .pi-num { background: #2F5D50; color: #FFFFFF; font-weight: 600; }
.peca-interlude .pi-d--volta .pi-num { background: #4C7D73; color: #FFFFFF; font-weight: 600; }
.peca-interlude .pi-d--troca .pi-num { overflow: hidden; color: #FFFFFF; font-weight: 600; }
.peca-interlude .pi-meia { position: absolute; top: 0; bottom: 0; width: 50%; }
.peca-interlude .pi-meia--a { left: 0; background: #2F5D50; }
.peca-interlude .pi-meia--b { right: 0; background: #4C7D73; }
.peca-interlude .pi-num b { position: relative; font-weight: inherit; }
.peca-interlude button.pi-d:hover .pi-num { box-shadow: 0 0 0 1.5px #9AA7A1; }
.peca-interlude .pi-d[aria-pressed="true"] .pi-num { box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3.5px #16201C; }
.peca-interlude .pi-d.pi-recebe .pi-num::after { content: ""; position: absolute; bottom: 2px; left: calc(50% - 2px); width: 4px; height: 4px;
  border-radius: 50%; background: #2F5D50; }
.peca-interlude .pi-d--ida.pi-recebe .pi-num::after { background: #FFFFFF; }
.peca-interlude .pi-d--troca { border-radius: 50%; }
.peca-interlude .pi-legenda { display: grid; gap: 4px; margin: 10px 0 0; padding: 0 2px; list-style: none; font: 400 11px/1.3 "Inter", system-ui, sans-serif; color: #5C6A64; }
.peca-interlude .pi-legenda li { display: flex; align-items: center; gap: 7px; }
.peca-interlude .pi-legenda i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: #2F5D50; }
.peca-interlude .pi-legenda i.b { background: #4C7D73; }
.peca-interlude .pi-legenda i.t { background: linear-gradient(90deg, #2F5D50 50%, #4C7D73 50%); }
.peca-interlude .pi-troca-card { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 10px 10px; align-items: center; padding: 12px;
  border: 1px solid #E3E2DC; border-radius: 18px; background: #FFFFFF; box-shadow: 0 2px 7px rgba(22, 32, 28, 0.05);
  transition: border-color .2s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude .pi-troca-card .pi-meio { position: relative; width: 34px; height: 34px; border-radius: 50%; overflow: hidden; }
.peca-interlude .pi-troca-card p { display: grid; gap: 1px; margin: 0; min-width: 0; }
.peca-interlude .pi-troca-card b { font: 700 13px/1.2 "Urbanist", system-ui, sans-serif; }
.peca-interlude .pi-troca-card p span { font-size: 11px; line-height: 1.3; color: #5C6A64; }
.peca-interlude .pi-troca-card ul { grid-column: 1 / -1; display: grid; gap: 5px; margin: 0; padding: 9px 0 0; border-top: 1px solid #EDECE7; list-style: none;
  font-size: 11px; line-height: 1.3; color: #16201C; }
.peca-interlude .pi-troca-card li { display: flex; align-items: center; gap: 7px; white-space: nowrap; }
.peca-interlude .pi-troca-card li i { flex: none; width: 8px; height: 8px; border-radius: 50%; background: #2F5D50; }
.peca-interlude .pi-troca-card li i.b { background: #4C7D73; }
.peca-interlude:has(.pi-d--troca:hover, .pi-d--troca:focus-visible) .pi-troca-card { border-color: #2F5D50; }
.peca-interlude:has(.pi-troca-card:hover) .pi-d--troca .pi-num { box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3.5px #16201C; }

/* antes da apresentação: a trilha ainda não foi desenhada (o JS desenha; sem JS, ela se desenha sozinha aos 5 s) */
.peca-interlude:is(.pi-arma, .pi-armada) .pi-seg-m { stroke-dashoffset: 1; }
.peca-interlude:is(.pi-arma, .pi-armada) .pi-no { opacity: .25; scale: .6; }
.peca-interlude:is(.pi-arma, .pi-armada) .pi-placa { opacity: 0; translate: 0 5px; }
.peca-interlude:is(.pi-arma, .pi-armada) .pi-faixa { scale: 0 1; }
.peca-interlude:is(.pi-arma, .pi-armada) :is(.pi-d--ida, .pi-d--volta) .pi-num { opacity: 0; scale: .6; }
.peca-interlude:is(.pi-arma, .pi-armada) .pi-meia--a { opacity: 0; translate: -7px 0; }
.peca-interlude:is(.pi-arma, .pi-armada) .pi-meia--b { opacity: 0; translate: 7px 0; }
.peca-interlude.pi-arma :is(.pi-seg-m, .pi-no, .pi-placa, .pi-faixa, .pi-num, .pi-meia) { animation: pi-solta .5s 5s cubic-bezier(0.32, 0.72, 0, 1) forwards; }
@keyframes pi-solta { to { opacity: 1; scale: 1; translate: 0 0; stroke-dashoffset: 0; } }

/* palco largo: a casca põe a peça no meio do palco, com até --peca-largura (880 px). Em tela alta (o palco passa de
   ~620 px) a peça pede até 1100 px e cresce em letra, passo e calendário, pra ocupar o palco em vez de boiar nele;
   em tela baixa fica nos 880 px da casca, que é o que cabe na altura. O JS lê --pi-passo, --pi-alt, --pi-cx, --pi-r,
   --pi-rv e --pi-chip e redesenha a trilha. */
@media (min-height: 860px) and (min-width: 1000px) { .peca-interlude { --peca-largura: 1100px; } }
/* (04/12, tarde) a versão grande só com a peça de 1100 px (tela alta): com 880 px em 1280 × 800 ela pedia ~640 px de
   altura num palco de 576 e cortava o aviso e o cartão do dia da troca. */
@container pi (min-width: 960px) {
  .peca-interlude .pi-topo, .peca-interlude .pi-corpo { justify-self: center; width: min(100%, 1060px); }
  .peca-interlude .pi-corpo { --pi-passo: 86; --pi-alt: 56; --pi-cx: 78; --pi-r: 16; --pi-rv: 9; --pi-chip: 84;
    grid-template-columns: minmax(0, 1fr) 320px; gap: 32px; }
  .peca-interlude .pi-voltar { width: 38px; height: 38px; }
  .peca-interlude .pi-titulo b { font-size: 21px; }
  .peca-interlude .pi-titulo small { font-size: 14px; }
  .peca-interlude .pi-exemplo { padding: 4px 11px; font-size: 12.5px; }
  .peca-interlude .pi-dia { gap: 16px; }
  .peca-interlude .pi-dias { gap: 8px; }
  .peca-interlude .pi-marca { width: 76px; height: 52px; border-radius: 18px; }
  .peca-interlude .pi-chip { flex-basis: 76px; height: 52px; border-radius: 18px; }
  .peca-interlude .pi-chip b { font-size: 16px; }
  .peca-interlude .pi-chip small { font-size: 12.5px; }
  .peca-interlude .pi-linha { height: 314px; }
  .peca-interlude .pi-parada { height: 56px; grid-template-columns: 52px 36px minmax(0, 1fr); column-gap: 8px; }
  .peca-interlude .pi-hora { font-size: 14px; line-height: 18px; }
  .peca-interlude .pi-no { width: 32px; height: 32px; font-size: 13px; }
  .peca-interlude .pi-no--vazio { width: 18px; height: 18px; }
  .peca-interlude .pi-card { height: 56px; padding: 0 12px 0 18px; border-radius: 18px; }
  .peca-interlude .pi-card strong { font-size: 17px; }
  .peca-interlude .pi-card small { font-size: 14px; line-height: 18px; }
  .peca-interlude .pi-fecha { width: 36px; height: 36px; }
  .peca-interlude .pi-fecha::before { inset: -4px; }
  .peca-interlude .pi-fecha svg { width: 18px; height: 18px; }
  .peca-interlude .pi-placa { font-size: 12px; padding: 3px 9px; }
  .peca-interlude .pi-dica { font-size: 12.5px; padding: 5px 10px; }
  .peca-interlude .pi-dica::before { right: 26px; }
  .peca-interlude .pi-aviso { min-height: 76px; padding: 10px 16px; font-size: 14px; }
  .peca-interlude .pi-aviso .info { width: 24px; height: 18px; }
  .peca-interlude .pi-lado { gap: 14px; }
  .peca-interlude .pi-cal { padding: 16px 14px; border-radius: 20px; }
  .peca-interlude .pi-mes { margin-bottom: 10px; font-size: 16px; }
  .peca-interlude .pi-sem { font-size: 11.5px; line-height: 20px; }
  .peca-interlude .pi-d { height: 34px; font-size: 13px; }
  .peca-interlude .pi-faixa { top: calc(50% - 15px); height: 30px; }
  .peca-interlude .pi-num { width: 30px; height: 30px; }
  .peca-interlude .pi-legenda { gap: 6px; margin-top: 12px; font-size: 13px; }
  .peca-interlude .pi-legenda i { width: 11px; height: 11px; }
  .peca-interlude .pi-troca-card { grid-template-columns: 40px minmax(0, 1fr); padding: 14px 16px; border-radius: 20px; }
  .peca-interlude .pi-troca-card .pi-meio { width: 40px; height: 40px; }
  .peca-interlude .pi-troca-card b { font-size: 15px; }
  .peca-interlude .pi-troca-card p span, .peca-interlude .pi-troca-card ul { font-size: 13px; }
}
@container pi (max-width: 470px) {
  .peca-interlude .pi-corpo { grid-template-columns: minmax(0, 1fr); }
  .peca-interlude .pi-semana:not([data-s="1"]):not([data-s="2"]) { display: none; }
  .peca-interlude .pi-d { height: 44px; }
  .peca-interlude .pi-faixa { top: calc(50% - 14px); height: 28px; }
  .peca-interlude .pi-num { width: 28px; height: 28px; font-size: 12px; }
  .peca-interlude .pi-legenda { display: flex; flex-wrap: wrap; gap: 4px 14px; }
  .peca-interlude .pi-troca-card { display: none; }
}
@container pi (max-width: 340px) {
  .peca-interlude .pi-titulo small { display: none; }
}

/* ── Prova viva: a espera com um spinner e com as etapas reais ─────────────────────────────── */
/* (casca v4) no capítulo a peça não tem caixa própria: os dois cartões brancos sólidos ficam direto no off-white,
   como o manual pede ("no off-white liso, card branco sólido"), na altura do conteúdo (a linha da grade não estica). */
.prova-vivo:has(> .peca-interlude-gera) { --cap-vivo-altura: 0px; --cap-vivo-altura-largo: 0px; }
.peca-interlude-gera { container: pg / inline-size; display: grid; grid-template-rows: 1fr auto; gap: 18px; height: 100%; padding: 0 0 18px;
  background: transparent; color: #16201C; font: 400 14px/1.4 "Inter", system-ui, sans-serif; text-align: left; }
.peca-interlude-gera .pg-par { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.peca-interlude-gera .pg-tela { display: grid; grid-template-rows: auto 1fr; gap: 6px; margin: 0; min-width: 0; }
.peca-interlude-gera figcaption { display: flex; align-items: center; min-height: 22px; padding: 0 8px; font: 600 12px/1.2 "Inter", system-ui, sans-serif; color: #5C6A64; }
.peca-interlude-gera figcaption .info { position: relative; width: 22px; height: 22px; margin: -4px 0 -4px 2px; color: #5C6A64; }
.peca-interlude-gera figcaption .info::before { content: ""; position: absolute; inset: -11px; }
.peca-interlude-gera figcaption .info:focus-visible { outline: 2px solid #2F5D50; outline-offset: 1px; }
.peca-interlude-gera .pg-cena { display: grid; justify-items: center; align-content: center; gap: 12px; padding: 32px 18px 22px;
  border: 0; border-radius: 22px; background: #FFFFFF; }
.peca-interlude-gera .pg-desenho { display: grid; place-items: center; width: 92px; height: 92px; }
.peca-interlude-gera svg { overflow: visible; }
.peca-interlude-gera .pg-roda { width: 72px; height: 72px; }
.peca-interlude-gera .pg-roda-fundo, .peca-interlude-gera .pg-anel-fundo { fill: none; stroke: #E3E2DC; stroke-width: 4; }
.peca-interlude-gera .pg-roda-giro { transform-origin: 24px 24px; }
.peca-interlude-gera .pg-roda-arco { fill: none; stroke: #2F5D50; stroke-width: 4; stroke-linecap: round; stroke-dasharray: .26 .74; opacity: 0;
  transition: opacity .2s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude-gera .pg-roda-ok { fill: none; stroke: #2F5D50; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 0; }
.peca-interlude-gera .pg-pronta .pg-roda-fundo { stroke: #2F5D50; transition: stroke .3s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude-gera .pg-girando .pg-roda-arco { opacity: 1; }
.peca-interlude-gera .pg-girando .pg-roda-giro { animation: pg-gira .9s linear infinite; }
.peca-interlude-gera .pg-girando .pg-roda-ok { stroke-dashoffset: 1; }
.peca-interlude-gera .pg-anel { width: 92px; height: 92px; }
.peca-interlude-gera .pg-anel-fundo { stroke-width: 5; }
.peca-interlude-gera .pg-anel-cheio { fill: none; stroke: #2F5D50; stroke-width: 5; stroke-dasharray: 1 1; stroke-dashoffset: 0; }
.peca-interlude-gera .pg-trilha { fill: none; stroke: rgba(47, 93, 80, 0.35); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 6 9; }
.peca-interlude-gera .pg-trilha-m { fill: none; stroke: #FFFFFF; stroke-width: 12; stroke-dasharray: 1 1; stroke-dashoffset: 0; }
.peca-interlude-gera .pg-no { fill: #2F5D50; }
.peca-interlude-gera .pg-no--fim { fill: #FFFFFF; stroke: #2F5D50; stroke-width: 2; }
.peca-interlude-gera .pg-textos { display: grid; gap: 4px; justify-items: center; }
.peca-interlude-gera .pg-t { display: grid; margin: 0; overflow: hidden; font: 700 17px/1.2 "Urbanist", system-ui, sans-serif; letter-spacing: -0.01em; text-align: center; }
.peca-interlude-gera .pg-t > * { grid-area: 1 / 1; }
.peca-interlude-gera .pg-s { margin: 0; font-size: 12px; line-height: 1.35; color: #5C6A64; text-align: center; }
.peca-interlude-gera .pg-etapas { display: grid; gap: 8px; width: 100%; margin: 4px 0 0; padding: 14px 2px 0; list-style: none;
  border: 0; border-top: 1px solid #EDECE7; border-radius: 0; background: transparent; box-shadow: none; }
.peca-interlude-gera .pg-etapas li { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 8px; align-items: center;
  font-size: 12px; line-height: 1.28; color: #5C6A64; transition: color .25s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude-gera .pg-ck { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #E3E2DC;
  transition: background-color .2s cubic-bezier(0.32, 0.72, 0, 1), border-color .2s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-interlude-gera .pg-ck svg { width: 12px; height: 12px; fill: none; stroke: #FFFFFF; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round;
  opacity: 0; scale: .4; transition: opacity .18s cubic-bezier(0.32, 0.72, 0, 1), scale .45s linear(0, .23, .6, .86, 1.0, 1.04, 1.03, 1.01, 1); }
.peca-interlude-gera .pg-agora { color: #16201C; }
.peca-interlude-gera .pg-agora .pg-ck { border-top-color: #2F5D50; animation: pg-gira .8s linear infinite; }
.peca-interlude-gera .pg-feita { color: #16201C; }
.peca-interlude-gera .pg-feita .pg-ck { background: #2F5D50; border-color: #2F5D50; }
.peca-interlude-gera .pg-feita .pg-ck svg { opacity: 1; scale: 1; }
.peca-interlude-gera .pg-pe { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.peca-interlude-gera .pg-gerar { display: inline-flex; align-items: center; height: 40px; padding: 0 20px; border: 0; border-radius: 999px;
  background: #2F5D50; color: #FFFFFF; font: 600 14px/1 "Inter", system-ui, sans-serif; letter-spacing: .01em; cursor: pointer;
  box-shadow: 0 7px 14px rgba(31, 74, 63, 0.18); transition: opacity .12s, scale .12s, background-color .2s; -webkit-tap-highlight-color: transparent; }
.peca-interlude-gera .pg-gerar:hover { background: #1F4A3F; }
.peca-interlude-gera .pg-gerar:active { opacity: .92; scale: .99; }
.peca-interlude-gera .pg-gerar[aria-disabled="true"] { opacity: .6; cursor: default; }
.peca-interlude-gera .pg-gerar:focus-visible { outline: 2px solid #2F5D50; outline-offset: 3px; }
.peca-interlude-gera .pg-exemplo { font: 600 12px/1 "Inter", system-ui, sans-serif; color: #5C6A64; }
.peca-interlude-gera.pg-armada .pg-anel-cheio, .peca-interlude-gera.pg-armada .pg-trilha-m { stroke-dashoffset: 1; }
.peca-interlude-gera.pg-armada .pg-roda-ok { stroke-dashoffset: 1; }
.peca-interlude-gera.pg-armada .pg-roda-arco { opacity: 1; transition: none; }
@keyframes pg-gira { to { rotate: 1turn; } }
@container pg (max-width: 520px) {
  .peca-interlude-gera .pg-par { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .peca-interlude-gera .pg-cena { grid-template-columns: 72px minmax(0, 1fr); justify-items: start; align-items: center; column-gap: 14px; row-gap: 10px; padding: 14px; }
  .peca-interlude-gera .pg-desenho { grid-row: 1 / span 2; width: 72px; height: 72px; }
  .peca-interlude-gera .pg-roda { width: 56px; height: 56px; }
  .peca-interlude-gera .pg-anel { width: 72px; height: 72px; }
  .peca-interlude-gera .pg-textos { justify-items: start; }
  .peca-interlude-gera .pg-t, .peca-interlude-gera .pg-s { text-align: left; }
  .peca-interlude-gera .pg-t { font-size: 16px; }
  .peca-interlude-gera .pg-tela--depois .pg-desenho { grid-row: 1; }
  .peca-interlude-gera .pg-etapas { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .peca-interlude *, .peca-interlude-gera * { transition: none !important; animation: none !important; }
}

/* ── Capítulos (casca v4): as variáveis da casca com os valores do app ─────────────────────────── */
/* O numeral do capítulo em pinho, como o número da parada na trilha (01, 02, 03); a régua é a própria trilha do app
   (pinho a 35%, traço de ponta redonda com 2,5 de espessura); a mídia descansa no surfaceDeep do app; a folha do
   sistema é a folha branca do app, com 28 px no topo, subindo sobre o off-white. */
html[data-tema="interlude"] #vista-projeto {
  --cap-numeral-cor: #2F5D50;
  --cap-numero-cor: #2F5D50;
  --cap-corpo-cor: #5C6A64;
  --cap-regua-cor: rgba(47, 93, 80, 0.35);
  --cap-regua-tinta: #5C6A64;
  --cap-regua-destaque: #2F5D50;
  --cap-midia-raio: 22px;
  --cap-midia-superficie: #E9E8E2;
  --cap-folha-raio: 28px;
  --cap-folha-fundo: #FFFFFF;
}
/* o "~300 km" com a altura e a largura das colunas do odômetro (1,12em, algarismos tabulares): quando o texto puro
   volta, o número não encolhe 45 px nem anda 12 px, e a frase de baixo não pula */
html[data-tema="interlude"] #vista-projeto .cap--numero .prova-numero { line-height: 1.12; font-variant-numeric: tabular-nums; }
html[data-tema="interlude"] #vista-projeto .cap-regua-traco { width: 8px; height: 2.5px; margin-top: -1.25px; border-radius: 2px; }
html[data-tema="interlude"] #vista-projeto .cap-regua-linha { height: 2.5px; margin-top: -1.25px;
  background-image: repeating-linear-gradient(90deg, var(--cap-regua-cor) 0 8px, transparent 8px 17px); }
/* capítulo 01 (sistema): a decisão, não a amostra. Cada nome ganha embaixo a palavra do papel ("Pinho / ação",
   "Mar / atmosfera", "Âmbar / valor"), e as pílulas ocupam três quintos da coluna (eram 5/11). O papel inteiro já
   está no small.so-leitor da casca e no (i); o texto do ::after fica fora do leitor de tela (o "/ ''"), pra não ler
   duas vezes. Ele anda junto com o nome, que a casca faz entrar depois de cada amostra se pintar. */
@media (min-width: 621px) {
  html[data-tema="interlude"] #vista-projeto .cap--normal .paleta li { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }
}
html[data-tema="interlude"] #vista-projeto .paleta b::after { display: block; margin-top: 3px; font-weight: 400; font-size: 14px;
  line-height: 1.3; letter-spacing: 0; color: var(--c-tinta-2, #5C6A64); }
${CORES.map((c, i) => `html[data-tema="interlude"] #vista-projeto .paleta li:nth-child(${i + 1}) b::after { content: "${c.curto}"; content: "${c.curto}" / ""; }`).join("\n")}

/* ── Acabamento: a trilha onde há caminho ou sequência de verdade, e o botão do app ─────────── */
/* os ~300 km são um caminho real (Punta Arenas até Torres del Paine): a trilha do app ligando dois nós, na linha do
   número (um ::after em linha, que anda com o número e escala com ele; nunca sobre o texto corrido) */
html[data-tema="interlude"] .prova-numero::after {
  content: ""; display: inline-block; vertical-align: middle; width: min(200px, 2.3em); aspect-ratio: 200 / 84; margin-left: .3em;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 84'%3E%3Cpath d='M14 66 C 46 30, 86 80, 112 46 S 160 12, 186 20' fill='none' stroke='rgba(47,93,80,0.35)' stroke-width='2.5' stroke-linecap='round' stroke-dasharray='6 9'/%3E%3Ccircle cx='14' cy='66' r='7' fill='%232F5D50'/%3E%3Ccircle cx='186' cy='20' r='6.5' fill='%23FFFFFF' stroke='%232F5D50' stroke-width='2'/%3E%3C/svg%3E") no-repeat center / contain;
}
/* no celular a trilha desce pra baixo do número, na largura da prova */
@media (max-width: 620px) {
  html[data-tema="interlude"] .prova-numero::after {
    display: block; width: 100%; height: 44px; aspect-ratio: auto; margin: 12px 0 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 44' preserveAspectRatio='xMinYMid meet'%3E%3Cpath d='M9 33 C 60 6, 110 42, 160 22 S 250 4, 290 12' fill='none' stroke='rgba(47,93,80,0.35)' stroke-width='2.5' stroke-linecap='round' stroke-dasharray='6 9'/%3E%3Ccircle cx='9' cy='33' r='6' fill='%232F5D50'/%3E%3Ccircle cx='290' cy='12' r='5.5' fill='%23FFFFFF' stroke='%232F5D50' stroke-width='2'/%3E%3C/svg%3E");
    background-position: left center; background-size: auto 44px;
  }
}
html[data-tema="interlude"] .botao:not(.botao--linha) { box-shadow: 0 7px 14px rgba(31, 74, 63, 0.18); }
html[data-tema="interlude"] .botao:not(.botao--linha):hover { translate: 0 0; background-color: #1F4A3F; }
html[data-tema="interlude"] .botao:not(.botao--linha):active { translate: 0 0; opacity: .92; scale: .99; box-shadow: 0 4px 10px rgba(31, 74, 63, 0.18); }
/* processo: o numeral grande da casca fica como está; o fio de cada passo vira a trilha do app (6 9, pinho a 35%) */
html[data-tema="interlude"] .processo-fio line { stroke: rgba(47, 93, 80, 0.35); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 6 9; }
`
};
const P = {
  centro: { n: "Centro histórico", d: 120 },
  funicular: { n: "Funicular do morro", d: 60 },
  mirante: { n: "Mirante do morro", d: 60 },
  museu: { n: "Museu de arte", d: 90 },
  mercado: { n: "Mercado central", d: 75 },
  parque: { n: "Parque do centro", d: 75 },
  vinicola: { n: "Vinícola no vale", d: 180 },
  murais: { n: "Bairro dos murais", d: 90 },
  teleferico: { n: "Teleférico do cerro", d: 120 },
  feira: { n: "Feira de artesanato", d: 90 }
};
const DIAS = [
  { rot: "Dia 1", sem: "ter", data: 10 },
  { rot: "Dia 2", sem: "qua", data: 11 },
  { rot: "Dia 3", sem: "qui", data: 12 },
  { rot: "Dia 4", sem: "sex", data: 13 }
];
const INICIAL = { dias: [["centro", "funicular", "mirante"], ["museu", "mercado", "parque"], ["vinicola", "murais"], ["teleferico", "feira"]], fechado: {}, origem: {}, fora: [] };
const MAX_PARADAS = 3;
const NEUTRO = "Simule um lugar fechado: a parada sai do dia e o solver procura outro com vaga.";
const INFO_SIMULA = "É uma simulação da regra, não um botão do app. No Interlude, o solver encaixa cada visita dentro do horário de funcionamento do lugar, com cada dia como um veículo, e o que não cabe em dia nenhum fica não alocado.";
const ICONE_INFO = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.3v3.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="5" r=".95" fill="currentColor"/></svg>';
const info = (rotulo, texto) => `<button class="info" type="button" aria-label="${rotulo}" aria-describedby="balao" data-info="${texto}">${ICONE_INFO}</button>`;
const GEO = { passo: 80, alt: 50, cx: 64, r: 14, rv: 8, chip: 70 };
const copia = (o) => JSON.parse(JSON.stringify(o));
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const dur = (m) => m % 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}` : `${m / 60}h`;
const arred = (m) => Math.ceil(m / 5) * 5;
const viagem = (a, b) => {
  let h = 0;
  for (const c of a + b) h = h * 31 + c.charCodeAt(0) >>> 0;
  return [10, 12, 15, 18, 20][h % 5];
};
const dataDe = (i) => `${DIAS[i].sem} ${DIAS[i].data}/11`;
function agenda(ids) {
  const out = [];
  let t = 540, prev = null, almoco = false;
  for (const id of ids) {
    let ini = prev ? arred(t + viagem(prev, id)) : t;
    if (!almoco && prev && ini >= 705) {
      out.push({ id: "almoco", ini: t, fim: t + 60 });
      almoco = true;
      t += 60;
      ini = arred(t + viagem(prev, id));
    }
    out.push({ id, ini, fim: ini + P[id].d, de: prev });
    t = ini + P[id].d;
    prev = id;
  }
  if (!almoco) {
    const ini = Math.max(t, 720);
    out.push({ id: "almoco", ini, fim: ini + 60 });
  }
  return out;
}
function layout(st, dia, g = GEO) {
  let n = 0;
  const rows = agenda(st.dias[dia]).map((r, i) => ({ ...r, y: i * g.passo, num: r.id === "almoco" ? "" : String(++n).padStart(2, "0") }));
  const segs = [];
  const nAgenda = rows.length;
  for (const f of st.fora) if (f.dia === dia) rows.push({ id: f.id, fora: true, y: rows.length * g.passo, num: "" });
  for (let i = 0; i < nAgenda - 1; i++) {
    const a = rows[i], b = rows[i + 1], s = i % 2 ? -1 : 1;
    const ra = a.id === "almoco" ? g.rv : g.r, rb = b.id === "almoco" ? g.rv : g.r;
    const y1 = a.y + g.alt / 2 + ra + 4, y2 = b.y + g.alt / 2 - rb - 4, CX = g.cx;
    segs.push({
      k: `${a.id}>${b.id}${s > 0 ? "+" : "-"}`,
      ya: a.y,
      s,
      i,
      d: `M${CX} ${y1} Q${CX + s * 13} ${(y1 + y2) / 2} ${CX} ${y2}`,
      placa: a.id !== "almoco" && b.id !== "almoco" ? `${viagem(a.id, b.id)} min a pé` : ""
    });
  }
  return { rows, segs };
}
const ICONE_FECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M10 13.5l4.5 4.5M14.5 13.5L10 18"/></svg>';
const ICONE_VOLTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>';
function rowHTML(r, st, dia) {
  if (r.id === "almoco") {
    return `<li class="pi-parada pi-parada--almoco" data-id="almoco" data-y="${r.y}" style="transform:translateY(${r.y}px)"><span class="pi-hora"><span>${hhmm(r.ini)}</span></span><b class="pi-no pi-no--vazio" aria-hidden="true"></b><span class="pi-card pi-card--tracejado"><span class="pi-txt"><strong>Almoço</strong><small><span>adicionar restaurante</span></small></span></span></li>`;
  }
  const p = P[r.id], veio = st.origem[r.id];
  if (r.fora) {
    return `<li class="pi-parada pi-parada--fora" data-id="fora:${r.id}" data-y="${r.y}" style="transform:translateY(${r.y}px)"><span class="pi-hora"></span><b class="pi-no pi-no--vazio" aria-hidden="true"></b><span class="pi-card pi-card--tracejado"><span class="pi-txt"><strong>${p.n}</strong><small><span>não alocado em nenhum dia</span></small></span></span></li>`;
  }
  const meta = veio != null ? `${dur(p.d)} · veio do ${DIAS[veio].rot}` : `${dur(p.d)} · até ${hhmm(r.fim)}`;
  return `<li class="pi-parada" data-id="${r.id}" data-y="${r.y}" style="transform:translateY(${r.y}px)"><span class="pi-hora"><span>${hhmm(r.ini)}</span></span><b class="pi-no" aria-hidden="true"><span>${r.num}</span></b><span class="pi-card"><span class="pi-txt"><strong>${p.n}</strong><small><span>${meta}</span></small></span><button class="pi-fecha" type="button" data-fecha="${r.id}" aria-label="Simular ${p.n} fechado na ${dataDe(dia)}">${ICONE_FECHA}</button></span></li>`;
}
function segHTML(s, uid, n) {
  const id = `pi-${uid}-${n}`;
  return `<g class="pi-seg" data-k="${s.k}" data-ya="${s.ya}"><mask id="${id}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="400" height="420"><path class="pi-seg-m" d="${s.d}" pathLength="1"/></mask><path class="pi-seg-t" d="${s.d}" mask="url(#${id})"/></g>`;
}
const placaHTML = (s, g = GEO) => `<span class="pi-placa" data-k="${s.k}" data-ya="${s.ya}" data-i="${s.i}" style="top:${s.ya + g.alt + 6}px;--g:${s.s > 0 ? 2 : -2}deg">${s.placa}</span>`;
function calHTML(st, vista) {
  const recebe = diasQueRecebem(st);
  const semanas = [[1, 7], [8, 14], [15, 21], [22, 28], [29, 30]];
  return semanas.map(([a, b], s) => {
    const cel = [];
    for (let d = a; d <= b; d++) {
      if (d >= 10 && d <= 13) {
        const i = d - 10;
        cel.push(`<button class="pi-d pi-d--a${d === 10 ? " pi-d--ida" : ""}${recebe.has(i) ? " pi-recebe" : ""}" type="button" tabindex="-1" data-dia="${i}" aria-pressed="${i === vista}" aria-label="${DIAS[i].rot}, ${dataDe(i)}"><span class="pi-faixa" data-n="${d}"></span><span class="pi-num">${d}</span></button>`);
      } else if (d === 14) {
        cel.push(`<span class="pi-d pi-d--troca" tabindex="0" role="img" aria-label="Sáb 14/11, dia da troca: check-out em Santiago e check-in em Puerto Natales"><span class="pi-faixa" data-n="14"></span><span class="pi-num"><i class="pi-meia pi-meia--a"></i><i class="pi-meia pi-meia--b"></i><b>14</b></span></span>`);
      } else if (d >= 15 && d <= 19) {
        cel.push(`<span class="pi-d pi-d--b${d === 19 ? " pi-d--volta" : ""}"><span class="pi-faixa" data-n="${d}"></span><span class="pi-num">${d}</span></span>`);
      } else cel.push(`<span class="pi-d"><span class="pi-num">${d}</span></span>`);
    }
    while (cel.length < 7) cel.push('<span class="pi-d" aria-hidden="true"></span>');
    return `<div class="pi-semana" data-s="${s}">${cel.join("")}</div>`;
  }).join("");
}
function diasQueRecebem(st) {
  const r = /* @__PURE__ */ new Set();
  st.dias.forEach((ids, i) => {
    if (ids.some((id) => st.origem[id] != null)) r.add(i);
  });
  return r;
}
function pecaTrilha() {
  const st = INICIAL, vista = 1, uid = Math.random().toString(36).slice(2, 7);
  const { rows, segs } = layout(st, vista);
  const chips = DIAS.map((d, i) => `<button class="pi-chip" type="button" data-dia="${i}" aria-pressed="${i === vista}"><span><b>${d.rot}</b><small>${dataDe(i)}</small></span><i class="pi-ponto" aria-hidden="true"></i></button>`).join("");
  const iM = rows.findIndex((r) => r.id === "mercado");
  return `<div class="peca-interlude pi-arma" data-uid="${uid}" role="group" aria-label="Exemplo de roteiro do Interlude: Santiago e Puerto Natales">
  <div class="pi-topo"><span class="pi-voltar" aria-hidden="true">${ICONE_VOLTA}</span><p class="pi-titulo"><b>Santiago e Puerto Natales</b><small>10 a 19/11, a troca no dia 14</small></p><span class="pi-exemplo">exemplo</span></div>
  <div class="pi-corpo">
    <div class="pi-dia">
      <div class="pi-dias" role="group" aria-label="Dias em Santiago"><span class="pi-marca" aria-hidden="true" style="transform:translateX(${vista * GEO.chip}px)"></span>${chips}</div>
      <div class="pi-linha">
        <svg class="pi-trilha" aria-hidden="true">${segs.map((s, n) => segHTML(s, uid, n)).join("")}</svg>
        <ol class="pi-lista" aria-label="Roteiro do dia">${rows.map((r) => rowHTML(r, st, vista)).join("")}</ol>
        <div class="pi-placas" aria-hidden="true">${segs.filter((s) => s.placa).map((s) => placaHTML(s)).join("")}</div>
        <span class="pi-dica" aria-hidden="true" style="top:${rows[iM].y + GEO.alt + 4}px">Simular: fechado neste dia</span>
      </div>
      <p class="pi-aviso"><span class="pi-aviso-in"><span class="pi-aviso-txt" aria-live="polite">${NEUTRO}</span> <span class="pi-acoes">${info("Sobre a simulação", INFO_SIMULA)}<button class="pi-ver" type="button" hidden></button><button class="pi-desfaz" type="button" hidden>Desfazer</button></span></span></p>
    </div>
    <div class="pi-lado">
      <div class="pi-cal" role="group" aria-label="Calendário de novembro de 2026">
        <p class="pi-mes">Novembro 2026</p>
        <div class="pi-sem" aria-hidden="true"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div>
        ${calHTML(st, vista)}
        <ul class="pi-legenda"><li><i></i>Santiago</li><li><i class="b"></i>Puerto Natales</li><li><i class="t"></i>Dia da troca</li></ul>
      </div>
      <div class="pi-troca-card" aria-hidden="true"><span class="pi-meio"><i class="pi-meia pi-meia--a"></i><i class="pi-meia pi-meia--b"></i></span><p><b>Sáb 14/11</b><span>Dia da troca</span></p><ul><li><i></i>Check-out em Santiago</li><li><i class="b"></i>Check-in em Puerto Natales</li></ul></div>
    </div>
  </div>
</div>`;
}
function molaCurva(k = 300, c = 34, m = 0.9) {
  let x = 0, v = 0, t = 0, n = 0;
  const dt = 1 / 600, pts = [0];
  while (t < 2) {
    const a = (-k * (x - 1) - c * v) / m;
    v += a * dt;
    x += v * dt;
    t += dt;
    n++;
    if (n % 10 === 0) pts.push(+x.toFixed(4));
    if (Math.abs(1 - x) < 1e-3 && Math.abs(v) < 0.02) break;
  }
  pts.push(1);
  return { dur: Math.round(t * 1e3), ease: `linear(${pts.join(", ")})` };
}
const FADE = "cubic-bezier(0.32, 0.72, 0, 1)";
const TRACO = "cubic-bezier(0.45, 0, 0.2, 1)";
function curvas() {
  const m = molaCurva();
  const ok = typeof CSS !== "undefined" && CSS.supports?.("transition-timing-function", "linear(0, 1)");
  return { EM: ok ? m.ease : FADE, DM: ok ? m.dur : 520 };
}
function tiraPapel(raiz) {
  const papel = raiz.getAttribute("role"), rotulo = raiz.getAttribute("aria-label");
  raiz.removeAttribute("role");
  raiz.removeAttribute("aria-label");
  return () => {
    if (!raiz.isConnected) return;
    if (papel) raiz.setAttribute("role", papel);
    if (rotulo) raiz.setAttribute("aria-label", rotulo);
  };
}
function motor(red) {
  const vivas = /* @__PURE__ */ new Set(), relogios = /* @__PURE__ */ new Set(), desf = [];
  return {
    on(el, ev, fn, o) {
      el.addEventListener(ev, fn, o);
      desf.push(() => el.removeEventListener(ev, fn, o));
    },
    depois(ms, fn) {
      const t = setTimeout(() => {
        relogios.delete(t);
        fn();
      }, ms);
      relogios.add(t);
      return t;
    },
    anima(el, kf, o) {
      if (red || !el?.animate) return null;
      const a = el.animate(kf, { fill: "backwards", ...o });
      vivas.add(a);
      const fim = () => vivas.delete(a);
      a.finished.then(fim, fim);
      return a;
    },
    desfaz() {
      for (const t of relogios) clearTimeout(t);
      relogios.clear();
      for (const a of vivas) a.cancel();
      vivas.clear();
      for (const f of desf.splice(0)) f();
    }
  };
}
function rolador(mt, red, EM, DM) {
  return (cont, txt) => {
    if (!cont) return;
    const velho = cont.lastElementChild;
    if (velho && velho.textContent === txt) return;
    const novo = document.createElement("span");
    novo.textContent = txt;
    if (red || !velho) {
      cont.replaceChildren(novo);
      return;
    }
    for (const s of [...cont.children]) if (s !== velho) s.remove();
    cont.append(novo);
    const a = mt.anima(velho, [{ transform: "none", opacity: 1 }, { transform: "translateY(-75%)", opacity: 0 }], { duration: 170, easing: FADE, fill: "forwards" });
    if (a) a.finished.then(() => velho.remove(), () => velho.remove());
    else velho.remove();
    mt.anima(novo, [{ transform: "translateY(75%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: DM, easing: EM, delay: 60 });
  };
}
function ligaTrilha(raiz, ctx) {
  const p = raiz.querySelector(".peca-interlude");
  if (!p) return void 0;
  const red = !!ctx?.reduzido;
  const devolve = tiraPapel(raiz);
  const mt = motor(red);
  const { EM, DM } = curvas();
  const rola = rolador(mt, red, EM, DM);
  const $ = (s) => p.querySelector(s), $$ = (s) => [...p.querySelectorAll(s)];
  const uid = p.dataset.uid;
  const lista = $(".pi-lista"), svg = $(".pi-trilha"), placas = $(".pi-placas"), dica = $(".pi-dica"), marca = $(".pi-marca");
  const aviso = $(".pi-aviso"), avisoTxt = $(".pi-aviso-txt"), btVer = $(".pi-ver"), btDesfaz = $(".pi-desfaz");
  const chips = $$(".pi-chip");
  let st = copia(INICIAL), vista = 1, pilha = [], ocupado = false, nSeg = 50, dicaViva = false, verPara = null, g = GEO;
  p.classList.remove("pi-arma");
  if (!red) p.classList.add("pi-armada");
  const cria = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const criaSvg = (html) => {
    const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    t.innerHTML = html;
    return t.firstElementChild;
  };
  const sai = (el, ms = 150) => {
    el.classList.add("pi-indo");
    const a = mt.anima(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: FADE, fill: "forwards" });
    if (a) a.finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  };
  const cresce = (g2, delay, duration) => mt.anima(g2.querySelector(".pi-seg-m"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { delay, duration, easing: TRACO });
  const surge = (pl, delay) => mt.anima(pl, [{ opacity: 0, translate: "0 5px" }, { opacity: 1, translate: "0 0" }], { delay, duration: 380, easing: FADE });
  const tiraDica = () => {
    if (!dicaViva) return;
    dicaViva = false;
    const a = mt.anima(dica, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: FADE, fill: "forwards" });
    const fim = () => dica.classList.remove("pi-dica--on");
    if (a) a.finished.then(fim, fim);
    else fim();
  };
  const mostraDica = (delay = 0) => {
    if (vista !== 1 || pilha.length || dicaViva) return;
    dicaViva = true;
    dica.classList.add("pi-dica--on");
    mt.anima(dica, [{ opacity: 0, translate: "0 -4px" }, { opacity: 1, translate: "0 0" }], { delay, duration: 420, easing: FADE });
  };
  const marcaDots = () => {
    const r = diasQueRecebem(st);
    chips.forEach((c, i) => c.classList.toggle("pi-recebe", r.has(i)));
    for (const b of $$(".pi-d[data-dia]")) b.classList.toggle("pi-recebe", r.has(+b.dataset.dia));
  };
  const atualizaVista = (de) => {
    chips.forEach((c, i) => c.setAttribute("aria-pressed", String(i === vista)));
    for (const b of $$(".pi-d[data-dia]")) b.setAttribute("aria-pressed", String(+b.dataset.dia === vista));
    marca.style.transform = `translateX(${vista * g.chip}px)`;
    if (de != null) mt.anima(marca, [{ transform: `translateX(${de * g.chip}px)` }, { transform: `translateX(${vista * g.chip}px)` }], { duration: DM, easing: EM });
  };
  const corpo = $(".pi-corpo");
  const leGeo = () => {
    const cs = getComputedStyle(corpo), n = (k, d) => {
      const v = parseFloat(cs.getPropertyValue(k));
      return Number.isFinite(v) ? v : d;
    };
    return { passo: n("--pi-passo", GEO.passo), alt: n("--pi-alt", GEO.alt), cx: n("--pi-cx", GEO.cx), r: n("--pi-r", GEO.r), rv: n("--pi-rv", GEO.rv), chip: n("--pi-chip", GEO.chip) };
  };
  const igual = (a, b) => Object.keys(GEO).every((k) => a[k] === b[k]);
  const refaz = () => {
    const foco = lista.contains(document.activeElement) ? document.activeElement.dataset?.fecha : null;
    const { rows, segs } = layout(st, vista, g);
    lista.replaceChildren(...rows.map((r) => cria(rowHTML(r, st, vista))));
    svg.replaceChildren(...segs.map((s) => criaSvg(segHTML(s, uid, nSeg++))));
    placas.replaceChildren(...segs.filter((s) => s.placa).map((s) => cria(placaHTML(s, g))));
    marca.style.transform = `translateX(${vista * g.chip}px)`;
    const iM = layout(INICIAL, 1, g).rows.findIndex((r) => r.id === "mercado");
    dica.style.top = `${iM * g.passo + g.alt + 4}px`;
    if (foco) lista.querySelector(`[data-fecha="${foco}"]`)?.focus({ preventScroll: true });
  };
  const confereGeo = () => {
    const ng = leGeo();
    if (igual(ng, g)) return;
    if (ocupado) {
      mt.depois(420, confereGeo);
      return;
    }
    g = ng;
    refaz();
  };
  confereGeo();
  let regua = null;
  if (typeof ResizeObserver === "function") {
    regua = new ResizeObserver(() => confereGeo());
    regua.observe(p);
  }
  const ordena = () => {
    const lis = [...lista.children].filter((el) => !el.classList.contains("pi-indo"));
    const ord = [...lis].sort((a, b) => +a.dataset.y - +b.dataset.y);
    if (ord.every((el, i) => el === lis[i])) return;
    const foco = document.activeElement;
    for (const el of ord) lista.append(el);
    if (foco && lista.contains(foco) && document.activeElement !== foco) foco.focus({ preventScroll: true });
  };
  const desenha = (modo) => {
    const { rows, segs } = layout(st, vista, g);
    const velhos = new Map($$(".pi-parada:not(.pi-indo)").map((el) => [el.dataset.id, el]));
    const segVelhos = new Map($$(".pi-seg:not(.pi-indo)").map((g2) => [g2.dataset.k, g2]));
    const plVelhas = new Map($$(".pi-placa:not(.pi-indo)").map((pl) => [pl.dataset.k, pl]));
    const comPlaca = segs.filter((s) => s.placa);
    if (modo === "entra") {
      for (const el of velhos.values()) sai(el, 130);
      for (const g2 of segVelhos.values()) sai(g2, 120);
      for (const pl of plVelhas.values()) sai(pl, 120);
      rows.forEach((r, i) => {
        const el = cria(rowHTML(r, st, vista));
        lista.append(el);
        mt.anima(el, [{ opacity: 0, transform: `translateY(${r.y + 10}px)` }, { opacity: 1, transform: `translateY(${r.y}px)` }], { duration: DM, easing: EM, delay: 80 + i * 55 });
      });
      segs.forEach((s, i) => {
        const g2 = criaSvg(segHTML(s, uid, nSeg++));
        svg.append(g2);
        cresce(g2, 200 + i * 130, 360);
      });
      comPlaca.forEach((s) => {
        const pl = cria(placaHTML(s, g));
        placas.append(pl);
        surge(pl, 200 + s.i * 130 + 300);
      });
      return;
    }
    rows.forEach((r) => {
      const chave = r.fora ? `fora:${r.id}` : r.id;
      const el = velhos.get(chave);
      if (!el) {
        const novo = cria(rowHTML(r, st, vista));
        lista.append(novo);
        mt.anima(novo, [{ opacity: 0, scale: ".96" }, { opacity: 1, scale: "1" }], { duration: DM, easing: EM, delay: 160 });
        return;
      }
      velhos.delete(chave);
      const y0 = +el.dataset.y;
      if (y0 !== r.y) {
        el.dataset.y = r.y;
        el.style.transform = `translateY(${r.y}px)`;
        mt.anima(el, [{ transform: `translateY(${y0}px)` }, { transform: `translateY(${r.y}px)` }], { duration: DM, easing: EM });
      }
      if (r.fora) return;
      rola(el.querySelector(".pi-hora"), hhmm(r.ini));
      if (r.id !== "almoco") {
        rola(el.querySelector(".pi-no"), r.num);
        const veio = st.origem[r.id];
        rola(el.querySelector(".pi-card small"), veio != null ? `${dur(P[r.id].d)} · veio do ${DIAS[veio].rot}` : `${dur(P[r.id].d)} · até ${hhmm(r.fim)}`);
      }
    });
    for (const el of velhos.values()) sai(el, 120);
    ordena();
    segs.forEach((s) => {
      const g2 = segVelhos.get(s.k);
      if (!g2) {
        const ng = criaSvg(segHTML(s, uid, nSeg++));
        svg.append(ng);
        cresce(ng, 240, 440);
        return;
      }
      segVelhos.delete(s.k);
      const ya0 = +g2.dataset.ya;
      if (ya0 !== s.ya) {
        g2.dataset.ya = s.ya;
        for (const path of g2.querySelectorAll("path")) path.setAttribute("d", s.d);
        mt.anima(g2, [{ transform: `translateY(${ya0 - s.ya}px)` }, { transform: "translateY(0)" }], { duration: DM, easing: EM });
      }
    });
    for (const g2 of segVelhos.values()) sai(g2, 140);
    comPlaca.forEach((s) => {
      const pl = plVelhas.get(s.k);
      if (!pl) {
        const n = cria(placaHTML(s, g));
        placas.append(n);
        surge(n, 560);
        return;
      }
      plVelhas.delete(s.k);
      const ya0 = +pl.dataset.ya;
      if (ya0 !== s.ya) {
        pl.dataset.ya = s.ya;
        pl.style.top = `${s.ya + g.alt + 6}px`;
        mt.anima(pl, [{ transform: `translateY(${ya0 - s.ya}px)` }, { transform: "translateY(0)" }], { duration: DM, easing: EM });
      }
    });
    for (const pl of plVelhas.values()) sai(pl, 120);
  };
  const mostraAviso = (txt, ver, podeDesfazer) => {
    avisoTxt.textContent = txt;
    verPara = ver;
    btVer.hidden = ver == null || ver === vista;
    if (ver != null) btVer.textContent = `Ver o ${DIAS[ver].rot}`;
    btDesfaz.hidden = !podeDesfazer;
    aviso.classList.add("pi-aviso--on");
    mt.anima(aviso, [{ opacity: 0.35, translate: "0 4px" }, { opacity: 1, translate: "0 0" }], { duration: DM, easing: EM });
  };
  const escondeAviso = () => {
    if (!aviso.classList.contains("pi-aviso--on")) return;
    aviso.classList.remove("pi-aviso--on");
    btVer.hidden = true;
    btDesfaz.hidden = true;
    avisoTxt.textContent = NEUTRO;
    verPara = null;
    mt.anima(avisoTxt, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: FADE });
  };
  const mudaDia = (i) => {
    if (i === vista || i == null) return;
    tiraDica();
    const de = vista;
    vista = i;
    atualizaVista(de);
    desenha("entra");
    if (verPara === vista) btVer.hidden = true;
  };
  const voa = (card, dest) => {
    const chega = () => {
      marcaDots();
      if (dest != null) mt.anima(chips[dest], [{ scale: "1" }, { scale: "1.07" }, { scale: "1" }], { duration: 380, easing: FADE });
    };
    if (red || !card) {
      chega();
      return;
    }
    const rr = p.getBoundingClientRect(), cr = card.getBoundingClientRect();
    const alvo = dest != null ? chips[dest] : aviso, ar = alvo.getBoundingClientRect();
    const g2 = card.cloneNode(true);
    g2.classList.add("pi-fantasma");
    g2.setAttribute("aria-hidden", "true");
    g2.inert = true;
    Object.assign(g2.style, { left: `${cr.left - rr.left}px`, top: `${cr.top - rr.top}px`, width: `${cr.width}px`, height: `${cr.height}px` });
    p.append(g2);
    const dx = ar.left + ar.width / 2 - (cr.left + cr.width / 2), dy = ar.top + ar.height / 2 - (cr.top + cr.height / 2);
    const a = mt.anima(g2, [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(.24)` }], { duration: 540, easing: "cubic-bezier(0.5, 0, 0.15, 1)", fill: "forwards" });
    mt.anima(g2, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 360, easing: FADE, fill: "forwards" });
    const fim = () => {
      g2.remove();
      chega();
    };
    if (a) a.finished.then(fim, () => g2.remove());
    else fim();
  };
  const fecha = (id, botao) => {
    if (ocupado) return;
    const dia = vista;
    const row = lista.querySelector(`.pi-parada[data-id="${id}"]:not(.pi-indo)`);
    if (!row) return;
    ocupado = true;
    tiraDica();
    const tinhaFoco = row.contains(document.activeElement) || document.activeElement === botao;
    row.classList.add("pi-parada--fechada");
    rola(row.querySelector(".pi-card small"), `fechado na ${dataDe(dia)}`);
    const novo = copia(st);
    novo.dias[dia] = novo.dias[dia].filter((x) => x !== id);
    (novo.fechado[id] ||= []).push(dia);
    let dest = null;
    const ocupa = (dd) => novo.dias[dd].length + novo.fora.filter((f) => f.dia === dd).length;
    for (let k = 1; k < DIAS.length; k++) {
      const dd = (dia + k) % DIAS.length;
      if (!novo.fechado[id].includes(dd) && ocupa(dd) < MAX_PARADAS) {
        dest = dd;
        break;
      }
    }
    if (dest != null) {
      novo.dias[dest].push(id);
      novo.origem[id] = dia;
    } else {
      novo.fora.push({ id, dia });
      delete novo.origem[id];
    }
    const msg = dest != null ? `${P[id].n} fecha na ${dataDe(dia)}: foi pro ${DIAS[dest].rot}, ${dataDe(dest)}.` : `${P[id].n} fecha na ${dataDe(dia)} e não coube em outro dia: ficou não alocado.`;
    mt.depois(red ? 0 : 320, () => {
      pilha.push({ st, vista: dia, id, dia });
      st = novo;
      if (dest != null) voa(row.querySelector(".pi-card"), dest);
      row.remove();
      desenha("muda");
      mostraAviso(msg, dest, true);
      ocupado = false;
      if (tinhaFoco) btDesfaz.focus({ preventScroll: true });
    });
  };
  const desfazer = () => {
    if (ocupado || !pilha.length) return;
    tiraDica();
    const tinhaFoco = aviso.contains(document.activeElement);
    const ult = pilha.pop();
    st = ult.st;
    if (ult.vista !== vista) {
      const de = vista;
      vista = ult.vista;
      atualizaVista(de);
      desenha("entra");
    } else desenha("muda");
    marcaDots();
    mostraAviso(`Desfeito: ${P[ult.id].n} voltou pro ${DIAS[ult.dia].rot}.`, null, pilha.length > 0);
    if (!pilha.length) mt.depois(2200, () => {
      if (!pilha.length) escondeAviso();
    });
    if (!tinhaFoco) return;
    const volta = lista.querySelector(`.pi-parada[data-id="${ult.id}"]:not(.pi-indo) [data-fecha]`);
    (!btDesfaz.hidden ? btDesfaz : volta || chips[vista]).focus({ preventScroll: true });
  };
  mt.on(p, "click", (e) => {
    const f = e.target.closest("[data-fecha]");
    if (f) {
      fecha(f.dataset.fecha, f);
      return;
    }
    const d = e.target.closest(".pi-chip, .pi-d[data-dia]");
    if (d) {
      mudaDia(+d.dataset.dia);
      return;
    }
    if (e.target.closest(".pi-ver")) {
      mudaDia(verPara);
      return;
    }
    if (e.target.closest(".pi-desfaz")) desfazer();
  });
  mt.on(p, "pointerdown", tiraDica);
  mt.on(p, "keydown", (e) => {
    tiraDica();
    const c = e.target.closest(".pi-chip");
    if (!c) return;
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!passo) return;
    e.preventDefault();
    const j = (+c.dataset.dia + passo + chips.length) % chips.length;
    chips[j].focus();
    mudaDia(j);
  });
  const apresenta = () => {
    p.classList.remove("pi-armada");
    const T0 = 150, ENTRE = 520, TRAC = 470;
    $$(".pi-seg").forEach((g2, i) => cresce(g2, T0 + i * ENTRE, TRAC));
    $$(".pi-parada .pi-no").forEach((no, i) => mt.anima(
      no,
      [{ scale: ".6", opacity: 0.25 }, { scale: "1", opacity: 1 }],
      { duration: DM, easing: EM, delay: i === 0 ? 40 : T0 + (i - 1) * ENTRE + TRAC - 70 }
    ));
    $$(".pi-placa").forEach((pl) => surge(pl, T0 + +pl.dataset.i * ENTRE + TRAC - 120));
    const faixas = $$(".pi-faixa").sort((a, b) => +a.dataset.n - +b.dataset.n);
    faixas.forEach((f, j) => mt.anima(f, [{ scale: "0 1" }, { scale: "1 1" }], { delay: 260 + j * 75, duration: 280, easing: FADE }));
    mt.anima($(".pi-d--ida .pi-num"), [{ scale: ".6", opacity: 0 }, { scale: "1", opacity: 1 }], { delay: 180, duration: DM, easing: EM });
    mt.anima($(".pi-d--volta .pi-num"), [{ scale: ".6", opacity: 0 }, { scale: "1", opacity: 1 }], { delay: 260 + 9 * 75, duration: DM, easing: EM });
    for (const m of $$(".pi-meia--a")) mt.anima(m, [{ opacity: 0, translate: "-7px 0" }, { opacity: 1, translate: "0 0" }], { delay: 560, duration: DM, easing: EM });
    for (const m of $$(".pi-meia--b")) mt.anima(m, [{ opacity: 0, translate: "7px 0" }, { opacity: 1, translate: "0 0" }], { delay: 600, duration: DM, easing: EM });
    mostraDica(T0 + 2 * ENTRE + TRAC + 260);
  };
  let olho = null;
  if (red) mostraDica();
  else {
    const r = p.getBoundingClientRect();
    const vista0 = r.height > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= r.height * 0.35;
    if (vista0 || typeof IntersectionObserver !== "function") apresenta();
    else {
      olho = new IntersectionObserver((vs) => {
        if (!vs.some((v) => v.isIntersecting)) return;
        olho.disconnect();
        olho = null;
        apresenta();
      }, { threshold: 0.35 });
      olho.observe(p);
    }
  }
  return () => {
    olho?.disconnect();
    regua?.disconnect();
    mt.desfaz();
    devolve();
  };
}
const ETAPAS = ["Reunindo as atrações escolhidas", "Consultando rotas e horários reais", "Encaixando as visitas nos dias"];
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4L18 8"/></svg>';
function pecaGera() {
  const uid = Math.random().toString(36).slice(2, 7);
  const trilha = "M33 84 C 42 62, 58 88, 61 62 S 78 42, 87 36";
  return `<div class="peca-interlude-gera" role="group" aria-label="Exemplo: a mesma espera com um spinner e com as etapas reais do solver">
  <div class="pg-par">
    <figure class="pg-tela pg-tela--antes">
      <figcaption>Um spinner</figcaption>
      <div class="pg-cena pg-pronta">
        <span class="pg-desenho"><svg class="pg-roda" viewBox="0 0 48 48" aria-hidden="true"><circle class="pg-roda-fundo" cx="24" cy="24" r="20"/><g class="pg-roda-giro"><circle class="pg-roda-arco" cx="24" cy="24" r="20" pathLength="1"/></g><path class="pg-roda-ok" d="M16 24.5l5.5 5.5L32.5 19" pathLength="1"/></svg></span>
        <div class="pg-textos"><p class="pg-t"><span>Roteiro pronto</span></p><p class="pg-s">2 cidades, 9 dias</p></div>
      </div>
    </figure>
    <figure class="pg-tela pg-tela--depois">
      <figcaption>As etapas reais${info("Sobre a tela Gerando", "Na tela Gerando, o anel enche conforme o solver avança, a trilha aparece no centro e cada etapa ganha o seu check.")}</figcaption>
      <div class="pg-cena">
        <span class="pg-desenho"><svg class="pg-anel" viewBox="0 0 120 120" aria-hidden="true">
          <circle class="pg-anel-fundo" cx="60" cy="60" r="52"/>
          <circle class="pg-anel-cheio" cx="60" cy="60" r="52" pathLength="1" transform="rotate(-90 60 60)"/>
          <mask id="pg-${uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><path class="pg-trilha-m" d="${trilha}" pathLength="1"/></mask>
          <path class="pg-trilha" d="${trilha}" mask="url(#pg-${uid})"/>
          <circle class="pg-no" cx="33" cy="84" r="5"/><circle class="pg-no pg-no--fim" cx="87" cy="36" r="5"/>
        </svg></span>
        <div class="pg-textos"><p class="pg-t"><span>Roteiro pronto</span></p></div>
        <ol class="pg-etapas">${ETAPAS.map((t) => `<li class="pg-feita"><i class="pg-ck">${CHECK}</i><span>${t}</span></li>`).join("")}</ol>
      </div>
    </figure>
  </div>
  <div class="pg-pe"><button class="pg-gerar" type="button">Gerar de novo</button><span class="pg-exemplo">exemplo</span></div>
  <p class="pg-falado" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>
</div>`;
}
function ligaGera(raiz, ctx) {
  const p = raiz.querySelector(".peca-interlude-gera");
  if (!p) return void 0;
  const red = !!ctx?.reduzido;
  const devolve = tiraPapel(raiz);
  const mt = motor(red);
  const { EM, DM } = curvas();
  const rola = rolador(mt, red, EM, DM);
  const $ = (s) => p.querySelector(s);
  const antes = $(".pg-tela--antes .pg-cena"), tAntes = $(".pg-tela--antes .pg-t"), sAntes = $(".pg-tela--antes .pg-s");
  const tDepois = $(".pg-tela--depois .pg-t"), etapas = [...p.querySelectorAll(".pg-etapas li")];
  const cheio = $(".pg-anel-cheio"), trilhaM = $(".pg-trilha-m"), botao = $(".pg-gerar"), falado = $(".pg-falado");
  let rodando = false;
  const T = [0, 850, 1750, 2650];
  const roda = () => {
    if (rodando) return;
    rodando = true;
    botao.setAttribute("aria-disabled", "true");
    p.classList.remove("pg-armada");
    falado.textContent = "Gerando o roteiro de exemplo.";
    if (red) {
      pronto();
      return;
    }
    antes.classList.remove("pg-pronta");
    antes.classList.add("pg-girando");
    rola(tAntes, "Gerando roteiro…");
    rola(sAntes, "Aguarde um instante.");
    rola(tDepois, "Otimizando 2 cidades");
    etapas.forEach((li) => li.classList.remove("pg-feita", "pg-agora"));
    cheio.style.strokeDashoffset = "1";
    trilhaM.style.strokeDashoffset = "1";
    for (let k = 0; k < 3; k++) {
      const de = 1 - k / 3, para = 1 - (k + 1) / 3, dur2 = T[k + 1] - T[k] - 120;
      mt.anima(cheio, [{ strokeDashoffset: de }, { strokeDashoffset: para }], { delay: T[k] + 80, duration: dur2, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" });
      mt.anima(trilhaM, [{ strokeDashoffset: de }, { strokeDashoffset: para }], { delay: T[k] + 80, duration: dur2, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" });
      mt.depois(T[k], () => etapas[k].classList.add("pg-agora"));
      mt.depois(T[k + 1] - 40, () => {
        etapas[k].classList.remove("pg-agora");
        etapas[k].classList.add("pg-feita");
      });
    }
    mt.depois(T[3] + 120, pronto);
  };
  const pronto = () => {
    cheio.style.strokeDashoffset = "0";
    trilhaM.style.strokeDashoffset = "0";
    etapas.forEach((li) => {
      li.classList.remove("pg-agora");
      li.classList.add("pg-feita");
    });
    antes.classList.remove("pg-girando");
    antes.classList.add("pg-pronta");
    mt.anima(antes.querySelector(".pg-roda-ok"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 380, easing: TRACO });
    rola(tAntes, "Roteiro pronto");
    rola(sAntes, "2 cidades, 9 dias");
    rola(tDepois, "Roteiro pronto");
    falado.textContent = "Roteiro pronto. As três etapas do solver foram concluídas.";
    rodando = false;
    botao.removeAttribute("aria-disabled");
  };
  mt.on(botao, "click", roda);
  let olho = null;
  const quadro = raiz.closest(".cap-quadro");
  const comeca = () => {
    if (quadro && !("aberta" in quadro.dataset)) {
      mt.on(raiz, "cap:aberta", () => mt.depois(120, roda), { once: true });
      return;
    }
    roda();
  };
  if (!red) {
    const poe = (cont, txt) => {
      const s = document.createElement("span");
      s.textContent = txt;
      cont?.replaceChildren(s);
    };
    p.classList.add("pg-armada");
    antes.classList.remove("pg-pronta");
    poe(tAntes, "Gerando roteiro…");
    if (sAntes) sAntes.textContent = "Aguarde um instante.";
    poe(tDepois, "Otimizando 2 cidades");
    etapas.forEach((li) => li.classList.remove("pg-feita"));
    const r = p.getBoundingClientRect();
    const vista0 = r.height > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= r.height * 0.4;
    if (vista0 || typeof IntersectionObserver !== "function") comeca();
    else {
      olho = new IntersectionObserver((vs) => {
        if (!vs.some((v) => v.isIntersecting)) return;
        olho.disconnect();
        olho = null;
        comeca();
      }, { threshold: 0.4 });
      olho.observe(p);
    }
  }
  return () => {
    olho?.disconnect();
    mt.desfaz();
    devolve();
  };
}
export {
  stdin_default as default
};
