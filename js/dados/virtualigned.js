var stdin_default = {
  id: "virtualigned",
  nome: "Virtualigned",
  nomeCurto: "Virtualigned",
  frase: "Um site de ortodontia que não parece consultório, no ar em 27 dias.",
  papel: "Design e desenvolvimento",
  ano: "nov/2026",
  amostra: "#22A8E0",
  fatos: [
    { rotulo: "Papel", valor: "Direção de design, motion e construção no Framer" },
    { rotulo: "Período", valor: "03/11 a 30/11/2026" },
    { rotulo: "Time", valor: "Eu e o Claude Code, que escreveu o código sob minha direção" },
    { rotulo: "Pilha", valor: "Framer, React, framer-motion, WebGL, Blender, Stripe, Calendly, Brevo, GA4" }
  ],
  hero: {
    titulo: "Tudo chega torto e se alinha.",
    linha: "Site da Virtualigned, ortodontia virtual para dentistas. Dirigi o design e o motion, que o Claude Code escreveu em código, liguei as integrações e pus no ar em 30/11/2026.",
    midia: {
      tipo: "vivo",
      alt: "Exemplo recriado com os tokens da Virtualigned: a palavra EM LINHA e uma régua de traços começam tortas e entram em linha conforme se arrasta a régua de stage, de 00 a 12.",
      html: () => pecaAlinha(),
      liga: (raiz, ctx) => ligaAlinha(raiz, ctx)
    }
  },
  provas: [
    {
      tipo: "tela",
      titulo: "Quatro objetos 3D que giram com o scroll",
      texto: "Os quatro passos do serviço (scan, plano, tratamento e suporte) viraram objetos modelados por script no Blender. Cada um tem 25 quadros numa folha 5×5, e um componente de código desenha o quadro certo conforme a página rola.",
      fonte: "Scripts do Blender e componente TurnFrames, lidos em 03/12/2026",
      largura: 7,
      altura: 2,
      midia: {
        tipo: "imagem",
        src: "midia/virtualigned/objetos-3d.webp",
        largura: 1600,
        altura: 1202,
        alt: "Os quatro objetos 3D em fundo escuro: scanner intraoral com luz azul, arcada com alvos azuis transparentes, alinhador de vidro sobre os dentes e uma série de alinhadores."
      }
    },
    {
      tipo: "sistema",
      titulo: "Um fio só: virtual vira aligned",
      texto: "O cliente queria cara de empresa de tecnologia de saúde, não de consultório. Fiz do nome a regra do motion: letras do logo, réguas, faixas e palavras chegam fora de linha e entram em linha, como dentes num alinhador.",
      fonte: "Brief do cliente e notas de motion do projeto (10/11/2026), lidos em 03/12/2026",
      largura: 5
    },
    {
      tipo: "numero",
      titulo: "8,3 ms",
      texto: "em 99% dos quadros da página inteira. A seção 3D travava; com a folha cortada em quadros, nenhum quadro dela passou de 50 ms.",
      fonte: "Medição no Preview do Framer em 13/11/2026, tela de 120 Hz, lida em 03/12/2026",
      largura: 5
    },
    {
      tipo: "vivo",
      titulo: "O cartão com recorte no canto",
      texto: "O site não usa sombra: a profundidade vem do contorno. Partindo de uma referência, redesenhei um cartão com um degrau curvo no canto, onde o número assenta.",
      fonte: "Componente CardMotion e notas de motion (10/11/2026), lidos em 03/12/2026",
      alt: "Um cartão de exemplo com o recorte no canto de baixo: o contorno se desenha e fecha no recorte, onde pousa o número; o cartão inclina e o contorno acende de azul perto do ponteiro.",
      largura: 12,
      html: () => pecaCartoes(),
      liga: (raiz, ctx) => ligaCartoes(raiz, ctx)
    },
    {
      tipo: "tela",
      titulo: "Onze páginas e nenhum formulário clínico",
      texto: "Toda página interna abre igual: rótulo entre parênteses, título em duas cores e o texto à direita. Liguei quatro links do Stripe a um guia de envio. Tirei o formulário de casos de propósito: o Framer não assina o contrato que a HIPAA exige, e os casos vão pelo portal da Align.",
      fonte: "Guia de entrega do site (§2 e §4), lido em 03/12/2026",
      largura: 12,
      midia: {
        tipo: "imagem",
        src: "midia/virtualigned/enviar-caso.webp",
        largura: 1440,
        altura: 680,
        alt: "Página Send a case da Virtualigned: rótulo (SEND A CASE), título HOW TO em branco e SEND A CASE. em azul, e os três passos para enviar um caso pelo portal da Align."
      }
    }
  ],
  resultado: [
    { valor: "11", rotulo: "páginas no ar, todas respondendo", fonte: "virtualigned.com, lido em 03/12/2026" },
    { valor: "4", rotulo: "links de pagamento do Stripe, testados nos checkouts ao vivo", fonte: "Guia de entrega do site (§4) e revisão de go-live de 30/11, lidos em 03/12/2026" }
  ],
  processo: [
    { titulo: "O brief", texto: "Base branca e carvão, uma cor de destaque, celular em primeiro lugar e 15 segundos pra dizer quem são." },
    { titulo: "Dezesseis versões da home", texto: "Cada rodada foi ao cliente. Reprovei duas vezes a do hero em WebGL: tinha pouco motion e fugia da referência." },
    { titulo: "Um passe de motion no site inteiro", texto: "Uma ideia por seção, todas no mesmo fio: o que está fora de linha entra em linha." },
    { titulo: "A entrega", texto: "Domínio e DNS no ar em 30/11, projeto transferido pra conta do cliente e um guia de uso pra ele." }
  ],
  links: [
    { rotulo: "virtualigned.com", href: "https://virtualigned.com" }
  ],
  sistema: {
    cores: [
      { nome: "Mist", hex: "#F4F4F1", papel: "fundo das faixas claras" },
      { nome: "Ink", hex: "#1D1D1B", papel: "texto e faixas escuras" },
      { nome: "Azul", hex: "#22A8E0", papel: "botão, o Λ do logo e o título no escuro" },
      { nome: "Azul profundo", hex: "#166E9C", papel: "serifa e link pequeno no claro" },
      { nome: "Contorno", hex: "#A6A6A0", papel: "linhas topográficas e palavras apagadas" },
      { nome: "Cinza", hex: "#5C5D58", papel: "texto secundário" }
    ],
    tipo: {
      familia: "Archivo e Manrope",
      pesos: "800 nos títulos em caixa alta, 400 no corpo",
      obs: "No site, a Bodoni Moda 500 em azul entra como acento dentro do título e a JetBrains Mono faz os rótulos entre parênteses. Aqui ficam só as duas principais."
    },
    forma: {
      raio: "8 px no botão, 6 px no cartão",
      borda: "1 px de contorno em tinta a 30%",
      sombra: "nenhuma",
      degrau: "nenhum; o cartão tem um recorte curvo no canto de baixo",
      obs: "Profundidade vem de contorno, recorte e motion, nunca de sombra."
    },
    gesto: "O que está fora de linha entra em linha, como dentes num alinhador."
  },
  linhas: {
    cor: "Mist #F4F4F1, faixa de tinta #1D1D1B, azul #22A8E0",
    tipo: "Archivo 800 em caixa alta, -0,015em",
    forma: "contorno de 1 px, cantos de 6 e 8 px, sem sombra",
    conteudo: "o fio virtual-aligned, o 3D e as 11 páginas"
  },
  // O gesto do projeto vira um passo da troca: o texto do hero, os frames da fila, os fatos e as provas na tela
  // chegam tortos e entram em linha, com a guia da ferramenta.
  roteiro: (padrao) => [...padrao, { passo: "alinha", em: 0.95, alvos: ".hero-linha, .hero-acoes, .fila .frame, .caso-frase, .fato, .prova" }],
  miniatura: () => `<div class="mini mini-va">
  <div class="mini-nav"><i></i><i></i><i></i></div>
  <span class="mini-titulo">Fora de linha, <em>em linha.</em></span>
  <div class="mini-pe"><span class="mini-botao"></span><svg class="mini-va-cartao" viewBox="0 0 357 260" preserveAspectRatio="none" aria-hidden="true"><path d="${RECORTE}"/></svg></div>
</div>`,
  pecaViva: {
    id: "virtualigned-alinha",
    ideia: "A pessoa arrasta a régua de STAGE (ou usa as setas) e vê a palavra EM LINHA. e os traços da régua, que começam tortos e apagados, entrarem em linha cada um no seu trecho, até assentarem sobre a caneta azul; ao soltar, a régua para no stage inteiro e tudo pousa com mola, e o número do stage fica no recorte da placa. É a cara do projeto porque o site inteiro conta uma história só: o que está fora de linha entra em linha, como dentes num alinhador."
  },
  fontes: [
    { familia: "Archivo", peso: 800, arquivo: "fontes/archivo/archivo-latin-var.woff2" },
    { familia: "Manrope", peso: 400, arquivo: "fontes/manrope/manrope-latin-var.woff2" },
    { familia: "Manrope", peso: 600, arquivo: "fontes/manrope/manrope-latin-var.woff2" }
  ],
  css: `
/* ── Miniatura do frame ──────────────────────────────────────────────────────────────────── */
.mini-va { background-image: url("midia/virtualigned/contornos-escuro.svg"); background-size: cover; background-position: center; }
.mini-va .mini-titulo em { font-style: normal; color: var(--c-destaque); }
.mini-va-cartao { display: block; width: 40%; height: 26px; fill: none; stroke: var(--c-linha); stroke-width: 1; }
.mini-va-cartao path { vector-effect: non-scaling-stroke; }

/* ── Peça viva do hero: a placa com recorte, a palavra e a régua de stage (tudo debaixo de .peca-va) ── */
.moldura:has(> .peca-va) { aspect-ratio: 4 / 3.3; }
@media (max-width: 860px) { .moldura:has(> .peca-va) { aspect-ratio: 4 / 3.7; } }
.peca-va { --ent-w: 168px; --ent-h: 43px; --va-folha: cubic-bezier(0.32, 0.72, 0, 1);
  position: absolute; inset: 0; container-type: inline-size; color: #1D1D1B; font-family: "Manrope", system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent; }
.peca-va *, .peca-va *::before, .peca-va *::after { box-sizing: border-box; }
/* a placa: Mist, cantos de 6 px, e o recorte do cartão no canto de baixo, à direita (máscara de tamanho fixo) */
.peca-va .va-placa { position: absolute; inset: 0; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; overflow: hidden;
  padding: clamp(14px, 4.6cqw, 26px) clamp(16px, 5.4cqw, 30px) calc(var(--ent-h) + clamp(4px, 1.6cqw, 10px));
  border-radius: 6px; background: #F4F4F1;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -6 126 32' preserveAspectRatio='none'%3E%3Cpath d='M0 26C5.5 26 10 23 13 19L24.5 5C27.5 1.5 31 0 36 0H120Q126 0 126 -5V26Z'/%3E%3C/svg%3E") right bottom / var(--ent-w) var(--ent-h) no-repeat, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -6 126 32' preserveAspectRatio='none'%3E%3Cpath d='M0 26C5.5 26 10 23 13 19L24.5 5C27.5 1.5 31 0 36 0H120Q126 0 126 -5V26Z'/%3E%3C/svg%3E") right bottom / var(--ent-w) var(--ent-h) no-repeat, linear-gradient(#000 0 0);
  mask-composite: exclude; }
.peca-va .va-contornos { position: absolute; inset: -14px; background: url("midia/virtualigned/contornos-claro.svg") center / cover no-repeat; opacity: .45; pointer-events: none; }
.peca-va .va-topo { position: relative; display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.peca-va .va-rot { color: #5C5D58; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.peca-va .va-dica { color: #5C5D58; font-size: 12.5px; font-weight: 500; white-space: nowrap; transition: opacity .25s var(--va-folha); }
.peca-va[data-mexeu] .va-dica { opacity: 0; }
.peca-va .va-centro { position: relative; display: grid; place-items: center; min-height: 0; }
.peca-va .va-linha { display: inline-grid; justify-items: stretch; gap: clamp(6px, 1.6cqw, 10px); }
.peca-va .va-palavra { display: flex; justify-content: center; margin: 0; white-space: nowrap;
  font: 800 clamp(36px, 15cqw, 96px)/.9 "Archivo", "Arial Narrow", system-ui, sans-serif; letter-spacing: -.015em; text-transform: uppercase; }
.peca-va .va-l { --s: 0; display: inline-block; transform-origin: 50% 62%; will-change: transform;
  color: color-mix(in oklab, #1D1D1B calc(var(--s) * 100%), #B4B4AE); }
.peca-va .va-esp { width: .24em; }
.peca-va .va-caneta { display: block; height: 3px; border-radius: 2px; background: #22A8E0; transform-origin: 0 50%; transform: scaleX(0); }
/* a régua de stage: os traços são a própria régua; a pega azul é a do botão do site (raio de 8, letra em tinta) */
.peca-va .va-regua { position: relative; height: 54px; margin: 0 -4px; touch-action: pan-y; cursor: grab; outline: none; user-select: none; -webkit-user-select: none; }
.peca-va .va-regua[data-arrasta] { cursor: grabbing; }
.peca-va .va-trilho { position: absolute; left: 21px; right: 21px; top: 0; bottom: 18px; }
.peca-va .va-traco { --s: 0; position: absolute; top: 50%; width: 10px; height: 2px; margin: -1px 0 0 -5px; border-radius: 1px;
  background: color-mix(in oklab, #1D1D1B calc(var(--s) * 100%), #22A8E0); }
.peca-va .va-pega { position: absolute; left: 0; top: 50%; width: 38px; height: 30px; margin: -15px 0 0 -19px; border-radius: 8px; background: #22A8E0;
  display: grid; place-items: center; scale: 1; transition: scale .3s var(--va-folha), box-shadow .2s var(--va-folha); }
.peca-va .va-pega::before { content: ""; width: 9px; height: 11px; border-inline: 1.5px solid #1D1D1B; }
.peca-va .va-regua:hover .va-pega { scale: 1.07; }
.peca-va .va-regua[data-arrasta] .va-pega { scale: .96; transition-duration: .12s; }
.peca-va .va-regua:focus-visible .va-pega { box-shadow: 0 0 0 2px #F4F4F1, 0 0 0 4.5px #166E9C; }
.peca-va .va-pontas { position: absolute; left: 21px; right: 21px; bottom: 0; display: flex; justify-content: space-between;
  color: #5C5D58; font-size: 12px; font-weight: 600; letter-spacing: .06em; font-variant-numeric: tabular-nums; }
.peca-va .va-pontas span:first-child { translate: -50% 0; } .peca-va .va-pontas span:last-child { translate: 50% 0; }
/* o número do stage mora no recorte, fora da placa */
.peca-va .va-stage { position: absolute; right: 0; bottom: 0; width: var(--ent-w); height: var(--ent-h); margin: 0;
  display: flex; align-items: flex-end; justify-content: flex-end; gap: 7px; padding: 0 6px 7px 0; pointer-events: none; }
.peca-va .va-stage span { color: #A6A6A0; font-size: 11.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; line-height: 1.9; }
.peca-va .va-stage b { color: #F4F4F1; font: 800 22px/1 "Archivo", system-ui, sans-serif; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.peca-va .va-stage b + span { margin-left: -5px; color: #A6A6A0; font: 800 22px/1 "Archivo", system-ui, sans-serif; letter-spacing: -.01em; text-transform: none; }
.peca-va .va-falado { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@container (max-width: 420px) {
  .peca-va { --ent-w: 140px; --ent-h: 36px; }
  .peca-va .va-stage b, .peca-va .va-stage b + span { font-size: 19px; }
  .peca-va .va-regua { height: 50px; }
}

/* ── Prova viva: o cartão com recorte (tudo debaixo de .peca-va-cartoes) ─────────────────────── */
@media (min-width: 861px) {
  .prova:has(.peca-va-cartoes) { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); grid-template-rows: auto auto 1fr;
    column-gap: clamp(24px, 4vw, 64px); row-gap: 12px; align-items: start; }
  .prova:has(.peca-va-cartoes) > .prova-vivo { grid-column: 2; grid-row: 1 / -1; align-self: stretch; min-height: 0; }
  .prova:has(.peca-va-cartoes) > :not(.prova-vivo) { grid-column: 1; }
  .prova:has(.peca-va-cartoes) > .fonte { align-self: end; }
}
/* um cartão só, grande: o contorno é o protagonista (a forma do site em escala, recorte e cantos sem esticar) */
.peca-va-cartoes { --vc-folha: cubic-bezier(0.32, 0.72, 0, 1); position: relative; container-type: inline-size; height: 100%; display: grid; place-items: center;
  padding: clamp(40px, 7cqw, 52px) clamp(16px, 5cqw, 44px) clamp(20px, 5cqw, 40px); background: #F4F4F1; color: #1D1D1B; font-family: "Manrope", system-ui, sans-serif; overflow: hidden; }
.peca-va-cartoes *, .peca-va-cartoes *::before { box-sizing: border-box; }
.peca-va-cartoes .vc-fundo { position: absolute; inset: -10px; background: url("midia/virtualigned/contornos-claro.svg") center / cover no-repeat; opacity: .42; pointer-events: none; }
.peca-va-cartoes .vc-exemplo { position: absolute; left: clamp(16px, 5cqw, 44px); top: clamp(14px, 2.6cqw, 20px); color: #5C5D58; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.peca-va-cartoes .vc-cartao { --ent: 1; position: relative; display: flex; flex-direction: column; gap: calc(8px * var(--ent)); width: min(100%, 540px); aspect-ratio: 357 / 260; min-width: 0;
  padding: calc(20px * var(--ent)) calc(22px * var(--ent)) calc(26px * var(--ent) + 12px); transform-origin: 50% 50%; will-change: transform; -webkit-tap-highlight-color: transparent; }
.peca-va-cartoes .vc-contorno { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.peca-va-cartoes .vc-contorno path { fill: none; vector-effect: non-scaling-stroke; }
.peca-va-cartoes .vc-base { stroke: rgba(29, 29, 27, .36); stroke-width: 1.25; }
.peca-va-cartoes .vc-luz { stroke: #22A8E0; stroke-width: 1.75; stroke-linecap: round; opacity: 0; transition: opacity .35s var(--vc-folha); }
.peca-va-cartoes .vc-cartao[data-luz] .vc-luz { opacity: 1; transition-duration: .2s; }
.peca-va-cartoes .vc-lupa { position: relative; width: clamp(18px, 4cqw, 26px); height: clamp(18px, 4cqw, 26px); fill: none; stroke: #1D1D1B; stroke-width: 1.5; stroke-linecap: round; margin-bottom: calc(6px * var(--ent)); }
.peca-va-cartoes .vc-cartao b { position: relative; margin-top: auto; font-size: clamp(18px, 4.4cqw, 30px); font-weight: 600; line-height: 1.12; letter-spacing: -.01em; }
.peca-va-cartoes .vc-cartao span { position: relative; color: #5C5D58; font-size: clamp(14px, 2.4cqw, 18px); line-height: 1.45; max-width: 24ch; text-wrap: pretty; }
.peca-va-cartoes .vc-n { position: absolute; right: calc(14px * var(--ent)); bottom: calc(7.5px * var(--ent)); font-style: normal; color: #1D1D1B;
  font-size: max(12px, calc(10.5px * var(--ent))); font-weight: 700; letter-spacing: .06em; font-variant-numeric: tabular-nums; line-height: 1; }
@media (prefers-reduced-motion: reduce) { .peca-va-cartoes .vc-luz, .peca-va .va-pega, .peca-va .va-dica { transition: none; } }

/* ── A faixa larga do "Send a case": abre como as páginas internas do site (título à esquerda, texto à direita) ── */
/* (as duas colunas só valem acima de 860 px: no celular a prova fica no fluxo normal do motor, print em cima) */
@media (min-width: 861px) {
  [data-slot="caso"][data-de="virtualigned"] .prova:has(img[src*="enviar-caso"]) { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: clamp(24px, 4vw, 64px); row-gap: 12px; align-items: start; }
  [data-slot="caso"][data-de="virtualigned"] .prova:has(img[src*="enviar-caso"]) > .prova-tela { grid-column: 1 / -1; margin-bottom: 10px; }
  [data-slot="caso"][data-de="virtualigned"] .prova:has(img[src*="enviar-caso"]) > h3 { grid-column: 1; grid-row: 2 / span 2; max-width: 20ch; }
  [data-slot="caso"][data-de="virtualigned"] .prova:has(img[src*="enviar-caso"]) > :is(p, .fonte) { grid-column: 2; }
}

/* ── Acabamento: as linhas de contorno no hero, a placa solta sobre elas e os rótulos entre parênteses ── */
html[data-tema="virtualigned"] .hero[data-papel="palco"] { background-image: url("midia/virtualigned/contornos-escuro.svg");
  background-size: cover; background-position: center; }
html[data-tema="virtualigned"] .moldura:has(> .peca-va) { background-color: transparent; border-color: transparent; }
html[data-tema="virtualigned"] .fato dt { text-transform: uppercase; letter-spacing: .06em; font-size: .78rem; }
html[data-tema="virtualigned"] .fato dt::before { content: "("; }
html[data-tema="virtualigned"] .fato dt::after { content: ")"; }
`
};
const RECORTE = "M7 1H350Q356 1 356 7V228Q356 233 350 233H266C261 233 257.5 234.5 254.5 238L243 252C240 256 235.5 259 230 259H7Q1 259 1 253V7Q1 1 7 1Z";
function contorno(w, h, s) {
  const r = 6, x0 = 0.5, y0 = 0.5, W = w - 0.5, H = h - 0.5;
  const rw = 126 * s, rh = 26 * s, k = s;
  const xp = W - rw;
  const yt = H - rh;
  return [
    `M${xp} ${H}`,
    `H${x0 + r}`,
    `Q${x0} ${H} ${x0} ${H - r}`,
    `V${y0 + r}`,
    `Q${x0} ${y0} ${x0 + r} ${y0}`,
    `H${W - r}`,
    `Q${W} ${y0} ${W} ${y0 + r}`,
    `V${yt - r}`,
    `Q${W} ${yt} ${W - r} ${yt}`,
    `H${xp + 36 * k}`,
    `C${xp + 31 * k} ${yt} ${xp + 27.5 * k} ${yt + 1.5 * k} ${xp + 24.5 * k} ${yt + 5 * k}`,
    `L${xp + 13 * k} ${yt + 19 * k}`,
    `C${xp + 10 * k} ${yt + 23 * k} ${xp + 5.5 * k} ${H} ${xp} ${H}`,
    "Z"
  ].join("");
}
const K = 300, C = 34, M = 0.9;
const mola = (v = 0) => ({ v, vel: 0, alvo: v });
function passoMola(m, dt) {
  const n = Math.max(1, Math.ceil(dt / (1 / 240)));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    const a = (K * (m.alvo - m.v) - C * m.vel) / M;
    m.vel += a * h;
    m.v += m.vel * h;
  }
}
const assentou = (m, eps = 8e-4) => Math.abs(m.alvo - m.v) < eps && Math.abs(m.vel) < eps * 4;
function laco(passo) {
  let id = 0, ult = 0;
  const tick = (t) => {
    const dt = Math.min(1 / 30, Math.max(1e-3, (t - ult) / 1e3 || 1 / 60));
    ult = t;
    id = passo(dt) ? requestAnimationFrame(tick) : 0;
  };
  return {
    acorda() {
      if (!id) {
        ult = performance.now();
        id = requestAnimationFrame(tick);
      }
    },
    para() {
      if (id) cancelAnimationFrame(id);
      id = 0;
    }
  };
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
const SIMETRICA = bezier(0.65, 0, 0.35, 1);
const PARTIDA = bezier(0.3, 0.2, 0.25, 1);
const EXPO = bezier(0.19, 1, 0.22, 1);
const liso = (x) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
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
const LETRAS = [
  ["E", -0.03, 0.27, -11, 4.5],
  ["M", 0.03, -0.2, 8, 1.5],
  [" "],
  ["L", -0.04, 0.33, 13, 7.5],
  ["I", 0.02, -0.26, -9, 0],
  ["N", -0.03, 0.13, 6, 6],
  ["H", 0.04, -0.31, -12, 3],
  ["A", -0.02, 0.21, 9, 8.2],
  [".", 0.06, -0.62, 0, 9]
];
const TRACOS = Array.from({ length: 25 }, (_, i) => [(i * 47 % 61 - 30) * 1.1, i * 29 % 11 - 5]);
const N_STAGE = 12;
const pad = (n) => String(n).padStart(2, "0");
const transLetra = ([, x, y, r], s) => `translate(${(x * (1 - s)).toFixed(4)}em, ${(y * (1 - s)).toFixed(4)}em) rotate(${(r * (1 - s)).toFixed(3)}deg)`;
const transTraco = ([r, y], s) => `translateY(${(y * (1 - s)).toFixed(3)}px) rotate(${(r * (1 - s)).toFixed(3)}deg)`;
function pecaAlinha() {
  const letras = LETRAS.map((l) => l[0] === " " ? '<span class="va-esp"></span>' : `<span class="va-l" style="--s:0;transform:${transLetra(l, 0)}">${l[0]}</span>`).join("");
  const tracos = TRACOS.map((t, i) => `<i class="va-traco" style="left:${i / (TRACOS.length - 1) * 100}%;--s:0;transform:${transTraco(t, 0)}"></i>`).join("");
  return `<div class="peca-va" role="group" aria-label="Exemplo: régua de stage que põe a palavra EM LINHA em linha">
  <div class="va-placa">
    <span class="va-contornos" aria-hidden="true"></span>
    <div class="va-topo"><span class="va-rot">(Exemplo)</span><span class="va-dica" aria-hidden="true">Arraste a régua</span></div>
    <div class="va-centro" aria-hidden="true"><span class="va-linha"><p class="va-palavra">${letras}</p><span class="va-caneta"></span></span></div>
    <div class="va-regua" role="slider" tabindex="0" aria-label="Stage do alinhamento" aria-valuemin="0" aria-valuemax="${N_STAGE}" aria-valuenow="0" aria-valuetext="Stage 0 de ${N_STAGE}, tudo fora de linha">
      <span class="va-trilho" aria-hidden="true">${tracos}<span class="va-pega"></span></span>
      <span class="va-pontas" aria-hidden="true"><span>00</span><span>${N_STAGE}</span></span>
    </div>
  </div>
  <p class="va-stage" aria-hidden="true"><span>Stage</span><b>00</b><span>/${N_STAGE}</span></p>
</div>`;
}
function ligaAlinha(raiz, ctx) {
  const p = raiz.querySelector(".peca-va");
  if (!p) return void 0;
  const original = pecaAlinha();
  const devolve = tiraPapel(raiz);
  const red = !!ctx?.reduzido;
  const $ = (s) => p.querySelector(s);
  const letrasEl = [...p.querySelectorAll(".va-l")];
  const letrasDado = LETRAS.filter((l) => l[0] !== " ");
  const tracosEl = [...p.querySelectorAll(".va-traco")];
  const regua = $(".va-regua"), trilho = $(".va-trilho"), pega = $(".va-pega");
  const caneta = $(".va-caneta"), numero = $(".va-stage b"), fundo = $(".va-contornos");
  let alvo = 0, direto = false, largura = trilho.getBoundingClientRect().width || 1;
  const mPega = mola(0);
  const mLetras = letrasDado.map(() => mola(0));
  const mTracos = TRACOS.map(() => mola(0));
  const mCaneta = mola(0);
  const mFx = mola(0), mFy = mola(0);
  let apresentando = null;
  let ultimoAnunciado = -1;
  const alvoLetra = (v, i) => liso((v - letrasDado[i][4]) / 3);
  const alvoTraco = (v, i) => liso((v - i / (TRACOS.length - 1) * 11.2) / 0.8);
  const desenha = () => {
    const v = mPega.v;
    pega.style.transform = `translateX(${(clamp(v, -0.4, N_STAGE + 0.4) / N_STAGE * largura).toFixed(2)}px)`;
    letrasEl.forEach((el, i) => {
      const s = mLetras[i].v;
      el.style.transform = transLetra(letrasDado[i], s);
      el.style.setProperty("--s", clamp(s, 0, 1).toFixed(3));
    });
    tracosEl.forEach((el, i) => {
      const s = mTracos[i].v;
      el.style.transform = transTraco(TRACOS[i], s);
      el.style.setProperty("--s", clamp(s, 0, 1).toFixed(3));
    });
    caneta.style.transform = `scaleX(${clamp(mCaneta.v, 0, 1).toFixed(4)})`;
    fundo.style.transform = `translate(${mFx.v.toFixed(2)}px, ${mFy.v.toFixed(2)}px)`;
    const n = clamp(Math.round(v), 0, N_STAGE);
    if (numero.textContent !== pad(n)) numero.textContent = pad(n);
  };
  const anuncia = () => {
    const n = clamp(Math.round(alvo), 0, N_STAGE);
    if (n === ultimoAnunciado) return;
    ultimoAnunciado = n;
    const emLinha = letrasDado.filter((_, i) => alvoLetra(n, i) > 0.99).length;
    regua.setAttribute("aria-valuenow", String(n));
    regua.setAttribute("aria-valuetext", `Stage ${n} de ${N_STAGE}, ${n === N_STAGE ? "tudo em linha" : n === 0 ? "tudo fora de linha" : `${emLinha} de ${letrasDado.length} letras em linha`}`);
  };
  const passo = (dt) => {
    if (apresentando) {
      const t = (performance.now() - apresentando.t0) / 1e3;
      alvo = PARTIDA(t / 2.3) * N_STAGE;
      if (t >= 2.3) {
        alvo = N_STAGE;
        apresentando = null;
        direto = false;
        anuncia();
      }
    }
    if (direto) {
      mPega.v = alvo;
      mPega.vel = 0;
      mPega.alvo = alvo;
    } else {
      mPega.alvo = alvo;
      passoMola(mPega, dt);
    }
    const v = mPega.v;
    mLetras.forEach((m, i) => {
      m.alvo = alvoLetra(v, i);
      passoMola(m, dt);
    });
    mTracos.forEach((m, i) => {
      m.alvo = alvoTraco(v, i);
      passoMola(m, dt);
    });
    mCaneta.alvo = clamp(v / N_STAGE, 0, 1);
    passoMola(mCaneta, dt);
    passoMola(mFx, dt);
    passoMola(mFy, dt);
    desenha();
    const todas = [mPega, mCaneta, mFx, mFy, ...mLetras, ...mTracos];
    return !!apresentando || direto || !todas.every((m) => assentou(m));
  };
  const motor = laco(passo);
  const poeJa = (v) => {
    alvo = v;
    mPega.v = mPega.alvo = v;
    mPega.vel = 0;
    mLetras.forEach((m, i) => {
      m.v = m.alvo = alvoLetra(v, i);
      m.vel = 0;
    });
    mTracos.forEach((m, i) => {
      m.v = m.alvo = alvoTraco(v, i);
      m.vel = 0;
    });
    mCaneta.v = mCaneta.alvo = v / N_STAGE;
    mCaneta.vel = 0;
    desenha();
    anuncia();
  };
  const vaiPara = (v) => {
    apresentando = null;
    direto = false;
    alvo = clamp(v, 0, N_STAGE);
    if (red) {
      poeJa(alvo);
      return;
    }
    anuncia();
    motor.acorda();
  };
  const stageDe = (x) => {
    const r = trilho.getBoundingClientRect();
    return clamp((x - r.left) / (r.width || 1) * N_STAGE, 0, N_STAGE);
  };
  let dedo = null;
  const mexeu = () => {
    p.dataset.mexeu = "";
  };
  const desce = (e) => {
    if (e.button > 0 || dedo !== null) return;
    mexeu();
    dedo = e.pointerId;
    regua.setPointerCapture?.(e.pointerId);
    regua.dataset.arrasta = "";
    apresentando = null;
    direto = false;
    alvo = stageDe(e.clientX);
    if (red) poeJa(alvo);
    else motor.acorda();
  };
  const move = (e) => {
    if (e.pointerId !== dedo) return;
    alvo = stageDe(e.clientX);
    if (red) {
      poeJa(alvo);
      return;
    }
    if (Math.abs(alvo - mPega.v) < 0.6) direto = true;
    anuncia();
    motor.acorda();
  };
  const sobe = (e) => {
    if (e.pointerId !== dedo) return;
    dedo = null;
    delete regua.dataset.arrasta;
    vaiPara(Math.round(alvo));
  };
  const tecla = (e) => {
    const atual = Math.round(apresentando ? N_STAGE : alvo);
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 }[e.key];
    let v = null;
    if (d) v = atual + d;
    else if (e.key === "Home") v = 0;
    else if (e.key === "End") v = N_STAGE;
    if (v === null) return;
    e.preventDefault();
    mexeu();
    vaiPara(v);
  };
  const placa = $(".va-placa");
  const passa = (e) => {
    if (red || e.pointerType === "touch") return;
    const r = placa.getBoundingClientRect();
    mFx.alvo = (0.5 - (e.clientX - r.left) / r.width) * 12;
    mFy.alvo = (0.5 - (e.clientY - r.top) / r.height) * 12;
    motor.acorda();
  };
  const sai = () => {
    mFx.alvo = 0;
    mFy.alvo = 0;
    if (!red) motor.acorda();
  };
  regua.addEventListener("pointerdown", desce);
  regua.addEventListener("pointermove", move);
  regua.addEventListener("pointerup", sobe);
  regua.addEventListener("pointercancel", sobe);
  regua.addEventListener("keydown", tecla);
  placa.addEventListener("pointermove", passa);
  placa.addEventListener("pointerleave", sai);
  const medida = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
    largura = trilho.getBoundingClientRect().width || 1;
    desenha();
  }) : null;
  medida?.observe(trilho);
  let olho = null;
  if (red) poeJa(N_STAGE);
  else {
    const apresenta = () => {
      if (alvo !== 0 || dedo !== null) return;
      apresentando = { t0: performance.now() };
      direto = true;
      motor.acorda();
    };
    const r = p.getBoundingClientRect();
    const vista = r.height > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= r.height * 0.35;
    if (vista || typeof IntersectionObserver !== "function") apresenta();
    else {
      olho = new IntersectionObserver((vistos) => {
        if (!vistos.some((v) => v.isIntersecting)) return;
        olho.disconnect();
        olho = null;
        apresenta();
      }, { threshold: 0.35 });
      olho.observe(p);
    }
  }
  return () => {
    olho?.disconnect();
    medida?.disconnect();
    motor.para();
    regua.removeEventListener("pointerdown", desce);
    regua.removeEventListener("pointermove", move);
    regua.removeEventListener("pointerup", sobe);
    regua.removeEventListener("pointercancel", sobe);
    regua.removeEventListener("keydown", tecla);
    placa.removeEventListener("pointermove", passa);
    placa.removeEventListener("pointerleave", sai);
    if (p.isConnected) p.outerHTML = original;
    devolve();
  };
}
const CARTAO = ["Seleção de casos", "Casos complexos pedem mais que software."];
const LUPA = '<svg class="vc-lupa" viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5"/><path d="M11.6 11.6L16 16"/></svg>';
function pecaCartoes() {
  const [t, d] = CARTAO;
  return `<div class="peca-va-cartoes" role="group" aria-label="Exemplo: o cartão com recorte no canto">
  <span class="vc-fundo" aria-hidden="true"></span>
  <span class="vc-exemplo">(Exemplo)</span>
  <div class="vc-cartao">
    <svg class="vc-contorno" viewBox="0 0 357 260" preserveAspectRatio="none" aria-hidden="true"><path class="vc-base" d="${RECORTE}"/><path class="vc-luz" d="${RECORTE}"/></svg>
    ${LUPA}<b>${t}</b><span>${d}</span><i class="vc-n" aria-hidden="true">01</i>
  </div>
</div>`;
}
function ligaCartoes(raiz, ctx) {
  const peca = raiz.querySelector(".peca-va-cartoes");
  if (!peca) return void 0;
  const original = pecaCartoes();
  const devolve = tiraPapel(raiz);
  const red = !!ctx?.reduzido;
  const cartoes = [...peca.querySelectorAll(".vc-cartao")].map((el) => ({
    el,
    svg: el.querySelector("svg"),
    base: el.querySelector(".vc-base"),
    luz: el.querySelector(".vc-luz"),
    n: el.querySelector(".vc-n"),
    w: 0,
    h: 0,
    L: 1,
    pts: [],
    rx: mola(0),
    ry: mola(0),
    pos: mola(0),
    dentro: false,
    solta: 0
  }));
  const mede = () => {
    for (const c of cartoes) {
      const r = c.el.getBoundingClientRect();
      const w = c.el.offsetWidth || r.width, h = c.el.offsetHeight || r.height;
      if (!w || !h) continue;
      const s = clamp(w / 357, 0.7, 1.7);
      c.w = w;
      c.h = h;
      c.el.style.setProperty("--ent", s.toFixed(3));
      c.svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      c.svg.setAttribute("preserveAspectRatio", "none");
      const d = contorno(w, h, s);
      c.base.setAttribute("d", d);
      c.luz.setAttribute("d", d);
      c.L = c.base.getTotalLength();
      c.pts = Array.from({ length: 160 }, (_, i) => {
        const l = i / 160 * c.L;
        const q = c.base.getPointAtLength(l);
        return [q.x, q.y, l];
      });
      const seg = c.L * 0.3;
      c.luz.style.strokeDasharray = `${seg} ${c.L - seg}`;
      desenhaUm(c);
    }
  };
  const desenhaUm = (c) => {
    c.el.style.transform = `perspective(900px) rotateX(${c.rx.v.toFixed(3)}deg) rotateY(${c.ry.v.toFixed(3)}deg)`;
    const seg = c.L * 0.3;
    const meio = (c.pos.v % c.L + c.L) % c.L;
    c.luz.style.strokeDashoffset = String(-(meio - seg / 2));
  };
  const passo = (dt) => {
    let vivo = false;
    const agora = performance.now();
    for (const c of cartoes) {
      if (c.solta && agora > c.solta) {
        c.solta = 0;
        larga(c);
      }
      if (c.solta) vivo = true;
      passoMola(c.rx, dt);
      passoMola(c.ry, dt);
      passoMola(c.pos, dt);
      desenhaUm(c);
      if (!assentou(c.rx, 2e-3) || !assentou(c.ry, 2e-3) || !assentou(c.pos, 0.05)) vivo = true;
    }
    return vivo;
  };
  const motor = laco(passo);
  const aponta = (c, e) => {
    const r = c.el.getBoundingClientRect();
    const px = clamp((e.clientX - r.left) / r.width, 0, 1), py = clamp((e.clientY - r.top) / r.height, 0, 1);
    c.ry.alvo = (px - 0.5) * 4;
    c.rx.alvo = (0.5 - py) * 4;
    const x = px * c.w, y = py * c.h;
    let melhor = c.pts[0], dmin = Infinity;
    for (const q of c.pts) {
      const d = (q[0] - x) ** 2 + (q[1] - y) ** 2;
      if (d < dmin) {
        dmin = d;
        melhor = q;
      }
    }
    let alvo = melhor[2];
    if (!c.dentro) {
      c.pos.v = alvo;
      c.pos.vel = 0;
    } else {
      const v = c.pos.v;
      alvo += Math.round((v - alvo) / c.L) * c.L;
    }
    c.pos.alvo = alvo;
    c.dentro = true;
    c.el.dataset.luz = "";
    if (red) {
      c.rx.v = c.rx.alvo = 0;
      c.ry.v = c.ry.alvo = 0;
      c.pos.v = c.pos.alvo;
      desenhaUm(c);
      return;
    }
    motor.acorda();
  };
  const larga = (c) => {
    c.dentro = false;
    delete c.el.dataset.luz;
    c.rx.alvo = 0;
    c.ry.alvo = 0;
    if (red) {
      c.rx.v = 0;
      c.ry.v = 0;
      desenhaUm(c);
      return;
    }
    motor.acorda();
  };
  const ouvintes = [];
  const on = (el, ev, fn) => {
    el.addEventListener(ev, fn);
    ouvintes.push([el, ev, fn]);
  };
  for (const c of cartoes) {
    on(c.el, "pointerenter", (e) => {
      if (e.pointerType !== "touch") aponta(c, e);
    });
    on(c.el, "pointermove", (e) => {
      if (e.pointerType !== "touch" || c.dentro) aponta(c, e);
    });
    on(c.el, "pointerleave", (e) => {
      if (e.pointerType !== "touch") larga(c);
    });
    on(c.el, "pointerdown", (e) => {
      if (e.pointerType === "touch") {
        c.solta = 0;
        aponta(c, e);
      }
    });
    on(c.el, "pointerup", (e) => {
      if (e.pointerType === "touch") {
        c.solta = performance.now() + 700;
        motor.acorda();
      }
    });
    on(c.el, "pointercancel", () => larga(c));
  }
  mede();
  const medida = typeof ResizeObserver === "function" ? new ResizeObserver(() => mede()) : null;
  medida?.observe(peca);
  const g = ctx?.gsap;
  let olho = null, tl = null;
  const arma = () => {
    for (const c of cartoes) {
      c.base.style.strokeDasharray = `${c.L} ${c.L}`;
      c.base.style.strokeDashoffset = String(c.L);
      c.n.style.opacity = "0";
      c.n.style.transform = "translateY(-9px)";
    }
  };
  const desarma = () => {
    for (const c of cartoes) {
      c.base.style.removeProperty("stroke-dasharray");
      c.base.style.removeProperty("stroke-dashoffset");
      c.n.style.removeProperty("opacity");
      c.n.style.removeProperty("transform");
    }
  };
  const desenhaEntrada = () => {
    tl = g.timeline({ onComplete: () => {
      desarma();
      tl = null;
    } });
    const molaNum = (() => {
      const dt = 1 / 240;
      let x = 0, v = 0, t = 0;
      const pts = [0];
      while (t < 2) {
        v += (K * (1 - x) - C * v) / M * dt;
        x += v * dt;
        t += dt;
        pts.push(x);
        if (Math.abs(1 - x) < 5e-4 && Math.abs(v) < 5e-3) break;
      }
      const n = pts.length - 1;
      return (q) => {
        if (q <= 0) return 0;
        if (q >= 1) return 1;
        const f = q * n, i = Math.floor(f);
        return pts[i] + (pts[i + 1] - pts[i]) * (f - i);
      };
    })();
    cartoes.forEach((c, i) => {
      const t0 = i * 0.14;
      tl.to(c.base, { strokeDashoffset: 0, duration: 1.5, ease: SIMETRICA }, t0);
      tl.to(c.n, { opacity: 1, duration: 0.3, ease: bezier(0.32, 0.72, 0, 1) }, t0 + 1.32);
      tl.to(c.n, { y: 0, duration: 0.63, ease: molaNum }, t0 + 1.32);
    });
  };
  if (!red && g) {
    const r = peca.getBoundingClientRect();
    const visto = r.top < innerHeight * 0.85 && r.bottom > innerHeight * 0.15;
    arma();
    if (visto) desenhaEntrada();
    else if (typeof IntersectionObserver === "function") {
      olho = new IntersectionObserver((vs) => {
        if (!vs.some((v) => v.isIntersecting)) return;
        olho.disconnect();
        olho = null;
        desenhaEntrada();
      }, { threshold: 0.4 });
      olho.observe(peca);
    } else desarma();
  }
  return () => {
    olho?.disconnect();
    medida?.disconnect();
    motor.para();
    tl?.kill();
    for (const [el, ev, fn] of ouvintes) el.removeEventListener(ev, fn);
    if (peca.isConnected) peca.outerHTML = original;
    devolve();
  };
}
export {
  stdin_default as default
};
