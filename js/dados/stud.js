var stdin_default = {
  id: "stud",
  nome: "STUD",
  nomeCurto: "STUD",
  frase: "Criei a marca e as regras da Jaya, desenhei as telas e programei parte delas em React Native.",
  papel: "Cofundador e CDO",
  ano: "2025 – hoje",
  amostra: "#3C14A0",
  fatos: [
    { rotulo: "Papel", valor: "Cofundador e CDO (design)" },
    { rotulo: "Período", valor: "Desde dez/2025" },
    { rotulo: "Time", valor: "Design meu, código com os desenvolvedores do app" },
    { rotulo: "Pilha", valor: "Figma, React Native, Expo, TypeScript, Next.js" }
  ],
  hero: {
    titulo: "O STUD, do ícone ao código.",
    linha: "App de questões pra concurso, na App Store desde 10/09/2026, com uma trilha de estudo e a coruja Jaya.",
    midia: {
      tipo: "vivo",
      alt: "Questão de exemplo recriada com os tokens do STUD: alternativas que afundam no toque, o nó da trilha com três estrelas e um interruptor pro tema escuro do app.",
      html: () => pecaHero(),
      liga: (raiz, ctx) => ligaHero(raiz, ctx)
    }
  },
  // Ordem dos capítulos (v4, crítica 2, 05/12): a decisão de direção (régua), a tela que saiu dela, o degrau de 5 px
  // (regra da mesma tela de app), a marca (Jaya) e, por último, o 1,2 s do lançamento, logo antes dos links das lojas.
  // Os dois números ficam separados de propósito: cada um vira capítulo de número sozinho (um título por tela) e a
  // página não repete a composição do resultado (dois números lado a lado).
  provas: [
    {
      tipo: "vivo",
      titulo: "A questão é branca, a trilha é festa",
      texto: "O time se dividia sobre o enfeite. Escrevi uma régua de 0 a 4: a questão fica no 0, branca; a trilha, no 4. No piloto, concurseiras de fora pediram a área de respostas limpa.",
      fonte: "Parecer de design e notas do piloto de 27/07/2026, lidos em 03/12/2026",
      alt: "Régua de intensidade do STUD: cinco degraus de 0 a 4 e uma tela de exemplo que vai da questão branca, passando pela lista, pela dica da Jaya e pela conquista, até a trilha com a Jaya.",
      largura: 7,
      html: () => pecaRegua(),
      liga: (raiz, ctx) => ligaRegua(raiz, ctx)
    },
    {
      tipo: "tela",
      titulo: "Um índice de 0 a 100",
      texto: "Redesenhei e programei a tela de desempenho: o índice, a projeção por matéria e as conquistas em quatro metais. Entrou num pull request de 82 arquivos.",
      fonte: "PR #1 do app, 25/08/2026, lido em 03/12/2026",
      largura: 7,
      midia: {
        tipo: "imagem",
        src: "midia/stud/desempenho.webp",
        largura: 874,
        altura: 1093,
        alt: "Tela de desempenho do STUD: índice 73 com três anéis (acerto, consistência, evolução), projeção por matéria e a grade de conquistas em 3D (perfil de vitrine, fictício)."
      }
    },
    {
      tipo: "numero",
      titulo: "5 px",
      texto: "de degrau no botão Responder; no resto, de 4 a 7 px. No toque, a face desce e cobre a base, sem encolher. Programei assim as estrelas da trilha.",
      fonte: "Medido no print da vitrine (Responder, 5,3 dp); padrão visual do app; PR #3 do app, 19/09/2026, lidos em 03/12/2026",
      largura: 5
    },
    {
      tipo: "vivo",
      titulo: "A Jaya tem regras, não poses soltas",
      texto: "Escrevi as regras travadas da mascote: coruja preta, olho branco sem pupila, a expressão no formato do olho. Com elas, gero poses novas por IA e recorto com script.",
      fonte: "Manual de marca do STUD, §3 a §6, lido em 03/12/2026",
      alt: "A regra do olho da Jaya: quatro formas brancas, sem pupila (oval é neutra, meia-lua é feliz, amêndoa estreita é focada, círculo é surpresa), e duas poses oficiais da coruja, a focada e a feliz, que só mudam o olho.",
      largura: 7,
      html: () => pecaJaya(),
      liga: (raiz, ctx) => ligaJaya(raiz, ctx)
    },
    {
      tipo: "numero",
      titulo: "1,2 s",
      texto: "do clique ao telão na live de lançamento, em 27/09/2026. Escrevi o deck de 59 slides e o painel de direção, sincronizados por uma edge function, e dirigi a transmissão.",
      fonte: "Notas do projeto da live, set/2026 (medido entre 1,1 e 1,3 s), lidas em 03/12/2026",
      largura: 5
    }
  ],
  resultado: [
    { valor: "6.000", rotulo: "concurseiros no app em 05/11/2026, oito semanas depois da estreia na App Store, em 10/09/2026", fonte: "Instagram @studappoficial, 05/11/2026; App Store, lido em 03/12/2026" },
    { valor: "+3 milhões", rotulo: "de questões no banco do app, de mais de 5 mil concursos", fonte: "Números liberados pelo STUD pra divulgação em 14/10/2026" }
  ],
  links: [
    { rotulo: "stud.com.br", href: "https://stud.com.br" },
    { rotulo: "App Store", href: "https://apps.apple.com/br/app/stud-concursos/id6763767460" },
    { rotulo: "Google Play", href: "https://play.google.com/store/apps/details?id=br.com.geniustech.stud" }
  ],
  sistema: {
    cores: [
      { nome: "Violeta", hex: "#3C14A0", papel: "ação principal e cabeçalho" },
      { nome: "Violeta forte", hex: "#1C0063", papel: "degrau da ação e cor da sombra" },
      { nome: "Chão", hex: "#F3F3F6", papel: "fundo das telas de leitura" },
      { nome: "Tinta", hex: "#0F162E", papel: "texto, navy e não preto" },
      { nome: "Névoa", hex: "#E6DDF8", papel: "degrau dos cartões brancos" },
      { nome: "Âmbar", hex: "#FFB238", papel: "só estrela e sequência" }
    ],
    tipo: {
      familia: "Urbanist",
      pesos: "700 nos títulos e números, 600 nos rótulos, 500 no apoio",
      obs: "Geométrica e redonda, licença OFL."
    },
    forma: {
      raio: "20 px na alternativa, 24 no cartão, 14 no controle",
      borda: "2 px na cor da base, quando a face toca chão claro",
      sombra: "violeta #1C0063 a 7%, nunca preta",
      degrau: "4 a 7 px conforme o tamanho, 5 no Responder",
      obs: "O que se toca tem degrau, o que se lê é chapado. No escuro, o chão é #141024: o preto do STUD é violeta"
    },
    gesto: "O degrau: tudo que se toca é uma face sobre uma base escura, e afunda no toque."
  },
  linhas: {
    cor: "chão #F3F3F6, ação violeta #3C14A0",
    tipo: "Urbanist 700, título em Bold como no app",
    forma: "degrau de 4 a 7 px, cantos de 20 e 24 px",
    conteudo: "a questão, a régua de 0 a 4, o desempenho e a Jaya"
  },
  miniatura: () => `<div class="mini mini-stud">
  <div class="mini-nav"><i></i><i></i><i></i></div>
  <span class="mini-titulo">STUD</span>
  <div class="mini-pe"><span class="mini-botao"></span><span class="mini-stud-nos" aria-hidden="true"><b></b><b></b><b class="livre"></b></span></div>
</div>`,
  pecaViva: {
    id: "stud-degrau",
    ideia: "O visitante aperta uma alternativa de uma questão de exemplo e vê a face descer o degrau e cobrir a base, sem encolher; ao responder, as estrelas acendem em arco sobre o nó da trilha e o olho do nó vira meia-lua; o interruptor troca pro escuro do app e mostra que o preto do STUD é violeta. É a cara do projeto porque o degrau é a regra que separa o que se toca do que se lê."
  },
  fontes: [
    { familia: "Urbanist", peso: 700, arquivo: "fontes/urbanist/urbanist-latin-var.woff2" },
    { familia: "Urbanist", peso: 600, arquivo: "fontes/urbanist/urbanist-latin-var.woff2" },
    { familia: "Urbanist", peso: 500, arquivo: "fontes/urbanist/urbanist-latin-var.woff2" }
  ],
  css: `
/* ── Miniatura do frame: três nós da trilha ─────────────────────────────────────────────── */
.mini-stud-nos { display: flex; gap: 5px; align-items: flex-end; }
.mini-stud-nos b { display: block; width: 20px; height: 17px; border-radius: 7px; background: var(--c-acento);
  box-shadow: 0 2px 0 0 var(--degrau-cor); }
.mini-stud-nos b:nth-child(2) { translate: 0 -5px; }
.mini-stud-nos b.livre { background: var(--c-superficie); box-shadow: 0 2px 0 0 var(--c-linha); }

/* ── Peça viva do hero: a questão, o nó e o interruptor (tudo debaixo de .peca-stud) ───── */
.moldura:has(> .peca-stud) { aspect-ratio: auto; }
.peca-stud {
  --p-chao: #F3F3F6; --p-sup: #FFFFFF; --p-tinta: #0F162E; --p-tinta2: #626779; --p-linha: #E4E5EA;
  --p-violeta: #3C14A0; --p-violeta-base: #1C0063; --p-nevoa: #E6DDF8; --p-lava: #F1ECFF;
  --p-ouro: #FFB238; --p-ouro-base: #C47A0C; --p-vazia: #E4E5EA; --p-vazia-base: #C9CBD5;
  --p-certo: #06A542; --p-certo-base: #04773A; --p-erro: #E0574A; --p-erro-base: #A33127;
  --p-bloq: #E4E5EA; --p-bloq-base: #CDD0DA; --p-caminho: #D9D0F2;
  --p-sombra: 0 4px 12px rgba(28, 0, 99, .07); --p-luz: inset 0 0 0 0 transparent;
  --p-press: .055s; --p-volta: var(--mola-t, .5s); --p-mola: var(--mola, cubic-bezier(0.32, 0.72, 0, 1));
  position: relative; container-type: inline-size; display: grid; gap: 16px; padding: 16px clamp(14px, 3.4vw, 18px) 22px;
  background: var(--p-chao); color: var(--p-tinta); font-family: "Urbanist", system-ui, sans-serif; font-weight: 500;
  transition: background-color .36s cubic-bezier(0.32, 0.72, 0, 1), color .36s cubic-bezier(0.32, 0.72, 0, 1);
}
.peca-stud[data-app="escuro"] {
  --p-chao: #141024; --p-sup: #221C3D; --p-tinta: #F2EFFA; --p-tinta2: #A7A1C4; --p-linha: #383060;
  --p-violeta: #6B46E8; --p-violeta-base: #0C0818; --p-nevoa: #0C0818; --p-lava: #2C2450;
  --p-ouro: #FFC061; --p-vazia: #383060; --p-vazia-base: #0C0818; --p-certo: #0E9E4F;
  --p-bloq: #2C2450; --p-bloq-base: #0C0818; --p-caminho: #383060;
  --p-sombra: 0 0 0 0 transparent; --p-luz: inset 0 1px 0 0 rgba(255, 255, 255, .07);
}
.peca-stud *, .peca-stud *::before { box-sizing: border-box; }
.peca-stud button { font-family: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
.peca-stud :focus-visible { outline: 3px solid #119CFF; outline-offset: 3px; border-radius: 12px; }

/* tudo que se toca: face sobre base */
.peca-stud [data-aperta] { translate: 0 0;
  transition: translate var(--p-volta) var(--p-mola), box-shadow var(--p-volta) var(--p-mola),
    background-color .3s cubic-bezier(0.32, 0.72, 0, 1), border-color .3s cubic-bezier(0.32, 0.72, 0, 1), color .3s cubic-bezier(0.32, 0.72, 0, 1); }

.peca-stud .ps-topo { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 34px; }
.peca-stud .ps-exemplo { padding: 4px 10px; border-radius: 14px; background: var(--p-sup); box-shadow: var(--p-luz);
  color: var(--p-tinta2); font-size: 12.5px; font-weight: 600; transition: background-color .36s, color .36s; }
.peca-stud .ps-chao { display: inline-flex; align-items: center; gap: 7px; margin-left: auto; color: var(--p-tinta2); font-size: 12.5px; font-weight: 600;
  font-variant-numeric: tabular-nums; transition: color .36s; }
.peca-stud .ps-chao i { width: 18px; height: 18px; border-radius: 50%; background: var(--p-chao); box-shadow: inset 0 0 0 2px var(--p-tinta2); transition: background-color .36s, box-shadow .36s; }
.peca-stud .ps-chao b { color: var(--p-tinta); font-weight: 700; transition: color .36s; }
.peca-stud .ps-interruptor { --d: 4px; --base: var(--p-nevoa); display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 12px 0 6px;
  border: 2px solid var(--p-nevoa); border-radius: 14px; background: var(--p-sup); font-size: 13px; font-weight: 700; cursor: pointer;
  box-shadow: 0 4px 0 0 var(--p-nevoa), var(--p-luz); }
.peca-stud .ps-int-trilho { position: relative; width: 34px; height: 20px; border-radius: 10px; background: var(--p-linha); transition: background-color .3s; }
.peca-stud .ps-int-bola { position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 50%; background: #FFFFFF;
  box-shadow: 0 1px 2px rgba(15, 22, 46, .25); translate: 0 0; transition: translate var(--p-volta) var(--p-mola); }
.peca-stud .ps-interruptor[aria-checked="true"] .ps-int-trilho { background: var(--p-violeta); }
.peca-stud .ps-interruptor[aria-checked="true"] .ps-int-bola { translate: 14px 0; }

.peca-stud .ps-corpo { display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 18px; align-items: center; }

/* a trilha: concluído, atual (com as estrelas) e bloqueado */
.peca-stud .ps-trilha { display: flex; flex-direction: column; align-items: center; gap: 0; }
.peca-stud .ps-caminho { width: 0; height: 26px; border-left: 4px dotted var(--p-caminho); transition: border-color .36s; }
.peca-stud .ps-caminho:first-of-type { height: 22px; }
.peca-stud .ps-no { position: relative; display: grid; place-items: center; flex: none; transition: background-color .4s cubic-bezier(0.32, 0.72, 0, 1), box-shadow .4s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-stud .ps-no--p { width: 56px; height: 48px; border-radius: 20px; }
.peca-stud .ps-no--feito { background: var(--p-certo); box-shadow: 0 4px 0 0 var(--p-certo-base); }
.peca-stud .ps-no--bloq { background: var(--p-bloq); box-shadow: 0 4px 0 0 var(--p-bloq-base); color: var(--p-tinta2); }
.peca-stud .ps-no--bloq svg { width: 18px; height: 18px; opacity: .7; }
.peca-stud .ps-no--atual { width: 86px; height: 74px; border-radius: 30px; background: var(--p-violeta); box-shadow: 0 6px 0 0 var(--p-violeta-base); margin-bottom: 16px; }
/* só o acerto conclui o nó; no erro ele segue violeta, com uma estrela */
.peca-stud[data-resultado="certo"] .ps-no--atual { background: var(--p-certo); box-shadow: 0 6px 0 0 var(--p-certo-base); }
.peca-stud .ps-olhos { position: relative; width: 40px; height: 24px; margin-top: -4px; }
.peca-stud .ps-no--p .ps-olhos { width: 26px; height: 16px; }
.peca-stud .ps-olhos svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: #FFFFFF; transition: opacity .22s cubic-bezier(0.32, 0.72, 0, 1), scale .3s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-stud .ps-olhos .feliz { opacity: 0; scale: 1 .4; }
.peca-stud[data-resultado="certo"] .ps-no--atual .neutro { opacity: 0; scale: 1 .4; }
.peca-stud[data-resultado="certo"] .ps-no--atual .feliz { opacity: 1; scale: 1 1; }
.peca-stud .ps-no--feito .neutro { opacity: 0; } .peca-stud .ps-no--feito .feliz { opacity: 1; scale: 1 1; }
.peca-stud .ps-estrelas { position: absolute; left: 0; right: 0; bottom: -17px; height: 34px; pointer-events: none; }
.peca-stud .ps-est { position: absolute; bottom: 4px; width: 26px; height: 26px; }
.peca-stud .ps-est:nth-child(1) { left: 1px; rotate: -14deg; }
.peca-stud .ps-est:nth-child(2) { left: 25px; bottom: -3px; width: 36px; height: 36px; }
.peca-stud .ps-est:nth-child(3) { right: 1px; rotate: 14deg; }
.peca-stud .ps-no--p .ps-estrelas { bottom: -11px; height: 22px; }
.peca-stud .ps-no--p .ps-est { width: 17px; height: 17px; bottom: 2px; }
.peca-stud .ps-no--p .ps-est:nth-child(2) { left: 17px; width: 22px; height: 22px; bottom: -2px; }
.peca-stud .ps-est svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.peca-stud .ps-est path { stroke-width: 1.8; stroke-linejoin: round; }
.peca-stud .ps-est .vazia path { fill: var(--p-vazia); stroke: var(--p-vazia-base); transition: fill .36s, stroke .36s; }
.peca-stud .ps-est .cheia path { fill: var(--p-ouro); stroke: var(--p-ouro-base); }
.peca-stud .ps-no--atual .ps-est .cheia { opacity: 0; scale: .2; transition: opacity .12s cubic-bezier(0.4, 0, 1, 1), scale .12s cubic-bezier(0.4, 0, 1, 1); }
.peca-stud .ps-no--feito .ps-est .vazia { opacity: 0; }
.peca-stud[data-estrelas="1"] .ps-no--atual .ps-est:nth-child(1) .cheia,
.peca-stud[data-estrelas="3"] .ps-no--atual .ps-est .cheia { opacity: 1; scale: 1;
  transition: opacity .2s cubic-bezier(0.32, 0.72, 0, 1), scale var(--p-volta) var(--p-mola); }
.peca-stud[data-estrelas="3"] .ps-no--atual .ps-est:nth-child(1) .cheia { transition-delay: .18s; }
.peca-stud[data-estrelas="3"] .ps-no--atual .ps-est:nth-child(2) .cheia { transition-delay: .3s; }
.peca-stud[data-estrelas="3"] .ps-no--atual .ps-est:nth-child(3) .cheia { transition-delay: .42s; }
.peca-stud[data-estrelas="1"] .ps-no--atual .ps-est:nth-child(1) .cheia { transition-delay: .18s; }

/* o cartão da questão: nível 0, branco, sem enfeite */
.peca-stud .ps-cartao { display: grid; gap: 10px; padding: 16px 16px 18px; border-radius: 24px; background: var(--p-sup);
  box-shadow: 0 4px 0 0 var(--p-nevoa), var(--p-sombra), var(--p-luz); transition: background-color .36s, box-shadow .36s; }
.peca-stud .ps-q-cab { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 24px; }
.peca-stud .ps-q-rot { color: var(--p-tinta2); font-size: 11.5px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; transition: color .36s; }
.peca-stud .ps-retorno { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 14px; background: var(--p-lava);
  color: var(--p-tinta); font-size: 12.5px; font-weight: 700; white-space: nowrap; transition: background-color .36s, color .36s; }
.peca-stud .ps-retorno i { width: 8px; height: 8px; border-radius: 50%; background: var(--p-violeta); transition: background-color .3s; }
.peca-stud[data-resultado="certo"] .ps-retorno i { background: var(--p-certo); }
.peca-stud[data-resultado="errado"] .ps-retorno i { background: var(--p-erro); }
.peca-stud .ps-q { font-size: 17px; font-weight: 700; line-height: 1.28; letter-spacing: -0.005em; text-wrap: pretty; }
.peca-stud .ps-alts { display: grid; gap: 9px; margin-top: 2px; }
.peca-stud .ps-alt { --d: 4px; --base: var(--p-nevoa); display: flex; align-items: center; gap: 11px; width: 100%; min-height: 42px; padding: 0 12px 0 7px;
  border: 2px solid var(--p-nevoa); border-radius: 20px; background: var(--p-sup); text-align: left; font-size: 15.5px; font-weight: 600; cursor: pointer;
  box-shadow: 0 4px 0 0 var(--p-nevoa), var(--p-luz); }
.peca-stud .ps-letra { display: grid; place-items: center; flex: none; width: 26px; height: 26px; border-radius: 9px; background: var(--p-chao); color: var(--p-tinta2);
  font-size: 13px; font-weight: 700; transition: background-color .3s, color .3s; }
.peca-stud .ps-alt[aria-checked="true"] { --base: var(--p-violeta-base); border-color: var(--p-violeta); background: var(--p-lava); box-shadow: 0 4px 0 0 var(--p-violeta-base), var(--p-luz); }
.peca-stud .ps-alt[aria-checked="true"] .ps-letra { background: var(--p-violeta); color: #FFFFFF; }
.peca-stud .ps-alt.certa { --base: var(--p-certo-base); border-color: var(--p-certo); background: color-mix(in oklab, var(--p-certo) 14%, var(--p-sup)); box-shadow: 0 4px 0 0 var(--p-certo-base), var(--p-luz); }
.peca-stud .ps-alt.certa .ps-letra { background: var(--p-certo-base); color: #FFFFFF; }
.peca-stud .ps-alt.errada { --base: var(--p-erro-base); border-color: var(--p-erro); background: color-mix(in oklab, var(--p-erro) 13%, var(--p-sup)); box-shadow: 0 4px 0 0 var(--p-erro-base), var(--p-luz); }
.peca-stud .ps-alt.errada .ps-letra { background: var(--p-erro-base); color: #FFFFFF; }
.peca-stud[data-resultado] .ps-alt { cursor: default; }
.peca-stud .ps-responder { --d: 5px; --base: var(--p-violeta-base); height: 46px; margin-top: 6px; border: 0; border-radius: 20px; background: var(--p-violeta);
  color: #FFFFFF !important; font-size: 16px; font-weight: 700; cursor: pointer; box-shadow: 0 5px 0 0 var(--p-violeta-base); }
.peca-stud .ps-responder[aria-disabled="true"] { --base: var(--p-bloq-base); background: var(--p-bloq); color: var(--p-tinta2) !important; box-shadow: 0 0 0 0 var(--p-bloq-base); translate: 0 5px; cursor: default; }
/* desligado de propósito (aria-disabled), mas a letra passa AA mesmo assim: 5,05:1 sobre #E4E5EA */
.peca-stud[data-app="claro"] .ps-responder[aria-disabled="true"] { color: #5A5F70 !important; }
.peca-stud .ps-falado { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* o aperto vem por último: desce a face os px do degrau e some com a base, sem scale */
.peca-stud [data-aperta].apertado { translate: 0 var(--d); box-shadow: 0 0 0 0 var(--base), var(--p-luz);
  transition-duration: var(--p-press), var(--p-press), .3s, .3s, .3s; transition-timing-function: linear, linear, ease, ease, ease; }

/* estreito (celular e coluna curta): a trilha deita em cima do cartão */
@container (max-width: 430px) {
  .peca-stud .ps-corpo { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .peca-stud .ps-trilha { flex-direction: row; justify-content: center; padding-bottom: 12px; }
  .peca-stud .ps-caminho, .peca-stud .ps-caminho:first-of-type { width: 26px; height: 0; border-left: 0; border-top: 4px dotted var(--p-caminho); }
  .peca-stud .ps-no--atual { margin: 0 4px; }
  .peca-stud .ps-chao { display: none; }
  .peca-stud .ps-q { font-size: 16px; }
}
/* largo (o palco da página, 900 px ou mais): a peça no tamanho do app, centrada no palco. O cartão para em ~620 px,
   a trilha cresce pro nó atual de 120 px, e o topo (exemplo, chão, Escuro) fica colado no corpo. O chão segue de
   ponta a ponta porque a moldura veste a cor da peça. */
.peca-stud { --peca-largura: 920px; }
@container (min-width: 760px) {
  .peca-stud { gap: 26px; padding: 8px 0 18px; }
  .peca-stud .ps-corpo { grid-template-columns: 224px minmax(0, 1fr); gap: 52px; }
  .peca-stud .ps-caminho { height: 34px; border-left-width: 5px; }
  .peca-stud .ps-caminho:first-of-type { height: 30px; }
  .peca-stud .ps-no--p { width: 76px; height: 64px; border-radius: 26px; }
  .peca-stud .ps-no--p .ps-olhos { width: 34px; height: 20px; }
  .peca-stud .ps-no--feito { box-shadow: 0 5px 0 0 var(--p-certo-base); }
  .peca-stud .ps-no--bloq { box-shadow: 0 5px 0 0 var(--p-bloq-base); }
  .peca-stud .ps-no--bloq svg { width: 24px; height: 24px; }
  .peca-stud .ps-no--atual { width: 120px; height: 102px; border-radius: 40px; box-shadow: 0 7px 0 0 var(--p-violeta-base); margin-bottom: 24px; }
  .peca-stud[data-resultado="certo"] .ps-no--atual { box-shadow: 0 7px 0 0 var(--p-certo-base); }
  .peca-stud .ps-no--atual .ps-olhos { width: 54px; height: 32px; }
  .peca-stud .ps-no--atual .ps-estrelas { bottom: -24px; height: 46px; }
  .peca-stud .ps-no--atual .ps-est { width: 34px; height: 34px; bottom: 6px; }
  .peca-stud .ps-no--atual .ps-est:nth-child(1) { left: 4px; }
  .peca-stud .ps-no--atual .ps-est:nth-child(2) { left: 36px; bottom: -4px; width: 48px; height: 48px; }
  .peca-stud .ps-no--atual .ps-est:nth-child(3) { right: 4px; }
  .peca-stud .ps-no--p .ps-estrelas { bottom: -14px; height: 28px; }
  .peca-stud .ps-no--p .ps-est { width: 22px; height: 22px; bottom: 3px; }
  .peca-stud .ps-no--p .ps-est:nth-child(1) { left: 3px; }
  .peca-stud .ps-no--p .ps-est:nth-child(2) { left: 24px; width: 28px; height: 28px; bottom: -3px; }
  .peca-stud .ps-no--p .ps-est:nth-child(3) { right: 3px; }
  .peca-stud .ps-cartao { gap: 12px; padding: 20px 22px 22px; }
  .peca-stud .ps-q { font-size: 19.5px; }
  .peca-stud .ps-alts { gap: 10px; }
  .peca-stud .ps-alt { min-height: 48px; padding: 0 14px 0 9px; font-size: 16.5px; gap: 12px; }
  .peca-stud .ps-letra { width: 30px; height: 30px; border-radius: 10px; font-size: 14px; }
  .peca-stud .ps-responder { height: 52px; }
}
/* palco baixo (notebook de 768 a 820 px de altura): a mesma peça um pouco mais justa, pra caber sem cortar */
@media (min-width: 861px) and (max-height: 820px) {
  .peca-stud { gap: 18px; }
  .peca-stud .ps-alt { min-height: 42px; }
  .peca-stud .ps-alts { gap: 8px; }
  .peca-stud .ps-responder { height: 46px; }
  .peca-stud .ps-cartao { padding: 16px 20px 18px; gap: 10px; }
}
.peca-stud.ps-reduz *, .peca-stud.ps-reduz { transition: none !important; }
@media (prefers-reduced-motion: reduce) { .peca-stud *, .peca-stud { transition: none !important; } }
/* Crítica 1 (04/12): com o Escuro ligado, a moldura do palco escurece junto com a peça (antes o miolo escuro ficava
   como um retângulo de cantos retos dentro da moldura clara). A moldura veste a cor da peça por estilo inline (o
   projeto.js copia o fundo uma vez), por isso o !important no fundo. Borda e degrau nas cores do escuro do app. */
.p-midia .moldura:has(> .peca-stud) { transition: background-color .36s cubic-bezier(0.32, 0.72, 0, 1), border-color .36s cubic-bezier(0.32, 0.72, 0, 1), box-shadow .36s cubic-bezier(0.32, 0.72, 0, 1); }
.p-midia .moldura:has(> .peca-stud[data-app="escuro"]) { background-color: #141024 !important; border-color: #383060; box-shadow: 0 var(--f-degrau) 0 0 #0C0818; }
@media (prefers-reduced-motion: reduce) { .p-midia .moldura:has(> .peca-stud) { transition: none; } }
/* Crítica 1: o chão lilás do topo se dissolve nos últimos 200 px até sumir (antes parava numa linha reta em cima do
   cinza). Transparente embaixo, as linhas de caneta do fundo (que moram atrás da vista inteira) aparecem aos poucos em
   vez de começar cortadas na base do topo. */
html[data-tema="stud"] #vista-projeto .p-hero { background-color: transparent; background-image: linear-gradient(to bottom, #F4EFFC calc(100% - 200px), rgba(244, 239, 252, 0)); }

/* ── Casca v4 (capítulos): o sistema do app nas variáveis da casca ──────────────────────────
   O texto fica direto no chão (#F3F3F6), sem cartão. Só a mídia tem superfície, e ela é chapada: o chão lilás das
   telas de escolha do app (canvasLilac #F4EFFC), sem borda nem sombra, porque o que só se lê não tem degrau. A folha
   do sistema sobe como o cartão branco do app sobre o chão, e o que recua debaixo dela escurece em violeta, não em
   preto (a sombra do STUD é sempre #1C0063). */
html[data-tema="stud"] #vista-projeto {
  --cap-numeral-cor: #0F162E;
  --cap-numero-cor: #3C14A0;
  --cap-regua-destaque: #3C14A0;
  --cap-regua-cor: color-mix(in oklab, #626779 62%, transparent);
  --cap-midia-raio: 24px;
  --cap-midia-superficie: #F4EFFC;
  --cap-cortina-cor: #F3F3F6;
  --cap-folha-fundo: #FFFFFF;
  --cap-sombra-cor: rgba(28, 0, 99, .30);
}
@media (min-width: 861px) {
  html[data-tema="stud"] #vista-projeto { --cap-vivo-altura: clamp(400px, 54svh, 520px); }
}
/* Crítica 1: empilhado (tablet e celular), a superfície das duas peças tem a altura delas (a régua e a Jaya não mudam
   de altura com o estado), com um respiro próprio, em vez dos 620 px da casca com o conteúdo solto no meio */
@media (max-width: 860px) {
  html[data-tema="stud"] #vista-projeto .prova-vivo:is(:has(> .peca-stud-regua), :has(> .peca-stud-jaya)) { --cap-vivo-altura: 0px; }
}

/* ── Prova viva: a régua de intensidade de 0 a 4 (tudo debaixo de .peca-stud-regua) ───── */
.peca-stud-regua { --p-mola: var(--mola, cubic-bezier(0.32, 0.72, 0, 1)); --p-volta: var(--mola-t, .5s); --p-fade: cubic-bezier(0.32, 0.72, 0, 1);
  position: relative; container-type: inline-size; height: 100%; background: #F4EFFC; color: #0F162E; font-family: "Urbanist", system-ui, sans-serif; font-weight: 500; }
.peca-stud-regua *, .peca-stud-regua *::before, .peca-stud-regua *::after { box-sizing: border-box; }
.peca-stud-regua .pr-dentro { display: grid; grid-template-columns: 184px minmax(0, 1fr); gap: clamp(24px, 3vw, 44px); align-items: center; height: 100%; padding: 22px 28px; }
.peca-stud-regua button { font-family: inherit; -webkit-tap-highlight-color: transparent; }
.peca-stud-regua :focus-visible { outline: 3px solid #119CFF; outline-offset: 3px; border-radius: 12px; }
.peca-stud-regua .pr-exemplo { position: absolute; right: 14px; top: 12px; color: #626779; font-size: 12.5px; font-weight: 600; }

/* a tela de exemplo: cada nível mostra o que o manual libera; a saída é mais rápida que a entrada */
.peca-stud-regua .pr-tela { position: relative; width: 184px; aspect-ratio: 9 / 17; overflow: hidden; border-radius: 28px; background: #FFFFFF;
  box-shadow: 0 0 0 1.5px #E4E5EA, 0 4px 12px rgba(28, 0, 99, .07); transition: background-color .45s var(--p-fade); }
.peca-stud-regua .pr-tela > * { position: absolute; transition: translate .22s var(--p-fade), opacity .18s var(--p-fade), scale .22s var(--p-fade); }
.peca-stud-regua .pr-tela img { display: block; width: 100%; height: auto; }
.peca-stud-regua .pr-linha { display: block; height: 7px; border-radius: 4px; background: #D8DAE2; }
.peca-stud-regua .pr-linha.curta { width: 62%; }
.peca-stud-regua .pr-linha.rot { width: 38%; height: 6px; background: #B9BCC8; margin-bottom: 3px; }

/* nível 1 em diante: o cabeçalho violeta (o chip de sequência acende no 3) */
.peca-stud-regua .pr-cab { left: 0; right: 0; top: 0; height: 74px; padding: 14px 14px 0; border-radius: 0 0 20px 20px; background: #3C14A0; translate: 0 -100%; }
.peca-stud-regua .pr-cab-linha { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 20px; }
.peca-stud-regua .pr-cab-nome { width: 72px; height: 8px; border-radius: 4px; background: rgba(255, 255, 255, .85); }
.peca-stud-regua .pr-chip { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 10px; background: #FFB238; color: #0F162E; font-size: 10.5px; font-weight: 700;
  box-shadow: 0 2px 0 0 #C47A0C; opacity: 0; scale: .4; transition: opacity .18s var(--p-fade), scale .2s var(--p-fade); }
.peca-stud-regua .pr-barra { position: relative; height: 8px; margin-top: 14px; border-radius: 4px; background: rgba(255, 255, 255, .22); overflow: hidden; }
.peca-stud-regua .pr-barra i { position: absolute; inset: 0; border-radius: 4px; background: #FFFFFF; transform-origin: 0 50%; scale: 0 1; transition: scale .6s var(--p-fade); }

/* nível 0: a questão, branca */
.peca-stud-regua .pr-cartao { left: 12px; right: 12px; top: 16px; display: grid; gap: 7px; padding: 12px 11px; border-radius: 18px; background: #FFFFFF; box-shadow: 0 0 0 1.5px #EDEAF6; }
.peca-stud-regua .pr-alt { display: flex; align-items: center; gap: 7px; height: 26px; margin-top: 2px; padding: 0 7px; border: 1.5px solid #E6DDF8; border-radius: 11px; background: #FFFFFF;
  box-shadow: 0 3px 0 0 #E6DDF8; font-size: 10.5px; font-weight: 700; color: #626779; }
.peca-stud-regua .pr-alt b { display: block; flex: 1; height: 5px; border-radius: 3px; background: #E4E5EA; }
.peca-stud-regua .pr-resp { left: 12px; right: 12px; bottom: 16px; height: 30px; border-radius: 13px; background: #3C14A0; box-shadow: 0 4px 0 0 #1C0063; }

/* nível 1: a lista, com acento roxo e a Jaya pontual */
.peca-stud-regua .pr-lista { left: 12px; right: 12px; top: 92px; display: grid; gap: 10px; opacity: 0; translate: 0 18px; }
.peca-stud-regua .pr-item { display: flex; align-items: center; gap: 9px; height: 40px; padding: 0 10px; border: 1.5px solid #E6DDF8; border-radius: 14px; background: #FFFFFF; box-shadow: 0 3px 0 0 #E6DDF8; }
.peca-stud-regua .pr-item i { flex: none; width: 22px; height: 22px; border-radius: 8px; background: #3C14A0; }
.peca-stud-regua .pr-item:first-child { border-color: #3C14A0; background: #F1ECFF; box-shadow: 0 3px 0 0 #1C0063; }
.peca-stud-regua .pr-item b { display: block; flex: 1; height: 6px; border-radius: 3px; background: #D8DAE2; }
.peca-stud-regua .pr-item b + b { flex: 0 0 18px; }
.peca-stud-regua .pr-jaya-p { right: 18px; bottom: 22px; width: 36px; opacity: 0; translate: 0 12px; }
.peca-stud-regua .pr-sombra-p { right: 12px; bottom: 16px; width: 48px; height: 10px; border-radius: 50%; background: #E6DDF8; opacity: 0; scale: .6; }

/* nível 2: a dica da Jaya, com um ícone 3D; ainda limpo */
.peca-stud-regua .pr-dica { left: 70px; right: 12px; top: 96px; display: grid; justify-items: start; gap: 7px; padding: 10px 12px 14px; border-radius: 16px; background: #FFFFFF;
  box-shadow: 0 0 0 1.5px #EDEAF6, 0 4px 12px rgba(28, 0, 99, .07); opacity: 0; translate: 0 14px; scale: .96; transform-origin: 0 100%; }
.peca-stud-regua .pr-dica::after { content: ""; position: absolute; left: 16px; bottom: -6px; width: 12px; height: 12px; background: #FFFFFF; rotate: 45deg; border-radius: 0 0 3px 0;
  box-shadow: 1.5px 1.5px 0 0 #EDEAF6; }
.peca-stud-regua .pr-dica img { width: 40px; height: 40px; margin: -2px 0 2px -4px; }
.peca-stud-regua .pr-dica .pr-linha { width: 100%; }
.peca-stud-regua .pr-dica .pr-linha.curta { width: 70%; }
.peca-stud-regua .pr-chao { left: 6px; bottom: 16px; width: 112px; height: 22px; border-radius: 50%; background: #E6DDF8; opacity: 0; scale: .6; }
.peca-stud-regua .pr-jaya-g { left: 22px; bottom: 25px; width: 78px; opacity: 0; translate: 0 20px; }

/* nível 3: conquista e sequência, com dourado e confete */
.peca-stud-regua .pr-conq { left: 16px; right: 16px; top: 120px; display: grid; justify-items: center; gap: 8px; padding: 36px 14px 14px; border-radius: 20px; background: #FFFFFF;
  box-shadow: 0 0 0 1.5px #EDEAF6, 0 4px 12px rgba(28, 0, 99, .07); opacity: 0; translate: 0 18px; }
.peca-stud-regua .pr-conq .pr-linha { width: 80%; } .peca-stud-regua .pr-conq .pr-linha.curta { width: 52%; }
.peca-stud-regua .pr-conq-bt { width: 100%; height: 26px; margin-top: 6px; border-radius: 12px; background: #3C14A0; box-shadow: 0 4px 0 0 #1C0063; }
.peca-stud-regua .pr-conq-est { position: absolute; left: 50%; top: -24px; width: 104px; height: 52px; translate: -50% 0; }
.peca-stud-regua .pr-conq-est svg { position: absolute; bottom: 6px; width: 32px; height: 32px; overflow: visible; opacity: 0; scale: .2;
  transition: opacity .18s var(--p-fade), scale .2s var(--p-fade); }
.peca-stud-regua .pr-conq-est path { fill: #FFB238; stroke: #C47A0C; stroke-width: 1.8; stroke-linejoin: round; }
.peca-stud-regua .pr-conq-est svg:nth-child(1) { left: 0; rotate: -14deg; }
.peca-stud-regua .pr-conq-est svg:nth-child(2) { left: 30px; bottom: -2px; width: 44px; height: 44px; }
.peca-stud-regua .pr-conq-est svg:nth-child(3) { right: 0; rotate: 14deg; }
.peca-stud-regua .pr-confete { inset: 0; pointer-events: none; }
.peca-stud-regua .pr-confete i { position: absolute; left: var(--x); top: var(--y); width: 6px; height: 11px; border-radius: 2px; background: var(--c); rotate: var(--r);
  opacity: 0; scale: .3; translate: var(--dx) var(--dy); transition: opacity .18s var(--p-fade), scale .2s var(--p-fade), translate .2s var(--p-fade); }

/* nível 4: a trilha, com a Jaya pousada */
.peca-stud-regua .pr-nos { left: 0; right: 0; top: 96px; height: 200px; opacity: 0; translate: 0 18px; }
.peca-stud-regua .pr-nos svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
.peca-stud-regua .pr-no { position: absolute; width: 46px; height: 40px; border-radius: 16px; display: grid; place-items: center; }
.peca-stud-regua .pr-no::after { content: ""; width: 20px; height: 10px; background:
  radial-gradient(ellipse 4px 5px at 5px 5px, #FFFFFF 98%, transparent), radial-gradient(ellipse 4px 5px at 15px 5px, #FFFFFF 98%, transparent); }
.peca-stud-regua .pr-no.feito { left: 30px; top: 0; background: #06A542; box-shadow: 0 4px 0 0 #04773A; }
.peca-stud-regua .pr-no.atual { left: 112px; top: 50px; width: 56px; height: 48px; border-radius: 20px; background: #3C14A0; box-shadow: 0 5px 0 0 #1C0063; }
.peca-stud-regua .pr-est { position: absolute; left: 112px; top: 86px; width: 56px; height: 22px; }
.peca-stud-regua .pr-est i { position: absolute; bottom: 0; width: 16px; height: 16px; background: #FFB238;
  clip-path: polygon(50% 0, 62% 35%, 100% 38%, 70% 60%, 80% 97%, 50% 76%, 20% 97%, 30% 60%, 0 38%, 38% 35%);
  opacity: 0; scale: .2; transition: opacity .18s var(--p-fade), scale .2s var(--p-fade); }
.peca-stud-regua .pr-est i:nth-child(1) { left: 2px; } .peca-stud-regua .pr-est i:nth-child(2) { left: 17px; bottom: -5px; width: 22px; height: 22px; } .peca-stud-regua .pr-est i:nth-child(3) { right: 2px; }
.peca-stud-regua .pr-jaya { left: 16px; bottom: 25px; width: 88px; opacity: 0; translate: 0 24px; }

/* os estados: entrada com mola e um respiro, depois da saída do que estava antes */
.peca-stud-regua:is([data-nivel="1"], [data-nivel="2"]) .pr-tela { background: #F3F3F6; }
.peca-stud-regua:is([data-nivel="3"], [data-nivel="4"]) .pr-tela { background: #F4EFFC; }
.peca-stud-regua:not([data-nivel="0"]) .pr-cab { translate: 0 0; transition: translate var(--p-volta) var(--p-mola); }
.peca-stud-regua:is([data-nivel="1"], [data-nivel="2"]) .pr-barra i { scale: .32 1; }
.peca-stud-regua[data-nivel="3"] .pr-barra i { scale: 1 1; }
.peca-stud-regua[data-nivel="4"] .pr-barra i { scale: .58 1; }
.peca-stud-regua:is([data-nivel="3"], [data-nivel="4"]) .pr-chip { opacity: 1; scale: 1; transition: opacity .25s var(--p-fade) .12s, scale var(--p-volta) var(--p-mola) .12s; }
.peca-stud-regua:not([data-nivel="0"]) .pr-cartao, .peca-stud-regua:not([data-nivel="0"]) .pr-resp { opacity: 0; translate: 0 22px; }
.peca-stud-regua[data-nivel="1"] :is(.pr-lista, .pr-jaya-p) { opacity: 1; translate: 0 0; }
.peca-stud-regua[data-nivel="1"] .pr-sombra-p { opacity: 1; scale: 1; }
.peca-stud-regua[data-nivel="2"] :is(.pr-dica, .pr-jaya-g) { opacity: 1; translate: 0 0; scale: 1; }
.peca-stud-regua:is([data-nivel="2"], [data-nivel="4"]) .pr-chao { opacity: 1; scale: 1; }
.peca-stud-regua[data-nivel="3"] .pr-conq { opacity: 1; translate: 0 0; }
.peca-stud-regua[data-nivel="3"] .pr-conq-est svg { opacity: 1; scale: 1; transition: opacity .2s var(--p-fade) .2s, scale var(--p-volta) var(--p-mola) .2s; }
.peca-stud-regua[data-nivel="3"] .pr-conq-est svg:nth-child(2) { transition-delay: .32s; }
.peca-stud-regua[data-nivel="3"] .pr-conq-est svg:nth-child(3) { transition-delay: .44s; }
.peca-stud-regua[data-nivel="3"] .pr-confete i { opacity: 1; scale: 1; translate: 0 0; transition: opacity .2s var(--p-fade) .3s, scale var(--p-volta) var(--p-mola) .3s, translate var(--p-volta) var(--p-mola) .3s; }
.peca-stud-regua[data-nivel="4"] .pr-nos { opacity: 1; translate: 0 0; }
.peca-stud-regua[data-nivel="4"] .pr-est i { opacity: 1; scale: 1; transition: opacity .2s var(--p-fade) .2s, scale var(--p-volta) var(--p-mola) .2s; }
.peca-stud-regua[data-nivel="4"] .pr-est i:nth-child(2) { transition-delay: .3s; }
.peca-stud-regua[data-nivel="4"] .pr-est i:nth-child(3) { transition-delay: .4s; }
.peca-stud-regua[data-nivel="4"] .pr-jaya { opacity: 1; translate: 0 0; }
/* quem entra espera a saída do anterior e chega com a mola */
.peca-stud-regua[data-nivel="1"] :is(.pr-lista, .pr-jaya-p, .pr-sombra-p), .peca-stud-regua[data-nivel="2"] :is(.pr-dica, .pr-jaya-g),
.peca-stud-regua:is([data-nivel="2"], [data-nivel="4"]) .pr-chao, .peca-stud-regua[data-nivel="3"] .pr-conq, .peca-stud-regua[data-nivel="4"] :is(.pr-nos, .pr-jaya) {
  transition: translate var(--p-volta) var(--p-mola) .1s, opacity .3s var(--p-fade) .1s, scale var(--p-volta) var(--p-mola) .1s; }
.peca-stud-regua:not([data-nivel="0"]) :is(.pr-cartao, .pr-resp) { transition: translate .22s var(--p-fade), opacity .18s var(--p-fade); }
.peca-stud-regua[data-nivel="0"] :is(.pr-cartao, .pr-resp) { transition: translate var(--p-volta) var(--p-mola) .1s, opacity .3s var(--p-fade) .1s; }

/* a escada: cinco degraus que se tocam */
.peca-stud-regua .pr-controle { display: grid; gap: 16px; align-content: center; min-width: 0; }
.peca-stud-regua .pr-agora { font-size: clamp(1.15rem, 1.6vw, 1.4rem); font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; min-height: 4.4em; text-wrap: balance; }
.peca-stud-regua .pr-agora span { display: block; margin-top: 4px; color: #626779; font-size: .72em; font-weight: 600; line-height: 1.35; letter-spacing: 0; text-wrap: pretty; }
.peca-stud-regua .pr-degraus { display: flex; align-items: flex-end; gap: 10px; height: 136px; padding-bottom: 5px; }
.peca-stud-regua .pr-degrau { --d: 5px; --base: #E6DDF8; flex: 1 1 0; max-width: 76px; min-width: 0; display: flex; align-items: flex-start; justify-content: center; padding-top: 9px;
  border: 2px solid #E6DDF8; border-radius: 16px; background: #FFFFFF; color: #3C14A0; font-size: 17px; font-weight: 700; cursor: pointer;
  box-shadow: 0 5px 0 0 #E6DDF8; translate: 0 0;
  transition: translate var(--p-volta) var(--p-mola), box-shadow var(--p-volta) var(--p-mola), background-color .25s, border-color .25s, color .25s; }
.peca-stud-regua .pr-degrau:nth-child(1) { height: 46px; } .peca-stud-regua .pr-degrau:nth-child(2) { height: 66px; } .peca-stud-regua .pr-degrau:nth-child(3) { height: 86px; }
.peca-stud-regua .pr-degrau:nth-child(4) { height: 106px; } .peca-stud-regua .pr-degrau:nth-child(5) { height: 126px; }
.peca-stud-regua .pr-degrau[aria-checked="true"] { --base: #1C0063; border-color: #3C14A0; background: #3C14A0; color: #FFFFFF; box-shadow: 0 5px 0 0 #1C0063; }
.peca-stud-regua .pr-degrau.apertado { translate: 0 5px; box-shadow: 0 0 0 0 var(--base); transition-duration: .055s, .055s, .25s, .25s, .25s; transition-timing-function: linear; }
.peca-stud-regua .pr-pontas { display: flex; justify-content: space-between; gap: 16px; color: #626779; font-size: 13.5px; font-weight: 600; line-height: 1.3; }
.peca-stud-regua .pr-pontas span:last-child { text-align: right; }
/* empilhado com a peça larga (tablet): a superfície tem a altura da peça (acima), então o respiro vem daqui; o
   celular (até 480 px de peça, abaixo) tem o dele */
@media (max-width: 860px) { .peca-stud-regua .pr-dentro { padding-block: 40px; } }
@container (max-width: 480px) {
  .peca-stud-regua .pr-dentro { grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 22px; padding: 42px 16px 22px; }
  .peca-stud-regua .pr-controle { width: 100%; }
  .peca-stud-regua .pr-degraus { gap: 8px; }
}
.peca-stud-regua.ps-reduz *, .peca-stud-regua.ps-reduz { transition: none !important; }
@media (prefers-reduced-motion: reduce) { .peca-stud-regua *, .peca-stud-regua { transition: none !important; } }

/* ── Prova viva: a regra do olho da Jaya e duas poses (tudo debaixo de .peca-stud-jaya) ───────── */
.peca-stud-jaya { position: relative; container-type: inline-size; height: 100%; min-height: 240px; background: #F4EFFC; color: #0F162E;
  font-family: "Urbanist", system-ui, sans-serif; font-weight: 500; }
.peca-stud-jaya *, .peca-stud-jaya *::before { box-sizing: border-box; }
.peca-stud-jaya .pj-dentro { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.35fr); gap: clamp(16px, 3vw, 36px); align-items: center;
  align-content: center; height: 100%; padding: 24px 28px 6px; }
.peca-stud-jaya .pj-regra { align-self: center; display: grid; gap: 10px; padding-bottom: 18px; }
.peca-stud-jaya .pj-rot { color: #626779; font-size: 12.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.peca-stud-jaya .pj-olhos { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
.peca-stud-jaya .pj-olho { display: flex; align-items: center; gap: 11px; min-height: 40px; padding: 4px 12px 4px 4px; border: 2px solid #E6DDF8; border-radius: 16px;
  background: #FFFFFF; font-size: 15px; font-weight: 600; color: #626779;
  transition: border-color .3s cubic-bezier(0.32, 0.72, 0, 1), background-color .3s cubic-bezier(0.32, 0.72, 0, 1), color .3s cubic-bezier(0.32, 0.72, 0, 1); }
.peca-stud-jaya .pj-olho b { color: #0F162E; font-weight: 700; }
.peca-stud-jaya .pj-olho.aceso { border-color: #3C14A0; background: #F1ECFF; color: #3C14A0; }
.peca-stud-jaya .pj-cara { display: grid; place-items: center; flex: none; width: 46px; height: 30px; border-radius: 12px; background: #0B0B10; }
.peca-stud-jaya .pj-cara svg { width: 32px; height: 19px; fill: #FFFFFF; }
.peca-stud-jaya .pj-poses { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: end; }
.peca-stud-jaya .pj-pose { position: relative; display: grid; justify-items: center; align-content: end; margin: 0; padding-bottom: 18px; cursor: pointer; }
.peca-stud-jaya .pj-flutua { position: relative; z-index: 1; display: block; }
.peca-stud-jaya .pj-pose img { display: block; width: auto; height: 186px; max-width: 100%; object-fit: contain; }
.peca-stud-jaya .pj-pose[data-pose="meia-lua"] img { height: 198px; }
.peca-stud-jaya .pj-chao { position: absolute; left: 50%; bottom: 40px; width: 62%; height: 18px; margin-left: -31%; border-radius: 50%; background: #E6DDF8; }
.peca-stud-jaya .pj-pose figcaption { margin-top: 8px; padding: 3px 11px; border-radius: 12px; background: #FFFFFF; color: #0F162E; font-size: 13.5px; font-weight: 700; }
/* crítica 2: o rótulo numa linha só (em 1280 ele quebrava e deixava "CARA" sozinho embaixo) */
.peca-stud-jaya .pj-rot { white-space: nowrap; }
/* v4 + crítica 2: duas colunas (container de 521 px pra cima: 578 a 648 px no capítulo, 745 no tablet). As poses
   crescem pra ocupar a superfície, mas pela largura da coluna de cada pose (--pj-col, a partir do container): a Feliz
   (312×420, mais larga) é a que encosta na coluna; a Focada segue a Feliz na mesma proporção (214/228), então as duas
   encolhem juntas e o corpo fica do mesmo tamanho. Antes a altura era fixa e o max-width encolhia só a Feliz por dentro
   da caixa (em 1280: 184 px de imagem visível contra 214 da Focada). Coluna: (container − 2 × 20 de respiro − 32 de vão)
   × 1,35/2,3, menos o vão de 6 px entre as poses, dividida por 2. */
@container (min-width: 521px) {
  .peca-stud-jaya .pj-dentro { gap: 32px; padding-inline: 20px; }
  .peca-stud-jaya .pj-poses { gap: 6px; }
  .peca-stud-jaya .pj-pose { --pj-col: calc((100cqi - 72px) * 0.29348 - 3px); }
  .peca-stud-jaya .pj-pose img { max-width: none; height: min(214px, calc(var(--pj-col) * 1.2636)); }
  .peca-stud-jaya .pj-pose[data-pose="meia-lua"] img { height: min(228px, calc(var(--pj-col) * 1.3462)); }
}
/* coluna da regra mais estreita (1280: ~210 px): a letra do rótulo aperta um pouco pra caber na linha */
@container (max-width: 640px) { .peca-stud-jaya .pj-rot { letter-spacing: .04em; } }
/* empilhado (tablet): a superfície tem a altura da peça; respiro de ~40 px em cima e embaixo (a pose já tem 18) */
@media (max-width: 860px) { .peca-stud-jaya .pj-dentro { padding-block: 40px 22px; } }
@container (max-width: 520px) {
  .peca-stud-jaya .pj-dentro { grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 18px 14px 0; }
  .peca-stud-jaya .pj-regra { padding-bottom: 0; }
  .peca-stud-jaya .pj-olhos { grid-template-columns: 1fr 1fr; }
  .peca-stud-jaya .pj-olho { gap: 8px; padding-right: 8px; font-size: 13.5px; line-height: 1.15; }
  .peca-stud-jaya .pj-cara { width: 40px; height: 28px; border-radius: 11px; }
  .peca-stud-jaya .pj-cara svg { width: 27px; height: 16px; }
  .peca-stud-jaya .pj-pose img { height: 164px; }
  .peca-stud-jaya .pj-pose[data-pose="meia-lua"] img { height: 174px; }
  .peca-stud-jaya .pj-chao { bottom: 38px; }
}
@media (prefers-reduced-motion: reduce) { .peca-stud-jaya *, .peca-stud-jaya { transition: none !important; } }

/* ── O print de desempenho é de um perfil de vitrine (fictício): o selo "exemplo" fica na tela, não só no alt ── */
/* Crítica 1: no capítulo ele sai de cima do print (cobria o "Velocidade") e vira legenda embaixo da mídia, no molde
   do selo de IA da casca: mono, pequena, num espaço que o quadro reserva. A cortina cobre o quadro inteiro, então a
   legenda aparece junto com o print. Fora do capítulo (sem .cap-quadro), o selo de antes. */
[data-slot="caso"][data-de="stud"] .cap-quadro:has(> .prova-midia > img[src$="stud/desempenho.webp"]) { padding-bottom: 34px; }
/* o print tem 874×1093 (pouco mais alto que largo): no celular a coluna (350 px) limita a largura antes da altura da
   casca (66svh) e o "contain" deixava 60 px de faixa lilás em cima e embaixo. A largura sai da altura da casca na
   proporção do print (874/1093), com o teto da coluna, e a altura acompanha (a proporção vem dos atributos da img, então
   vale antes de a imagem preguiçosa chegar): 547×684 em 1440×900, como antes; 350×438 no celular. */
[data-slot="caso"][data-de="stud"] .cap-tela--retrato > img[src$="stud/desempenho.webp"] { width: calc(var(--cap-retrato-altura) * 0.7996); max-width: 100%; height: auto; }
[data-slot="caso"][data-de="stud"] .cap-quadro:has(> .prova-midia > img[src$="stud/desempenho.webp"])::after {
  content: "Exemplo · perfil de vitrine"; position: absolute; left: 50%; bottom: 0; translate: -50% 0; white-space: nowrap;
  font: 500 11px/1.2 var(--t-mono, ui-monospace, monospace); letter-spacing: .08em; text-transform: uppercase; color: #626779; }
[data-slot="caso"][data-de="stud"] :not(.cap-quadro) > :is(.prova-midia, .prova-tela):has(> img[src$="stud/desempenho.webp"])::before {
  content: "exemplo"; position: absolute; z-index: 2; right: 12px; bottom: 12px; padding: 4px 10px; border-radius: 14px;
  background: #FFFFFF; box-shadow: 0 0 0 1.5px #E4E5EA; color: #626779; font: 600 12.5px/1.2 "Urbanist", system-ui, sans-serif; }

/* ── Acabamento: o degrau do app na página inteira (entra no fim da troca) ─────────────── */
/* o que se toca afunda os px do degrau, sem subir no hover e sem encolher */
html[data-tema="stud"] .botao:hover { translate: 0 0; }
html[data-tema="stud"] .botao:active { translate: 0 var(--f-degrau); box-shadow: 0 0 0 0 var(--degrau-cor), var(--f-sombra); transition-duration: .055s; }
html[data-tema="stud"] .botao--linha:active { box-shadow: 0 0 0 0 var(--c-linha), var(--f-sombra); }
/* o número com degrau das artes de marco: face violeta sobre a base violeta forte */
html[data-tema="stud"] .prova-numero, html[data-tema="stud"] .resultado dt { text-shadow: 0 .065em 0 var(--degrau-cor); transition: text-shadow .5s cubic-bezier(0.32, 0.72, 0, 1); }
`
};
const ESTRELA = "M12 2.5l2.8 6.1 6.7.7-5 4.5 1.4 6.6L12 17l-5.9 3.4 1.4-6.6-5-4.5 6.7-.7z";
const estrela = () => `<span class="ps-est"><svg class="vazia" viewBox="0 0 24 24" aria-hidden="true"><path d="${ESTRELA}"/></svg><svg class="cheia" viewBox="0 0 24 24" aria-hidden="true"><path d="${ESTRELA}"/></svg></span>`;
const olhos = () => `<span class="ps-olhos"><svg class="neutro" viewBox="0 0 40 24" aria-hidden="true"><ellipse cx="11" cy="12" rx="6" ry="8.5"/><ellipse cx="29" cy="12" rx="6" ry="8.5"/></svg><svg class="feliz" viewBox="0 0 40 24" aria-hidden="true"><path d="M4 17C5 7 17 7 18 17C15 13 7 13 4 17Z"/><path d="M22 17C23 7 35 7 36 17C33 13 25 13 22 17Z"/></svg></span>`;
const CADEADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="5" y="10" width="14" height="10" rx="3.5" fill="currentColor"/></svg>';
const ALTERNATIVAS = [["A", "café"], ["B", "fácil", true], ["C", "saída"], ["D", "país"]];
function pecaHero() {
  const alts = ALTERNATIVAS.map(([l, p, certa], i) => `<button type="button" class="ps-alt" role="radio" aria-checked="false" tabindex="${i ? -1 : 0}" data-aperta${certa ? " data-certa" : ""} data-letra="${l}" data-palavra="${p}"><span class="ps-letra" aria-hidden="true">${l}</span>${p}</button>`).join("");
  return `<div class="peca-stud" data-app="claro">
  <div class="ps-topo">
    <span class="ps-exemplo">exemplo</span>
    <span class="ps-chao" aria-hidden="true"><i></i>chão <b>#F3F3F6</b></span>
    <button type="button" class="ps-interruptor" role="switch" aria-checked="false" data-aperta><span class="ps-int-trilho" aria-hidden="true"><span class="ps-int-bola"></span></span>Escuro</button>
  </div>
  <div class="ps-corpo">
    <div class="ps-trilha" aria-hidden="true">
      <span class="ps-no ps-no--p ps-no--feito">${olhos()}<span class="ps-estrelas">${estrela()}${estrela()}${estrela()}</span></span>
      <span class="ps-caminho"></span>
      <span class="ps-no ps-no--atual">${olhos()}<span class="ps-estrelas">${estrela()}${estrela()}${estrela()}</span></span>
      <span class="ps-caminho"></span>
      <span class="ps-no ps-no--p ps-no--bloq">${CADEADO}</span>
    </div>
    <div class="ps-cartao">
      <div class="ps-q-cab"><span class="ps-q-rot">Português</span><span class="ps-retorno"><i></i><span>Questão 4</span></span></div>
      <p class="ps-q" id="ps-q">Qual palavra leva acento pela mesma regra de “cadáver”?</p>
      <div class="ps-alts" role="radiogroup" aria-labelledby="ps-q">${alts}</div>
      <button type="button" class="ps-responder" aria-disabled="true" data-aperta>Responder</button>
    </div>
  </div>
  <p class="ps-falado" aria-live="polite"></p>
</div>`;
}
const CONFETE = [
  [22, 96, 30, 40, -24, "#FFB238"],
  [52, 84, 10, 50, 18, "#3C14A0"],
  [128, 86, -10, 48, -16, "#06A542"],
  [158, 104, -30, 36, 32, "#FFB238"],
  [12, 150, 40, 10, 12, "#B9A6F2"],
  [166, 158, -40, 6, -30, "#3C14A0"],
  [26, 262, 34, -30, 40, "#06A542"],
  [150, 270, -30, -34, -12, "#FFB238"],
  [86, 292, 0, -40, 24, "#B9A6F2"],
  [104, 252, -10, -44, -38, "#FFB238"]
];
const estrelaRegua = () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ESTRELA}"/></svg>`;
function pecaRegua() {
  const degraus = [0, 1, 2, 3, 4].map((n) => `<button type="button" class="pr-degrau" role="radio" aria-checked="${n ? "false" : "true"}" tabindex="${n ? -1 : 0}" aria-label="Nível ${n}" data-n="${n}">${n}</button>`).join("");
  const confete = CONFETE.map(([x, y, dx, dy, r, c]) => `<i style="--x:${x}px;--y:${y}px;--dx:${dx}px;--dy:${dy}px;--r:${r}deg;--c:${c}"></i>`).join("");
  return `<div class="peca-stud-regua" data-nivel="0">
  <span class="pr-exemplo">exemplo</span>
  <div class="pr-dentro">
  <div class="pr-tela" aria-hidden="true">
    <div class="pr-nos">
      <svg viewBox="0 0 184 200" preserveAspectRatio="none"><path d="M53 24 C 104 30, 140 36, 140 56" fill="none" stroke="#D9D0F2" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 9"/></svg>
      <span class="pr-no feito"></span><span class="pr-no atual"></span>
      <span class="pr-est"><i></i><i></i><i></i></span>
    </div>
    <div class="pr-cab"><div class="pr-cab-linha"><span class="pr-cab-nome"></span><span class="pr-chip">5 dias</span></div><div class="pr-barra"><i></i></div></div>
    <div class="pr-cartao"><span class="pr-linha rot"></span><span class="pr-linha"></span><span class="pr-linha curta"></span>
      <span class="pr-alt">A<b></b></span><span class="pr-alt">B<b></b></span><span class="pr-alt">C<b></b></span><span class="pr-alt">D<b></b></span></div>
    <span class="pr-resp"></span>
    <div class="pr-lista"><span class="pr-item"><i></i><b></b><b></b></span><span class="pr-item"><i></i><b></b><b></b></span><span class="pr-item"><i></i><b></b><b></b></span></div>
    <span class="pr-sombra-p"></span>
    <span class="pr-jaya-p"><img src="midia/stud/jaya-frente.webp" alt="" width="300" height="483" loading="lazy" decoding="async"></span>
    <div class="pr-dica"><img src="midia/stud/icone-escudo.webp" alt="" width="160" height="160" loading="lazy" decoding="async"><span class="pr-linha"></span><span class="pr-linha curta"></span></div>
    <span class="pr-chao"></span>
    <span class="pr-jaya-g"><img src="midia/stud/jaya-frente.webp" alt="" width="300" height="483" loading="lazy" decoding="async"></span>
    <div class="pr-confete">${confete}</div>
    <div class="pr-conq"><span class="pr-conq-est">${estrelaRegua()}${estrelaRegua()}${estrelaRegua()}</span><span class="pr-linha"></span><span class="pr-linha curta"></span><span class="pr-conq-bt"></span></div>
    <span class="pr-jaya"><img src="midia/stud/jaya-comemorando.webp" alt="" width="312" height="420" loading="lazy" decoding="async"></span>
  </div>
  <div class="pr-controle">
    <p class="pr-agora" aria-live="polite">Nível 0<span>${NIVEIS[0]}</span></p>
    <div class="pr-degraus" role="radiogroup" aria-label="Nível da régua de intensidade">${degraus}</div>
    <p class="pr-pontas"><span>0: questão</span><span>4: trilha e splash</span></p>
  </div>
  </div>
</div>`;
}
const OLHOS = {
  oval: '<ellipse cx="11" cy="12" rx="6" ry="8.5"/><ellipse cx="29" cy="12" rx="6" ry="8.5"/>',
  "meia-lua": '<path d="M4 17C5 7 17 7 18 17C15 13 7 13 4 17Z"/><path d="M22 17C23 7 35 7 36 17C33 13 25 13 22 17Z"/>',
  amendoa: '<path d="M3.5 8.5L18 13.5C17 18.5 13 20 9.5 19.5C5 18.8 3 14 3.5 8.5Z"/><path d="M36.5 8.5L22 13.5C23 18.5 27 20 30.5 19.5C35 18.8 37 14 36.5 8.5Z"/>',
  circulo: '<circle cx="11" cy="12" r="7"/><circle cx="29" cy="12" r="7"/>'
};
const REGRA = [["oval", "oval", "neutra"], ["meia-lua", "meia-lua", "feliz"], ["amendoa", "amêndoa", "focada"], ["circulo", "círculo", "surpresa"]];
function pecaJaya() {
  const lis = REGRA.map(([k, forma, quer]) => `<li class="pj-olho" data-olho="${k}"><span class="pj-cara"><svg viewBox="0 0 40 24" aria-hidden="true">${OLHOS[k]}</svg></span><span><b>${forma}</b>: ${quer}</span></li>`).join("");
  const pose = (k, src, w, h, nome) => `<figure class="pj-pose" data-pose="${k}"><span class="pj-chao"></span><span class="pj-flutua"><img src="${src}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></span><figcaption>${nome}</figcaption></figure>`;
  return `<div class="peca-stud-jaya"><div class="pj-dentro">
  <div class="pj-regra"><span class="pj-rot">A regra: o olho faz a cara</span><ul class="pj-olhos">${lis}</ul></div>
  <div class="pj-poses">${pose("amendoa", "midia/stud/jaya-frente.webp", 300, 483, "Focada")}${pose("meia-lua", "midia/stud/jaya-comemorando.webp", 312, 420, "Feliz")}</div>
</div></div>`;
}
function ligaJaya(raiz, ctx) {
  const j = raiz.querySelector(".peca-stud-jaya");
  const gsap = ctx?.gsap;
  if (!j || !gsap || ctx?.reduzido) return void 0;
  const lis = [...j.querySelectorAll(".pj-olho")];
  const poses = [...j.querySelectorAll(".pj-pose")];
  const li = (k) => lis.find((l) => l.dataset.olho === k);
  const desf = [];
  const on = (el, ev, fn) => {
    el.addEventListener(ev, fn);
    desf.push(() => el.removeEventListener(ev, fn));
  };
  const respiros = poses.map((p) => {
    const corpo = p.querySelector(".pj-flutua");
    const chao = p.querySelector(".pj-chao");
    return gsap.timeline({ paused: true, repeat: -1, yoyo: true, defaults: { duration: 1.7, ease: "sine.inOut" } }).to(corpo, { y: -6 }, 0).to(chao, { scaleX: 0.9, opacity: 0.75 }, 0);
  });
  const pula = (p) => {
    const img = p.querySelector("img");
    const l = li(p.dataset.pose);
    if (gsap.isTweening(img)) return;
    lis.forEach((x) => x.classList.toggle("aceso", x === l));
    gsap.timeline().to(img, { y: -22, duration: 0.2, ease: "power2.out" }).to(img, { y: 0, duration: 0.6, ease: "back.out(3)" });
  };
  const r = j.getBoundingClientRect();
  const abaixo = r.top > innerHeight;
  let entrou = !abaixo;
  const rot = j.querySelector(".pj-rot");
  const legendas = poses.map((p) => p.querySelector("figcaption"));
  if (abaixo) {
    gsap.set([rot, ...lis], { opacity: 0, x: -14 });
    gsap.set(poses.map((p) => p.querySelector(".pj-flutua")), { opacity: 0, y: 46 });
    gsap.set(poses.map((p) => p.querySelector(".pj-chao")), { scaleX: 0.3, opacity: 0 });
    gsap.set(legendas, { opacity: 0, y: 8 });
  }
  const entra = () => {
    if (entrou) return;
    entrou = true;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to([rot, ...lis], { opacity: 1, x: 0, duration: 0.5, stagger: 0.07 }, 0);
    poses.forEach((p, i) => {
      const t = 0.35 + i * 0.2;
      tl.to(p.querySelector(".pj-chao"), { scaleX: 1, opacity: 1, duration: 0.5 }, t);
      tl.to(p.querySelector(".pj-flutua"), { opacity: 1, y: 0, duration: 0.75, ease: "back.out(1.7)" }, t);
      tl.to(p.querySelector("figcaption"), { opacity: 1, y: 0, duration: 0.4 }, t + 0.3);
      tl.add(() => li(p.dataset.pose)?.classList.add("aceso"), t + 0.45);
    });
    tl.add(() => lis.forEach((x) => x.classList.remove("aceso")), "+=1.4");
    tl.add(() => respiros.forEach((x, i) => desf.push(/* @__PURE__ */ ((d) => () => d.kill())(gsap.delayedCall(i * 0.8, () => x.play())))), "<");
    desf.push(() => tl.kill());
  };
  const quadro = raiz.closest(".cap-quadro");
  const aberta = () => !quadro || "aberta" in quadro.dataset || quadro.classList.contains("cap-abrindo");
  let mo = null;
  if (!entrou && quadro && !aberta()) {
    on(raiz, "cap:aberta", entra);
    if (typeof MutationObserver === "function") {
      mo = new MutationObserver(() => {
        if (!quadro.classList.contains("cap-abrindo")) return;
        mo.disconnect();
        mo = null;
        const dc = gsap.delayedCall(0.38, entra);
        desf.push(() => dc.kill());
      });
      mo.observe(quadro, { attributes: true, attributeFilter: ["class"] });
    }
  }
  const io = new IntersectionObserver((ents) => {
    const e = ents[ents.length - 1];
    if (!e) return;
    if (e.isIntersecting && e.intersectionRatio >= 0.35) {
      if (!entrou) {
        if (aberta() && !mo) entra();
      } else respiros.forEach((x) => x.play());
    } else if (!e.isIntersecting && entrou) respiros.forEach((x) => x.pause());
  }, { threshold: [0, 0.35] });
  io.observe(j);
  for (const p of poses) on(p, "click", () => pula(p));
  for (const l of lis) on(l, "pointerenter", () => {
    const p = poses.find((x) => x.dataset.pose === l.dataset.olho);
    if (p) pula(p);
  });
  return () => {
    io.disconnect();
    mo?.disconnect();
    respiros.forEach((x) => x.kill());
    desf.splice(0).forEach((f) => f());
  };
}
const NIVEIS = [
  "Questão, pagamento e formulário: branco limpo, zero decoração.",
  "Home, listas e escolha do cargo: branco com acento roxo e a Jaya pontual.",
  "Onboarding e dicas da Jaya: a Jaya presente e ícones 3D, ainda limpo.",
  "Conquista, sequência e fim de capítulo: comemoração, dourado e confete.",
  "Splash, trilha e marketing: o épico liberado."
];
function aperto(raiz, on, seletor) {
  const soltar = (b) => {
    if (!b?.classList.contains("apertado")) return;
    const falta = Math.max(0, 90 - (performance.now() - (b._apertou || 0)));
    clearTimeout(b._solta);
    b._solta = setTimeout(() => b.classList.remove("apertado"), falta);
  };
  const apertar = (b) => {
    clearTimeout(b._solta);
    b._apertou = performance.now();
    b.classList.add("apertado");
  };
  const soltaTodos = () => raiz.querySelectorAll(".apertado").forEach(soltar);
  on(raiz, "pointerdown", (e) => {
    const b = e.target.closest(seletor);
    if (!b || !raiz.contains(b) || b.getAttribute("aria-disabled") === "true" || b.dataset.trava) return;
    apertar(b);
  });
  on(document, "pointerup", soltaTodos);
  on(document, "pointercancel", soltaTodos);
  on(raiz, "keydown", (e) => {
    if (e.repeat || e.key !== " " && e.key !== "Enter") return;
    const b = e.target.closest(seletor);
    if (b && raiz.contains(b) && b.getAttribute("aria-disabled") !== "true" && !b.dataset.trava) apertar(b);
    if (e.key === "Enter" && b) setTimeout(() => soltar(b), 0);
  });
  on(raiz, "keyup", (e) => {
    if (e.key === " " || e.key === "Enter") soltaTodos();
  });
}
function setas(grupo, on, escolhe) {
  on(grupo, "keydown", (e) => {
    const itens = [...grupo.querySelectorAll('[role="radio"]')];
    const i = itens.indexOf(document.activeElement);
    if (i < 0) return;
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!passo && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const j = e.key === "Home" ? 0 : e.key === "End" ? itens.length - 1 : (i + passo + itens.length) % itens.length;
    itens[j].focus();
    escolhe(itens[j]);
  });
}
function preparaRaiz(raiz, ctx, peca) {
  const papel = raiz.getAttribute("role"), rotulo = raiz.getAttribute("aria-label");
  raiz.removeAttribute("role");
  raiz.removeAttribute("aria-label");
  if (ctx?.reduzido) peca.classList.add("ps-reduz");
  const desf = [() => {
    if (papel) raiz.setAttribute("role", papel);
    if (rotulo) raiz.setAttribute("aria-label", rotulo);
  }];
  const on = (el, ev, fn, o) => {
    el.addEventListener(ev, fn, o);
    desf.push(() => el.removeEventListener(ev, fn, o));
  };
  return { on, desfaz: () => {
    for (const f of desf.splice(0)) f();
  } };
}
function ligaHero(raiz, ctx) {
  const p = raiz.querySelector(".peca-stud");
  if (!p) return void 0;
  const { on, desfaz } = preparaRaiz(raiz, ctx, p);
  const alts = [...p.querySelectorAll(".ps-alt")];
  const responder = p.querySelector(".ps-responder");
  const chave = p.querySelector(".ps-interruptor");
  const retorno = p.querySelector(".ps-retorno span");
  const chao = p.querySelector(".ps-chao b");
  const falado = p.querySelector(".ps-falado");
  let escolhida = null;
  aperto(p, on, "[data-aperta]");
  const escolhe = (b) => {
    if (p.dataset.resultado) return;
    escolhida = b;
    for (const a of alts) {
      const sim = a === b;
      a.setAttribute("aria-checked", String(sim));
      a.tabIndex = sim ? 0 : -1;
    }
    responder.setAttribute("aria-disabled", "false");
  };
  const responde = (calado) => {
    const certa = alts.find((a) => "certa" in a.dataset);
    const acertou = escolhida === certa;
    certa.classList.add("certa");
    if (!acertou) escolhida.classList.add("errada");
    for (const a of alts) a.dataset.trava = "1";
    p.dataset.resultado = acertou ? "certo" : "errado";
    p.dataset.estrelas = acertou ? "3" : "1";
    retorno.textContent = acertou ? "Acertou" : `Era a ${certa.dataset.letra}`;
    responder.textContent = "De novo";
    if (!calado) falado.textContent = acertou ? "Acertou. Três estrelas no nó." : `Errou: a certa era a ${certa.dataset.letra}, ${certa.dataset.palavra}. Uma estrela no nó.`;
  };
  const reinicia = (calado) => {
    escolhida = null;
    delete p.dataset.resultado;
    delete p.dataset.estrelas;
    alts.forEach((a, i) => {
      a.classList.remove("certa", "errada");
      delete a.dataset.trava;
      a.setAttribute("aria-checked", "false");
      a.tabIndex = i ? -1 : 0;
    });
    retorno.textContent = "Questão 4";
    responder.textContent = "Responder";
    responder.setAttribute("aria-disabled", "true");
    if (!calado) falado.textContent = "Questão de novo, sem resposta.";
  };
  for (const a of alts) on(a, "click", () => escolhe(a));
  setas(p.querySelector(".ps-alts"), on, escolhe);
  on(responder, "click", () => {
    if (p.dataset.resultado) reinicia();
    else if (escolhida) responde();
  });
  on(chave, "click", () => {
    const escuro = chave.getAttribute("aria-checked") !== "true";
    chave.setAttribute("aria-checked", String(escuro));
    p.dataset.app = escuro ? "escuro" : "claro";
    chao.textContent = escuro ? "#141024" : "#F3F3F6";
    falado.textContent = escuro ? "Tema escuro do app: o chão é #141024, um violeta quase preto." : "Tema claro do app.";
  });
  const timers = [];
  let demo = false, mexeu = false;
  const depois = (ms, fn) => timers.push(setTimeout(fn, ms));
  const paraDemo = () => {
    mexeu = true;
    if (!demo) return;
    demo = false;
    timers.splice(0).forEach(clearTimeout);
    p.querySelectorAll(".apertado").forEach((b) => b.classList.remove("apertado"));
    reinicia(true);
  };
  on(p, "pointerdown", paraDemo, true);
  on(p, "keydown", paraDemo, true);
  const tocaDemo = () => {
    if (mexeu || demo || ctx?.reduzido || p.dataset.resultado || escolhida) return;
    demo = true;
    const b = alts.find((a) => "certa" in a.dataset);
    depois(0, () => b.classList.add("apertado"));
    depois(170, () => {
      b.classList.remove("apertado");
      escolhe(b);
    });
    depois(1100, () => responder.classList.add("apertado"));
    depois(1270, () => {
      responder.classList.remove("apertado");
      responde(true);
    });
    depois(1270 + 950 + 1200, () => {
      demo = false;
      reinicia(true);
    });
  };
  let io = null;
  if (!ctx?.reduzido && typeof IntersectionObserver === "function") {
    io = new IntersectionObserver((ents) => {
      const e = ents[ents.length - 1];
      if (!e?.isIntersecting) return;
      if (e.intersectionRatio < 0.6 && e.intersectionRect.height < innerHeight * 0.6) return;
      io.disconnect();
      io = null;
      depois(450, tocaDemo);
    }, { threshold: [0, 0.25, 0.5, 0.6, 0.75, 1] });
    io.observe(p);
  }
  return () => {
    io?.disconnect();
    timers.splice(0).forEach(clearTimeout);
    desfaz();
  };
}
function ligaRegua(raiz, ctx) {
  const r = raiz.querySelector(".peca-stud-regua");
  if (!r) return void 0;
  const { on, desfaz } = preparaRaiz(raiz, ctx, r);
  const degraus = [...r.querySelectorAll(".pr-degrau")];
  const agora = r.querySelector(".pr-agora");
  aperto(r, on, ".pr-degrau");
  const escolhe = (b) => {
    const n = +b.dataset.n;
    for (const d of degraus) {
      const sim = d === b;
      d.setAttribute("aria-checked", String(sim));
      d.tabIndex = sim ? 0 : -1;
    }
    r.dataset.nivel = String(n);
    agora.innerHTML = `Nível ${n}<span>${NIVEIS[n]}</span>`;
  };
  for (const d of degraus) on(d, "click", () => escolhe(d));
  setas(r.querySelector(".pr-degraus"), on, escolhe);
  const timers = [];
  let demo = false, mexeu = false, tocou = false;
  const depois = (ms, fn) => timers.push(setTimeout(fn, ms));
  const paraDemo = () => {
    mexeu = true;
    if (!demo) return;
    demo = false;
    timers.splice(0).forEach(clearTimeout);
    r.querySelectorAll(".apertado").forEach((b) => b.classList.remove("apertado"));
    agora.setAttribute("aria-live", "polite");
    escolhe(degraus[0]);
  };
  on(r, "pointerdown", paraDemo, true);
  on(r, "keydown", paraDemo, true);
  const tocaDemo = () => {
    if (tocou || mexeu || demo || ctx?.reduzido || r.dataset.nivel !== "0") return;
    tocou = true;
    demo = true;
    agora.setAttribute("aria-live", "off");
    [1, 2, 3, 4].forEach((n, i) => {
      const t = 250 + i * 900;
      depois(t, () => degraus[n].classList.add("apertado"));
      depois(t + 140, () => {
        degraus[n].classList.remove("apertado");
        escolhe(degraus[n]);
      });
    });
    depois(250 + 3 * 900 + 140 + 1700, () => {
      demo = false;
      escolhe(degraus[0]);
      agora.setAttribute("aria-live", "polite");
    });
  };
  const quadro = raiz.closest(".cap-quadro");
  let io = null;
  if (!ctx?.reduzido) {
    if (quadro && "aberta" in quadro.dataset) depois(300, tocaDemo);
    else if (quadro) on(raiz, "cap:aberta", () => depois(200, tocaDemo), { once: true });
    else if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver((ents) => {
        const e = ents[ents.length - 1];
        if (!e?.isIntersecting || e.intersectionRatio < 0.6) return;
        io.disconnect();
        io = null;
        depois(300, tocaDemo);
      }, { threshold: [0, 0.6] });
      io.observe(r);
    }
  }
  return () => {
    io?.disconnect();
    timers.splice(0).forEach(clearTimeout);
    desfaz();
  };
}
export {
  stdin_default as default
};
