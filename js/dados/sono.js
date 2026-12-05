var stdin_default = {
  id: "sono",
  nome: "App de sono",
  frase: "Plataforma de onboarding clínico de sono pra uma marca de saúde dos EUA.",
  papel: "Interface e front-end",
  ano: "2025 – 2026",
  amostra: "#3F6675",
  fatos: [
    { rotulo: "Papel", valor: "Interface e front-end" },
    { rotulo: "Período", valor: "Dez/2025 a ago/2026" },
    { rotulo: "Time", valor: "Remoto, com o dono do produto e outros desenvolvedores" },
    { rotulo: "Pilha", valor: "React, TypeScript, Tailwind, Firebase, PWA" }
  ],
  hero: {
    titulo: "A equipe monta, o paciente atravessa.",
    linha: "Construí o motor de fluxos de um app de sono: a equipe clínica muda a jornada sem código, e o paciente segue cada passo no celular.",
    midia: {
      tipo: "vivo",
      alt: "Exemplo recriado do construtor de fluxos e do celular do paciente: à esquerda, os fluxos com o ponto de cor de cada um e os passos do fluxo aberto; à direita, o passo atual no celular, em vidro fosco sobre o gradiente do amanhecer.",
      html: () => pecaFluxo(),
      liga: (raiz, ctx) => ligaFluxo(raiz, ctx)
    }
  },
  // A ordem dos capítulos segue o título do topo ("A equipe monta, o paciente atravessa"): o lado da equipe (a cor do
  // fluxo), o lado do paciente (o vidro), o fluxo que muda de ambiente e, por último, o tamanho do trabalho (108 PRs).
  // Todos no capítulo normal (texto à esquerda, peça à direita): nenhuma peça precisa da largura inteira.
  provas: [
    {
      tipo: "vivo",
      titulo: "Cada fluxo com a sua cor",
      texto: "Na lista de pacientes, toda pílula de fluxo era cinza. Levei pro código o design validado: cada fluxo tem um seletor de cor, que pinta o ponto e a pílula dele. Sem escolha, vale um cinza azulado.",
      fonte: "PR #477, GitHub, lido em 03/12/2026. O ponto colorido aparece onde quer que o fluxo apareça, e a pílula fica tingida como as de status.",
      alt: "Exemplo recriado da lista de pacientes do admin, com pessoas inventadas: a pílula de cada fluxo tingida na cor dele, e o fluxo sem cor escolhida no cinza azulado padrão.",
      html: () => pecaPilulas(),
      liga: (raiz, ctx) => ligaPilulas(raiz, ctx)
    },
    {
      tipo: "vivo",
      titulo: "Vidro fosco no lado do paciente",
      texto: "Os botões do paciente eram vinho. Troquei todos por vidro fosco branco e refiz os ícones no formato dos ícones do iOS. Foram 63 arquivos e mais quatro PRs só de contraste.",
      fonte: "PRs #330, #344, #348, #352 e #353, GitHub, lidos em 03/12/2026. Nesses PRs, o negrito, que era lima, também passou a branco.",
      alt: "Exemplo recriado do passo de escolha do paciente, com um divisor que compara os botões vinho de antes, em cima, com os botões de vidro fosco e os ícones novos de depois, embaixo.",
      html: () => pecaVidro(),
      liga: (raiz, ctx) => ligaVidro(raiz, ctx)
    },
    {
      tipo: "vivo",
      titulo: "Um fluxo que muda de ambiente",
      texto: "Fiz o exportar e importar de um fluxo inteiro em JSON: ele passa de um ambiente pro outro sem ser remontado passo a passo, e as imagens são tratadas no caminho.",
      fonte: "PR #422, GitHub, lido em 03/12/2026",
      alt: "Exemplo recriado de um fluxo exportado em JSON e importado em outro ambiente: o arquivo, os dois ambientes e o que chega junto.",
      html: () => pecaJson(),
      liga: (raiz, ctx) => ligaJson(raiz, ctx)
    },
    {
      tipo: "numero",
      titulo: "108 PRs",
      texto: "mesclados no mesmo produto, de dez/2025 a ago/2026: fluxos, admin, chat com a equipe, documentos, consentimento e login. Sou o segundo em commits no repositório.",
      fonte: "GitHub, lido em 03/12/2026"
    }
  ],
  sistema: {
    cores: [
      { nome: "Petróleo", hex: "#223F51", papel: "bg-dark da marca: fundo escuro e texto sobre o claro" },
      { nome: "Amanhecer", hex: "#3F6675", papel: "começo do gradiente sunrise; a ação no claro" },
      { nome: "Céu", hex: "#7FA9B8", papel: "meio do sunrise" },
      { nome: "Areia", hex: "#D2C6A0", papel: "fim do sunrise; divisória" },
      { nome: "Fluxo", hex: "#6C96A4", papel: "cor padrão de um fluxo: ponto e pílula" },
      { nome: "Vidro", hex: "#FFFFFF", papel: "botão e cartão em branco translúcido, de 12% a 20%" }
    ],
    tipo: {
      familia: "Poppins",
      pesos: "300 no título e no texto, 500 no botão",
      obs: "O código força o peso 300 com !important onde a Poppins aparece. A tela de espera do agendamento usa Plus Jakarta Sans."
    },
    forma: {
      raio: "12 px; cartão 16 px; botão em pílula",
      borda: "1 px branca a 15%",
      sombra: "shadow-lg a 5% de preto",
      degrau: "0",
      obs: "Vidro fosco: branco a 15% com desfoque de 24 px sobre o gradiente. Ícones em squircle de 13 px, com gradiente e sombra interna."
    },
    gesto: "O fluxo como cor: cada jornada tem o seu ponto colorido, e o paciente atravessa os passos em vidro sobre um amanhecer."
  },
  linhas: {
    cor: "petróleo #223F51 e amanhecer #3F6675 sobre areia",
    tipo: "Poppins 300, no título e no texto",
    forma: "vidro: cartão de 16 px, botão em pílula",
    conteudo: "construtor de fluxos, cor por fluxo, vidro fosco"
  },
  miniatura: () => `<div class="mini mini-sono">
  <div class="mini-nav"><i></i><i></i><i></i></div>
  <span class="mini-titulo">Sleep, step 2</span>
  <div class="mini-pe"><span class="mini-botao"></span><span class="mini-sono-fluxos" aria-hidden="true"><b class="f1"></b><b class="f2"></b><b class="f3"></b></span></div>
</div>`,
  pecaViva: {
    id: "sono-fluxo",
    ideia: "O visitante escolhe um fluxo, toca num passo, muda a ordem ou troca a cor no admin recriado, e o celular do paciente ao lado responde na hora: o passo entra em vidro fosco sobre o amanhecer, e a cor do fluxo chega ao ponto, aos ícones e à barra de progresso. É a cara do projeto porque mostra os dois lados que eu construí ao mesmo tempo, a equipe que monta sem código e o paciente que só vê o passo dele, ligados pela cor do fluxo."
  },
  fontes: [
    { familia: "Poppins", peso: 300, arquivo: "fontes/poppins/poppins-300-latin.woff2" },
    { familia: "Poppins", peso: 500, arquivo: "fontes/poppins/poppins-500-latin.woff2" }
  ],
  css: `
/* Miniatura: o amanhecer do produto, com três pontos de fluxo. */
.mini-sono { background-image: linear-gradient(160deg, rgba(110,150,164,.6) 10%, rgba(191,173,140,.6) 51%, rgba(210,207,170,.6) 92%),
  linear-gradient(135deg, #3f6675, #5e8897, #7fa9b8, #bfac8c, #d2c6a0, #ffffff); color: #FFFFFF; }
.mini-sono .mini-nav i { background: #FFFFFF; }
.mini-sono .mini-botao { border-radius: 999px; background: #FFFFFF; box-shadow: none; }
.mini-sono-fluxos { display: flex; gap: 4px; align-items: center; justify-content: flex-end; width: 44%; }
.mini-sono-fluxos b { display: block; width: 9px; height: 9px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.7); }
.mini-sono-fluxos .f1 { background: #6C96A4; } .mini-sono-fluxos .f2 { background: #2563EB; } .mini-sono-fluxos .f3 { background: #D97706; }

/* Acabamento. Botão em pílula, como no app. O ponto do fluxo fica só dentro das peças, onde ele quer dizer um fluxo
   (no rótulo de cada frame era a mesma cor em tudo, enfeite). O tema traz a Poppins em 300 e 500: o negrito da página
   (600 e 700 na base) desce pra 500, senão o navegador inventa um negrito falso. */
html[data-tema="sono"] .botao { border-radius: var(--f-raio-p); font-weight: 500; }
/* a amostra de botão da ficha (coluna Forma) também é pílula, como a nota dela diz */
html[data-tema="sono"] .ficha-formas i:first-child { border-radius: var(--f-raio-p); }
html[data-tema="sono"] :is(b, strong, .pular, .sobre-fatos h3, .sobre-miudos h3, .ficha h3, .insp-nome) { font-weight: 500; }

/* ── Capítulos (casca v4): o texto direto na areia; só a peça tem superfície ─────────────────────────
   O numeral no azul do amanhecer (o título fica no petróleo, e os dois se separam); a régua no amanhecer, que escurece
   pro petróleo quando alinha. A mídia tem o raio do cartão de vidro (16 px). As peças do admin ficam no petróleo, como
   o admin do palco lá em cima; a do paciente traz o próprio amanhecer. O texto do capítulo fica num petróleo claro
   (#2E5262, 6,4:1 na areia; era o amanhecer, 4,8:1, apagado com a Poppins 300): o título continua mais escuro e
   maior, o numeral e a régua no amanhecer. */
html[data-tema="sono"] #vista-projeto {
  --cap-corpo-cor: #2E5262;
  --cap-numeral-cor: #3F6675;
  --cap-regua-cor: rgba(63, 102, 117, .6);
  --cap-regua-tinta: #3F6675;
  --cap-regua-destaque: #223F51;
  --cap-midia-superficie: #F7F6F0;
  --cap-numero-cor: #3F6675;
}

/* ── Peça do hero: o admin e o celular ─────────────────────────────────────────────────────────── */
.moldura:has(> .peca-sono) { aspect-ratio: auto; }
.peca-sono { container-type: inline-size; position: relative; box-sizing: border-box; width: 100%;
  font: 300 12px/1.4 "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #111827; letter-spacing: 0;
  -webkit-font-smoothing: antialiased; --pf-fade: cubic-bezier(0.32, 0.72, 0, 1); }
.peca-sono *, .peca-sono *::before, .peca-sono *::after { box-sizing: border-box; }
.peca-sono button { margin: 0; font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
.peca-sono p, .peca-sono ul, .peca-sono ol { margin: 0; padding: 0; list-style: none; }
.peca-sono :focus-visible { outline: 2px solid #0D99FF; outline-offset: 2px; border-radius: 6px; }
.peca-sono svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }

.pf { --pf-cor: #6C96A4; }
.pf .pf-palco { --pf-w: clamp(176px, 35cqi, 214px); display: grid; grid-template-columns: minmax(0, 1fr) var(--pf-w); align-items: center; justify-content: center;
  gap: clamp(14px, 3.6cqi, 26px); max-width: 700px; margin-inline: auto; padding: clamp(16px, 3.6cqi, 24px); }

/* o admin: shadcn em Poppins 300, como o produto */
.pf .pf-admin { min-width: 0; max-width: 440px; justify-self: end; width: 100%; overflow: hidden; background: #FFFFFF; border: 1px solid #E5E7EB;
  border-radius: 10px; box-shadow: 0 14px 28px -10px rgba(5, 18, 28, .45), 0 4px 8px -4px rgba(5, 18, 28, .25); }
.pf .pf-barra { display: flex; align-items: center; gap: 8px; padding: 10px 12px 9px; border-bottom: 1px solid #E5E7EB; }
.pf .pf-barra b { font-weight: 500; font-size: 12.5px; color: #111827; }
.pf .pf-exemplo { margin-left: auto; padding: 1px 8px; border-radius: 999px; background: #F3F4F6; color: #4B5563; font-size: 11px; font-weight: 500; }
.pf .pf-fluxos { display: grid; gap: 2px; padding: 6px; border-bottom: 1px solid #E5E7EB; }
.pf .pf-fluxo { display: flex; align-items: center; gap: 9px; width: 100%; min-height: 30px; padding: 5px 8px; border: 0; border-radius: 6px;
  background: transparent; text-align: left; cursor: pointer; transition: background-color .2s var(--pf-fade); }
.pf .pf-fluxo:hover { background: #F9FAFB; }
.pf .pf-fluxo[aria-checked="true"] { background: #F3F4F6; }
.pf .pf-fluxo span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; color: #111827; }
.pf .pf-fluxo[aria-checked="true"] span { font-weight: 500; }
.pf .pf-fluxo small { color: #4B5563; font-size: 11px; white-space: nowrap; }
.pf .pf-ponto { flex: none; width: 9px; height: 9px; border-radius: 50%; background-color: var(--c);
  box-shadow: 0 0 0 2.5px color-mix(in oklab, var(--c), transparent 78%); transition: background-color .45s var(--pf-fade), box-shadow .45s var(--pf-fade); }

.pf .pf-passos { position: relative; display: grid; gap: 3px; padding: 6px; }
.pf .pf-passo { position: relative; display: grid; grid-template-columns: 16px minmax(0, 1fr) auto; align-items: center; border-radius: 8px; background: #FFFFFF; }
.pf .pf-passo.pf-arrasta { z-index: 3; box-shadow: 0 12px 22px -8px rgba(17, 24, 39, .32), 0 0 0 1px #E5E7EB; }
.pf .pf-alca { position: relative; align-self: stretch; cursor: grab; touch-action: none; border-radius: 6px 0 0 6px; }
.pf .pf-alca::before { content: ""; position: absolute; left: 4px; top: 50%; width: 7px; height: 12px; translate: 0 -50%;
  background: radial-gradient(circle, #9CA3AF 1px, transparent 1.4px) 0 0 / 3.5px 4px; }
.pf .pf-arrasta .pf-alca { cursor: grabbing; }
.pf .pf-sel { display: flex; align-items: center; gap: 9px; min-width: 0; width: 100%; min-height: 36px; padding: 4px 6px 4px 2px; border: 0;
  border-radius: 6px; background: transparent; text-align: left; cursor: pointer; }
.pf .pf-passo:not([data-ativo]) .pf-sel:hover { background: #F9FAFB; }
.pf .pf-nome { display: grid; min-width: 0; line-height: 1.25; }
.pf .pf-nome b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 300; font-size: 12px; color: #111827; }
.pf .pf-nome small { font-size: 11px; color: #4B5563; }
.pf .pf-ico { flex: none; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 6.5px; color: #FFFFFF;
  background-color: var(--pf-cor); background-image: linear-gradient(145deg, rgba(255,255,255,.14), rgba(0,0,0,.28));
  box-shadow: inset 0 1px 1px rgba(255,255,255,.3), inset 0 -1px 2px rgba(0,0,0,.15); transition: background-color .45s var(--pf-fade); }
.pf .pf-ico svg { width: 13px; height: 13px; }
.pf .pf-mover { display: flex; gap: 3px; padding-right: 5px; visibility: hidden; }
.pf .pf-passo[data-ativo] .pf-mover { visibility: visible; }
.pf .pf-mover button { display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 1px solid #E5E7EB; border-radius: 6px;
  background: #FFFFFF; color: #374151; cursor: pointer; transition: background-color .15s, opacity .2s; }
.pf .pf-mover button:hover:not(:disabled) { background: #F3F4F6; }
.pf .pf-mover button:disabled { opacity: .35; cursor: default; }
.pf .pf-mover svg { width: 12px; height: 12px; stroke-width: 2.1; }
.pf .pf-anel { position: absolute; inset: 0; border: 1.5px solid #7C3AED; border-radius: 8px; box-shadow: 0 0 0 3px rgba(124, 58, 237, .14); pointer-events: none; }
.pf .pf-cores { display: flex; align-items: center; gap: 7px; padding: 9px 12px 11px; border-top: 1px solid #E5E7EB; }
.pf .pf-cores > span { margin-right: auto; color: #4B5563; font-size: 11px; }
.pf .pf-cor { width: 20px; height: 20px; padding: 0; border: 2px solid #FFFFFF; border-radius: 50%; background: var(--c); cursor: pointer;
  box-shadow: 0 0 0 1px rgba(17, 24, 39, .16); transition: box-shadow .3s var(--pf-fade), scale .3s var(--pf-fade); }
.pf .pf-cor:hover { scale: 1.08; }
.pf .pf-cor[aria-checked="true"] { box-shadow: 0 0 0 2px var(--c); }

/* o celular: o gradiente sunrise medido, e todo texto em vidro branco */
.pf .pf-tel { position: relative; width: var(--pf-w); aspect-ratio: 9 / 18.4; padding: 5px; border-radius: 31px; background: #0D1A22;
  box-shadow: 0 0 0 1px rgba(255,255,255,.2), 0 26px 44px -14px rgba(3, 12, 18, .6); }
.pf .pf-tela { position: relative; height: 100%; overflow: hidden; border-radius: 26px; isolation: isolate; color: #223F51;
  background-image: linear-gradient(160deg, rgba(110,150,164,.6) 10%, rgba(191,173,140,.6) 51%, rgba(210,207,170,.6) 92%),
    linear-gradient(135deg, #3f6675, #5e8897, #7fa9b8, #bfac8c, #d2c6a0, #ffffff); }
.pf .pf-ilha { position: absolute; top: 7px; left: 50%; width: 32%; height: 15px; translate: -50% 0; border-radius: 999px; background: #0D1A22; }
.pf .pf-topo { position: absolute; top: 31px; left: 8px; right: 8px; display: flex; align-items: center; gap: 6px; padding: 3px 10px 3px 3px;
  border-radius: 999px; background: rgba(255,255,255,.72); border: 1px solid rgba(255,255,255,.6);
  -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); }
.pf .pf-volta { display: grid; place-items: center; flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%;
  background: transparent; color: #223F51; cursor: pointer; transition: opacity .2s, background-color .15s; }
.pf .pf-volta:hover { background: rgba(34,63,81,.08); }
.pf .pf-volta[aria-disabled="true"] { opacity: .35; cursor: default; }
.pf .pf-volta svg { width: 14px; height: 14px; stroke-width: 2.2; }
.pf .pf-prog { flex: 1; display: flex; gap: 4px; pointer-events: none; }   /* só mostra: o toque perto do voltar cai no voltar */
.pf .pf-prog i { position: relative; flex: 1; height: 4px; overflow: hidden; border-radius: 999px; background: rgba(34,63,81,.14); }
.pf .pf-prog i::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background-color: var(--pf-cor); transform-origin: 0 50%;
  transform: scaleX(0); transition: transform var(--mola-t, .6s) var(--mola, ease), background-color .45s var(--pf-fade); }
.pf .pf-prog i.feito::after { transform: scaleX(1); }
.pf .pf-cena { position: absolute; top: 72px; left: 14px; }
.pf .pf-grande { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 13px; color: #FFFFFF;
  background-color: var(--pf-cor); background-image: linear-gradient(145deg, rgba(255,255,255,.16), rgba(0,0,0,.3));
  box-shadow: inset 0 1px 1px rgba(255,255,255,.3), inset 0 -1px 2px rgba(0,0,0,.15), 0 8px 18px -4px rgba(10, 26, 36, .35);
  transition: background-color .45s var(--pf-fade); }
.pf .pf-grande svg { width: 22px; height: 22px; stroke-width: 1.8; }
.pf .pf-folha { position: absolute; left: 6px; right: 6px; bottom: 6px; top: 132px; overflow: hidden; border-radius: 21px;
  background: rgba(255,255,255,.72); border: 1px solid rgba(255,255,255,.65); -webkit-backdrop-filter: blur(24px) saturate(1.1); backdrop-filter: blur(24px) saturate(1.1);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,.05), 0 4px 6px -4px rgba(0,0,0,.05); }
.pf .pf-conteudo { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 6px; padding: 13px 11px 11px; }
.pf .pf-num { color: #3F6675; font-size: 11px; font-weight: 500; }
.pf .pf-num b { font-weight: 500; }
.pf .pf-tit { color: #223F51; font-size: 14px; line-height: 1.25; text-wrap: balance; }
.pf .pf-txt { color: #223F51; font-size: 11px; line-height: 1.45; }
.pf .pf-ops { display: grid; gap: 5px; margin-top: 2px; }
.pf .pf-ops li { display: flex; align-items: center; gap: 8px; min-height: 30px; padding: 4px 8px 4px 5px; border-radius: 12px; color: #223F51; font-size: 11px;
  background: rgba(255,255,255,.62); border: 1px solid rgba(255,255,255,.9); box-shadow: 0 1px 2px rgba(15, 30, 40, .05); transition: border-color .45s var(--pf-fade); }
.pf .pf-ops li.on { border-color: color-mix(in oklab, var(--pf-cor), #FFFFFF 25%); }
.pf .pf-ops .pf-ico { width: 20px; height: 20px; border-radius: 6px; }
.pf .pf-ops .pf-ico svg { width: 12px; height: 12px; }
.pf .pf-video { display: flex; align-items: center; gap: 9px; margin-top: 4px; padding: 6px 10px 6px 6px; border-radius: 12px; color: #223F51; font-size: 11px; line-height: 1.25;
  background: rgba(255,255,255,.62); border: 1px solid rgba(255,255,255,.9); }
.pf .pf-video .pf-ico { width: 30px; height: 30px; border-radius: 9px; }
.pf .pf-video .pf-ico svg { width: 12px; height: 12px; stroke: none; }
.pf .pf-video span:last-child { display: grid; min-width: 0; text-wrap: balance; }
.pf .pf-video small { color: #3F6675; font-size: 11px; font-weight: 500; }
.pf .pf-slots { display: grid; gap: 5px; margin-top: 2px; }
.pf .pf-slots span { padding: 7px 10px; border-radius: 12px; color: #223F51; font-size: 11px; text-align: center; white-space: nowrap;
  background: rgba(255,255,255,.62); border: 1px solid rgba(255,255,255,.9); transition: border-color .45s var(--pf-fade), box-shadow .45s var(--pf-fade); }
.pf .pf-slots span.on { background: #FFFFFF; border-color: var(--pf-cor); box-shadow: 0 0 0 1px var(--pf-cor); }
.pf .pf-checks { display: grid; gap: 7px; margin-top: 4px; }
.pf .pf-checks li { display: flex; align-items: center; gap: 8px; color: #223F51; font-size: 11px; }
.pf .pf-chk { display: grid; place-items: center; flex: none; width: 17px; height: 17px; border-radius: 50%; color: #FFFFFF;
  background-color: var(--pf-cor); transition: background-color .45s var(--pf-fade); }
.pf .pf-chk svg { width: 10px; height: 10px; stroke-width: 2.6; }
.pf .pf-checks li:not(.ok) .pf-chk { background: transparent; border: 1.5px dashed #3F6675; }
.pf .pf-segue { margin-top: auto; height: 34px; flex: none; border: 1px solid rgba(34,63,81,.12); border-radius: 999px; background: rgba(255,255,255,.94);
  color: #223F51; font-size: 12px; font-weight: 500; cursor: pointer; box-shadow: 0 10px 15px -3px rgba(0,0,0,.05), 0 4px 6px -4px rgba(0,0,0,.05);
  transition: scale .14s var(--pf-fade), background-color .15s; }
.pf .pf-segue:hover { background: #FFFFFF; }
.pf .pf-segue:active, .pf .pf-segue.pf-aperta { scale: .96; transition-duration: .06s; }
.pf .pf-fim { margin-top: auto; color: #3F6675; font-size: 11px; font-weight: 500; text-align: center; padding-bottom: 6px; }

/* celular e toque: um em cima do outro, alvos de 32 px ou mais */
@container (max-width: 519px) {
  .pf .pf-palco { --pf-w: min(212px, 64cqi); grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 16px; padding: 14px 12px 18px; }
  .pf .pf-admin { max-width: none; justify-self: stretch; }
  .pf .pf-fluxos { display: flex; gap: 5px; padding: 8px; overflow-x: auto; scrollbar-width: none; }
  .pf .pf-fluxo { flex: none; width: auto; min-height: 34px; gap: 6px; padding: 5px 10px 5px 8px; border: 1px solid #E5E7EB; border-radius: 999px; }
  .pf .pf-fluxo span { font-size: 11.5px; }
  .pf .pf-fluxo small { display: none; }
  .pf .pf-sel { min-height: 42px; }
  .pf .pf-passo { grid-template-columns: 22px minmax(0, 1fr) auto; }
  .pf .pf-alca::before { left: 7px; }
  .pf .pf-mover button { width: 34px; height: 34px; }
  .pf .pf-cores { gap: 9px; padding: 10px 12px 12px; }
  .pf .pf-cor { width: 30px; height: 30px; }
  .pf .pf-tel { aspect-ratio: 9 / 15.6; }
  .pf .pf-volta { width: 30px; height: 30px; }
}
/* palco largo (a moldura de altura fixa da casca, acima de 860 px): admin mais largo, celular maior, e a peça inteira
   ampliada até encher uns 80% da moldura. A conta da escala sai do próprio tamanho da moldura (tan(atan2(a, b)) = a/b,
   sem JS): a peça mede (560 + vão + 228) × 467 aqui; a escala vai de 0,75 (janela muito baixa) a 1,4. O vão abre
   com a largura (40 a 96 px), pra peça encher a largura sem estourar a altura. Navegador sem a conta fica em 1. */
@media (min-width: 861px) {
  .p-midia .moldura:has(> .peca-sono.pf) { container: sono-palco / size; --peca-largura: 100%; }
}
@container sono-palco (min-width: 828px) {
  .pf .pf-palco { --pf-w: 228px; --pf-vao: clamp(40px, calc((100cqi - 880px) * .16 + 40px), 96px);
    grid-template-columns: 560px var(--pf-w); gap: var(--pf-vao); width: fit-content; max-width: none; padding: 0;
    scale: clamp(.75, min(tan(atan2(100cqi, calc(788px + var(--pf-vao)))), tan(atan2(96cqh, 467px))), 1.4); }
  .pf .pf-admin { max-width: none; }
}
/* toque: 44 px de alvo sem mudar o desenho (a área cresce por um ::after transparente) */
@media (pointer: coarse) {
  .pf .pf-fluxo, .pf .pf-cor, .pf .pf-mover button, .pf .pf-volta { position: relative; }
  .pf .pf-fluxo::after, .pf .pf-cor::after, .pf .pf-mover button::after, .pf .pf-volta::after { content: ""; position: absolute; border-radius: 999px; }
  .pf .pf-fluxo::after { inset: calc(50% - 22px) 0; }
  .pf .pf-cor::after, .pf .pf-mover button::after, .pf .pf-volta::after { inset: calc(50% - 22px); }
  .pf .pf-mover { gap: 8px; }
  .pf .pf-cores { gap: 14px; }
}
.pf.pf-reduz *, .pf.pf-reduz *::before, .pf.pf-reduz *::after { transition: none !important; }

/* ── Prova: antes e depois do vidro fosco (PR #330) ─────────────────────────────────────────────── */
/* O divisor é horizontal: em cima dele, os botões de antes; embaixo, os de depois. Assim ele para no vão entre dois
   botões e nunca corta um rótulo. O cabeçalho do passo fica fora da comparação (é o mesmo nos dois). */
@property --pv-y { syntax: "<percentage>"; inherits: true; initial-value: 50%; }
.prova-vivo:has(> .peca-sono-vidro) { min-height: 384px; }
.peca-sono-vidro { position: absolute; inset: 0; overflow: hidden; display: grid; place-items: center; padding: 16px 14px 12px;
  touch-action: pan-y; user-select: none; -webkit-user-select: none; --pv-y: 50%; --pv-trilho: 44px; --pv-vao: 12px;
  background-image: linear-gradient(160deg, rgba(110,150,164,.6) 10%, rgba(191,173,140,.6) 51%, rgba(210,207,170,.6) 92%),
    linear-gradient(135deg, #3f6675, #5e8897, #7fa9b8, #bfac8c, #d2c6a0, #ffffff); }
.peca-sono-vidro.pv-anima { transition: --pv-y .9s var(--mola, cubic-bezier(0.32, 0.72, 0, 1)); }
.peca-sono-vidro .pv-palco { display: grid; grid-template-columns: minmax(0, 300px) var(--pv-trilho); grid-template-rows: auto auto auto;
  column-gap: var(--pv-vao); row-gap: 10px; align-items: center; }
@container (min-width: 460px) { .peca-sono-vidro .pv-palco { padding-left: calc(var(--pv-trilho) + var(--pv-vao)); } }
@container (min-width: 600px) { .peca-sono-vidro .pv-palco { grid-template-columns: minmax(0, 340px) var(--pv-trilho); row-gap: 12px; }
  .peca-sono-vidro .pv-camada { gap: 9px; } .peca-sono-vidro .pv-op { min-height: 48px; font-size: 13.5px; }
  .peca-sono-vidro .pv-cab { padding: 13px 16px; } .peca-sono-vidro .pv-cab b { font-size: 17px; } }
.peca-sono-vidro .pv-cab { grid-area: 1 / 1; display: grid; gap: 3px; padding: 11px 14px; border-radius: 16px; background: rgba(255,255,255,.72);
  border: 1px solid rgba(255,255,255,.65); -webkit-backdrop-filter: blur(24px); backdrop-filter: blur(24px);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,.05), 0 4px 6px -4px rgba(0,0,0,.05); }
.peca-sono-vidro .pv-cab span { color: #3F6675; font-size: 11px; font-weight: 500; }
.peca-sono-vidro .pv-cab b { color: #223F51; font-size: 15.5px; font-weight: 300; line-height: 1.25; }
.peca-sono-vidro .pv-comp { grid-area: 2 / 1; position: relative; cursor: ns-resize; }
.peca-sono-vidro .pv-camada { display: grid; gap: 7px; }
.peca-sono-vidro .pv-antes { position: absolute; inset: 0; clip-path: inset(0 0 calc(100% - var(--pv-y)) 0); }
.peca-sono-vidro .pv-op { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 42px; padding: 6px 14px; border-radius: 999px;
  font-size: 12.5px; white-space: nowrap; }
.peca-sono-vidro .pv-segue { margin-top: 4px; font-weight: 500; }
.peca-sono-vidro .pv-ico { display: grid; place-items: center; flex: none; width: 28px; height: 28px; margin-left: -7px; border-radius: 9px; color: #FFFFFF; }
.peca-sono-vidro .pv-ico svg { width: 15px; height: 15px; }
/* depois: vidro fosco branco, ícone no formato do iOS (gradiente e sombra interna) */
.peca-sono-vidro .pv-depois .pv-op { color: #223F51; background: rgba(255,255,255,.66); border: 1px solid rgba(255,255,255,.85);
  -webkit-backdrop-filter: blur(24px); backdrop-filter: blur(24px); box-shadow: 0 10px 15px -3px rgba(0,0,0,.05), 0 4px 6px -4px rgba(0,0,0,.05); }
.peca-sono-vidro .pv-depois .pv-segue { background: rgba(255,255,255,.9); }
.peca-sono-vidro .pv-depois .pv-ico { background-color: #6C96A4; background-image: linear-gradient(145deg, rgba(255,255,255,.14), rgba(0,0,0,.3));
  box-shadow: inset 0 1px 1px rgba(255,255,255,.3), inset 0 -1px 2px rgba(0,0,0,.15), 0 2px 8px rgba(108,150,164,.35); }
.peca-sono-vidro .pv-depois .pv-op:nth-child(2) .pv-ico { background-color: #3F6675; }
.peca-sono-vidro .pv-depois .pv-op:nth-child(3) .pv-ico { background-color: #867562; }
/* antes: o vinho da marca chapado, ícone solto */
.peca-sono-vidro .pv-antes .pv-op { color: #FFFFFF; background: #543847; border: 1px solid #543847; }
.peca-sono-vidro .pv-antes .pv-ico { background: none; }
.peca-sono-vidro .pv-linha { position: absolute; top: var(--pv-y); left: -10px; right: calc(-1 * (var(--pv-vao) + var(--pv-trilho) / 2)); height: 2px;
  translate: 0 -1px; background: rgba(255,255,255,.95); box-shadow: 0 0 0 1px rgba(34,63,81,.08), 0 0 14px rgba(255,255,255,.55); pointer-events: none; }
.peca-sono-vidro .pv-trilho { grid-area: 2 / 2; position: relative; align-self: stretch; cursor: ns-resize; }
.peca-sono-vidro .pv-trilho::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 2px; translate: -1px 0; border-radius: 2px;
  background: rgba(255,255,255,.55); }
.peca-sono-vidro .pv-pega { position: absolute; top: var(--pv-y); left: 50%; display: grid; place-items: center; width: 36px; height: 36px; translate: -50% -50%;
  border-radius: 50%; background: #FFFFFF; color: #223F51; cursor: grab; touch-action: none;
  box-shadow: 0 0 0 1px rgba(34,63,81,.1), 0 6px 16px rgba(10, 26, 36, .28); transition: scale .25s var(--pf-fade); }
.peca-sono-vidro .pv-pega::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; }
.peca-sono-vidro .pv-pega svg { width: 17px; height: 17px; stroke-width: 2; }
.peca-sono-vidro.pv-segura .pv-pega { scale: 1.08; cursor: grabbing; }
.peca-sono-vidro .pv-pega:focus-visible { outline: 2px solid #0D99FF; outline-offset: 3px; border-radius: 50%; }
.peca-sono-vidro .pv-rot { justify-self: center; padding: 2px 9px; border-radius: 999px; background: rgba(255,255,255,.82); color: #223F51;
  font-size: 11px; font-weight: 500; line-height: 1.5; }
.peca-sono-vidro .pv-rot { transition: opacity .2s var(--pf-fade); }
.peca-sono-vidro .pv-rot-antes { grid-area: 1 / 2; align-self: end; }
.peca-sono-vidro.pv-sem-antes .pv-rot-antes, .peca-sono-vidro.pv-sem-depois .pv-rot-depois { opacity: 0; }
.peca-sono-vidro .pv-rot-depois { grid-area: 3 / 2; align-self: start; }
.peca-sono-vidro .pv-exemplo { grid-area: 3 / 1; justify-self: start; align-self: start; padding: 2px 9px; border-radius: 999px; background: rgba(255,255,255,.8);
  color: #223F51; font-size: 11px; line-height: 1.5; }
@container (max-width: 380px) { .peca-sono-vidro .pv-palco { --pv-trilho: 46px; --pv-vao: 10px; } .peca-sono-vidro .pv-op { padding-inline: 10px; } }
.peca-sono-vidro.pv-reduz, .peca-sono-vidro.pv-reduz * { transition: none !important; }

/* ── Prova: o fluxo que muda de ambiente (PR #422) ──────────────────────────────────────────────── */
/* no capítulo: o quadro do admin direto na areia, sem caixa em volta (crítica 1: a lista já fica no petróleo, e duas
   caixas escuras com um cartão branco no meio pareciam cartão dentro de cartão). A peça tem a altura do quadro (a
   linha da grade não estica) e só o respiro da sombra, que o overflow da casca cortaria. O quadro enche a coluna. */
.prova-vivo:has(> .peca-sono-json) { --cap-vivo-altura: 0px; background: transparent; }
.peca-sono-json { display: grid; align-content: center; justify-items: center; padding: 16px 14px 44px; background: transparent; }
/* a sombra vai até ~12 px pros lados e ~36 px pra baixo: cabe no respiro, sem borda cortada */
.peca-sono-json .pj-quadro { width: 100%; max-width: 580px; overflow: hidden; background: #FFFFFF; border: 1px solid rgba(34, 63, 81, .12); border-radius: 8px;
  box-shadow: 0 1px 2px rgba(34, 63, 81, .08), 0 24px 40px -28px rgba(34, 63, 81, .55); }
.peca-sono-json .pj-barra { display: flex; align-items: center; gap: 8px; padding: 9px 12px; border-bottom: 1px solid #E5E7EB; }
.peca-sono-json .pj-barra b { font-weight: 500; font-size: 12.5px; color: #111827; }
.peca-sono-json .pf-ponto { flex: none; width: 9px; height: 9px; border-radius: 50%; background: #6C96A4; box-shadow: 0 0 0 2.5px rgba(108,150,164,.22); }
.peca-sono-json .pj-exemplo { margin-left: auto; padding: 1px 8px; border-radius: 999px; background: #F3F4F6; color: #4B5563; font-size: 11px; font-weight: 500; }
.peca-sono-json .pj-corpo { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px 12px; padding: 11px 12px 12px; }
.peca-sono-json .pj-arq { display: flex; align-items: center; gap: 9px; min-width: 0; }
.peca-sono-json .pj-doc { display: grid; place-items: center; flex: none; width: 30px; height: 34px; border-radius: 5px; border: 1px solid #E5E7EB; background: #F9FAFB;
  color: #4B5563; font: 500 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; }
.peca-sono-json .pj-arq span:last-child { display: grid; min-width: 0; line-height: 1.3; }
.peca-sono-json .pj-arq b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 300; font-size: 12px; color: #111827; }
.peca-sono-json .pj-arq small { font-size: 11px; color: #4B5563; }
.peca-sono-json .pj-amb { display: inline-flex; padding: 2px; border-radius: 8px; background: #F3F4F6; }
.peca-sono-json .pj-amb button { min-height: 28px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: #4B5563; font: inherit; font-size: 11.5px;
  cursor: pointer; transition: background-color .2s var(--pf-fade), color .2s var(--pf-fade), box-shadow .2s var(--pf-fade); }
.peca-sono-json .pj-amb button[aria-checked="true"] { background: #FFFFFF; color: #111827; font-weight: 500; box-shadow: 0 1px 2px rgba(17,24,39,.12); }
.peca-sono-json .pj-amb button:focus-visible { outline: 2px solid #0D99FF; outline-offset: 1px; }
.peca-sono-json .pj-itens { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 0; padding: 0; list-style: none; }
.peca-sono-json .pj-itens li { display: flex; align-items: center; gap: 7px; min-width: 0; padding: 7px 8px; border-radius: 6px; border: 1px solid #F3F4F6; color: #374151; font-size: 11px; line-height: 1.25; }
.peca-sono-json .pj-chk { position: relative; flex: none; width: 16px; height: 16px; border-radius: 50%; border: 1.5px dashed #9CA3AF;
  transition: border-color .3s var(--pf-fade) calc(var(--k) * 160ms), background-color .3s var(--pf-fade) calc(var(--k) * 160ms); }
.peca-sono-json .pj-chk svg { position: absolute; inset: 1px; width: 11px; height: 11px; color: #FFFFFF; stroke-width: 2.6; opacity: 0; scale: .6;
  transition: opacity .25s var(--pf-fade) calc(var(--k) * 160ms + 80ms), scale .45s var(--mola, ease) calc(var(--k) * 160ms + 80ms); }
.peca-sono-json.pj-feito .pj-chk { border: 1.5px solid #16A34A; background: #16A34A; }
.peca-sono-json.pj-feito .pj-chk svg { opacity: 1; scale: 1; }
@container (max-width: 420px) { .peca-sono-json .pj-corpo { grid-template-columns: minmax(0, 1fr); gap: 9px; } .peca-sono-json .pj-amb { justify-self: start; }
  .peca-sono-json .pj-itens { grid-template-columns: minmax(0, 1fr); gap: 4px; } .peca-sono-json .pj-itens li { padding: 5px 8px; } }
/* coluna larga (capítulo no desktop): o quadro e a letra crescem, e o que chega junto vira uma lista em pé */
@container (min-width: 440px) {
  .peca-sono-json .pj-barra { padding: 12px 16px; } .peca-sono-json .pj-barra b { font-size: 14px; }
  .peca-sono-json .pj-corpo { padding: 16px; gap: 14px 16px; }
  .peca-sono-json .pj-arq b { font-size: 13.5px; } .peca-sono-json .pj-arq small { font-size: 12px; }
  .peca-sono-json .pj-doc { width: 36px; height: 40px; font-size: 12px; }
  .peca-sono-json .pj-amb button { min-height: 32px; padding: 0 12px; font-size: 12.5px; }
  .peca-sono-json .pj-itens { grid-template-columns: minmax(0, 1fr); gap: 6px; }
  .peca-sono-json .pj-itens li { padding: 10px 12px; font-size: 12.5px; }
}
/* coluna do capítulo no desktop (a peça mede 648 px em 1440 e 578 em 1280; o contêiner é ela menos 28 px de respiro):
   o quadro inteiro sobe um degrau, pra pesar como o texto ao lado (crítica 2: 580×259 contra um texto de ~240 px era o
   capítulo mais leve). A largura e a altura crescem juntas com a letra e os respiros: nada de branco novo dentro. */
@container (min-width: 540px) {
  .peca-sono-json .pj-quadro { max-width: 620px; border-radius: 10px; }
  .peca-sono-json .pj-barra { gap: 10px; padding: 15px 20px; } .peca-sono-json .pj-barra b { font-size: 15px; }
  .peca-sono-json .pf-ponto { width: 10px; height: 10px; }
  .peca-sono-json .pj-exemplo { padding: 2px 9px; font-size: 12px; }
  .peca-sono-json .pj-corpo { padding: 20px; gap: 18px 20px; }
  .peca-sono-json .pj-arq { gap: 12px; }
  .peca-sono-json .pj-doc { width: 42px; height: 48px; border-radius: 6px; font-size: 13px; }
  .peca-sono-json .pj-arq b { font-size: 15px; } .peca-sono-json .pj-arq small { font-size: 13px; }
  .peca-sono-json .pj-amb { padding: 3px; border-radius: 9px; }
  .peca-sono-json .pj-amb button { min-height: 36px; padding: 0 14px; font-size: 13.5px; }
  .peca-sono-json .pj-itens { gap: 8px; }
  .peca-sono-json .pj-itens li { gap: 10px; padding: 13px 14px; font-size: 13.5px; border-radius: 8px; }
  .peca-sono-json .pj-chk { width: 18px; height: 18px; } .peca-sono-json .pj-chk svg { inset: 1.5px; width: 12px; height: 12px; }
}
.peca-sono-json.pj-reduz *, .peca-sono-json.pj-reduz *::before { transition: none !important; }
@media (pointer: coarse) { .peca-sono-json .pj-amb button { position: relative; }
  .peca-sono-json .pj-amb button::after { content: ""; position: absolute; inset: calc(50% - 22px) 0; } }

/* ── Prova: a lista de pacientes com a pílula tingida (PR #477) ─────────────────────────────────── */
/* no capítulo: o admin no petróleo, como o do palco. O petróleo abraça a tabela com um respiro fixo (crítica 1: esticado
   até a linha da grade, sobravam ~110 px vazios em cima e embaixo em 1440 e ~190 px em 810) */
.prova-vivo:has(> .peca-sono-lista) { --cap-vivo-altura: 0px; background: #223F51; }
.peca-sono-lista { display: grid; align-content: center; padding: clamp(16px, 6%, 44px); background: transparent; }
.peca-sono-lista .pl-quadro { overflow: hidden; background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px;
  box-shadow: 0 1px 2px rgba(17,24,39,.05), 0 24px 48px -20px rgba(4, 14, 20, .55); }
.peca-sono-lista .pl-barra { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; padding: 11px 14px; border-bottom: 1px solid #E5E7EB; }
.peca-sono-lista .pl-barra b { font-weight: 500; font-size: 13px; color: #111827; margin-right: 6px; }
.peca-sono-lista .pl-filtros { display: flex; flex-wrap: wrap; gap: 6px; }
.peca-sono-lista .pl-exemplo { margin-left: auto; padding: 1px 8px; border-radius: 999px; background: #F3F4F6; color: #4B5563; font-size: 10.5px; font-weight: 500; }
.peca-sono-lista table { width: 100%; border-collapse: collapse; font-size: 12px; }
.peca-sono-lista th { padding: 8px 14px; text-align: left; color: #4B5563; font-size: 10.5px; font-weight: 500; background: #F9FAFB; border-bottom: 1px solid #E5E7EB; }
.peca-sono-lista td { padding: 8px 14px; color: #111827; border-bottom: 1px solid #F3F4F6; white-space: nowrap; transition: background-color .35s var(--pf-fade); }
.peca-sono-lista tr:last-child td { border-bottom: 0; }
.peca-sono-lista td:last-child, .peca-sono-lista th:last-child { text-align: right; color: #4B5563; }
.peca-sono-lista tr.pl-luz td { background: color-mix(in oklab, var(--pc-c), #FFFFFF 91%); }
.peca-sono-lista .pc-pilula { --pc-v: var(--pc-c); display: inline-flex; align-items: center; gap: 6px; padding: 2px 9px 2px 8px; border-radius: 999px; font: inherit; font-size: 11px; font-weight: 500;
  white-space: nowrap; color: color-mix(in oklab, var(--pc-v), #000 38%); background-color: color-mix(in oklab, var(--pc-v), #FFFFFF 88%);
  border: 1px solid color-mix(in oklab, var(--pc-v), #FFFFFF 58%);
  transition: color .5s var(--pf-fade) calc(var(--k, 0) * 90ms), background-color .5s var(--pf-fade) calc(var(--k, 0) * 90ms), border-color .5s var(--pf-fade) calc(var(--k, 0) * 90ms); }
.peca-sono-lista .pc-pilula::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background-color: var(--pc-v); transition: background-color .5s var(--pf-fade) calc(var(--k, 0) * 90ms); }
.peca-sono-lista button.pc-pilula { margin: 0; cursor: pointer; }
.peca-sono-lista button.pc-pilula:hover { border-color: color-mix(in oklab, var(--pc-v), #FFFFFF 20%); }
.peca-sono-lista button.pc-pilula[aria-pressed="true"] { box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3.5px var(--pc-v); }
.peca-sono-lista.pl-cinza .pc-pilula:not(.pc-status) { --pc-v: #6B7280; }
.peca-sono-lista .pc-status { --pc-c: #6B7280; }
.peca-sono-lista .pl-dica { padding: 9px 2px 0; color: #4B5563; font-size: 11px; }
@container (max-width: 560px) { .peca-sono-lista .pl-col-hora { display: none; } .peca-sono-lista td, .peca-sono-lista th { padding-inline: 10px; } .peca-sono-lista .pl-exemplo { margin-left: 0; } }
@container (max-width: 380px) { .peca-sono-lista .pl-col-status { display: none; } }
.peca-sono-lista.pl-reduz *, .peca-sono-lista.pl-reduz *::before { transition: none !important; }
/* toque: 44 px de alvo por um ::after transparente (11,5 px pra cima e pra baixo). Em 390 os filtros quebram em duas
   linhas: com o vão de 6 px a área da linha de baixo cobria a metade de baixo dos filtros de cima (crítica 2: tocar
   no pé de "Sleep check" acendia "Sleep log"). Com 12 px entre as linhas nenhuma área entra no desenho do vizinho;
   o vão fica com a linha de baixo (que vem depois no DOM). */
@media (pointer: coarse) { .peca-sono-lista .pl-filtros { row-gap: 12px; } .peca-sono-lista button.pc-pilula { position: relative; }
  .peca-sono-lista button.pc-pilula::after { content: ""; position: absolute; inset: calc(50% - 22px) -3px; border-radius: 999px; } }
`
};
const ICONE = {
  Content: '<svg viewBox="0 0 24 24"><path d="M3.5 5.8c2.7-1 5.6-.9 8.5.9 2.9-1.8 5.8-1.9 8.5-.9v12.6c-2.7-1-5.6-.9-8.5.9-2.9-1.8-5.8-1.9-8.5-.9z"/><path d="M12 6.7v12.6"/></svg>',
  Select: '<svg viewBox="0 0 24 24"><path d="M4 7.2l1.8 1.8L9.2 5.6M4 15.2l1.8 1.8 3.4-3.4M12.8 7.5h7.2M12.8 15.5h7.2"/></svg>',
  Action: '<svg viewBox="0 0 24 24"><rect x="3.8" y="5.2" width="16.4" height="14.8" rx="3"/><path d="M3.8 10h16.4M8.2 3.2v3.6M15.8 3.2v3.6"/></svg>',
  Processing: '<svg viewBox="0 0 24 24"><path d="M11 3.8l1.8 4.9 4.9 1.8-4.9 1.8L11 17.2l-1.8-4.9-4.9-1.8 4.9-1.8z"/><path d="M18 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
  lua: '<svg viewBox="0 0 24 24"><path d="M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z"/></svg>',
  vento: '<svg viewBox="0 0 24 24"><path d="M3.5 9h10.2a2.8 2.8 0 1 0-2.8-2.8M3.5 15h13.7a2.8 2.8 0 1 1-2.8 2.8M3.5 12h7"/></svg>',
  bateria: '<svg viewBox="0 0 24 24"><rect x="2.8" y="7.5" width="15.4" height="9" rx="2.4"/><path d="M21 10.8v2.4M6.2 10.6v2.8"/></svg>',
  casa: '<svg viewBox="0 0 24 24"><path d="M4 10.5L12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></svg>',
  mala: '<svg viewBox="0 0 24 24"><rect x="3.5" y="7.5" width="17" height="12" rx="2.4"/><path d="M8.8 7.5V5.8a1.6 1.6 0 0 1 1.6-1.6h3.2a1.6 1.6 0 0 1 1.6 1.6v1.7M3.5 12.5h17"/></svg>',
  pino: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-6.2-5.4-6.2-10.2a6.2 6.2 0 1 1 12.4 0c0 4.8-6.2 10.2-6.2 10.2z"/><circle cx="12" cy="10.2" r="2.2"/></svg>',
  volta: '<svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5.5 12.5l4 4L18.5 7.5"/></svg>',
  sobe: '<svg viewBox="0 0 24 24"><path d="M12 19V5.5M6 11.5l6-6 6 6"/></svg>',
  desce: '<svg viewBox="0 0 24 24"><path d="M12 5v13.5M6 12.5l6 6 6-6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8.5 6.2v11.6L18 12z" fill="currentColor"/></svg>',
  setasV: '<svg viewBox="0 0 24 24"><path d="M7 9.5l5-5 5 5M7 14.5l5 5 5-5"/></svg>'
};
const FLUXOS = [
  { id: "check", nome: "Sleep check", cor: "#6C96A4", passos: [
    { id: "check-1", tipo: "Content", nome: "Welcome to the program", texto: "A few short steps, and the care team takes it from there.", video: "How it works" },
    { id: "check-2", tipo: "Select", nome: "How are your nights?", opcoes: [["lua", "I wake up a lot"], ["vento", "I snore, I’m told"], ["bateria", "I wake up tired"]] },
    { id: "check-3", tipo: "Action", nome: "Book a video visit", slots: ["Tue 10:30 am", "Wed 2 pm"] },
    { id: "check-4", tipo: "Processing", nome: "Finding your plan", itens: ["Answers received", "Visit booked", "Matching your plan"] }
  ] },
  { id: "volta", nome: "Follow-up", cor: "#16A34A", passos: [
    { id: "volta-1", tipo: "Content", nome: "Welcome back", texto: "A quick check-in before your next visit with the team.", video: "What’s next" },
    { id: "volta-2", tipo: "Select", nome: "Sleeping better?", opcoes: [["lua", "Better than before"], ["bateria", "About the same"], ["vento", "Worse lately"]] },
    { id: "volta-3", tipo: "Action", nome: "Book a follow-up", slots: ["Thu 9 am", "Fri 4:30 pm"] }
  ] },
  { id: "diario", nome: "Sleep log", cor: "#D97706", passos: [
    { id: "diario-1", tipo: "Content", nome: "Keeping a sleep log", texto: "Two minutes each morning, for one week.", video: "Filling it in" },
    { id: "diario-2", tipo: "Select", nome: "Where do you sleep?", opcoes: [["casa", "At home"], ["mala", "Away from home"], ["pino", "It depends"]] },
    { id: "diario-3", tipo: "Action", nome: "Morning reminder", slots: ["7 am", "7:30 am"] },
    { id: "diario-4", tipo: "Processing", nome: "Sending to your team", itens: ["Week logged", "Reminders set", "Sending to the team"] }
  ] }
];
const CORES = [["#6C96A4", "padrão"], ["#2563EB", "azul"], ["#16A34A", "verde"], ["#D97706", "âmbar"], ["#DC2626", "vermelho"]];
const COR_FINAL = "#2563EB";
const nomeCor = (hex) => (CORES.find(([h]) => h === hex) || [hex, hex])[1];
const estadoInicial = () => Object.fromEntries(FLUXOS.map((f) => [f.id, { ordem: f.passos.map((s) => s.id), ativo: f.passos[0].id, cor: f.cor }]));
const fluxoPor = (id) => FLUXOS.find((f) => f.id === id);
const passoPor = (f, id) => f.passos.find((s) => s.id === id);
function fluxoBotao(f, s, sim) {
  return `<button type="button" class="pf-fluxo" role="radio" aria-checked="${sim}" tabindex="${sim ? 0 : -1}" data-f="${f.id}" style="--c:${s.cor}"><i class="pf-ponto"></i><span>${f.nome}</span><small>${f.passos.length} steps</small></button>`;
}
function passosHTML(f, s) {
  return s.ordem.map((id, i) => {
    const p = passoPor(f, id);
    const ativo = id === s.ativo;
    return `<li class="pf-passo" data-id="${id}"${ativo ? " data-ativo" : ""}>
      <span class="pf-alca" aria-hidden="true" title="Arraste pra mudar a ordem"></span>
      <button type="button" class="pf-sel"${ativo ? ' aria-current="step"' : ""} aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"><span class="pf-ico" aria-hidden="true">${ICONE[p.tipo]}</span><span class="pf-nome"><b>${p.nome}</b><small>${p.tipo}</small></span></button>
      <span class="pf-mover"><button type="button" class="pf-sobe" aria-label="Subir o passo"${i === 0 ? " disabled" : ""}>${ICONE.sobe}</button><button type="button" class="pf-desce" aria-label="Descer o passo"${i === s.ordem.length - 1 ? " disabled" : ""}>${ICONE.desce}</button></span>
      ${ativo ? '<span class="pf-anel" aria-hidden="true"></span>' : ""}
    </li>`;
  }).join("");
}
const coresHTML = (cor) => CORES.map(([h, n]) => `<button type="button" class="pf-cor" role="radio" aria-checked="${h === cor}" tabindex="${h === cor ? 0 : -1}" aria-label="Cor ${n}, ${h}" data-hex="${h}" style="--c:${h}"></button>`).join("");
const progHTML = (n, i) => Array.from({ length: n }, (_, k) => `<i${k <= i ? ' class="feito"' : ""}></i>`).join("");
const grandeHTML = (tipo) => `<span class="pf-grande">${ICONE[tipo]}</span>`;
function conteudoHTML(p, i, n) {
  const ultimo = i === n - 1;
  let corpo = "";
  if (p.tipo === "Content") corpo = `<p class="pf-txt">${p.texto}</p><p class="pf-video"><span class="pf-ico" aria-hidden="true">${ICONE.play}</span><span>${p.video}<small>1 min video</small></span></p>`;
  if (p.tipo === "Select") corpo = `<ul class="pf-ops">${p.opcoes.map(([ic, t], k) => `<li${k === 0 ? ' class="on"' : ""}><span class="pf-ico" aria-hidden="true">${ICONE[ic]}</span>${t}</li>`).join("")}</ul>`;
  if (p.tipo === "Action") corpo = `<p class="pf-txt">Pick a time that works for you.</p><div class="pf-slots">${p.slots.map((t, k) => `<span${k === 0 ? ' class="on"' : ""}>${t}</span>`).join("")}</div>`;
  if (p.tipo === "Processing") corpo = `<ul class="pf-checks">${p.itens.map((t, k) => {
    const ok = k < p.itens.length - 1;
    return `<li${ok ? ' class="ok"' : ""}><span class="pf-chk" aria-hidden="true">${ok ? ICONE.check : ""}</span>${t}</li>`;
  }).join("")}</ul>`;
  const pe = ultimo ? '<p class="pf-fim">You’re all set for now.</p>' : `<button type="button" class="pf-segue">${p.tipo === "Action" ? "Book visit" : "Continue"}</button>`;
  return `<div class="pf-conteudo" data-passo="${p.id}" data-ultimo="${ultimo}"><p class="pf-num">Step <b>${i + 1}</b> of ${n}</p><p class="pf-tit">${p.nome}</p>${corpo}${pe}</div>`;
}
function pecaFluxo() {
  const st = estadoInicial();
  const f = FLUXOS[0];
  const s = st[f.id];
  const i = s.ordem.indexOf(s.ativo);
  const p = passoPor(f, s.ativo);
  return `<div class="peca-sono pf" style="--pf-cor:${s.cor}">
  <div class="pf-palco">
    <div class="pf-admin">
      <div class="pf-barra"><b>User flows</b><span class="pf-exemplo">exemplo</span></div>
      <div class="pf-fluxos" role="radiogroup" aria-label="Fluxos">${FLUXOS.map((x) => fluxoBotao(x, st[x.id], x.id === f.id)).join("")}</div>
      <ol class="pf-passos" aria-label="Passos do fluxo ${f.nome}">${passosHTML(f, s)}</ol>
      <div class="pf-cores" role="radiogroup" aria-label="Cor do fluxo"><span aria-hidden="true">Flow color</span>${coresHTML(s.cor)}</div>
    </div>
    <div class="pf-tel" role="group" aria-label="Celular do paciente">
      <div class="pf-tela">
        <span class="pf-ilha" aria-hidden="true"></span>
        <div class="pf-topo"><button type="button" class="pf-volta" aria-label="Voltar um passo"${i === 0 ? ' aria-disabled="true"' : ""}>${ICONE.volta}</button><span class="pf-prog" aria-hidden="true">${progHTML(s.ordem.length, i)}</span></div>
        <div class="pf-cena" aria-hidden="true">${grandeHTML(p.tipo)}</div>
        <div class="pf-folha">${conteudoHTML(p, i, s.ordem.length)}</div>
      </div>
    </div>
  </div>
  <p class="so-leitor pf-falado" aria-live="polite"></p>
</div>`;
}
const OPCOES_VIDRO = [["lua", "I wake up a lot"], ["vento", "I snore, I’m told"], ["bateria", "I wake up tired"]];
function pecaVidro() {
  const botoes = OPCOES_VIDRO.map(([ic, t]) => `<span class="pv-op"><span class="pv-ico" aria-hidden="true">${ICONE[ic]}</span>${t}</span>`).join("") + '<span class="pv-op pv-segue">Continue</span>';
  return `<div class="peca-sono peca-sono-vidro" style="--pv-y:50%">
  <div class="pv-palco">
    <p class="pv-cab"><span>Step 2 of 4</span><b>How are your nights?</b></p>
    <span class="pv-rot pv-rot-antes" aria-hidden="true">Antes</span>
    <div class="pv-comp">
      <div class="pv-camada pv-depois">${botoes}</div>
      <div class="pv-camada pv-antes" aria-hidden="true">${botoes}</div>
      <span class="pv-linha" aria-hidden="true"></span>
    </div>
    <div class="pv-trilho"><span class="pv-pega" role="slider" tabindex="0" aria-orientation="vertical" aria-label="Divisor entre antes, em cima, e depois, embaixo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="2 botões antes, 2 depois">${ICONE.setasV}</span></div>
    <span class="pv-rot pv-rot-depois" aria-hidden="true">Depois</span>
    <span class="pv-exemplo">exemplo</span>
  </div>
</div>`;
}
const JSON_ITENS = ["Steps and order", "Step settings", "Images sanitized"];
function pecaJson() {
  const amb = (n, sim) => `<button type="button" role="radio" aria-checked="${sim}" tabindex="${sim ? 0 : -1}" data-amb="${n}">${n}</button>`;
  return `<div class="peca-sono peca-sono-json">
  <div class="pj-quadro">
    <div class="pj-barra"><i class="pf-ponto" aria-hidden="true"></i><b>Sleep check</b><span class="pj-exemplo">exemplo</span></div>
    <div class="pj-corpo">
      <p class="pj-arq"><span class="pj-doc" aria-hidden="true">{ }</span><span><b>sleep-check.json</b><small>4 steps, 3 images</small></span></p>
      <span class="pj-amb" role="radiogroup" aria-label="Importar em">${amb("Staging", true)}${amb("Production", false)}</span>
      <ul class="pj-itens" aria-label="O que chega junto">${JSON_ITENS.map((t, k) => `<li style="--k:${k}"><span class="pj-chk" aria-hidden="true">${ICONE.check}</span>${t}</li>`).join("")}</ul>
    </div>
  </div>
  <p class="so-leitor pj-falado" aria-live="polite"></p>
</div>`;
}
const LISTA_FLUXOS = [["check", "Sleep check", "#2563EB"], ["volta", "Follow-up", "#16A34A"], ["diario", "Sleep log", "#D97706"], ["intake", "Intake", "#6C96A4"]];
const GENTE = [
  ["Ava Moreno", "check", "New", "2h ago"],
  ["Jonah Pike", "volta", "Contacted", "5h ago"],
  ["Lena Ortiz", "diario", "Action required", "Yesterday"],
  ["Sam Whitfield", "intake", "New", "Yesterday"],
  ["Priya Nair", "check", "Scheduled", "2d ago"],
  ["Dana Reyes", "diario", "Contacted", "3d ago"]
];
function pecaPilulas() {
  const f = Object.fromEntries(LISTA_FLUXOS.map(([id, nome, cor]) => [id, { nome, cor }]));
  const filtros = LISTA_FLUXOS.map(([id, nome, cor], k) => `<button type="button" class="pc-pilula" aria-pressed="false" data-fl="${id}" style="--pc-c:${cor};--k:${k}">${nome}</button>`).join("");
  const linhas = GENTE.map(([nome, fl, status, hora], k) => `<tr data-fl="${fl}" style="--pc-c:${f[fl].cor}"><td>${nome}</td><td><span class="pc-pilula" style="--k:${k + 1}">${f[fl].nome}</span></td><td class="pl-col-status"><span class="pc-pilula pc-status">${status}</span></td><td class="pl-col-hora">${hora}</td></tr>`).join("");
  return `<div class="peca-sono peca-sono-lista pl-cinza">
  <div class="pl-quadro">
    <div class="pl-barra"><b>Patients by flow</b><span class="pl-filtros" role="group" aria-label="Destacar um fluxo">${filtros}</span><span class="pl-exemplo">exemplo, pessoas inventadas</span></div>
    <table><thead><tr><th scope="col">Patient</th><th scope="col">Flow</th><th scope="col" class="pl-col-status">Status</th><th scope="col" class="pl-col-hora">Updated</th></tr></thead><tbody>${linhas}</tbody></table>
  </div>
</div>`;
}
function curva() {
  const raiz = getComputedStyle(document.documentElement);
  const m = raiz.getPropertyValue("--mola").trim();
  const t = parseFloat(raiz.getPropertyValue("--mola-t")) || 0.6;
  const ok = m && typeof CSS !== "undefined" && CSS.supports("transition-timing-function", m);
  return { MOLA: ok ? m : "cubic-bezier(0.32, 0.72, 0, 1)", T: Math.round(t * 1e3) };
}
function preparaRaiz(raiz, rotulo) {
  const papel = raiz.getAttribute("role");
  const antigo = raiz.getAttribute("aria-label");
  raiz.setAttribute("role", "group");
  raiz.setAttribute("aria-label", rotulo);
  const desf = [() => {
    if (papel) raiz.setAttribute("role", papel);
    else raiz.removeAttribute("role");
    if (antigo) raiz.setAttribute("aria-label", antigo);
    else raiz.removeAttribute("aria-label");
  }];
  const on = (el, ev, fn, o) => {
    el.addEventListener(ev, fn, o);
    desf.push(() => el.removeEventListener(ev, fn, o));
  };
  return { on, desf };
}
function quandoAberta(raiz, fn) {
  const q = raiz.closest(".cap-quadro");
  if (!q || "aberta" in q.dataset) {
    fn();
    return () => {
    };
  }
  const vai = () => fn();
  raiz.addEventListener("cap:aberta", vai, { once: true });
  return () => raiz.removeEventListener("cap:aberta", vai);
}
function setas(grupo, on, seletor, escolhe) {
  on(grupo, "keydown", (e) => {
    const itens = [...grupo.querySelectorAll(seletor)];
    const i = itens.indexOf(document.activeElement);
    if (i < 0) return;
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const j = e.key === "Home" ? 0 : e.key === "End" ? itens.length - 1 : (i + d + itens.length) % itens.length;
    itens[j].focus();
    escolhe(itens[j]);
  });
}
function ligaFluxo(raiz, ctx) {
  const p = raiz.querySelector(".pf");
  if (!p) return void 0;
  const { on, desf } = preparaRaiz(raiz, "Exemplo recriado: construtor de fluxos e celular do paciente");
  const reduz = !!ctx?.reduzido;
  if (reduz) p.classList.add("pf-reduz");
  const { MOLA, T } = curva();
  const anims = /* @__PURE__ */ new Set();
  const anima = (el, quadros, o) => {
    if (reduz || !el.animate) return null;
    const a = el.animate(quadros, o);
    anims.add(a);
    a.addEventListener("finish", () => anims.delete(a));
    a.addEventListener("cancel", () => anims.delete(a));
    return a;
  };
  const fluxosEl = p.querySelector(".pf-fluxos");
  const passosEl = p.querySelector(".pf-passos");
  const coresEl = p.querySelector(".pf-cores");
  const prog = p.querySelector(".pf-prog");
  const cena = p.querySelector(".pf-cena");
  const folha = p.querySelector(".pf-folha");
  const volta = p.querySelector(".pf-volta");
  const falado = p.querySelector(".pf-falado");
  const st = estadoInicial();
  let atual = FLUXOS[0].id;
  let mostrado = st[atual].ativo;
  let mudo = false;
  const diz = (t) => {
    if (!mudo) falado.textContent = t;
  };
  const ag = () => st[atual];
  const fl = () => fluxoPor(atual);
  const linhas = () => [...passosEl.children];
  const palcoEl = p.querySelector(".pf-palco");
  const escala = () => (palcoEl.offsetWidth ? palcoEl.getBoundingClientRect().width / palcoEl.offsetWidth : 1) || 1;
  function trocaFilho(pai, html, de, para, saida) {
    pai.querySelectorAll(".pf-sai").forEach((x) => x.remove());
    const velho = pai.firstElementChild;
    const tinhaFoco = velho?.contains(document.activeElement);
    const caixa = document.createElement("div");
    caixa.innerHTML = html;
    const novo = caixa.firstElementChild;
    pai.append(novo);
    if (velho) {
      if (reduz) velho.remove();
      else {
        velho.classList.add("pf-sai");
        velho.setAttribute("aria-hidden", "true");
        velho.inert = true;
        const a = anima(velho, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: saida }], { duration: 150, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" });
        if (a) a.addEventListener("finish", () => velho.remove());
        else velho.remove();
      }
    }
    anima(novo, [{ opacity: 0, transform: de }, { opacity: 1, transform: para }], { duration: T, easing: MOLA, delay: 40, fill: "backwards" });
    if (tinhaFoco) (novo.querySelector(".pf-segue") || volta).focus({ preventScroll: true });
    return novo;
  }
  function desenhaTel(dir = 0, refaz = false) {
    const s = ag();
    const f = fl();
    const n = s.ordem.length;
    const i = s.ordem.indexOf(s.ativo);
    const passo2 = passoPor(f, s.ativo);
    if (prog.children.length !== n) {
      prog.innerHTML = progHTML(n, -1);
      void prog.offsetWidth;
    }
    [...prog.children].forEach((x, k) => x.classList.toggle("feito", k <= i));
    volta.setAttribute("aria-disabled", String(i === 0));
    const atualEl = folha.querySelector(".pf-conteudo:not(.pf-sai)");
    if (passo2.id !== mostrado || refaz) {
      const dx = dir * 26;
      trocaFilho(folha, conteudoHTML(passo2, i, n), dir ? `translateX(${dx}px)` : "translateY(10px) scale(.98)", "none", dir ? `translateX(${-dir * 18}px)` : "translateY(-6px)");
      trocaFilho(cena, grandeHTML(passo2.tipo), "translateY(10px) scale(.92)", "none", "scale(.9)");
      mostrado = passo2.id;
    } else if (atualEl) {
      const ultimoAgora = i === n - 1;
      if (String(ultimoAgora) !== atualEl.dataset.ultimo) {
        const caixa = document.createElement("div");
        caixa.innerHTML = conteudoHTML(passo2, i, n);
        const tinhaFoco = atualEl.contains(document.activeElement);
        atualEl.replaceWith(caixa.firstElementChild);
        if (tinhaFoco) (folha.querySelector(".pf-segue") || volta).focus({ preventScroll: true });
      } else {
        const b = atualEl.querySelector(".pf-num b");
        if (b && b.textContent !== String(i + 1)) {
          b.textContent = String(i + 1);
          anima(b, [{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }], { duration: T, easing: MOLA });
        }
      }
    }
  }
  function marcaAtivo() {
    const s = ag();
    let anel = passosEl.querySelector(".pf-anel");
    const antes = anel?.getBoundingClientRect();
    for (const li of linhas()) {
      const sim = li.dataset.id === s.ativo;
      li.toggleAttribute("data-ativo", sim);
      const b = li.querySelector(".pf-sel");
      if (sim) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
      if (sim) {
        if (!anel) {
          anel = document.createElement("span");
          anel.className = "pf-anel";
          anel.setAttribute("aria-hidden", "true");
        }
        li.append(anel);
        const depois = anel.getBoundingClientRect();
        const dy = antes ? (antes.top - depois.top) / escala() : 0;
        if (dy) anima(anel, [{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: T, easing: MOLA });
      }
    }
  }
  function marcaMover() {
    const ls = linhas();
    ls.forEach((li, k) => {
      li.querySelector(".pf-sobe").disabled = k === 0;
      li.querySelector(".pf-desce").disabled = k === ls.length - 1;
    });
  }
  function gravaOrdem() {
    ag().ordem = linhas().map((li) => li.dataset.id);
  }
  function flip(fn, fora) {
    const ls = linhas();
    const t0 = new Map(ls.map((li) => [li, li.offsetTop]));
    fn();
    for (const li of ls) {
      const d = t0.get(li) - li.offsetTop;
      if (d && li !== fora) anima(li, [{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: T, easing: MOLA });
    }
  }
  function depoisDeMover(li) {
    gravaOrdem();
    marcaMover();
    desenhaTel(0);
    const s = ag();
    const pos = s.ordem.indexOf(li.dataset.id) + 1;
    diz(`${passoPor(fl(), li.dataset.id).nome}: agora é o passo ${pos} de ${s.ordem.length}.`);
  }
  function mover(li, d) {
    const viz = d < 0 ? li.previousElementSibling : li.nextElementSibling;
    if (!viz) return false;
    flip(() => {
      if (d < 0) li.after(viz);
      else li.before(viz);
    });
    depoisDeMover(li);
    return true;
  }
  function escolhePasso(id) {
    const s = ag();
    if (s.ativo === id) return;
    const dir = Math.sign(s.ordem.indexOf(id) - s.ordem.indexOf(s.ativo));
    s.ativo = id;
    marcaAtivo();
    desenhaTel(dir);
    const i = s.ordem.indexOf(id);
    diz(`Celular do paciente: passo ${i + 1} de ${s.ordem.length}, ${passoPor(fl(), id).nome}.`);
  }
  function segue(d) {
    const s = ag();
    const j = s.ordem.indexOf(s.ativo) + d;
    if (j >= 0 && j < s.ordem.length) escolhePasso(s.ordem[j]);
  }
  function pintaCor() {
    const s = ag();
    p.style.setProperty("--pf-cor", s.cor);
    fluxosEl.querySelector(`[data-f="${atual}"]`).style.setProperty("--c", s.cor);
    for (const b of coresEl.querySelectorAll(".pf-cor")) {
      const sim = b.dataset.hex === s.cor;
      b.setAttribute("aria-checked", String(sim));
      b.tabIndex = sim ? 0 : -1;
    }
  }
  function escolheCor(hex) {
    if (ag().cor === hex) return;
    ag().cor = hex;
    pintaCor();
    diz(`Cor do fluxo ${fl().nome}: ${nomeCor(hex)}. O celular do paciente mudou junto.`);
  }
  function escolheFluxo(id) {
    if (id === atual) return;
    atual = id;
    const f = fl();
    const s = ag();
    for (const b of fluxosEl.querySelectorAll(".pf-fluxo")) {
      const sim = b.dataset.f === id;
      b.setAttribute("aria-checked", String(sim));
      b.tabIndex = sim ? 0 : -1;
    }
    passosEl.setAttribute("aria-label", `Passos do fluxo ${f.nome}`);
    passosEl.innerHTML = passosHTML(f, s);
    linhas().forEach((li, k) => anima(li, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: T, easing: MOLA, delay: 30 * k, fill: "backwards" }));
    pintaCor();
    desenhaTel(0, true);
    diz(`Fluxo ${f.nome}, ${s.ordem.length} passos. Celular no passo ${s.ordem.indexOf(s.ativo) + 1}.`);
  }
  let timers = [];
  let olho = null;
  let pendente = false;
  const encerra = () => {
    if (!pendente) return;
    pendente = false;
    mudo = false;
    olho?.disconnect();
    olho = null;
    timers.forEach(clearTimeout);
    timers = [];
    p.querySelectorAll(".pf-aperta").forEach((x) => x.classList.remove("pf-aperta"));
  };
  const apresenta = () => {
    olho?.disconnect();
    olho = null;
    mudo = true;
    const em = (ms, fn) => timers.push(setTimeout(fn, ms));
    em(0, () => {
      folha.querySelector(".pf-segue")?.classList.add("pf-aperta");
    });
    em(170, () => {
      folha.querySelector(".pf-aperta")?.classList.remove("pf-aperta");
      segue(1);
    });
    em(1150, () => escolheCor(COR_FINAL));
    em(1900, () => {
      pendente = false;
      mudo = false;
      timers = [];
    });
  };
  if (reduz) {
    st[atual].ativo = st[atual].ordem[1];
    st[atual].cor = COR_FINAL;
    marcaAtivo();
    pintaCor();
    desenhaTel(0);
  } else if (typeof IntersectionObserver === "function") {
    pendente = true;
    olho = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting && e.intersectionRatio >= 0.5)) return;
      olho.disconnect();
      olho = null;
      timers.push(setTimeout(apresenta, 280));
    }, { threshold: [0, 0.5, 1] });
    olho.observe(p);
  } else {
    pendente = true;
    apresenta();
  }
  on(p, "pointerdown", encerra, true);
  on(p, "keydown", encerra, true);
  on(fluxosEl, "click", (e) => {
    const b = e.target.closest(".pf-fluxo");
    if (b) escolheFluxo(b.dataset.f);
  });
  setas(fluxosEl, on, ".pf-fluxo", (b) => escolheFluxo(b.dataset.f));
  on(coresEl, "click", (e) => {
    const b = e.target.closest(".pf-cor");
    if (b) escolheCor(b.dataset.hex);
  });
  setas(coresEl, on, ".pf-cor", (b) => escolheCor(b.dataset.hex));
  on(passosEl, "click", (e) => {
    const li = e.target.closest(".pf-passo");
    if (!li) return;
    const mv = e.target.closest(".pf-sobe, .pf-desce");
    if (mv) {
      if (mv.disabled) return;
      mover(li, mv.classList.contains("pf-sobe") ? -1 : 1);
      if (mv.disabled) li.querySelector(mv.classList.contains("pf-sobe") ? ".pf-desce" : ".pf-sobe").focus();
      return;
    }
    if (e.target.closest(".pf-sel")) escolhePasso(li.dataset.id);
  });
  on(passosEl, "keydown", (e) => {
    const sel = e.target.closest(".pf-sel");
    if (!sel) return;
    const li = sel.closest(".pf-passo");
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const d = e.key === "ArrowUp" ? -1 : 1;
    if (e.altKey) {
      escolhePasso(li.dataset.id);
      mover(li, d);
      return;
    }
    const alvo = d < 0 ? li.previousElementSibling : li.nextElementSibling;
    alvo?.querySelector(".pf-sel").focus();
  });
  on(folha, "click", (e) => {
    if (e.target.closest(".pf-segue")) segue(1);
  });
  on(volta, "click", () => {
    if (volta.getAttribute("aria-disabled") !== "true") segue(-1);
  });
  let arr = null;
  const passo = () => {
    const ls = linhas();
    return ls.length > 1 ? ls[1].offsetTop - ls[0].offsetTop : 40;
  };
  on(passosEl, "pointerdown", (e) => {
    const alca = e.target.closest(".pf-alca");
    if (!alca || e.button > 0) return;
    e.preventDefault();
    const li = alca.closest(".pf-passo");
    try {
      alca.setPointerCapture(e.pointerId);
    } catch {
    }
    arr = { li, alca, id: e.pointerId, y0: e.clientY, k: escala(), mexeu: false };
    li.classList.add("pf-arrasta");
    li.getAnimations().forEach((a) => a.cancel());
  });
  on(passosEl, "pointermove", (e) => {
    if (!arr || e.pointerId !== arr.id) return;
    const { li } = arr;
    const h = passo();
    let dy = (e.clientY - arr.y0) / arr.k;
    const prox = li.nextElementSibling;
    const ant = li.previousElementSibling;
    const troca = (fn) => {
      flip(fn, li);
      arr.mexeu = true;
      gravaOrdem();
      marcaMover();
      desenhaTel(0);
    };
    if (prox && dy > h * 0.55) {
      troca(() => li.before(prox));
      arr.y0 += h * arr.k;
      dy -= h;
    } else if (ant && dy < -h * 0.55) {
      troca(() => li.after(ant));
      arr.y0 -= h * arr.k;
      dy += h;
    }
    const pad = parseFloat(getComputedStyle(passosEl).paddingTop) || 0;
    const lo = pad - li.offsetTop;
    const hi = passosEl.clientHeight - pad - li.offsetTop - li.offsetHeight;
    li.style.transform = `translateY(${Math.max(lo, Math.min(hi, dy))}px)`;
  });
  const solta = (e) => {
    if (!arr || e.pointerId !== arr.id) return;
    const { li, mexeu } = arr;
    arr = null;
    li.classList.remove("pf-arrasta");
    const t = li.style.transform;
    li.style.transform = "";
    if (t && t !== "translateY(0px)") anima(li, [{ transform: t }, { transform: "none" }], { duration: T, easing: MOLA });
    if (mexeu) {
      const o = ag().ordem;
      diz(`${passoPor(fl(), li.dataset.id).nome}: agora é o passo ${o.indexOf(li.dataset.id) + 1} de ${o.length}.`);
    }
  };
  on(passosEl, "pointerup", solta);
  on(passosEl, "pointercancel", solta);
  on(passosEl, "lostpointercapture", solta);
  return () => {
    encerra();
    for (const a of [...anims]) a.cancel();
    for (const f of desf.splice(0)) f();
  };
}
function ligaVidro(raiz, ctx) {
  const v = raiz.querySelector(".peca-sono-vidro");
  if (!v) return void 0;
  const { on, desf } = preparaRaiz(raiz, "Exemplo recriado: antes e depois do vidro fosco no passo de escolha do paciente");
  const reduz = !!ctx?.reduzido;
  if (reduz) v.classList.add("pv-reduz");
  const comp = v.querySelector(".pv-comp");
  const trilho = v.querySelector(".pv-trilho");
  const pega = v.querySelector(".pv-pega");
  const botoes = () => [...v.querySelectorAll(".pv-depois .pv-op")];
  let PARADAS = [0, 25, 50, 75, 100];
  let REPOUSO = 50;
  const mede = () => {
    const r = comp.getBoundingClientRect();
    const bs = botoes().map((b) => b.getBoundingClientRect());
    if (!r.height || bs.length < 2) return;
    const vaos = bs.slice(1).map((b, k) => ((bs[k].bottom + b.top) / 2 - r.top) / r.height * 100);
    PARADAS = [0, ...vaos, 100];
    REPOUSO = vaos[Math.floor((vaos.length - 1) / 2)];
  };
  mede();
  const perto = (n) => PARADAS.reduce((a, b) => Math.abs(b - n) < Math.abs(a - n) ? b : a);
  let y = REPOUSO;
  let mexido = false;
  const poe = (n, anima = false) => {
    y = Math.max(0, Math.min(100, n));
    v.classList.toggle("pv-anima", anima && !reduz);
    v.style.setProperty("--pv-y", `${y}%`);
    v.classList.toggle("pv-sem-antes", y < 6);
    v.classList.toggle("pv-sem-depois", y > 94);
    const r = comp.getBoundingClientRect();
    const nAntes = r.height ? botoes().filter((b) => {
      const q = b.getBoundingClientRect();
      return (q.top + q.bottom) / 2 - r.top < y / 100 * r.height;
    }).length : 0;
    const nDepois = botoes().length - nAntes;
    pega.setAttribute("aria-valuenow", String(Math.round(y)));
    pega.setAttribute("aria-valuetext", !nDepois ? "só o antes" : !nAntes ? "só o depois" : `${nAntes} ${nAntes > 1 ? "botões" : "botão"} antes, ${nDepois} depois`);
  };
  poe(REPOUSO);
  let timers = [];
  let olho = null;
  let espera = null;
  const encerra = () => {
    olho?.disconnect();
    olho = null;
    espera?.();
    espera = null;
    timers.forEach(clearTimeout);
    timers = [];
  };
  if (!reduz && typeof IntersectionObserver === "function") {
    poe(100);
    olho = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting && e.intersectionRatio >= 0.6)) return;
      olho.disconnect();
      olho = null;
      timers.push(0);
      espera = quandoAberta(raiz, () => {
        espera = null;
        timers.push(setTimeout(() => {
          mede();
          poe(REPOUSO, true);
          timers = [];
        }, 260));
      });
    }, { threshold: [0, 0.6, 1] });
    olho.observe(v);
  }
  let arr = null;
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
    mede();
    if (!mexido && !olho && !timers.length) poe(REPOUSO);
    else if (!arr) poe(perto(y));
  }) : null;
  ro?.observe(comp);
  const yDe = (cy) => {
    const r = comp.getBoundingClientRect();
    return (cy - r.top) / r.height * 100;
  };
  const dentro = (e) => comp.contains(e.target) || trilho.contains(e.target);
  on(v, "pointerdown", (e) => {
    if (e.button > 0 || !dentro(e)) return;
    encerra();
    mexido = true;
    const naPega = !!e.target.closest(".pv-pega");
    arr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, vivo: e.pointerType === "mouse" || naPega, toque: e.pointerType !== "mouse" && !naPega };
    if (arr.vivo) {
      e.preventDefault();
      try {
        v.setPointerCapture(e.pointerId);
      } catch {
      }
      v.classList.add("pv-segura");
      if (!naPega) poe(yDe(e.clientY), true);
      if (naPega) pega.focus({ preventScroll: true });
    }
  });
  on(v, "pointermove", (e) => {
    if (!arr || e.pointerId !== arr.id) return;
    if (!arr.vivo) {
      if (Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) > 8) arr = null;
      return;
    }
    poe(yDe(e.clientY));
  });
  const solta = (e) => {
    if (!arr || e.pointerId !== arr.id) return;
    const { vivo, toque } = arr;
    arr = null;
    v.classList.remove("pv-segura");
    if (vivo) poe(perto(y), true);
    else if (toque && e.type === "pointerup") poe(perto(yDe(e.clientY)), true);
  };
  on(v, "pointerup", solta);
  on(v, "pointercancel", solta);
  on(pega, "keydown", (e) => {
    const d = { ArrowUp: -1, ArrowLeft: -1, PageUp: -1, ArrowDown: 1, ArrowRight: 1, PageDown: 1 }[e.key];
    if (d === void 0 && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    encerra();
    mexido = true;
    const i = PARADAS.indexOf(perto(y));
    poe(e.key === "Home" ? 0 : e.key === "End" ? 100 : PARADAS[Math.max(0, Math.min(PARADAS.length - 1, i + d))], true);
  });
  return () => {
    encerra();
    ro?.disconnect();
    v.classList.remove("pv-anima", "pv-segura");
    for (const f of desf.splice(0)) f();
  };
}
function ligaJson(raiz, ctx) {
  const j = raiz.querySelector(".peca-sono-json");
  if (!j) return void 0;
  const { on, desf } = preparaRaiz(raiz, "Exemplo recriado: um fluxo exportado em JSON e importado em outro ambiente");
  const reduz = !!ctx?.reduzido;
  if (reduz) j.classList.add("pj-reduz");
  const grupo = j.querySelector(".pj-amb");
  const falado = j.querySelector(".pj-falado");
  let mudo = true;
  const escolhe = (nome) => {
    for (const b of grupo.querySelectorAll("button")) {
      const sim = b.dataset.amb === nome;
      b.setAttribute("aria-checked", String(sim));
      b.tabIndex = sim ? 0 : -1;
    }
    const feito = nome === "Production";
    j.classList.toggle("pj-feito", feito);
    if (!mudo) falado.textContent = feito ? "Importado em Production: passos e ordem, ajustes de cada passo e imagens tratadas." : "De volta ao Staging, de onde o fluxo saiu.";
  };
  let olho = null;
  let timer = 0;
  let espera = null;
  const encerra = () => {
    olho?.disconnect();
    olho = null;
    espera?.();
    espera = null;
    clearTimeout(timer);
    timer = 0;
  };
  if (reduz || typeof IntersectionObserver !== "function") escolhe("Production");
  else {
    olho = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting && e.intersectionRatio >= 0.6)) return;
      olho.disconnect();
      olho = null;
      espera = quandoAberta(raiz, () => {
        espera = null;
        timer = setTimeout(() => {
          escolhe("Production");
          timer = 0;
        }, 300);
      });
    }, { threshold: [0, 0.6, 1] });
    olho.observe(j);
  }
  mudo = false;
  on(grupo, "click", (e) => {
    const b = e.target.closest("button");
    if (b) {
      encerra();
      escolhe(b.dataset.amb);
    }
  });
  setas(grupo, on, "button", (b) => {
    encerra();
    escolhe(b.dataset.amb);
  });
  return () => {
    encerra();
    for (const f of desf.splice(0)) f();
  };
}
function ligaPilulas(raiz, ctx) {
  const l = raiz.querySelector(".peca-sono-lista");
  if (!l) return void 0;
  const { on, desf } = preparaRaiz(raiz, "Exemplo recriado: lista de pacientes com a pílula de cada fluxo tingida na cor dele");
  const reduz = !!ctx?.reduzido;
  if (reduz) l.classList.add("pl-reduz");
  let olho = null;
  let timer = 0;
  let espera = null;
  const pinta = () => l.classList.remove("pl-cinza");
  if (reduz || typeof IntersectionObserver !== "function") pinta();
  else {
    olho = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting && e.intersectionRatio >= 0.6)) return;
      olho.disconnect();
      olho = null;
      espera = quandoAberta(raiz, () => {
        espera = null;
        timer = setTimeout(() => {
          timer = 0;
          pinta();
        }, 250);
      });
    }, { threshold: [0, 0.6, 1] });
    olho.observe(l);
  }
  const encerra = () => {
    if (olho || timer || espera) {
      olho?.disconnect();
      olho = null;
      espera?.();
      espera = null;
      clearTimeout(timer);
      timer = 0;
      pinta();
    }
  };
  on(l, "click", (e) => {
    const b = e.target.closest("button.pc-pilula");
    if (!b) return;
    encerra();
    const sim = b.getAttribute("aria-pressed") !== "true";
    for (const x of l.querySelectorAll("button.pc-pilula")) x.setAttribute("aria-pressed", String(sim && x === b));
    for (const tr of l.querySelectorAll("tbody tr")) tr.classList.toggle("pl-luz", sim && tr.dataset.fl === b.dataset.fl);
  });
  return () => {
    olho?.disconnect();
    espera?.();
    clearTimeout(timer);
    for (const f of desf.splice(0)) f();
  };
}
export {
  stdin_default as default
};
