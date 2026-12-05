const PESSOAS = [
  { nome: "Nora Lindqvist", cargo: "Staff Engineer", empresa: "Quillstack", estado: "ready", tom: 0 },
  { nome: "Rafael Ito", cargo: "Platform Lead", empresa: "Orrery", estado: "ready", tom: 1 },
  { nome: "June Okoro", cargo: "CTO", empresa: "Tidewell", estado: "held", tom: 2 },
  { nome: "Tomás Vega", cargo: "Eng Manager", empresa: "Fennick", estado: "ready", tom: 1 },
  { nome: "Amaka Bell", cargo: "VP Engineering", empresa: "Marrowbyte", estado: "ready", tom: 0 }
];
const ETAPAS = [
  ["Reading your plan", "3 gaps to fill"],
  ["Searching profiles", "27 profiles seen"],
  ["Picking five", "for your thinnest gaps"],
  ["Writing the notes", "from what you share"],
  ["Lining them up", "4 ready, 1 held"],
  ["Sending", "your call"]
];
const SVG_I = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.3v3.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="5" r=".95" fill="currentColor"/></svg>';
const ICONE = {
  ready: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M6.6 1.6l1.8 1.8L3.6 8.2 1.4 8.6l.4-2.2z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  held: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 5V2.4a.7.7 0 0 1 1.4 0V5m0-.4V1.7a.7.7 0 0 1 1.4 0v2.9m0-.2V2.4a.7.7 0 0 1 1.4 0V6c0 1.7-1.1 2.8-2.6 2.8-1 0-1.6-.5-2.2-1.3L1.6 6a.7.7 0 0 1 1.1-.8L3 5.6" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  sent: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.2 4.6L8.8 1.2 6.4 8.8 4.9 5.4z M4.9 5.4L8.8 1.2" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>',
  roda: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.4 2.2v7.6L9.6 6z" fill="currentColor"/></svg>',
  manda: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.4 5.5l9.2-4.1-2.9 9.2-1.8-4.1z M5.9 6.5l4.7-5.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  ok: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.3l2.2 2.2 4.6-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  volta: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.6 6.2A4.8 4.8 0 1 1 3.4 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M3.2 2.8v3.6h3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const ROTULO = { ready: "READY", held: "HELD", sent: "SENT" };
var stdin_default = {
  id: "spryte",
  nome: "Spryte Labs",
  nomeCurto: "Spryte",
  frase: "Desenho e programo telas do talent console e as páginas da Agency.",
  papel: "UI/UX Designer & Software Engineer",
  ano: "2024 – hoje",
  amostra: "#6449FF",
  fatos: [
    { rotulo: "Papel", valor: "UI/UX Designer & Software Engineer" },
    { rotulo: "Período", valor: "Desde mar/2024" },
    { rotulo: "Time", valor: "Nova York, remoto, com o fundador e os desenvolvedores" },
    { rotulo: "Pilha", valor: "Next.js, React, Firebase, Gemini" }
  ],
  hero: {
    titulo: "Desenho a tela, entrego o código.",
    linha: "Na Spryte Labs, agência que representa profissionais seniores de tecnologia, cada ideia vira uma demo navegável antes de virar produto.",
    midia: {
      tipo: "vivo",
      alt: "Exemplo do DAILY do talent console, com pessoas e empresas inventadas: o agente roda em cinco etapas, cinco pessoas pousam como READY ou HELD e um SEND ALL manda o lote.",
      html: () => pecaDaily(),
      liga: ligaDaily
    }
  },
  provas: [
    {
      tipo: "tela",
      titulo: "Benefits: um anel de sete partes",
      texto: "O fundador queria os sete benefícios na ordem dele. Desenhei um anel de sete segmentos em volta da palavra “You”, que enche conforme a pessoa lê, e recriei o app em cada benefício com gente inventada.",
      fonte: "No lugar de “You” pode entrar o primeiro nome de quem recebeu o convite. Fonte: sprytelabs.com/agency/benefits (print de 03/12/2026) e GitHub, lidos em 03/12/2026",
      largura: 6,
      midia: {
        tipo: "imagem",
        src: "midia/spryte/benefits-anel-3x.webp",
        largura: 489,
        altura: 512,
        alt: "O anel da página Benefits em volta da palavra You: cinco segmentos cheios em violeta, o sexto (Personal branding) começando a encher, os nomes dos benefícios em volta, a legenda 6 of 7 e o botão Start my free trial."
      }
    },
    {
      tipo: "tela",
      titulo: "Free Trial: 60 dias numa régua",
      texto: "O teste grátis vira cobrança depois de 60 dias. Desenhei os 60 dias como uma régua com três datas: hoje, o e-mail de aviso e a primeira cobrança, com o cancelamento num botão.",
      fonte: "sprytelabs.com/agency/trial (print de 03/12/2026), lido em 03/12/2026",
      largura: 6,
      midia: {
        tipo: "imagem",
        src: "midia/spryte/trial-cartao-3x.webp",
        largura: 489,
        altura: 512,
        alt: "O cartão escuro do Free Trial: 60 days, $0, a régua dos 60 dias e três datas, Today Dec 3, We email you Jan 25 e First charge Feb 1, com a linha Cancel any day in the app, with one button."
      }
    },
    {
      tipo: "vivo",
      titulo: "A regra do (i)",
      texto: "Na demo NETWORKING, a explicação ficava na tela, junto dos números. Na versão mais limpa, números e listas vêm na frente e cada frase foi pra trás de um (i). Virou regra do console: nenhuma frase explica a interface.",
      fonte: 'Commit "NETWORKING, cleaner" e princípios do console, lidos em 03/12/2026',
      largura: 7,
      altura: 2,
      alt: "Exemplo de painel semanal do console com dados inventados, em duas versões: com as frases na tela e com os números na frente e cada frase atrás de um (i).",
      midia: { tipo: "vivo", peca: "spryte-info" },
      html: () => pecaInfo(),
      liga: ligaInfo
    },
    {
      tipo: "sistema",
      titulo: "Os princípios do console",
      texto: "Revisei o calendário e fiz da revisão os princípios do console, escritos com o Claude Code: cinco papéis de texto, grade de 4 px, uma tarefa e um ponto focal por tela, o tempo de entrada e saída de cada superfície.",
      fonte: "Na revisão do calendário, os popups abriam de supetão e sobrava texto sem hierarquia. Fonte: princípios de design do console (linha de abertura), 13/10/2026, lidos em 03/12/2026.",
      largura: 5
    },
    {
      tipo: "numero",
      titulo: "8 PRs",
      texto: "em rascunho numa madrugada, de 12 para 13/10/2026. Deixei o Claude Code trabalhando nas tarefas do quadro, cada PR numa worktree própria, com retomada depois do limite de uso e regra escrita: nunca mesclar, nunca publicar.",
      fonte: "Diário do lote noturno, lido em 03/12/2026",
      largura: 5
    }
  ],
  processo: [
    { titulo: "Standup", texto: "Cada pedido do standup diário vira primeiro uma tela navegável no site, com dados inventados." },
    { titulo: "Prévia", texto: "A tela sobe numa prévia na Vercel, com link." },
    { titulo: "Revisão", texto: "O fundador abre o link e revisa a tela funcionando." },
    { titulo: "Produto", texto: "Só então ela vira pull request no app, em React e Firebase." }
  ],
  resultado: [
    { valor: "49 PRs", rotulo: "mesclados no app, no site e no backend, de abril a dezembro de 2026", fonte: "GitHub, organização SpryteLabs, lido em 03/12/2026" },
    { valor: "2 páginas", rotulo: "no ar em sprytelabs.com/agency desde 03/12/2026: Benefits e Free Trial", fonte: "sprytelabs.com, lido em 03/12/2026" }
  ],
  links: [
    { rotulo: "Benefits", href: "https://www.sprytelabs.com/agency/benefits" },
    { rotulo: "Free Trial", href: "https://www.sprytelabs.com/agency/trial" },
    { rotulo: "For Talent", href: "https://www.sprytelabs.com/agency/for-talent" }
  ],
  sistema: {
    cores: [
      { nome: "Papel", hex: "#F4F4F0", papel: "fundo, um creme frio" },
      { nome: "Tinta", hex: "#0D0D0D", papel: "texto e item ativo da navegação" },
      { nome: "Violeta", hex: "#6449FF", papel: "o único acento: ação e selecionado" },
      { nome: "Linha", hex: "#D8D5CE", papel: "borda fina, quente" },
      { nome: "Lilás", hex: "#EFECFF", papel: "fundo do selecionado" },
      { nome: "Cinza", hex: "#6B6B6B", papel: "texto secundário" }
    ],
    tipo: {
      familia: "IBM Plex Mono",
      pesos: "700 no título, 400 a 500 no texto, rótulo de 9,5 px a 700",
      obs: "Mono em tudo, com o zero cortado. Cinco papéis de texto e nenhum outro; caixa alta com 0,14em só nos rótulos."
    },
    forma: {
      raio: "2 a 4 px",
      borda: "1 px quente; o acento entra como contorno de 1 px por dentro",
      sombra: "nenhuma no que é plano; só o que flutua ganha sombra",
      degrau: "nenhum",
      obs: "Cantos quase retos na grade de 4 px. O item ativo é um bloco preto chapado com texto creme."
    },
    gesto: "O agente faz, você confirma: as linhas pousam prontas e um único botão fecha o lote."
  },
  linhas: {
    cor: "papel #F4F4F0, tinta #0D0D0D, um violeta só #6449FF",
    tipo: "IBM Plex Mono 700, zero cortado",
    forma: "cantos de 3 px, borda de 1 px, sem sombra",
    conteudo: "o DAILY, Network, Benefits e Free Trial"
  },
  miniatura: () => `<span class="mini mini-spryte">
  <span class="mini-nav"><i></i><i></i><i></i></span>
  <span class="mini-titulo">Spryte</span>
  <span class="mini-spryte-linhas" aria-hidden="true"><b class="ok"><i></i></b><b class="ok"><i></i></b><b class="espera"><i></i></b></span>
  <span class="mini-spryte-botao" aria-hidden="true"></span>
</span>`,
  // A troca padrão, mais um passo: quando o DAILY pousa no hero, o agente já começa a rodar (as duas primeiras etapas)
  // enquanto os cursores estacionam; o liga() da peça continua dali.
  roteiro: (padrao) => [...padrao, { passo: "agente", em: 1.5 }],
  passos: { agente: passoAgente },
  pecaViva: {
    id: "spryte-daily",
    ideia: "A pessoa aperta RUN TODAY e vê o agente trabalhar numa coluna mono de etapas; as cinco pessoas pousam com mola como READY ou HELD, tocar numa linha alterna e o SEND ALL reconta; ao mandar, as mesmas linhas viram o recibo com a hora. É a cara do console porque é o gesto dele: o agente faz, você confirma, e a única explicação mora no (i)."
  },
  fontes: [
    { familia: "IBM Plex Mono", peso: 700, arquivo: "fontes/ibm-plex-mono/ibm-plex-mono-700-latin.woff2" },
    { familia: "IBM Plex Mono", peso: 500, arquivo: "fontes/ibm-plex-mono/ibm-plex-mono-500-latin.woff2" },
    { familia: "IBM Plex Mono", peso: 400, arquivo: "fontes/ibm-plex-mono/ibm-plex-mono-400-latin.woff2" }
  ],
  css: `
/* ── Miniatura do frame: o DAILY em escala de frame ─────────────────────────────────────── */
.mini-spryte { grid-template-rows: auto auto 1fr auto; gap: 6%; }
.mini-spryte .mini-nav i:first-child { height: 7px; border-radius: 1px; opacity: 1; }
.mini-spryte .mini-titulo { align-self: start; }
.mini-spryte-linhas { display: grid; gap: 4px; align-content: end; }
.mini-spryte-linhas b { position: relative; display: block; height: 9px; border: 1px solid var(--c-linha); border-radius: 1px; background: var(--c-superficie); }
.mini-spryte-linhas i { position: absolute; right: 2px; top: 1.5px; width: 26%; height: 4px; border-radius: 1px; background: #FEF3C7; box-shadow: inset 0 0 0 1px #B45309; }
.mini-spryte-linhas b.ok i { background: var(--c-destaque); box-shadow: inset 0 0 0 1px var(--c-acento); }
.mini-spryte-botao { display: block; height: 11px; border-radius: 2px; background: var(--c-acento); }

/* ── Acabamento: o que faz a página ler como o console ─────────────────────────────────── */
/* o rótulo do console: caixa alta a 0,14em e 700, no tamanho do rótulo da casca (11 px) */
html[data-tema="spryte"] .fato dt { letter-spacing: .14em; font-weight: 700; }
/* o numeral do processo em tinta: no console o violeta é só ação e selecionado, nunca enfeite */
html[data-tema="spryte"] .processo-n { color: var(--c-tinta); }
/* ── Capítulos (casca v4, 04/12): o que o tema ajusta no esqueleto da casca ───────────────── */
/* a letra é mono (larga): numeral, título e número menores que o padrão; o título com 20 caracteres por linha rende
   o mesmo que os 16ch de uma sans. A régua no cinza quente do console; o número-objeto em tinta (no console o violeta
   é só ação e selecionado). A folha do sistema é a superfície branca do console, separada por borda, não por sombra */
/* (crítica 1, 04/12) hierarquia: o título com ~2/3 do numeral (era 37%: o numeral mandava e o título parecia legenda)
   e o texto na tinta a 80% (o cinza #6B6B6B a 15,8 px virava um bloco apagado de 7 linhas). O capítulo baixo (o
   sistema e o "8 PRs") com 84svh: com 70svh o título do 04 entrava inteiro com o do 03 ainda na tela */
html[data-tema="spryte"] #vista-projeto {
  --cap-numeral-tamanho: clamp(44px, 4.8vw, 76px);
  --cap-titulo-tamanho: clamp(24px, 2.4vw, 36px);
  --cap-corpo-tamanho: clamp(15px, 1.1vw, 16px);
  --cap-corpo-cor: color-mix(in srgb, var(--c-tinta) 80%, var(--c-fundo));
  --cap-altura-baixa: clamp(560px, 84svh, 880px);
  --cap-regua-cor: #A39F96;
  --cap-midia-superficie: var(--c-fundo);
  --cap-midia-raio: var(--f-raio-g);
  --cap-numero-tamanho: clamp(80px, 11vw, 176px);
  --cap-numero-cor: var(--c-tinta);
  --cap-folha-fundo: var(--c-superficie);
}
/* o sistema (capítulo 04) com a altura de um capítulo com mídia: com 84svh o título do 03 (no alto do capítulo dele) e o
   do 04 ainda cabiam juntos numa tela de 900 (866 px do topo de um à base do outro, medido) */
html[data-tema="spryte"] #vista-projeto .cap--sistema { --cap-altura-baixa: var(--cap-altura); }
html[data-tema="spryte"] #vista-projeto .prova > .cap-tit { max-width: 20ch; }
html[data-tema="spryte"] .p-ficha { box-shadow: 0 0 0 1px var(--c-linha); }
/* número em mono: o espaço antes da unidade ("49 PRs") tem a largura de um algarismo e abria um buraco; e "2 páginas",
   no tamanho da casca, passava da tela em 1440 */
html[data-tema="spryte"] #vista-projeto :is(.resultado dt, .prova-numero) { word-spacing: -.34em; }
html[data-tema="spryte"] #vista-projeto .resultado dt { font-size: clamp(52px, 7.4vw, 128px); }
/* (crítica 2) os números do resultado em tinta, como o "8 PRs" e o numeral do processo: no console o violeta é só ação
   e selecionado (a casca pinta o dt com o acento) */
html[data-tema="spryte"] #vista-projeto .resultado dt { color: var(--c-tinta); }
/* (crítica 1) no tablet as duas colunas têm ~353 px: 14,4vw batia no teto de 88 px e "2 páginas" passava da tela em
   810. Ali 7,4vw (~60 px); o 14,4vw só no celular, onde a coluna é uma só */
@media (max-width: 860px) {
  html[data-tema="spryte"] #vista-projeto .resultado dt { font-size: clamp(48px, 7.4vw, 88px); }
}
@media (max-width: 620px) {
  html[data-tema="spryte"] #vista-projeto .resultado dt { font-size: clamp(48px, 14.4vw, 88px); }
}
/* (crítica 1) a paleta do capítulo 04: as faixas na largura da coluna, com o nome dentro, à esquerda, na cor que
   contrasta, e o hex em cinza à direita (o hex é o dos dados, sistema.cores). Antes eram faixas de 285 px com o nome
   do lado e ~280 px vazios. A ordem das cores é a de sistema.cores: Papel, Tinta, Violeta, Linha, Lilás, Cinza */
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li { position: relative; grid-template-columns: minmax(0, 1fr); }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li > * { grid-area: 1 / 1; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta i { height: clamp(48px, 6.6svh, 64px); border-radius: var(--f-raio); }
html[data-tema="spryte"] #vista-projeto .paleta b { font-weight: 500; font-size: 15px; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta b { position: relative; z-index: 1; padding-left: 18px; font-weight: 700; font-size: 14px; letter-spacing: 0; pointer-events: none; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li::after { position: relative; z-index: 1; grid-area: 1 / 1; justify-self: end; padding-right: 18px;
  font: 400 12px/1 var(--t-texto); letter-spacing: .04em; color: color-mix(in srgb, var(--c-tinta) 80%, var(--c-fundo)); pointer-events: none;
  opacity: 1; transition: opacity .2s var(--sy-folha, cubic-bezier(0.32, 0.72, 0, 1)); }
/* (crítica 2) o hex fica fora da pintura da casca (pintaPaleta anima o i e o b): enquanto a faixa daquele li ainda
   tem o transform da pintura escrito pelo GSAP (do estado de partida até o clearProps do fim), o hex espera; quando a
   faixa termina, ele entra em 0,2 s. Sem JS e com reduzir movimento a faixa não tem transform: o hex aparece pronto */
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:has(> i[style*="transform"])::after { opacity: 0; transition: none; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:nth-child(1)::after { content: "#F4F4F0"; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:nth-child(2)::after { content: "#0D0D0D"; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:nth-child(3)::after { content: "#6449FF"; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:nth-child(4)::after { content: "#D8D5CE"; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:nth-child(5)::after { content: "#EFECFF"; }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:nth-child(6)::after { content: "#6B6B6B"; }
/* nas faixas escuras (Tinta, Violeta, Cinza) o nome vai no papel e o hex no branco (5,33:1 no violeta e no cinza); nas
   claras, o hex na tinta a 80% (o cinza do console dava 3,6:1 na Linha) */
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:is(:nth-child(2), :nth-child(3), :nth-child(6)) b { color: var(--c-fundo); }
html[data-tema="spryte"] #vista-projeto .cap--normal .paleta li:is(:nth-child(2), :nth-child(3), :nth-child(6))::after { color: #FFFFFF; }
/* os prints das páginas da Agency: o branco da página deles vira o papel do console (multiply sobre o fundo da
   figura, que é o fundo da página), então o anel e o cartão escuro ficam soltos na página, sem caixa. Recortes a 3x
   (1467 px), nítidos numa tela 2x; a altura não passa de 76% da tela */
html[data-tema="spryte"] #vista-projeto .cap-tela:has(> img[src^="midia/spryte/"]) { background: var(--c-fundo); }
html[data-tema="spryte"] #vista-projeto .cap-tela > img[src^="midia/spryte/"] { max-width: min(100%, calc(76svh * 489 / 512)); margin-inline: auto; mix-blend-mode: multiply; }
/* a sombra do cartão escuro (que veio no print) era cortada reto na borda da imagem: some aos poucos antes dela */
html[data-tema="spryte"] #vista-projeto .cap-tela > img[src$="trial-cartao-3x.webp"] {
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 3.6% 96.4%, transparent), linear-gradient(transparent, #000 4% 92%, transparent);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(90deg, transparent, #000 3.6% 96.4%, transparent), linear-gradient(transparent, #000 4% 92%, transparent);
  mask-composite: intersect;
}
/* a peça viva do capítulo: o painel branco do console, com a linha quente de 1 px por cima da borda */
html[data-tema="spryte"] #vista-projeto .prova-vivo:has(> .peca-spryte) { background: var(--c-superficie); outline: 1px solid var(--c-linha); outline-offset: -1px; }

/* ── As duas peças: a paleta do console e a letra ──────────────────────────────────────── */
.moldura:has(> .peca-spryte) { aspect-ratio: auto; }
.peca-spryte {
  --sy-tinta: #0D0D0D; --sy-papel: #F4F4F0; --sy-branco: #FFFFFF; --sy-afundado: #FAF9F6; --sy-linha: #D8D5CE; --sy-fio: #ECEAE4;
  --sy-cinza: #6B6B6B; --sy-apagado: #C9C5BD; --sy-violeta: #6449FF; --sy-violeta-2: #4E36E0; --sy-lilas: #EFECFF; --sy-lilas-2: #DED6EE;
  --sy-verde: #15803D; --sy-verde-f: #DCFCE7; --sy-ambar: #B45309; --sy-ambar-f: #FEF3C7;
  --sy-folha: cubic-bezier(0.32, 0.72, 0, 1); --sy-foco: 0 0 0 3px rgba(100, 73, 255, .28);
  position: relative; container-type: inline-size; box-sizing: border-box; width: 100%;
  background: var(--sy-papel); color: var(--sy-tinta); text-align: left;
  font: 400 13px/1.5 "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-feature-settings: "ss01", "cv11", "zero";
  letter-spacing: 0; -webkit-font-smoothing: antialiased;
}
.peca-spryte *, .peca-spryte *::before, .peca-spryte *::after { box-sizing: border-box; }
.peca-spryte button { margin: 0; font: inherit; color: inherit; letter-spacing: inherit; -webkit-tap-highlight-color: transparent; }
.peca-spryte button:focus-visible { outline: none; box-shadow: var(--sy-foco); }
.peca-spryte .sy-rot { font-size: 9.5px; font-weight: 700; line-height: 1.2; letter-spacing: .14em; text-transform: uppercase; }
.peca-spryte .sy-exemplo { padding: 2px 6px; border: 1px dashed var(--sy-apagado); border-radius: 2px; color: var(--sy-cinza); font-size: 10.5px; line-height: 1.3; white-space: nowrap; }
.peca-spryte .info { position: relative; width: 24px; height: 24px; margin: 0; color: var(--sy-cinza); }
/* o desenho fica pequeno; a área de toque cresce por fora até 44 px */
.peca-spryte .info::before, .peca-spryte .sy-volta::before { content: ""; position: absolute; inset: -10px; }
.peca-spryte .info:hover, .peca-spryte .info:focus-visible { color: var(--sy-tinta); }
.peca-spryte .sy-rola { display: inline-grid; overflow: hidden; vertical-align: bottom; }
.peca-spryte .sy-rola > span { grid-area: 1 / 1; white-space: nowrap; }
.peca-spryte .sy-falado { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* ── DAILY: a janela ───────────────────────────────────────────────────────────────────── */
/* a janela encosta na moldura do hero: a borda da moldura é a borda da janela (nada de caixa dentro de caixa) */
.peca-spryte.sy-daily { background: var(--sy-branco); }
.peca-spryte .sy-janela { display: grid; background: var(--sy-branco); overflow: hidden; }
/* no palco largo do topo a janela vira o produto em cima de uma mesa: o palco veste o cinza quente das divisórias do
   console (a moldura copia o fundo da peça) e a janela, branca, ganha a borda de 1 px e a única sombra, porque flutua.
   Assim a densidade real do console fica (nada de linha esticada até 1.100 px) e o palco não sobra branco */
.p-midia .peca-spryte.sy-daily { background: var(--sy-fio); }
.p-midia .peca-spryte .sy-janela { border: 1px solid var(--sy-linha); border-radius: 4px;
  box-shadow: 0 1px 2px rgba(13, 13, 13, .05), 0 34px 64px -34px rgba(13, 13, 13, .28); }
@media (max-width: 860px) {
  .p-midia .moldura--natural:has(> .sy-daily) { padding: 20px 12px; }
}
.peca-spryte .sy-topo { display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 8px 10px 0 16px; }
.peca-spryte .sy-topo .sy-rot b { color: var(--sy-violeta-2); font-weight: 700; }
.peca-spryte .sy-topo .sy-rot span { margin-left: 8px; color: var(--sy-cinza); }
.peca-spryte .sy-topo .sy-exemplo { margin-left: auto; }
.peca-spryte .sy-volta { position: relative; display: grid; place-items: center; width: 30px; height: 30px; margin-left: -4px; padding: 0; border: 0; border-radius: 3px; background: none;
  color: var(--sy-cinza); cursor: pointer; visibility: hidden; opacity: 0; transition: opacity .14s var(--sy-folha), visibility 0s .14s, color .14s; }
.peca-spryte .sy-volta svg { width: 15px; height: 15px; }
.peca-spryte .sy-volta:hover { color: var(--sy-tinta); background: var(--sy-afundado); }
.peca-spryte[data-fase="rodando"] .sy-volta, .peca-spryte[data-fase="pronto"] .sy-volta, .peca-spryte[data-fase="enviado"] .sy-volta { visibility: visible; opacity: 1; transition: opacity .24s var(--sy-folha), visibility 0s, color .14s; }

.peca-spryte .sy-cab { display: flex; align-items: center; gap: 12px; padding: 8px 16px 14px; }
.peca-spryte .sy-total { display: flex; align-items: baseline; gap: 10px; min-width: 0; margin: 0; }
.peca-spryte .sy-num { font-size: 30px; font-weight: 700; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.peca-spryte .sy-legenda { min-width: 0; color: var(--sy-cinza); font-size: 12px; line-height: 1.3; }
.peca-spryte .sy-cab .info { flex: none; margin-left: -6px; align-self: center; }
.peca-spryte .sy-data { flex: none; display: grid; justify-items: center; width: 44px; margin-left: auto; border: 1px solid var(--sy-tinta); border-radius: 3px; overflow: hidden; }
.peca-spryte .sy-data small { display: block; width: 100%; padding: 2px 0 1px; text-align: center; font-size: 9.5px; font-weight: 700; letter-spacing: .14em; line-height: 1.3; }
.peca-spryte .sy-data small:first-child { background: var(--sy-tinta); color: var(--sy-papel); }
.peca-spryte .sy-data small:last-child { color: var(--sy-cinza); padding: 0 0 3px; }
.peca-spryte .sy-data b { font-size: 16px; line-height: 1.25; font-weight: 700; }

/* o corpo: as etapas do agente numa coluna, as pessoas do lado */
.peca-spryte .sy-corpo { display: grid; grid-template-columns: 200px minmax(0, 1fr); border-top: 1px solid var(--sy-fio); }
.peca-spryte .sy-etapas { display: grid; grid-template-rows: repeat(6, minmax(0, 1fr)); margin: 0; padding: 10px 12px 10px 16px; list-style: none;
  background: var(--sy-afundado); border-right: 1px solid var(--sy-fio); transition: opacity .16s cubic-bezier(0.4, 0, 1, 1), visibility 0s .16s; }
.peca-spryte .sy-etapa { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; gap: 9px; min-height: 0; opacity: .62;
  transition: opacity .2s var(--sy-folha); }
.peca-spryte .sy-etapa[data-estado] { opacity: 1; }
.peca-spryte .sy-marca { position: relative; display: block; width: 16px; height: 16px; border: 1px solid var(--sy-linha); border-radius: 50%;
  transition: background-color .2s var(--sy-folha), border-color .2s var(--sy-folha); }
.peca-spryte .sy-marca svg { position: absolute; inset: -1px; width: 16px; height: 16px; overflow: visible; }
.peca-spryte .sy-anel { fill: none; stroke: var(--sy-violeta); stroke-width: 1.4; stroke-dasharray: 40.9; stroke-dashoffset: 40.9; transform: rotate(-90deg); transform-origin: 8px 8px; }
.peca-spryte .sy-check { fill: none; stroke: var(--sy-violeta-2); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transform-origin: 8px 8px; }
.peca-spryte .sy-etapa[data-estado="agora"] .sy-marca { border-color: var(--sy-fio); }
.peca-spryte .sy-etapa[data-estado="espera"] .sy-marca { border: 1px dashed var(--sy-violeta); }
.peca-spryte .sy-etapa[data-estado="feita"] .sy-marca { border-color: transparent; background: var(--sy-lilas); }
.peca-spryte .sy-etapa[data-estado="feita"] .sy-check { opacity: 1; }
.peca-spryte .sy-etapa-txt { display: grid; min-width: 0; }
.peca-spryte .sy-etapa-txt b { overflow: hidden; font-size: 12px; font-weight: 500; line-height: 1.3; text-overflow: ellipsis; white-space: nowrap; }
.peca-spryte .sy-etapa-txt small { overflow: hidden; color: var(--sy-cinza); font-size: 10.5px; line-height: 1.35; text-overflow: ellipsis; white-space: nowrap;
  opacity: 0; transition: opacity .2s var(--sy-folha); }
.peca-spryte .sy-etapa[data-estado] small { opacity: 1; }

.peca-spryte .sy-lista { display: grid; grid-template-rows: repeat(5, 46px); margin: 0; padding: 0; list-style: none; }
.peca-spryte .sy-lista li + li { border-top: 1px solid var(--sy-fio); }
.peca-spryte .sy-linha { position: relative; display: block; width: 100%; height: 100%; padding: 0; border: 0; border-radius: 0; background: transparent;
  text-align: left; cursor: pointer; transition: background-color .16s var(--sy-folha); }
.peca-spryte .sy-linha:disabled { cursor: default; }
.peca-spryte .sy-linha:not(:disabled):hover { background: var(--sy-afundado); }
.peca-spryte .sy-linha:focus-visible { box-shadow: inset 0 0 0 2px rgba(100, 73, 255, .5); }
.peca-spryte .sy-esqueleto, .peca-spryte .sy-pessoa { position: absolute; inset: 0; display: grid; grid-template-columns: 26px minmax(0, 1fr) 62px;
  align-items: center; column-gap: 10px; padding: 0 14px 0 16px; }
.peca-spryte .sy-esqueleto { transition: opacity .16s cubic-bezier(0.4, 0, 1, 1); }
.peca-spryte .sy-esqueleto i { display: block; height: 7px; border-radius: 1px; background: var(--sy-fio); }
.peca-spryte .sy-esqueleto i:first-child { width: 26px; height: 26px; border-radius: 50%; }
.peca-spryte .sy-esqueleto i:nth-child(2) { width: 62%; box-shadow: 0 10px 0 0 var(--sy-fio); translate: 0 -5px; }
.peca-spryte .sy-esqueleto i:nth-child(3) { grid-column: 3; width: 100%; height: 16px; }
.peca-spryte .sy-pessoa { opacity: 0; }
.peca-spryte .sy-linha.pousou .sy-esqueleto { opacity: 0; }
.peca-spryte .sy-linha.pousou .sy-pessoa { opacity: 1; }
.peca-spryte .sy-linha.enviada:not(.mandou) .sy-pessoa { opacity: .5; }
.peca-spryte .sy-avatar { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; font-size: 9.5px; font-weight: 700; letter-spacing: .02em; }
.peca-spryte .sy-avatar[data-tom="0"] { background: var(--sy-lilas); color: var(--sy-violeta-2); }
.peca-spryte .sy-avatar[data-tom="1"] { background: var(--sy-fio); color: var(--sy-tinta); }
.peca-spryte .sy-avatar[data-tom="2"] { background: var(--sy-lilas-2); color: #2E1F99; }
.peca-spryte .sy-quem { display: grid; min-width: 0; }
.peca-spryte .sy-quem b { overflow: hidden; font-size: 12px; font-weight: 700; line-height: 1.3; text-overflow: ellipsis; white-space: nowrap; }
.peca-spryte .sy-quem small { overflow: hidden; color: var(--sy-cinza); font-size: 10px; line-height: 1.35; text-overflow: ellipsis; white-space: nowrap; }
.peca-spryte .sy-hora { position: absolute; right: 14px; bottom: 5px; width: 62px; color: var(--sy-cinza); font-size: 9.5px; line-height: 1.2; text-align: center; font-variant-numeric: tabular-nums; }
.peca-spryte .sy-chip { display: inline-grid; justify-self: end; width: 62px; height: 18px; overflow: hidden; border-radius: 2px;
  font-size: 9.5px; font-weight: 700; letter-spacing: .1em; line-height: 18px;
  transition: background-color .2s var(--sy-folha), color .2s var(--sy-folha), translate var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)); }
.peca-spryte .sy-linha.mandou .sy-chip { translate: 0 -6px; }
.peca-spryte .sy-chip > span { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
.peca-spryte .sy-chip svg { width: 9px; height: 9px; flex: none; }
.peca-spryte .sy-chip[data-estado="ready"] { background: var(--sy-lilas); color: var(--sy-violeta-2); }
.peca-spryte .sy-chip[data-estado="held"] { background: var(--sy-ambar-f); color: var(--sy-ambar); }
.peca-spryte .sy-chip[data-estado="sent"] { background: var(--sy-verde-f); color: var(--sy-verde); }

/* o pé: um botão só, que muda de papel */
.peca-spryte .sy-pe { padding: 12px 16px 16px; border-top: 1px solid var(--sy-fio); }
.peca-spryte .sy-acao { position: relative; display: grid; place-items: center; width: 100%; height: 42px; padding: 0 12px; overflow: hidden;
  border: 1px solid var(--sy-violeta); border-radius: 3px; background: var(--sy-violeta); color: #FFFFFF; cursor: pointer;
  font-size: 10.5px; font-weight: 700; letter-spacing: .14em; line-height: 1;
  transition: background-color .22s var(--sy-folha), border-color .22s var(--sy-folha), color .22s var(--sy-folha), scale .12s var(--sy-folha); }
.peca-spryte .sy-acao:hover { background: var(--sy-violeta-2); border-color: var(--sy-violeta-2); }
.peca-spryte .sy-acao:active { scale: .985; transition-duration: .06s; }
.peca-spryte .sy-acao[aria-disabled="true"] { cursor: default; }
.peca-spryte .sy-acao[aria-disabled="true"]:active { scale: 1; }
.peca-spryte .sy-acao > .sy-rola > span { display: inline-flex; align-items: center; gap: 8px; }
.peca-spryte .sy-acao svg { width: 12px; height: 12px; flex: none; }
.peca-spryte .sy-acao[data-papel="vazio"] { border-color: var(--sy-linha); background: var(--sy-fio); color: var(--sy-cinza); }
.peca-spryte .sy-acao[data-papel="auto"] { border-color: var(--sy-linha); background: var(--sy-branco); color: var(--sy-tinta); }
.peca-spryte .sy-acao[data-papel="auto"]:hover { border-color: var(--sy-tinta); background: var(--sy-branco); }
.peca-spryte .sy-acao[data-papel="auto"][aria-pressed="true"] { border-color: var(--sy-violeta); background: var(--sy-lilas); color: var(--sy-violeta-2); }
.peca-spryte .sy-barra { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(255, 255, 255, .7); transform: scaleX(0); transform-origin: 0 50%; }

/* estreito (celular): as etapas ocupam o lugar das pessoas e saem quando elas pousam */
@container (max-width: 459px) {
  .peca-spryte .sy-corpo { grid-template-columns: minmax(0, 1fr); }
  .peca-spryte .sy-etapas, .peca-spryte .sy-lista { grid-area: 1 / 1; }
  .peca-spryte .sy-etapas { z-index: 1; padding: 12px 16px; border-right: 0; background: var(--sy-branco); }
  .peca-spryte .sy-esqueleto { display: none; }
  .peca-spryte.sy-com-lista .sy-etapas { opacity: 0; visibility: hidden; }
  .peca-spryte .sy-esqueleto, .peca-spryte .sy-pessoa { grid-template-columns: 26px minmax(0, 1fr) 58px; column-gap: 8px; padding: 0 12px 0 14px; }
  .peca-spryte .sy-chip { width: 58px; }
  .peca-spryte .sy-hora { right: 12px; width: 58px; }
  .peca-spryte .sy-topo { padding-left: 14px; }
  .peca-spryte .sy-cab { padding-inline: 14px; }
  .peca-spryte .sy-pe { padding: 12px 14px 14px; }
  .peca-spryte .sy-rot, .peca-spryte .pi-troca label { font-size: 10px; }
  .peca-spryte .sy-quem small, .peca-spryte .sy-etapa-txt small { font-size: 11px; }
}
@container (max-width: 315px) {
  .peca-spryte .sy-topo .sy-rot span { display: none; }
  .peca-spryte .sy-legenda { font-size: 11px; }
}

/* ── Prova do (i): o mesmo painel com as frases na tela e com os números na frente ────────── */
/* o painel encosta na moldura da prova (sem papel nem borda em volta); no "depois" as frases fecham com a mola e a célula
   abraça o número, com a barra do funil embaixo dele */
.peca-spryte.sy-info { display: flex; flex-direction: column; height: 100%; background: var(--sy-branco); }
.peca-spryte .pi-janela { display: flex; flex-direction: column; flex: 1; min-height: 0; background: var(--sy-branco); }
.peca-spryte .pi-topo { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px 16px; border-bottom: 1px solid var(--sy-fio); }
.peca-spryte .pi-topo > .sy-rot { flex: 1 0 auto; }
.peca-spryte .pi-topo .sy-rot b { color: var(--sy-tinta); }
.peca-spryte .pi-topo .sy-rot span { margin-left: 8px; color: var(--sy-cinza); }
.peca-spryte .pi-troca { position: relative; display: inline-flex; border: 1px solid var(--sy-tinta); border-radius: 3px; }
.peca-spryte .pi-troca input { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; pointer-events: none; }
.peca-spryte .pi-troca label { display: grid; place-items: center; min-width: 76px; height: 32px; padding: 0 12px; cursor: pointer; color: var(--sy-tinta);
  font-size: 9.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; user-select: none;
  transition: background-color .18s var(--sy-folha), color .18s var(--sy-folha); }
.peca-spryte .pi-troca label + input + label { border-left: 1px solid var(--sy-tinta); }
.peca-spryte .pi-troca label:hover { background: var(--sy-afundado); }
.peca-spryte .pi-troca input:checked + label { background: var(--sy-tinta); color: var(--sy-papel); }
.peca-spryte .pi-troca input:focus-visible + label { box-shadow: var(--sy-foco); position: relative; z-index: 1; }
.peca-spryte .pi-intro { display: grid; grid-template-rows: 1fr; padding: 14px 16px 2px;
  transition: grid-template-rows var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)), padding var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)); }
.peca-spryte .pi-frase { display: block; min-height: 0; overflow: hidden; color: var(--sy-cinza); font-size: 11px; line-height: 1.5; text-wrap: pretty;
  transition: opacity .3s var(--sy-folha) .08s; }
.peca-spryte .pi-frase > span { display: block; padding-top: 6px; }
.peca-spryte .pi-intro .pi-frase { max-width: 60ch; margin: 0; color: var(--sy-tinta); font-size: 12px; }
.peca-spryte .pi-intro .pi-frase > span { padding-top: 0; }
.peca-spryte .pi-numeros { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0; padding: 0 0 4px; }
.peca-spryte .pi-n { display: grid; align-content: start; min-width: 0; padding: 12px 14px 14px 16px; }
.peca-spryte .pi-n + .pi-n { border-left: 1px solid var(--sy-fio); }
.peca-spryte .pi-n dt { display: flex; align-items: center; gap: 2px; min-height: 24px; color: var(--sy-cinza); }
.peca-spryte .pi-n dt .info { margin: 0 0 0 -2px; visibility: hidden; opacity: 0; transform: scale(.4);
  transition: transform .12s cubic-bezier(0.4, 0, 1, 1), opacity .12s cubic-bezier(0.4, 0, 1, 1), visibility 0s .12s; }
.peca-spryte .pi-n dd { display: grid; grid-template-rows: 26px 1fr 0px; margin: 0;
  transition: grid-template-rows var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)) calc(var(--i) * .03s); }
.peca-spryte .pi-n dd b { display: block; width: max-content; font-size: 24px; font-weight: 700; line-height: 1.05; letter-spacing: -.02em; font-variant-numeric: tabular-nums;
  transform-origin: 0 0; transition: transform .34s var(--sy-folha); }
.peca-spryte .pi-n:first-child dd b { color: var(--sy-violeta-2); }
.peca-spryte .pi-barra { align-self: end; display: block; width: var(--w); height: 6px; border-radius: 1px; background: var(--sy-violeta); transform: scaleX(0); transform-origin: 0 50%;
  transition: transform .14s cubic-bezier(0.4, 0, 1, 1); }
.peca-spryte .pi-n:nth-child(2) .pi-barra { background: #8370FF; } .peca-spryte .pi-n:nth-child(3) .pi-barra { background: #A898FF; } .peca-spryte .pi-n:nth-child(4) .pi-barra { background: #B9AEF5; }
/* depois: as frases saem rápido e fecham, os números crescem com mola, a barra do funil corre e cada (i) pousa no rótulo */
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-frase { opacity: 0; transition: opacity .12s cubic-bezier(0.4, 0, 1, 1); }
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-intro { grid-template-rows: 0fr; padding-block: 0; }
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-n dd { grid-template-rows: 44px 0fr 14px; }
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-barra { transform: scaleX(1); transition: transform var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)) calc(.12s + var(--i) * .05s); }
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-n dd b { transform: scale(1.7); transition: transform var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)) calc(.03s + var(--i) * .03s); }
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-n dt .info { visibility: visible; opacity: 1; transform: none;
  transition: transform var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)) calc(.16s + var(--i) * .05s), opacity .2s var(--sy-folha) calc(.16s + var(--i) * .05s), visibility 0s; }
/* a lista: no "antes" a frase de cima come o lugar e a lista corta; no "depois" o lugar que as frases soltam vira gente */
.peca-spryte .pi-gente { display: flex; flex-direction: column; border-top: 1px solid var(--sy-fio); }
.peca-spryte .pi-gente-cab { display: grid; padding: 12px 16px 6px; }
.peca-spryte .pi-gente-cab .sy-rot { color: var(--sy-cinza); }
.peca-spryte .pi-gente-cab .pi-frase { color: var(--sy-tinta); }
.peca-spryte .pi-gente-cab .pi-frase > span { padding: 4px 0 2px; }
.peca-spryte .pi-gente-cab { grid-template-rows: auto 1fr; transition: grid-template-rows var(--mola-t, .5s) var(--mola, cubic-bezier(0.32, 0.72, 0, 1)); }
.peca-spryte .pi-gente ul { margin: 0; padding: 0; list-style: none; }
.peca-spryte .pi-gente li { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; align-items: center; column-gap: 10px; height: 46px; padding: 0 16px; }
.peca-spryte .pi-gente li + li { border-top: 1px solid var(--sy-fio); }
.peca-spryte .pi-gente .sy-chip { width: auto; padding: 0 8px; }
.peca-spryte .sy-chip[data-estado="contacted"] { background: var(--sy-fio); color: var(--sy-tinta); }
.peca-spryte .sy-chip[data-estado="introduced"] { background: var(--sy-lilas); color: var(--sy-violeta-2); }
.peca-spryte .sy-chip[data-estado="connected"] { background: var(--sy-verde-f); color: var(--sy-verde); }
.peca-spryte.sy-info:has(.pi-depois:checked) .pi-gente-cab { grid-template-rows: auto 0fr; }
/* com JS (ligaInfo), só aparecem linhas inteiras: a que não cabe some com um fade e entra quando o lugar abre */
.peca-spryte .pi-gente li { transition: opacity .2s var(--sy-folha), visibility 0s; }
.peca-spryte .pi-gente li.pi-fora { opacity: 0; visibility: hidden; transition: opacity .12s cubic-bezier(0.4, 0, 1, 1), visibility 0s .12s; }
/* a lista enche o que sobra da altura do painel e não empurra nada (em toda largura, desde a casca v4: o painel tem
   altura fixa no capítulo, a do "depois" com as cinco pessoas; no "antes" as frases comem o lugar e a lista mostra
   menos gente). Assim a passagem pro "depois", que a peça faz sozinha uma vez, não mexe na página em volta */
.peca-spryte .pi-gente { flex: 1; min-height: 0; }
.peca-spryte .pi-gente-lista { position: relative; flex: 1; min-height: 0; }
.peca-spryte .pi-gente-lista > ul { position: absolute; inset: 0; overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent); }
.peca-spryte.pi-inteiras .pi-gente-lista > ul { -webkit-mask-image: none; mask-image: none; }
@media (min-width: 861px) {
  .peca-spryte .pi-numeros { padding-bottom: 2px; }
  .peca-spryte .pi-gente-cab { padding: 10px 16px 3px; }
}
html[data-tema="spryte"] #vista-projeto .prova-vivo:has(> .sy-info) { --cap-vivo-altura: 432px; }
/* no celular os números vão em 2 × 2 e as frases do "antes" pedem mais altura (512 px medidos em 390) */
@media (max-width: 600px) {
  html[data-tema="spryte"] #vista-projeto .prova-vivo:has(> .sy-info) { --cap-vivo-altura: 520px; }
  /* (crítica 1) o ANTES/DEPOIS fica com o desenho de 32 px; a área de toque cresce 6 px pra cima e pra baixo (44 px) */
  .peca-spryte .pi-troca label { position: relative; }
  .peca-spryte .pi-troca label::before { content: ""; position: absolute; inset: -7px 0; }
}
@container (max-width: 560px) {
  .peca-spryte .pi-gente li:nth-child(n+4) { display: none; }
  .peca-spryte .pi-numeros { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .peca-spryte .pi-n:nth-child(3) { border-left: 0; }
  .peca-spryte .pi-n:nth-child(n+3) { border-top: 1px solid var(--sy-fio); }
}
@media (prefers-reduced-motion: reduce) {
  .peca-spryte *, .peca-spryte *::before { transition-delay: 0s !important; }
}
`
};
function iniciais(nome) {
  return nome.split(" ").map((p) => p[0]).slice(0, 2).join("");
}
function chipDentro(estado) {
  return `${ICONE[estado]}${ROTULO[estado]}`;
}
function chip(estado) {
  return `<span>${chipDentro(estado)}</span>`;
}
function hoje() {
  const d = /* @__PURE__ */ new Date();
  return {
    dia: String(d.getDate()).padStart(2, "0"),
    semana: d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
    mes: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase()
  };
}
function pecaDaily() {
  const h = hoje();
  const etapas = ETAPAS.map(([rot, det], i) => `<li class="sy-etapa" data-i="${i}">
      <span class="sy-marca" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="sy-anel" cx="8" cy="8" r="6.5"/><path class="sy-check" d="M5.2 8.3l1.9 1.9 3.8-4.2"/></svg></span>
      <span class="sy-etapa-txt"><b>${rot}</b><small>${det}</small></span></li>`).join("");
  const linhas = PESSOAS.map((p, i) => `<li><button class="sy-linha" type="button" data-i="${i}" aria-pressed="${p.estado === "ready"}" disabled>
      <span class="sy-esqueleto" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="sy-pessoa">
        <span class="sy-avatar" data-tom="${p.tom}" aria-hidden="true">${iniciais(p.nome)}</span>
        <span class="sy-quem"><b>${p.nome}</b><small>${p.cargo} · ${p.empresa}</small></span>
        <span class="sy-hora"></span>
        <span class="sy-chip" data-estado="${p.estado}">${chip(p.estado)}</span>
      </span></button></li>`).join("");
  return `<div class="peca-spryte sy-daily" data-fase="inicio" role="group" aria-label="DAILY, exemplo com pessoas e empresas inventadas">
  <div class="sy-janela">
    <div class="sy-topo">
      <span class="sy-rot"><b>Daily</b><span>Day 12</span></span>
      <span class="sy-exemplo">exemplo</span>
      <button class="sy-volta" type="button" aria-label="Recomeçar o exemplo">${ICONE.volta}</button>
    </div>
    <div class="sy-cab">
      <p class="sy-total"><b class="sy-num sy-rola"><span>5</span></b><span class="sy-legenda sy-rola"><span>people today</span></span></p>
      <button class="info" type="button" aria-label="Como funciona o DAILY" aria-describedby="balao" data-info="Your daily connection ritual. One button runs your agent: it reads your plan, searches, picks five people and writes a note to each. Nothing goes out without you: tap a person to switch between READY and HELD, then send the batch with SEND ALL.">${SVG_I}</button>
      <span class="sy-data" aria-hidden="true"><small>${h.semana}</small><b>${h.dia}</b><small>${h.mes}</small></span>
    </div>
    <div class="sy-corpo">
      <ol class="sy-etapas" aria-label="Etapas do agente">${etapas}</ol>
      <ul class="sy-lista" aria-label="Pessoas de hoje">${linhas}</ul>
    </div>
    <div class="sy-pe">
      <button class="sy-acao" type="button" data-papel="roda"><span class="sy-rola"><span>${ICONE.roda}RUN TODAY</span></span><i class="sy-barra" aria-hidden="true"></i></button>
    </div>
  </div>
  <span class="sy-falado" aria-live="polite"></span>
</div>`;
}
function passoAgente(ctx) {
  const g = ctx.gsap;
  const tl = g.timeline();
  const tenta = () => {
    const p = document.querySelector('[data-slot="hero-midia"] .sy-daily');
    if (!p || p.dataset.fase !== "inicio" || p.dataset.adianta) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const r = p.getBoundingClientRect();
    if (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) < r.height * 0.45) return;
    p.dataset.adianta = String(performance.now());
    p.dataset.fase = "rodando";
    const acao = p.querySelector(".sy-acao");
    acao.dataset.papel = "manda";
    acao.setAttribute("aria-disabled", "true");
    acao.querySelector(".sy-rola").innerHTML = '<span data-k="RUNNING">RUNNING</span>';
    const D = 0.38, pre = g.timeline();
    const barra = acao.querySelector(".sy-barra");
    pre.set(barra, { opacity: 1, scaleX: 0 }, 0);
    pre.to(barra, { scaleX: 1, duration: D * 5 + 0.25, ease: "power1.inOut" }, 0);
    [...p.querySelectorAll(".sy-etapa")].slice(0, 3).forEach((li, k) => {
      const anel = li.querySelector(".sy-anel");
      pre.add(() => {
        li.dataset.estado = "agora";
      }, k * D);
      pre.fromTo(anel, { strokeDashoffset: 40.9, opacity: 1 }, { strokeDashoffset: 0, duration: D, ease: "power1.inOut" }, k * D);
      pre.add(() => {
        anel.style.opacity = "0";
        li.dataset.estado = "feita";
      }, k * D + D);
    });
    p._pre = pre;
  };
  for (let k = 0; k <= 5; k++) tl.add(tenta, k * 0.1);
  return tl;
}
function mola(k = 300, c = 34, m = 0.9) {
  const dt = 1 / 240;
  let x = 0, v = 0, t = 0;
  const pts = [0];
  while (t < 2) {
    v += (k * (1 - x) - c * v) / m * dt;
    x += v * dt;
    t += dt;
    pts.push(x);
    if (Math.abs(1 - x) < 5e-4 && Math.abs(v) < 5e-3) break;
  }
  const n = pts.length - 1;
  const ease = (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    const f = p * n, i = Math.floor(f);
    return pts[i] + (pts[i + 1] - pts[i]) * (f - i);
  };
  ease.dur = t;
  return ease;
}
function bezier(x1, y1, x2, y2) {
  const a = (p1, p2) => 1 - 3 * p2 + 3 * p1, b = (p1, p2) => 3 * p2 - 6 * p1, c = (p1) => 3 * p1;
  const em = (t, p1, p2) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
  const d = (t, p1, p2) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const s = d(t, x1, x2);
      if (Math.abs(s) < 1e-6) break;
      t -= (em(t, x1, x2) - x) / s;
    }
    return em(Math.min(1, Math.max(0, t)), y1, y2);
  };
}
const MOLA = mola();
const MOLA_DURA = mola(520, 32, 0.9);
const FOLHA = bezier(0.32, 0.72, 0, 1);
function ligaDaily(raiz, ctx) {
  const p = raiz.querySelector(".sy-daily");
  if (!p) return void 0;
  const g = ctx.gsap;
  const red = !!ctx.reduzido || !g;
  const original = pecaDaily();
  const pre = p._pre;
  if (pre) {
    pre.kill();
    delete p._pre;
  }
  const adianta = +p.dataset.adianta || 0;
  delete p.dataset.adianta;
  const papel = raiz.getAttribute("role"), rotulo = raiz.getAttribute("aria-label");
  raiz.removeAttribute("role");
  raiz.removeAttribute("aria-label");
  const $ = (s) => p.querySelector(s);
  const $$ = (s) => [...p.querySelectorAll(s)];
  const acao = $(".sy-acao"), volta = $(".sy-volta"), falado = $(".sy-falado");
  const etapas = $$(".sy-etapa"), linhas = $$(".sy-linha");
  const num = $(".sy-num"), legenda = $(".sy-legenda");
  const vivos = /* @__PURE__ */ new Set();
  const guarda = (tw) => {
    if (tw) vivos.add(tw);
    return tw;
  };
  let fase = "inicio", estados = PESSOAS.map((x) => x.estado), auto = false;
  let calado = false;
  const fala = (t) => {
    if (calado) return;
    falado.textContent = "";
    requestAnimationFrame(() => {
      falado.textContent = t;
    });
  };
  const prontos = () => estados.filter((e) => e === "ready").length;
  const segurados = () => estados.length - prontos();
  function rola(el, html, dir = 1) {
    const velho = [...el.children].find((s) => !s.dataset.sai);
    if (velho && velho.dataset.k === html) return;
    const novo = document.createElement("span");
    novo.innerHTML = html;
    novo.dataset.k = html;
    if (red) {
      el.replaceChildren(novo);
      return;
    }
    el.append(novo);
    if (velho) {
      velho.dataset.sai = "1";
      guarda(g.to(velho, { yPercent: -80 * dir, opacity: 0, duration: 0.13, ease: "power2.in", onComplete: () => velho.remove() }));
    }
    guarda(g.fromTo(novo, { yPercent: 80 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: MOLA.dur, ease: MOLA, clearProps: "transform,opacity" }));
  }
  function textoAcao() {
    const n = prontos();
    if (fase === "rodando") return "RUNNING";
    if (fase === "pronto") return n ? `${ICONE.manda}SEND ALL ${n}` : "NOTHING TO SEND";
    if (fase === "enviado") return auto ? `${ICONE.ok}RUNS ON ITS OWN, 07:00` : "RUN IT FOR ME EVERY MORNING";
    return `${ICONE.roda}RUN TODAY`;
  }
  function pintaFila() {
    etapas[4].querySelector("small").textContent = `${prontos()} ready, ${segurados()} held`;
  }
  function legendaPronto() {
    const h = segurados();
    return `ready to send${h ? `, ${h} held` : ""}`;
  }
  function legendaEnviado() {
    const n = prontos(), h = segurados();
    return `${n === 1 ? "request went out" : "requests went out"}${h ? `, ${h} held` : ""}`;
  }
  function pintaAcao(dir = 1) {
    const papelAcao = fase === "enviado" ? "auto" : fase === "pronto" && !prontos() ? "vazio" : fase === "inicio" ? "roda" : "manda";
    acao.dataset.papel = papelAcao;
    const bloqueada = fase === "rodando" || fase === "pronto" && !prontos();
    acao.setAttribute("aria-disabled", bloqueada ? "true" : "false");
    if (fase === "enviado") acao.setAttribute("aria-pressed", String(auto));
    else acao.removeAttribute("aria-pressed");
    rola(acao.querySelector(".sy-rola"), textoAcao(), dir);
  }
  const D = 0.38;
  function marcaEtapa(li, estado) {
    li.dataset.estado = estado;
  }
  function checa(li) {
    const ja = li.dataset.estado === "feita";
    marcaEtapa(li, "feita");
    if (red || ja) return;
    guarda(g.fromTo(li.querySelector(".sy-check"), { scale: 0.3 }, { scale: 1, duration: MOLA_DURA.dur, ease: MOLA_DURA, clearProps: "transform" }));
  }
  function pousa(i, quando, tl) {
    const l = linhas[i];
    tl.add(() => {
      l.classList.add("pousou");
      if (red) return;
      guarda(g.fromTo(l.querySelector(".sy-pessoa"), { opacity: 0, y: 14, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: MOLA.dur, ease: MOLA, clearProps: "transform,opacity" }));
    }, quando);
  }
  function abreLista() {
    fase = "pronto";
    p.dataset.fase = fase;
    marcaEtapa(etapas[5], "espera");
    linhas.forEach((l) => {
      l.disabled = false;
    });
    rola(num, String(prontos()));
    rola(legenda, legendaPronto());
    pintaAcao();
    if (!red) guarda(g.to(acao.querySelector(".sy-barra"), { opacity: 0, duration: 0.2, ease: FOLHA }));
    fala(`${prontos()} ready to send, ${segurados()} held. Toque numa pessoa pra trocar.`);
    calado = false;
  }
  function roda(ja = 0) {
    fase = "rodando";
    p.dataset.fase = fase;
    pintaAcao();
    fala("Running");
    if (red) {
      etapas.slice(0, 5).forEach((li) => marcaEtapa(li, "feita"));
      p.classList.add("sy-com-lista");
      linhas.forEach((l) => l.classList.add("pousou"));
      abreLista();
      return;
    }
    const tl = guarda(g.timeline());
    const barra = acao.querySelector(".sy-barra");
    tl.set(barra, { opacity: 1, scaleX: 0 }, 0);
    tl.to(barra, { scaleX: 1, duration: D * 5 + 0.25, ease: "power1.inOut" }, 0);
    for (let k = 0; k < 5; k++) {
      const li = etapas[k], anel = li.querySelector(".sy-anel"), t = k * D;
      tl.add(() => {
        if (li.dataset.estado !== "feita") marcaEtapa(li, "agora");
      }, t);
      tl.fromTo(anel, { strokeDashoffset: 40.9, opacity: 1 }, { strokeDashoffset: 0, duration: D, ease: "power1.inOut" }, t);
      tl.add(() => {
        anel.style.opacity = "0";
        checa(li);
      }, t + D);
    }
    tl.add(() => p.classList.add("sy-com-lista"), 4 * D - 0.05);
    PESSOAS.forEach((_, i) => pousa(i, 4 * D + 0.04 + i * 0.07, tl));
    tl.add(abreLista, 5 * D + 0.12);
    if (ja > 0) tl.seek(Math.min(ja, 5 * D), false);
  }
  function alterna(i) {
    if (fase !== "pronto") return;
    const antes = prontos();
    estados[i] = estados[i] === "ready" ? "held" : "ready";
    const l = linhas[i], c = l.querySelector(".sy-chip");
    l.setAttribute("aria-pressed", String(estados[i] === "ready"));
    c.dataset.estado = estados[i];
    rola(c, chipDentro(estados[i]), estados[i] === "ready" ? -1 : 1);
    const dir = prontos() > antes ? -1 : 1;
    rola(num, String(prontos()), dir);
    rola(legenda, legendaPronto(), dir);
    pintaAcao(dir);
    pintaFila();
    fala(`${PESSOAS[i].nome}: ${ROTULO[estados[i]]}. ${prontos()} ready.`);
  }
  function manda() {
    if (fase !== "pronto" || !prontos()) return;
    fase = "enviado";
    p.dataset.fase = fase;
    linhas.forEach((l) => {
      l.disabled = true;
      l.removeAttribute("aria-pressed");
    });
    const agora = /* @__PURE__ */ new Date();
    const hora = (s) => {
      const d = new Date(agora.getTime() + s * 1e3);
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    };
    const quem = estados.map((e, i) => e === "ready" ? i : -1).filter((i) => i >= 0);
    const ultima = etapas[5], det = ultima.querySelector("small");
    const fim = () => {
      det.textContent = `${quem.length} sent, ${hora(quem.length * 4)}`;
      rola(legenda, legendaEnviado());
      pintaAcao();
      fala(`${quem.length} ${quem.length === 1 ? "request went out" : "requests went out"}.`);
    };
    const muda = (i, k) => {
      const l = linhas[i], c = l.querySelector(".sy-chip");
      l.classList.add("enviada", "mandou");
      c.dataset.estado = "sent";
      rola(c, chipDentro("sent"), -1);
      const hEl = l.querySelector(".sy-hora");
      hEl.textContent = hora(k * 4);
      if (!red) guarda(g.fromTo(hEl, { opacity: 0, x: 6 }, { opacity: 1, x: 0, duration: 0.3, ease: FOLHA, clearProps: "transform,opacity" }));
    };
    linhas.forEach((l, i) => {
      if (estados[i] !== "ready") l.classList.add("enviada");
    });
    if (red) {
      marcaEtapa(ultima, "feita");
      quem.forEach(muda);
      fim();
      return;
    }
    const tl = guarda(g.timeline());
    const anel = ultima.querySelector(".sy-anel");
    tl.add(() => marcaEtapa(ultima, "agora"), 0);
    tl.fromTo(anel, { strokeDashoffset: 40.9, opacity: 1 }, { strokeDashoffset: 0, duration: 0.3 + quem.length * 0.09, ease: "power1.inOut" }, 0);
    quem.forEach((i, k) => tl.add(() => muda(i, k), 0.08 + k * 0.09));
    tl.add(() => {
      anel.style.opacity = "0";
      checa(ultima);
    }, 0.3 + quem.length * 0.09);
    tl.add(fim, 0.42 + quem.length * 0.09);
  }
  function liga() {
    auto = !auto;
    pintaAcao(auto ? -1 : 1);
    fala(auto ? "Runs on its own, 07:00." : "Autopilot off.");
  }
  function recomeca() {
    if (fase === "inicio") return;
    vivos.forEach((t) => t.kill());
    vivos.clear();
    const reset = () => {
      fase = "inicio";
      estados = PESSOAS.map((x) => x.estado);
      auto = false;
      p.dataset.fase = fase;
      p.classList.remove("sy-com-lista");
      etapas.forEach((li, k) => {
        li.removeAttribute("data-estado");
        const a = li.querySelector(".sy-anel");
        a.style.opacity = "";
        a.style.strokeDashoffset = "";
        li.querySelector(".sy-check").style.transform = "";
        li.querySelector("small").textContent = ETAPAS[k][1];
      });
      linhas.forEach((l, i) => {
        l.className = "sy-linha";
        l.disabled = true;
        l.setAttribute("aria-pressed", String(estados[i] === "ready"));
        const c = l.querySelector(".sy-chip");
        c.dataset.estado = estados[i];
        c.innerHTML = chip(estados[i]);
        const hEl = l.querySelector(".sy-hora");
        hEl.textContent = "";
        hEl.style.opacity = "";
        hEl.style.transform = "";
        const pe = l.querySelector(".sy-pessoa");
        pe.style.opacity = "";
        pe.style.transform = "";
      });
      num.innerHTML = "<span>5</span>";
      legenda.innerHTML = "<span>people today</span>";
      const b = acao.querySelector(".sy-barra");
      b.style.opacity = "";
      b.style.transform = "";
      const r = acao.querySelector(".sy-rola");
      r.querySelectorAll("[data-sai]").forEach((x) => x.remove());
      r.querySelectorAll("span").forEach((x) => {
        x.style.opacity = "";
        x.style.transform = "";
      });
      pintaAcao(1);
      acao.focus({ preventScroll: true });
      fala("Exemplo recomeçado.");
    };
    if (red) {
      reset();
      return;
    }
    guarda(g.to(p.querySelectorAll(".sy-linha.pousou .sy-pessoa"), { opacity: 0, y: -6, duration: 0.14, ease: "power2.in", stagger: 0.02, onComplete: reset }));
  }
  const clica = (e) => {
    const linha = e.target.closest(".sy-linha");
    if (linha && !linha.disabled) {
      alterna(+linha.dataset.i);
      return;
    }
    if (e.target.closest(".sy-volta")) {
      recomeca();
      return;
    }
    if (e.target.closest(".sy-acao")) {
      if (acao.getAttribute("aria-disabled") === "true") return;
      if (fase === "inicio") roda();
      else if (fase === "pronto") manda();
      else if (fase === "enviado") liga();
    }
  };
  p.addEventListener("click", clica);
  const seta = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const i = linhas.indexOf(e.target.closest(".sy-linha"));
    if (i < 0) return;
    e.preventDefault();
    const j = Math.min(linhas.length - 1, Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1)));
    linhas[j].focus();
  };
  p.addEventListener("keydown", seta);
  let olho = null;
  if (red) {
    calado = true;
    roda();
    calado = false;
  } else if (adianta) {
    g.killTweensOf(p.querySelectorAll(".sy-anel, .sy-check, .sy-barra"));
    calado = true;
    roda((performance.now() - adianta) / 1e3);
  } else {
    const apresenta = () => {
      if (fase !== "inicio") return;
      calado = true;
      roda();
    };
    if ("IntersectionObserver" in window) {
      olho = new IntersectionObserver((vistos) => {
        if (!vistos.some((v) => v.isIntersecting)) return;
        olho.disconnect();
        olho = null;
        apresenta();
      }, { threshold: 0.45 });
      olho.observe(p);
    } else apresenta();
  }
  return () => {
    if (olho) {
      olho.disconnect();
      olho = null;
    }
    p.removeEventListener("click", clica);
    p.removeEventListener("keydown", seta);
    vivos.forEach((t) => t.kill());
    vivos.clear();
    if (p.isConnected) p.outerHTML = original;
    if (raiz.isConnected) {
      if (papel) raiz.setAttribute("role", papel);
      if (rotulo) raiz.setAttribute("aria-label", rotulo);
    }
  };
}
const NUMEROS = [
  ["Identified", "48", "People the agent found this week who fit your plan."],
  ["Contacted", "21", "People who got a note from your agent, written for them."],
  ["Connected", "9", "People who accepted and are now in your network."],
  ["Introduced", "3", "People your agent introduced you to directly."]
];
const FUNIL = ["100%", "44%", "19%", "6%"];
const GENTE = [
  ["Ines Duarte", "Staff Eng", "Quarrytide", "introduced", 0],
  ["Marcus Hale", "CTO", "Fernhollow", "connected", 1],
  ["Yuki Sato", "Head of Data", "Ochrelane", "connected", 2],
  ["Leah Moreau", "VP Product", "Tallowbyte", "contacted", 1],
  ["Kofi Mensah", "Eng Manager", "Glimmerjack", "contacted", 0]
];
function pecaInfo() {
  const gente = GENTE.map(([nome, cargo, empresa, estado, tom]) => `<li><span class="sy-avatar" data-tom="${tom}" aria-hidden="true">${iniciais(nome)}</span>
        <span class="sy-quem"><b>${nome}</b><small>${cargo} · ${empresa}</small></span>
        <span class="sy-chip" data-estado="${estado}"><span>${estado.toUpperCase()}</span></span></li>`).join("");
  const cel = NUMEROS.map(([rot, n, frase], i) => `<div class="pi-n" style="--i:${i};--w:${FUNIL[i]}">
      <dt><span class="sy-rot">${rot}</span><button class="info" type="button" aria-label="O que é ${rot}" aria-describedby="balao" data-info="${frase}">${SVG_I}</button></dt>
      <dd><b>${n}</b><span class="pi-frase"><span>${frase}</span></span><i class="pi-barra" aria-hidden="true"></i></dd></div>`).join("");
  return `<div class="peca-spryte sy-info">
  <div class="pi-janela">
    <div class="pi-topo">
      <span class="sy-rot"><b>Network</b><span>Week 3</span></span>
      <span class="sy-exemplo">exemplo, dados inventados</span>
      <span class="pi-troca" role="radiogroup" aria-label="Versão do painel">
        <input type="radio" name="spryte-pi" id="spryte-pi-antes" class="pi-antes" checked><label for="spryte-pi-antes">antes</label>
        <input type="radio" name="spryte-pi" id="spryte-pi-depois" class="pi-depois"><label for="spryte-pi-depois">depois</label>
      </span>
    </div>
    <div class="pi-intro"><p class="pi-frase"><span>This is your network this week. Each number below counts the people at one stage, from the first match to the introduction.</span></p></div>
    <dl class="pi-numeros">${cel}</dl>
    <div class="pi-gente">
      <div class="pi-gente-cab"><span class="sy-rot">People · ${GENTE.length}</span><p class="pi-frase"><span>These are the people your agent is working with this week, newest first. The tag says where each one is.</span></p></div>
      <div class="pi-gente-lista"><ul>${gente}</ul></div>
    </div>
  </div>
</div>`;
}
function ligaInfo(raiz, ctx) {
  const papel = raiz.getAttribute("role"), rotulo = raiz.getAttribute("aria-label");
  raiz.removeAttribute("role");
  raiz.removeAttribute("aria-label");
  const peca = raiz.querySelector(".sy-info");
  const caixa = peca?.querySelector(".pi-gente-lista");
  let olho = null;
  if (caixa && "ResizeObserver" in window) {
    const lis = [...caixa.querySelectorAll("li")];
    const conta = () => {
      const fundo = caixa.getBoundingClientRect().bottom;
      for (const li of lis) {
        const r = li.getBoundingClientRect();
        li.classList.toggle("pi-fora", r.height > 0 && r.bottom > fundo + 0.5);
      }
    };
    peca.classList.add("pi-inteiras");
    olho = new ResizeObserver(conta);
    olho.observe(caixa);
    conta();
  }
  const depois = peca?.querySelector(".pi-depois");
  let vista = null, relogio = 0, mexeu = false;
  const tocou = () => {
    mexeu = true;
    clearTimeout(relogio);
  };
  const vira = () => {
    if (!mexeu && depois && raiz.isConnected) depois.checked = true;
  };
  const vigia = () => {
    if (mexeu || !depois || !("IntersectionObserver" in window)) return;
    vista = new IntersectionObserver((v) => {
      if (!v.some((x) => x.isIntersecting && x.intersectionRatio >= 0.5)) return;
      vista.disconnect();
      vista = null;
      relogio = setTimeout(vira, 1100);
    }, { threshold: 0.5 });
    vista.observe(peca);
  };
  if (peca && depois && !ctx?.reduzido) {
    peca.addEventListener("pointerdown", tocou, { once: true });
    peca.addEventListener("keydown", tocou, { once: true });
    if (raiz.closest(".cap-quadro")?.dataset.aberta !== void 0) vigia();
    else raiz.addEventListener("cap:aberta", vigia, { once: true });
  }
  return () => {
    clearTimeout(relogio);
    if (vista) {
      vista.disconnect();
      vista = null;
    }
    raiz.removeEventListener("cap:aberta", vigia);
    peca?.removeEventListener("pointerdown", tocou);
    peca?.removeEventListener("keydown", tocou);
    if (olho) {
      olho.disconnect();
      olho = null;
    }
    if (!raiz.isConnected) return;
    if (papel) raiz.setAttribute("role", papel);
    if (rotulo) raiz.setAttribute("aria-label", rotulo);
  };
}
export {
  stdin_default as default
};
