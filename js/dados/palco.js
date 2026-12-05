const LEITURAS = [
  { n: 1080, dia: "14/10", data: "14/10/2026", fonte: "exportação oficial de seguidores" },
  { n: 1845, dia: "14/11", data: "14/11/2026", fonte: "contagem do perfil" },
  { n: 3756, dia: "25/11", data: "25/11/2026", fonte: "contagem do perfil" },
  { n: 5958, dia: "30/11", data: "30/11/2026", fonte: "contagem pública (Apify)" },
  { n: 6701, dia: "01/12", data: "01/12/2026", fonte: "contagem pública (Apify)" }
];
const REELS = [
  { arquivo: "capa-estagio-probatorio.webp", dia: "28/10", n: "84.513", leitura: 1, f: 14 / 31, alt: "A prova que dura três anos" },
  { arquivo: "capa-redacao-molde.webp", dia: "07/11", n: "249.576", leitura: 1, f: 24 / 31, alt: "Molde de redação nota 1000" },
  { arquivo: "capa-posse-30-dias.webp", dia: "15/11", n: "74.577", leitura: 2, f: 1 / 11, alt: "Passou no concurso? Você ainda pode perder a vaga" },
  { arquivo: "capa-prf-3-motivos.webp", dia: "23/11", n: "111.525", leitura: 2, f: 9 / 11, alt: "3 motivos pra você NÃO querer ser PRF" },
  { arquivo: "capa-lei-de-drogas.webp", dia: "27/11", n: "51.685", leitura: 3, f: 2 / 5, alt: "Lei de Drogas em 30 segundos" },
  { arquivo: "capa-pf-3-motivos.webp", dia: "28/11", n: "72.497", leitura: 3, f: 3 / 5, alt: "3 motivos pra você NÃO querer ser da PF" }
];
const LEGENDA = [
  "Em 14/10, nenhum dos seis Reels que passaram de 50 mil tinha ido ao ar.",
  "Entre 14/10 e 14/11 foram ao ar dois dos seis: em 28/10 e 07/11.",
  "Entre 14/11 e 25/11, mais dois: em 15/11 e 23/11.",
  "Entre 25/11 e 30/11, mais dois: em 27/11 e 28/11.",
  "Os seis Reels acima de 50 mil reproduções, contados em 01/12."
];
const MAIOR = 6701;
const ULTIMA = LEITURAS.length - 1;
const milhar = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const fase = (r, i) => r.leitura > i ? "futuro" : r.leitura === i ? "novo" : "antes";
const rotuloCapa = (r, i) => i === ULTIMA ? r.n : r.dia;
const reduzMovimento = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function digitos(n) {
  const s = String(n).padStart(4, "0");
  const fita = (d, k) => `<span class="od" style="--k:${k}"><span class="od-fita" style="--d:${d}">${[..."0123456789"].map((c) => `<i data-t="${c}">${c}</i>`).join("")}</span></span>`;
  return `${fita(s[0], 0)}<span class="od-ponto" data-t=".">.</span>${fita(s[1], 1)}${fita(s[2], 2)}${fita(s[3], 3)}`;
}
function placar() {
  const i = reduzMovimento() ? ULTIMA : 0;
  const l = LEITURAS[i];
  const degraus = LEITURAS.map((x, k) => {
    const h = Math.max(0.1, x.n / MAIOR * 0.9).toFixed(3);
    const marcado = k === i;
    return `<button type="button" role="radio" class="placar-degrau" data-i="${k}" style="--h:${h};--k:${k}" aria-checked="${marcado}"${marcado ? " data-marca" : ""} tabindex="${marcado ? 0 : -1}" aria-label="${milhar(x.n)} seguidores em ${x.data}">
      <span class="placar-coluna"><span class="placar-valor">${milhar(x.n)}</span><span class="placar-bloco"></span></span>
      <span class="placar-quando">${x.dia}</span></button>`;
  }).join("");
  const capas = REELS.map((r, k) => `<li class="placar-capa" data-fase="${fase(r, i)}" style="--k:${k}">
      <img src="midia/palco/${r.arquivo}" alt="" width="720" height="1280" decoding="async"><span>${rotuloCapa(r, i)}</span></li>`).join("");
  const dica = "Aponte ou toque num dia da escada pra ver o perfil naquela data.";
  return `<div class="peca-palco placar"${i === ULTIMA ? " data-ouro" : ""} data-vendo="${i}">
  <div class="placar-in">
    <div class="placar-topo">
      <p class="placar-selo"><span>Seguidores no Instagram</span><button class="info placar-info" type="button" aria-label="Como usar o placar" aria-describedby="balao" data-info="${dica}"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.3v3.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="5" r=".95" fill="currentColor"/></svg></button></p>
      <p class="placar-numero"><span class="so-leitor" data-placar="leitor">${milhar(l.n)} seguidores em ${l.data}, ${l.fonte}</span><span class="placar-digitos" aria-hidden="true">${digitos(l.n)}</span></p>
      <p class="placar-data" aria-hidden="true">em <b data-placar="data">${l.data}</b>, <span data-placar="fonte">${l.fonte}</span></p>
    </div>
    <div class="placar-meio" aria-hidden="true">
      <ol class="placar-capas">${capas}</ol>
      <p class="placar-legenda" data-placar="legenda">${LEGENDA[i]}</p>
    </div>
    <div class="placar-escada" role="radiogroup" aria-label="Leituras de seguidores, de 14/10 a 01/12/2026">${degraus}</div>
  </div>
</div>`;
}
function mostraLeitura(p, i) {
  if (+p.dataset.vendo === i && p.dataset.vendo !== void 0 && p.querySelector(".placar-degrau[data-marca]")) return;
  const l = LEITURAS[i];
  const s = String(l.n).padStart(4, "0");
  p.querySelectorAll(".od-fita").forEach((f, k) => f.style.setProperty("--d", s[k]));
  p.toggleAttribute("data-ouro", i === LEITURAS.length - 1);
  p.querySelector('[data-placar="data"]').textContent = l.data;
  p.querySelector('[data-placar="fonte"]').textContent = l.fonte;
  p.querySelector('[data-placar="leitor"]').textContent = `${milhar(l.n)} seguidores em ${l.data}, ${l.fonte}`;
  p.querySelector('[data-placar="legenda"]').textContent = LEGENDA[i];
  if (!reduzMovimento() && typeof Element.prototype.animate === "function") {
    for (const el of p.querySelectorAll(".placar-data, .placar-legenda")) {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 160, easing: "cubic-bezier(0.32, 0.72, 0, 1)", fill: "backwards" });
    }
  }
  p.querySelectorAll(".placar-capa").forEach((c, k) => {
    c.dataset.fase = fase(REELS[k], i);
    c.querySelector("span").textContent = rotuloCapa(REELS[k], i);
  });
  p.querySelectorAll(".placar-degrau").forEach((d, k) => d.toggleAttribute("data-marca", k === i));
  p.dataset.vendo = i;
}
function vai(p, i) {
  p.querySelectorAll(".placar-degrau").forEach((d, k) => {
    d.setAttribute("aria-checked", String(k === i));
    d.tabIndex = k === i ? 0 : -1;
  });
  mostraLeitura(p, i);
}
const PASSO = 400;
function bemVisto(b) {
  const v = Math.max(0, Math.min(b.bottom, innerHeight) - Math.max(b.top, 0));
  if (b.height && v >= 0.5 * b.height) return true;
  return b.top >= 0 && v >= Math.min(0.5 * b.height, 0.22 * innerHeight);
}
const T = (i) => i * PASSO;
function agendaSubida(p, em) {
  REELS.forEach((r, k) => em(T(r.leitura - 1) + r.f * PASSO, () => {
    p.querySelectorAll(".placar-capa")[k].dataset.fase = "novo";
  }));
  for (let i = 1; i <= ULTIMA; i++) em(T(i), () => vai(p, i));
}
let subida = null;
function sobe(ctx) {
  const p = document.querySelector('[data-slot="hero-midia"] .placar');
  if (!p || p.hasAttribute("data-subiu")) return null;
  if (!bemVisto(p.getBoundingClientRect())) return null;
  p.setAttribute("data-subiu", "");
  vai(p, 0);
  const tl = ctx.gsap.timeline();
  agendaSubida(p, (ms, fn) => tl.call(fn, null, ms / 1e3));
  subida = tl;
  return tl;
}
function ligaPlacar(raiz, ctx) {
  const p = raiz.querySelector(".placar");
  if (!p) return void 0;
  const papel = [raiz.getAttribute("role"), raiz.getAttribute("aria-label")];
  raiz.setAttribute("role", "group");
  raiz.setAttribute("aria-label", "Placar de seguidores do STUD no Instagram");
  const escada = p.querySelector(".placar-escada");
  const degraus = [...p.querySelectorAll(".placar-degrau")];
  const ultimo = degraus.length - 1;
  const ativo = () => Math.max(0, degraus.findIndex((d) => d.getAttribute("aria-checked") === "true"));
  const escolhe = (i, foca) => {
    vai(p, i);
    if (foca) degraus[i].focus();
  };
  let timers = [];
  let olho = null;
  let pendente = false;
  const encerra = () => {
    if (!pendente) return;
    pendente = false;
    timers.forEach(clearTimeout);
    timers = [];
    olho?.disconnect();
    olho = null;
    subida?.kill();
    subida = null;
    escolhe(ultimo);
  };
  const apresenta = () => {
    olho?.disconnect();
    olho = null;
    escolhe(0);
    const em = (ms, fn) => timers.push(setTimeout(fn, ms));
    agendaSubida(p, em);
    em(T(ultimo) + 40, () => {
      pendente = false;
      timers = [];
    });
  };
  if (ctx?.reduzido) escolhe(ultimo);
  else if (p.hasAttribute("data-subiu")) {
    if (subida?.isActive()) {
      pendente = true;
      subida.call(() => {
        pendente = false;
        subida = null;
      });
    } else {
      subida = null;
      escolhe(ultimo);
    }
  } else if (typeof IntersectionObserver === "function") {
    pendente = true;
    escolhe(0);
    olho = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting && bemVisto(e.boundingClientRect))) apresenta();
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] });
    olho.observe(p);
  } else {
    pendente = true;
    apresenta();
  }
  const entra = (e) => {
    if (e.pointerType !== "mouse") return;
    encerra();
    mostraLeitura(p, +e.currentTarget.dataset.i);
  };
  const sai = (e) => {
    if (e.pointerType === "mouse" && !pendente) mostraLeitura(p, ativo());
  };
  const clica = (e) => {
    encerra();
    escolhe(+e.currentTarget.dataset.i);
  };
  const tecla = (e) => {
    const passo = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!passo && e.key !== "Home" && e.key !== "End") return;
    encerra();
    let i;
    if (passo) i = Math.min(ultimo, Math.max(0, ativo() + passo));
    else i = e.key === "Home" ? 0 : ultimo;
    e.preventDefault();
    escolhe(i, true);
  };
  degraus.forEach((d) => {
    d.addEventListener("pointerenter", entra);
    d.addEventListener("click", clica);
  });
  escada.addEventListener("pointerleave", sai);
  escada.addEventListener("keydown", tecla);
  return () => {
    timers.forEach(clearTimeout);
    timers = [];
    olho?.disconnect();
    olho = null;
    degraus.forEach((d) => {
      d.removeEventListener("pointerenter", entra);
      d.removeEventListener("click", clica);
    });
    escada.removeEventListener("pointerleave", sai);
    escada.removeEventListener("keydown", tecla);
    papel[0] ? raiz.setAttribute("role", papel[0]) : raiz.removeAttribute("role");
    papel[1] ? raiz.setAttribute("aria-label", papel[1]) : raiz.removeAttribute("aria-label");
  };
}
const ESTILOS = [
  ["palco", "Palco"],
  ["noite", "Noite"],
  ["caderno", "Caderno"],
  ["print", "Print gigante"],
  ["mundo", "Mundo espaço"]
];
const NOME_ESTILO = Object.fromEntries(ESTILOS);
const POSTS = [
  ["A prova que dura ", "três anos", ""],
  ["3 motivos pra você ", "NÃO", " querer ser PRF"],
  ["Lei de Drogas em ", "30 segundos", ""],
  ["3 motivos pra você ", "NÃO", " querer ser da PF"]
];
const INICIO = [["palco", 2], ["caderno", 1], ["noite", 0]];
const FATIAS = 4;
function arte(estilo, post) {
  const [a, b, c] = POSTS[post];
  return `<div class="rodizio-arte" data-estilo="${estilo}"><span class="rodizio-deco"></span><p class="rodizio-titulo">${a}<em>${b}</em>${c}</p><i class="rodizio-marca"></i></div>`;
}
function fatias(estilo) {
  return Array.from({ length: FATIAS }, (_, k) => `<div class="rodizio-arte rodizio-fatia" data-estilo="${estilo}" style="clip-path:inset(0 ${100 - (k + 1) * (100 / FATIAS)}% 0 ${k * (100 / FATIAS)}%)"></div>`).join("");
}
function celula(estilo, post, i, nova) {
  return `<li class="rodizio-cel" data-estilo="${estilo}" data-post="${post}" style="--i:${i}">${nova ? fatias(estilo) : ""}${arte(estilo, post)}</li>`;
}
function rodizio() {
  const usados = INICIO.slice(0, 2).map(([e]) => e);
  const botoes = ESTILOS.map(([e, nome]) => {
    const k = usados.indexOf(e);
    return `<button type="button" class="rodizio-estilo" data-e="${e}" aria-disabled="${k >= 0}">${nome}<small>${k === 0 ? "na última" : k === 1 ? "na penúltima" : ""}</small></button>`;
  }).join("");
  return `<div class="peca-palco rodizio">
  <p class="rodizio-cab"><span>Como o rodízio funciona</span><span>exemplo</span></p>
  <ol class="rodizio-grade" aria-hidden="true">${INICIO.map(([e, p], i) => celula(e, p, i)).join("")}</ol>
  <p class="rodizio-rot" id="rodizio-rot">Estilo da próxima peça</p>
  <div class="rodizio-estilos" role="group" aria-labelledby="rodizio-rot">${botoes}</div>
  <p class="so-leitor" aria-live="polite" data-rodizio="status"></p>
</div>`;
}
function ligaRodizio(raiz, ctx) {
  const peca = raiz.querySelector(".rodizio");
  if (!peca) return void 0;
  const papel = [raiz.getAttribute("role"), raiz.getAttribute("aria-label")];
  raiz.setAttribute("role", "group");
  raiz.setAttribute("aria-label", "Rodízio de estilos do perfil, exemplo");
  const grade = peca.querySelector(".rodizio-grade");
  const status = peca.querySelector('[data-rodizio="status"]');
  const botoes = [...peca.querySelectorAll(".rodizio-estilo")];
  const mola = getComputedStyle(document.documentElement).getPropertyValue("--mola").trim();
  const curva = mola && CSS.supports("transition-timing-function", mola) ? mola : "cubic-bezier(0.32, 0.72, 0, 1)";
  let cels = [...grade.querySelectorAll(".rodizio-cel")];
  let pendente = null;
  const atualiza = () => {
    const usados = cels.slice(0, 2).map((c) => c.dataset.estilo);
    for (const b of botoes) {
      const k = usados.indexOf(b.dataset.e);
      b.setAttribute("aria-disabled", String(k >= 0));
      b.querySelector("small").textContent = k === 0 ? "na última" : k === 1 ? "na penúltima" : "";
    }
  };
  const termina = () => {
    const f = pendente;
    pendente = null;
    if (f) f();
  };
  const consolida = (cel, saindo) => {
    cel.querySelectorAll(".rodizio-arte").forEach((a) => a.getAnimations().forEach((x) => x.cancel()));
    cel.querySelectorAll(".rodizio-fatia").forEach((f) => f.remove());
    saindo?.remove();
  };
  const publica = (estilo) => {
    termina();
    const naGrade = cels.map((c) => +c.dataset.post);
    const post = POSTS.findIndex((_, k) => !naGrade.includes(k));
    grade.insertAdjacentHTML("afterbegin", celula(estilo, post, 0, true));
    const nova = grade.firstElementChild;
    const saindo = cels[2];
    cels = [nova, ...cels.slice(0, 2)];
    cels.forEach((c, i) => c.style.setProperty("--i", i));
    if (saindo) {
      saindo.style.setProperty("--i", 3);
      saindo.classList.add("sai");
    }
    atualiza();
    status.textContent = `Nova peça no estilo ${NOME_ESTILO[estilo]}. ${NOME_ESTILO[cels[0].dataset.estilo]} e ${NOME_ESTILO[cels[1].dataset.estilo]} ficam travados.`;
    if (ctx?.reduzido || typeof Element.prototype.animate !== "function") {
      consolida(nova, saindo);
      return;
    }
    const anims = [...nova.querySelectorAll(".rodizio-fatia")].map((f, k) => f.animate(
      [{ transform: "translateY(101%)" }, { transform: "translateY(0)" }],
      { duration: 620, delay: k * 60, easing: curva, fill: "backwards" }
    ));
    anims.push(nova.querySelector(".rodizio-arte:not(.rodizio-fatia)").animate(
      [{ opacity: 0, transform: "translateY(8%)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 460, delay: 300, easing: "cubic-bezier(0.32, 0.72, 0, 1)", fill: "backwards" }
    ));
    const fim = () => consolida(nova, saindo);
    pendente = fim;
    Promise.all(anims.map((a) => a.finished)).then(() => {
      if (pendente === fim) termina();
    }, () => {
    });
  };
  let olho = null;
  let auto = [];
  const paraAuto = () => {
    auto.forEach(clearTimeout);
    auto = [];
    olho?.disconnect();
    olho = null;
  };
  const clica = (e) => {
    paraAuto();
    const b = e.currentTarget;
    if (b.getAttribute("aria-disabled") === "true") {
      status.textContent = `${NOME_ESTILO[b.dataset.e]} saiu numa das duas últimas peças.`;
      return;
    }
    publica(b.dataset.e);
  };
  botoes.forEach((b) => b.addEventListener("click", clica));
  if (!ctx?.reduzido && typeof IntersectionObserver === "function") {
    olho = new IntersectionObserver((es) => {
      if (!es.some((x) => x.isIntersecting && x.intersectionRatio >= 0.6)) return;
      olho.disconnect();
      olho = null;
      const b = botoes.find((x) => x.dataset.e === "print" && x.getAttribute("aria-disabled") !== "true") || botoes.find((x) => x.getAttribute("aria-disabled") !== "true");
      if (!b) return;
      auto.push(setTimeout(() => b.classList.add("apertado"), 500));
      auto.push(setTimeout(() => {
        b.classList.remove("apertado");
        publica(b.dataset.e);
        auto = [];
      }, 640));
    }, { threshold: [0.6] });
    olho.observe(peca);
  }
  return () => {
    paraAuto();
    termina();
    botoes.forEach((b) => {
      b.removeEventListener("click", clica);
      b.classList.remove("apertado");
    });
    papel[0] ? raiz.setAttribute("role", papel[0]) : raiz.removeAttribute("role");
    papel[1] ? raiz.setAttribute("aria-label", papel[1]) : raiz.removeAttribute("aria-label");
  };
}
var stdin_default = {
  id: "palco",
  nome: "STUD conteúdo",
  frase: "A marca do STUD no Instagram e o estúdio de conteúdo com agentes de IA que a produz.",
  papel: "Direção de arte e sistema de conteúdo",
  ano: "2026",
  amostra: "#250B92",
  fatos: [
    { rotulo: "Papel", valor: "Direção de arte e o processo de produção" },
    { rotulo: "Período", valor: "Desde out/2026" },
    { rotulo: "Time", valor: "Time pequeno do STUD (marketing, professor e dev), com agentes de IA" },
    { rotulo: "Pilha", valor: "Claude Code, HTML e GSAP, Higgsfield, ElevenLabs" }
  ],
  hero: {
    titulo: "Conteúdo feito de código e agentes.",
    linha: "Desenhei o palco da marca no Instagram e o jeito de produzir: agentes de IA montam e revisam os Reels, e nada vai ao ar sem ok humano.",
    midia: {
      tipo: "vivo",
      alt: "Placar de seguidores do STUD no Instagram: uma escada com cinco leituras públicas, de 1.080 em 14/10/2026 a 6.701 em 01/12/2026, e as capas dos seis Reels que passaram de 50 mil reproduções.",
      html: () => placar(),
      liga: (raiz, ctx) => ligaPlacar(raiz, ctx)
    }
  },
  resultado: [
    { valor: "249.576", rotulo: "reproduções do maior Reels, em 01/12/2026", fonte: "Contagem pública do Reels (Apify), lida em 01/12/2026" }
  ],
  // Ordem dos capítulos (v4, 04/12): a marca primeiro (o marco nos quatro formatos, a regra do ouro), depois a
  // produção (o rodízio de estilos) e por fim o resultado (o vídeo do PRF e as reproduções). O processo vem logo depois
  // e continua do vídeo ("Escolho um Reels que já provou atenção"). Só largura 10 a 12 vale na casca (capítulo largo).
  // (crítica 1) Só o 01 é largo: o 02 (sistema) virou capítulo normal, com a paleta numa coluna de faixas à direita.
  provas: [
    {
      tipo: "tela",
      titulo: "O marco em quatro formatos",
      texto: "Peça de marco tem de chegar igual no feed, no story e na prévia de link. Desenhei o marco como uma página HTML que sai nos quatro formatos de uma vez.",
      midia: {
        src: "midia/palco/marco-2mil-quatro-formatos.webp",
        alt: "A mesma peça de marco do STUD em quatro formatos lado a lado: quadrado, retrato, story e link.",
        largura: 1600,
        altura: 383
      },
      largura: 12
    },
    {
      tipo: "sistema",
      titulo: "O dourado é só pra recompensa",
      texto: "No palco violeta, o ouro fica só no número de marco e no troféu. Escrevi a regra no manual e numa skill, e os marcos saem dela."
    },
    {
      tipo: "vivo",
      titulo: "Um estilo por peça, sem repetir",
      texto: "O time pediu um perfil sem cara de template. Virou regra na produção: cada peça escolhe um estilo de uma lista e não repete o das duas últimas.",
      alt: "Rodízio de estilos do perfil, exemplo",
      html: () => rodizio(),
      liga: (raiz, ctx) => ligaRodizio(raiz, ctx)
    },
    {
      tipo: "video",
      titulo: "Desmontei o que fez um vídeo prender",
      texto: "Um Reels que já tinha provado atenção, refeito plano a plano no assunto do STUD, com o pico no primeiro quadro. 111.525 reproduções.",
      midia: {
        id: "prf-3-motivos",
        capa: "midia/palco/capa-prf-3-motivos.webp",
        alt: 'Reels "3 motivos pra você NÃO querer ser PRF": uma viatura em 3D de blocos numa rodovia.'
      },
      fonte: "Animação 3D de um pack licenciado, montada por agentes, e voz de IA. Reproduções: contagem pública (Apify), lida em 01/12/2026."
    }
  ],
  processo: [
    { titulo: "Referência", texto: "Escolho um Reels que já provou atenção, e os agentes listam os planos." },
    { titulo: "Roteiro", texto: "O Claude escreve. Lei citada leva a fonte conferida, com página ou artigo." },
    { titulo: "Montagem", texto: "Voz no ElevenLabs; um agente monta o vídeo em código, às vezes em lote." },
    { titulo: "Revisão", texto: "Um agente que nunca viu a peça caça defeito na folha de quadros." },
    { titulo: "Portão", texto: "Só vai ao ar com o ok de uma pessoa, peça a peça." }
  ],
  links: [
    { rotulo: "O perfil no Instagram", href: "https://www.instagram.com/studappoficial/" },
    { rotulo: "O Reels do PRF", href: "https://www.instagram.com/reel/DgGhz8CDc0G/" },
    { rotulo: "O Reels da redação", href: "https://www.instagram.com/p/DfdX-ohSUPj/" }
  ],
  sistema: {
    cores: [
      { nome: "Palco", hex: "#250B92", papel: "fundo, topo do degradê do palco" },
      { nome: "Pico do palco", hex: "#3114AB", papel: "superfície e meio do degradê" },
      { nome: "Branco", hex: "#FFFFFF", papel: "texto e face do botão" },
      { nome: "Lado lilás", hex: "#7C5BE8", papel: "a lateral em bloco do número no palco" },
      { nome: "Tarja violeta", hex: "#6B46E8", papel: "palavra em destaque, com texto branco" },
      { nome: "Ouro", hex: "#FFB238", papel: "só recompensa: número de marco e troféu" }
    ],
    tipo: {
      familia: "Urbanist",
      pesos: "900 nos títulos, 600 no texto",
      obs: "título gigante com tracking -0,03em e entrelinha 1,02. O wordmark é SVG, nunca redigitado."
    },
    forma: {
      raio: "16 px no botão e no cartão, 28 px na folha",
      borda: "1,5 px de contorno no selo",
      sombra: "nenhuma macia: o volume vem do degrau",
      degrau: "5 px, sombra dura sem desfoque",
      obs: "o botão branco afunda 5 px no toque, como o bloco do app"
    },
    gesto: "O número que sobe de degrau: a lateral em bloco embaixo do marco, dourado só quando é conquista."
  },
  linhas: {
    cor: "Cor: palco #250B92, ouro só no número",
    tipo: "Tipo: Urbanist 900, tracking -0,03em",
    forma: "Forma: degrau de 5 px, folha de 28 px",
    conteudo: "Conteúdo: o placar, de 1.080 a 6.701"
  },
  // O roteiro padrão + a subida do placar logo depois de a mídia pousar no hero (o `solta` troca a moldura em ~1,55 s e ela assenta até ~2,2 s).
  roteiro: (padrao) => [...padrao, { passo: "sobe", em: 1.85 }],
  passos: { sobe: (ctx) => sobe(ctx) },
  miniatura: () => `<span class="mini mini-palco">
  <span class="mini-palco-num" data-t="6.701">6.701</span>
  <span class="mini-palco-escada" aria-hidden="true"><i style="--h:.16"></i><i style="--h:.25"></i><i style="--h:.5"></i><i style="--h:.8"></i><i class="ouro" style="--h:.9"></i></span>
</span>`,
  pecaViva: {
    id: "palco-placar",
    ideia: "Ao entrar na tela, o placar sobe sozinho uma vez de 1.080 (14/10) a 6.701 (01/12), as capas acendendo na data em que foram ao ar e o ouro só no fim. Depois, o visitante aponta ou toca um degrau da escada de leituras públicas de seguidores (1.080 em 14/10 a 6.701 em 01/12): o degrau afunda 5 px como o botão do app, o número com a lateral em bloco rola até aquela leitura e as capas dos seis Reels acima de 50 mil acendem conforme já estavam no ar. O ouro só acende no último degrau. É a cara do projeto porque o número com degrau é a peça-assinatura dos marcos do perfil, e aqui ele conta o resultado medido."
  },
  fontes: [{ familia: "Urbanist", peso: 900 }, { familia: "Urbanist", peso: 600 }],
  css: `
/* ── Miniatura do frame: o palco com o número e a escada ── */
.mini.mini-palco { display: grid; grid-template-rows: 1fr auto; gap: 0; padding: 10% 9% 0;
  background: repeating-conic-gradient(from -2deg at 50% -12%, rgba(255,255,255,.08) 0deg 2.4deg, transparent 2.4deg 10deg),
    linear-gradient(180deg, #250B92 0%, #3114AB 55%, #3B1CB8 100%); }
.mini-palco-num { position: relative; isolation: isolate; align-self: center; justify-self: start; color: #FFFFFF;
  font: 900 clamp(18px, 2vw, 30px)/1 "Urbanist", system-ui, sans-serif; letter-spacing: -0.04em; }
.mini-palco-num::before { content: attr(data-t); position: absolute; inset: 0; z-index: -1; color: #7C5BE8;
  text-shadow: 0 .03em 0 #7C5BE8, 0 .06em 0 #7C5BE8, 0 .09em 0 #7C5BE8; }
.mini-palco-escada { display: flex; align-items: flex-end; gap: 7%; height: 34%; min-height: 34px; padding-bottom: 9%; }
.mini-palco-escada i { flex: 1; height: calc(var(--h) * 100%); border-radius: 3px; background: rgba(255,255,255,.2); box-shadow: 0 2px 0 #1E0A6B; }
.mini-palco-escada i.ouro { background: #FFB238; box-shadow: 0 2px 0 #9A5800; }

/* ── O placar (peça viva do hero) ── */
.peca-palco.placar { position: absolute; inset: 0; container: placar / size; overflow: hidden; color: #FFFFFF;
  font-family: "Urbanist", system-ui, sans-serif; -webkit-tap-highlight-color: transparent;
  background: radial-gradient(70% 55% at 30% 18%, rgba(128,96,255,.42), rgba(128,96,255,0) 70%),
    linear-gradient(180deg, #250B92 0%, #3114AB 55%, #3B1CB8 100%); }
.placar-in { position: absolute; inset: 0; display: grid; grid-template-rows: auto auto minmax(0, 1fr); row-gap: 3.4cqh;
  padding: 6cqh 5.6cqw 4.6cqh; --num: min(23cqh, 20cqw, 118px); }
.placar-topo { display: grid; justify-items: start; gap: 1.2cqh; }
.placar-selo { display: inline-flex; align-items: center; gap: .1em; padding: .42em .5em .42em .9em; border-radius: 999px; background: rgba(255,255,255,.1); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.26);
  font-size: max(12px, min(2.8cqh, 14px)); font-weight: 700; line-height: 1; letter-spacing: 0; color: #FFFFFF; }
.peca-palco .placar-info { width: 22px; height: 22px; margin: -6px -2px -6px 2px; color: #C9BFF2; }
.peca-palco .placar-info:hover, .peca-palco .placar-info:focus-visible { color: #FFFFFF; }
.peca-palco .placar-info:focus-visible { outline: 2px solid #0D99FF; outline-offset: 1px; }
.placar-numero { margin: 0; font-size: var(--num); line-height: 1; }
.placar-digitos { display: flex; font-weight: 900; letter-spacing: 0; --face: #FFFFFF; --lado: #7C5BE8; --sombra: rgba(14,2,60,.55); }
.placar[data-ouro] .placar-digitos { --face: #FFB238; --lado: #9A5800; --sombra: rgba(154,88,0,.32); }
.od { display: block; width: .58em; height: 1.16em; margin-bottom: -.2em; overflow: hidden; }
.od-ponto { width: .24em; }
.od-fita { display: block; transform: translateY(calc(var(--d) * -10%)); transition: transform var(--mola-t) var(--mola) calc(var(--k) * 45ms); }
.od-fita i, .od-ponto { position: relative; isolation: isolate; display: block; height: 1.16em; line-height: 1.16em; text-align: center;
  font-style: normal; color: var(--face); transition: color .32s cubic-bezier(.32,.72,0,1); }
.od-fita i::before, .od-ponto::before { content: attr(data-t); position: absolute; inset: 0; z-index: -1; color: var(--lado);
  text-shadow: 0 .012em 0 var(--lado), 0 .024em 0 var(--lado), 0 .036em 0 var(--lado), 0 .048em 0 var(--lado), 0 .06em 0 var(--lado), 0 .1em .14em var(--sombra);
  transition: color .32s cubic-bezier(.32,.72,0,1), text-shadow .32s cubic-bezier(.32,.72,0,1); }
.placar-data { font-size: max(12px, min(3cqh, 15px)); font-weight: 600; color: #C9BFF2; line-height: 1.3; }
.placar-data b { font-weight: 800; color: #FFFFFF; font-variant-numeric: tabular-nums; }
.placar-meio { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: end; column-gap: 4cqw; }
.placar-capas { display: flex; gap: max(5px, 1.4cqw); margin: 0; padding: 0; list-style: none; }
.placar-capa { display: grid; gap: 5px; width: calc(min(24cqh, 17cqw) * .5625); transform-origin: 50% 100%;
  transition: transform var(--mola-t) var(--mola) calc(var(--k) * 28ms), opacity .34s cubic-bezier(.32,.72,0,1) calc(var(--k) * 28ms); }
.placar-capa img { display: block; width: 100%; height: auto; aspect-ratio: 9 / 16; object-fit: cover; border-radius: 6px;
  box-shadow: 0 3px 0 #1E0A6B; transition: box-shadow .34s cubic-bezier(.32,.72,0,1); }
.placar-capa span { font-size: 12px; font-weight: 800; line-height: 1; color: #FFFFFF; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
.placar-capa span { transition: opacity .2s cubic-bezier(.32,.72,0,1); }
.placar-capa[data-fase="futuro"] { opacity: .35; transform: translateY(8%) scale(.9); }
.placar-capa[data-fase="futuro"] span { opacity: 0; }
.placar-capa[data-fase="novo"] { transform: translateY(-7%); }
.placar-capa[data-fase="novo"] img { box-shadow: 0 0 0 2px #FFFFFF, 0 5px 0 #7C5BE8; }
.placar-legenda { max-width: 22ch; margin: 0 0 18px auto; font-size: 13px; font-weight: 600; line-height: 1.32; color: #C9BFF2; text-align: right; text-wrap: balance; }
.placar[data-ouro] .placar-legenda { color: #FFFFFF; }
.placar-escada { display: flex; gap: 3cqw; min-height: 0; }
.placar-degrau { flex: 1; display: grid; grid-template-rows: minmax(0, 1fr) auto; row-gap: 15px; min-width: 0; margin: 0; padding: 0; border: 0;
  background: none; color: inherit; font: inherit; cursor: pointer; touch-action: manipulation; }
.placar-degrau:focus-visible { outline: none; }
.placar-coluna { position: relative; }
.placar-bloco { position: absolute; left: 0; right: 0; bottom: 0; height: max(22px, calc(var(--h) * 100%)); border-radius: max(8px, min(2.4cqh, 14px));
  background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.24), 0 5px 0 #1E0A6B;
  transition: transform var(--mola-t) var(--mola), box-shadow .14s cubic-bezier(.32,.72,0,1), background-color .24s cubic-bezier(.32,.72,0,1); }
.placar-valor { position: absolute; left: 0; right: 0; bottom: calc(max(22px, var(--h) * 100%) + 9px); text-align: center;
  font-size: 12.5px; font-weight: 800; line-height: 1; color: #C9BFF2; font-variant-numeric: tabular-nums; transition: color .24s cubic-bezier(.32,.72,0,1), transform var(--mola-t) var(--mola); }
.placar-quando { font-size: max(12px, min(2.8cqh, 13px)); font-weight: 700; line-height: 1; color: #C9BFF2; text-align: center; font-variant-numeric: tabular-nums; }
@media (hover: hover) {
  .placar-degrau:hover .placar-bloco { transform: translateY(-2px); background-color: rgba(255,255,255,.2); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.34), 0 7px 0 #1E0A6B; }
  .placar-degrau:hover .placar-valor { transform: translateY(-2px); color: #FFFFFF; }
  .placar-degrau:hover .placar-quando { color: #FFFFFF; }
}
.placar-degrau:active .placar-bloco { transform: translateY(5px); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.34), 0 0 0 #1E0A6B; transition-duration: .06s; }
.placar-degrau[data-marca] .placar-bloco { transform: translateY(5px); background-color: #FFFFFF; box-shadow: inset 0 0 0 1.5px #FFFFFF, 0 0 0 #C9BFF2; }
.placar-degrau[data-marca] .placar-valor { transform: translateY(5px); color: #FFFFFF; }
.placar-degrau[data-marca] .placar-quando { color: #FFFFFF; font-weight: 800; }
.placar-degrau:last-child[data-marca] .placar-bloco { background-color: #FFB238; box-shadow: inset 0 0 0 1.5px #FFB238, 0 0 0 #9A5800; }
.placar-degrau:last-child[data-marca] .placar-valor { color: #FFB238; }
.placar-degrau:focus-visible .placar-bloco { outline: 2px solid #0D99FF; outline-offset: 4px; }
/* Placar estreito e alto (o palco do celular, ~350×520): a legenda descia numa coluna de 7 linhas ao lado das capas.
   Ela vai pra baixo das capas, na largura toda, e as seis capas dividem a largura (ficam maiores). */
@container placar (max-width: 440px) and (min-height: 341px) {
  .placar-meio { grid-template-columns: minmax(0, 1fr); row-gap: 10px; }
  .placar-capas { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .placar-capa { width: auto; }
  .placar-legenda { max-width: none; min-height: 2.64em; margin: 0; text-align: left; }
  .placar-escada { gap: 2.4cqw; }
}
/* Placar largo (o hero do desktop, ~1320×650 em 1440): em coluna única, a escada (o que se aponta) ficava no pé do
   cartão, abaixo da dobra, e a metade direita do palco ficava vazia. A escada sobe pro lado do número, na mesma faixa,
   e as capas descem pro pé, maiores. */
@container placar (min-width: 900px) and (min-height: 420px) {
  .placar-in { grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas: "topo escada" "meio meio"; column-gap: 7cqw; }
  .placar-topo { grid-area: topo; }
  .placar-escada { grid-area: escada; justify-self: end; width: min(100%, 680px); padding-top: 26px; }
  .placar-meio { grid-area: meio; align-self: end; }
  .placar-capa { width: calc(min(40cqh, 19cqw) * .5625); }
  .placar-legenda { margin-bottom: 26px; }
}
@container placar (max-height: 340px) {
  .placar-in { row-gap: 2.6cqh; padding: 5cqh 4.6cqw 4cqh; --num: min(20cqh, 17cqw); }
  .placar-legenda, .placar-valor, .placar-capa span, .placar-selo > span { display: none; }
  .placar-selo { position: absolute; top: 2.4cqh; right: 2.6cqw; padding: 0; background: none; box-shadow: none; }
  .peca-palco .placar-info { width: 32px; height: 32px; margin: 0; }
  .peca-palco .placar-info svg { width: 18px; height: 18px; }
  .placar-capa { width: calc(25cqh * .5625); }
  .placar-meio { grid-template-columns: auto; }
}

/* ── O rodízio de estilos (prova viva do case) ── */
.peca-palco.rodizio { container: rodizio / inline-size; display: grid; align-content: center; gap: 12px; width: 100%; height: 100%;
  padding: 18px; box-sizing: border-box; color: #FFFFFF; font-family: "Urbanist", system-ui, sans-serif; -webkit-tap-highlight-color: transparent; }
.rodizio-cab { display: flex; justify-content: space-between; gap: 12px; margin: 0; font-size: 12.5px; font-weight: 600; line-height: 1.2; color: #C9BFF2; }
.rodizio-cab span:last-child { padding: .25em .65em; border-radius: 999px; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.26); color: #FFFFFF; font-weight: 700; }
.rodizio-grade { --cel: calc((100% - 12px) / 3); position: relative; margin: 0; padding: 0; list-style: none; overflow: hidden; border-radius: 4px; }
.rodizio-grade::before { content: ""; display: block; width: var(--cel); aspect-ratio: 3 / 4; }
.rodizio-cel { position: absolute; top: 0; left: 0; width: var(--cel); height: 100%; overflow: hidden; border-radius: 4px;
  container-type: inline-size; transform: translateX(calc(var(--i) * (100% + 6px)));
  transition: transform var(--mola-t) var(--mola), opacity .22s cubic-bezier(.4,0,1,1); }
.rodizio-cel.sai { opacity: 0; }
.rodizio-arte { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; padding: 10cqw 9cqw 9cqw; overflow: hidden; }
.rodizio-titulo { position: relative; margin: 0; font-size: max(11.5px, 12.4cqw); font-weight: 900; line-height: 1.12; letter-spacing: -0.03em; text-wrap: balance; }
.rodizio-titulo em { font-style: normal; border-radius: .14em; padding: 0 .12em; margin: 0 -.02em; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.rodizio-marca { position: relative; display: block; width: 34cqw; aspect-ratio: 454 / 149;
  -webkit-mask: url("midia/palco/stud-wordmark.svg") center / contain no-repeat; mask: url("midia/palco/stud-wordmark.svg") center / contain no-repeat; }
.rodizio-deco { position: absolute; pointer-events: none; }
.rodizio-arte[data-estilo="palco"] { color: #FFFFFF; background: repeating-conic-gradient(from -2deg at 50% -12%, rgba(255,255,255,.08) 0deg 2.4deg, transparent 2.4deg 10deg),
  linear-gradient(180deg, #250B92 0%, #3114AB 55%, #3B1CB8 100%); }
.rodizio-arte[data-estilo="palco"] em, .rodizio-arte[data-estilo="noite"] em { background: #6B46E8; color: #FFFFFF; }
.rodizio-arte[data-estilo="palco"] .rodizio-marca, .rodizio-arte[data-estilo="noite"] .rodizio-marca { background: #FFFFFF; }
.rodizio-arte[data-estilo="noite"] { color: #FFFFFF; background: radial-gradient(95% 50% at 50% 108%, rgba(107,70,232,.62), rgba(107,70,232,0) 72%), #0B0B10; }
.rodizio-arte[data-estilo="caderno"] { color: #0F162E; padding-left: 22cqw;
  background: linear-gradient(90deg, transparent 14cqw, #E0574A 14cqw, #E0574A calc(14cqw + 1.5px), transparent calc(14cqw + 1.5px)),
    repeating-linear-gradient(0deg, #E6DDF8 0 1px, transparent 1px 9cqw), repeating-linear-gradient(90deg, #E6DDF8 0 1px, transparent 1px 9cqw), #FFFFFF; }
.rodizio-arte[data-estilo="caderno"] em { background: linear-gradient(180deg, transparent 50%, #C9BFF2 50%, #C9BFF2 92%, transparent 92%); border-radius: 0; }
.rodizio-arte[data-estilo="print"] { color: #0F162E; background: radial-gradient(circle at 78% 86%, #E6DDF8 0 38cqw, transparent calc(38cqw + .5px)), #F1ECFF; }
.rodizio-arte[data-estilo="print"] .rodizio-deco { right: -8cqw; bottom: -50cqw; width: 44cqw; aspect-ratio: 9 / 18.5; border-radius: 7cqw; rotate: -12deg;
  background: linear-gradient(180deg, #340DA0 0 22%, #FFFFFF 22%); box-shadow: 0 0 0 2.4cqw #0F162E; }
.rodizio-arte[data-estilo="print"] em, .rodizio-arte[data-estilo="mundo"] em { padding: 0; }
.rodizio-arte[data-estilo="print"] em { color: #8A68DB; }
.rodizio-arte[data-estilo="mundo"] { color: #0F162E; background: radial-gradient(150% 46% at 50% 112%, #DFDBF6 0 60%, transparent calc(60% + .5px)), #EDEBFA; }
.rodizio-arte[data-estilo="mundo"] em { color: #6B46E8; }
.rodizio-arte[data-estilo="mundo"] .rodizio-deco { right: 12cqw; bottom: 30cqw; width: 22cqw; aspect-ratio: 1; border-radius: 50%; background: #6B46E8;
  box-shadow: 0 0 0 3cqw #EDEBFA, 0 0 0 4.4cqw #C9BFF2; }
.rodizio-arte[data-estilo="caderno"] .rodizio-marca, .rodizio-arte[data-estilo="print"] .rodizio-marca, .rodizio-arte[data-estilo="mundo"] .rodizio-marca { background: #340DA0; }
.rodizio-rot { margin: 6px 0 0; font-size: 12.5px; font-weight: 600; line-height: 1.2; color: #C9BFF2; }
.rodizio-estilos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 8px; padding-bottom: 4px; }
.rodizio-estilo { display: grid; justify-items: start; align-content: center; min-width: 0; min-height: 42px; padding: 0 12px; text-align: left; border: 0; border-radius: 13px;
  background: #FFFFFF; color: #340DA0; font: 800 14.5px/1.05 "Urbanist", system-ui, sans-serif; letter-spacing: -.01em; cursor: pointer;
  box-shadow: 0 4px 0 #C9BFF2; touch-action: manipulation;
  transition: transform .16s cubic-bezier(.32,.72,0,1), box-shadow .16s cubic-bezier(.32,.72,0,1), background-color .24s cubic-bezier(.32,.72,0,1), color .24s cubic-bezier(.32,.72,0,1); }
.rodizio-estilo small { font-size: 12px; font-weight: 700; color: #C9BFF2; }
.rodizio-estilo small:empty { display: none; }
@media (hover: hover) { .rodizio-estilo:not([aria-disabled="true"]):hover { transform: translateY(-1px); box-shadow: 0 5px 0 #C9BFF2; } }
.rodizio-estilo:not([aria-disabled="true"]):active, .rodizio-estilo.apertado { transform: translateY(4px); box-shadow: 0 0 0 #C9BFF2; transition-duration: .06s; }
.rodizio-estilo[aria-disabled="true"] { background: rgba(255,255,255,.06); color: #C9BFF2; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.22); cursor: not-allowed; }
.rodizio-estilo:focus-visible { outline: 2px solid #0D99FF; outline-offset: 3px; }
/* No celular: duas casas grandes e a terceira cortada na borda, com fade (a grade continua). */
@container rodizio (max-width: 340px) {
  .peca-palco.rodizio { padding: 12px 10px; }
  .rodizio-grade { --cel: calc((100% - 6px) / 2.28); -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 30px), transparent);
    mask-image: linear-gradient(90deg, #000 calc(100% - 30px), transparent); }
  .rodizio-estilos { display: flex; flex-wrap: wrap; gap: 10px 8px; }
  .rodizio-estilo { min-height: 40px; padding: 0 12px; font-size: 14px; white-space: nowrap; }
}
@container (max-width: 99px) { .rodizio-deco { display: none; } }
@container (max-width: 120px) { .rodizio-arte { padding: 8cqw 7cqw 8cqw; } .rodizio-arte[data-estilo="caderno"] { padding-left: 19cqw; } .rodizio-titulo { font-size: max(11.5px, 14.6cqw); line-height: 1.08; } }

/* ── A prova "quatro formatos" no celular: em 390 a faixa de 1600×383 vira selo. Ela ganha altura legível e rola na
   horizontal (o formato cortado na borda é o convite). Seletor pela imagem, fora do acabamento: entra com o case. ── */
@media (max-width: 600px) {
  .prova-tela:has(> img[src$="marco-2mil-quatro-formatos.webp"]) { overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain;
    scrollbar-width: none; -webkit-overflow-scrolling: touch; }
  .prova-tela:has(> img[src$="marco-2mil-quatro-formatos.webp"])::-webkit-scrollbar { display: none; }
  .prova-tela > img[src$="marco-2mil-quatro-formatos.webp"] { display: block; width: auto; max-width: none; height: 250px; }
}

@media (prefers-reduced-motion: reduce) {
  .od-fita, .placar-capa, .placar-bloco, .placar-valor, .rodizio-cel, .rodizio-estilo { transition: none !important; }
}

/* ── Acabamento: o palco do hero (raios e brilho lilás) e o número com degrau nos números do case ── */
html[data-tema="palco"] [data-papel="palco"] {
  background-image: radial-gradient(42% 60% at 76% 34%, rgba(128,96,255,.4), rgba(128,96,255,0) 72%);
}
html[data-tema="palco"] [data-papel="palco"]::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: repeating-conic-gradient(from -2deg at 50% -10%, rgba(255,255,255,.06) 0deg 2.4deg, transparent 2.4deg 10deg);
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 45%, transparent 100%); mask-image: linear-gradient(180deg, #000 0%, #000 45%, transparent 100%);
  animation: palco-raios .7s cubic-bezier(.32,.72,0,1) both;
}
@keyframes palco-raios { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 860px) {
  html[data-tema="palco"] [data-papel="palco"] { background-image: radial-gradient(80% 32% at 50% 74%, rgba(128,96,255,.38), rgba(128,96,255,0) 72%); }
}
html[data-tema="palco"] .resultado dt {
  text-shadow: 0 .012em 0 #7C5BE8, 0 .024em 0 #7C5BE8, 0 .036em 0 #7C5BE8, 0 .048em 0 #7C5BE8, 0 .06em 0 #7C5BE8, 0 .1em .14em rgba(14,2,60,.55);
}
/* ── Casca v4 (capítulos, 04/12): as variáveis da casca com os valores do sistema do palco ──
   Superfície da mídia = o pico do palco (cartões e quadros); régua no lilás-destaque; o numeral de cada capítulo é o
   número com degrau (face branca, lateral em bloco #7C5BE8), a peça-assinatura dos marcos. O brilho lilás que ficava
   atrás da .caso-cab saiu: com a frase em tela cheia ele virava um retângulo mais claro (borda visível). */
html[data-tema="palco"] #vista-projeto {
  --cap-midia-superficie: #3114AB;
  --cap-regua-cor: rgba(201,191,242,.62);
  --cap-regua-tinta: #C9BFF2;
  --cap-regua-destaque: #FFFFFF;
  --cap-numeral-cor: #FFFFFF;
  --cap-corpo-cor: #C9BFF2;
}
html[data-tema="palco"] #vista-projeto .cap-num {
  text-shadow: 0 .012em 0 #7C5BE8, 0 .024em 0 #7C5BE8, 0 .036em 0 #7C5BE8, 0 .048em 0 #7C5BE8, 0 .06em 0 #7C5BE8;
}
/* (crítica 1) A paleta é uma coluna de faixas baixas (capítulo normal), sem cara de cartão: as violetas e o branco
   ficam chapados, com o contorno fino da casca; só o ouro tem o degrau de 5 px (o volume é da recompensa, como o
   último degrau do placar). O "Palco" é a cor do fundo da página: contorno a 45% e os raios do palco por dentro
   (o mesmo repeating-conic do hero, a 6%), pra a amostra mostrar o palco e não um buraco. O mesmo brilho vale na
   amostra "Palco" da coluna Cor da ficha. O !important vence o "background:" do atributo style. */
html[data-tema="palco"] .paleta i[style*="#FFB238" i] { box-shadow: inset 0 0 0 1.5px #FFB238, 0 5px 0 #9A5800; }
html[data-tema="palco"] .paleta i[style*="#250B92" i], html[data-tema="palco"] .ficha-tinta[style*="#250B92" i] {
  background-image: repeating-conic-gradient(from -2deg at 50% -40%, rgba(255,255,255,.06) 0deg 2.4deg, transparent 2.4deg 10deg) !important; }
html[data-tema="palco"] .paleta i[style*="#250B92" i] { box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.45); }
/* A superfície do rodízio: o cartão no palco das peças (branco a 7%, contorno de 14%), na altura da peça. */
html[data-tema="palco"] .prova-vivo:has(> .rodizio) { --cap-vivo-altura: 0px; --cap-vivo-altura-largo: 0px;
  background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.14); }
html[data-tema="palco"] .prova-vivo > .peca-palco.rodizio { padding: clamp(18px, 2.2vw, 30px); gap: 14px; }
html[data-tema="palco"] .botao--linha {
  background-color: rgba(255,255,255,.1); border-color: transparent; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.22), 0 5px 0 rgba(255,255,255,.22);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
}
`
};
export {
  stdin_default as default
};
