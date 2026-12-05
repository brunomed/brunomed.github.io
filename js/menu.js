import { gsap, ScrollTrigger, reduz, $, $$, EASE } from "./motion.js";
const TOPO = 80, DESCE = 16, SOBE = 6, ALCANCE = 96, SEGURA = 900;
function criaMenu({ smoother = null, rolagem }) {
  const menu = $("#menu");
  const painel = $("#menu-painel");
  if (!menu) return { vista() {
  }, fecha() {
  }, atualizaTom() {
  }, rele() {
  }, get aberto() {
    return false;
  } };
  const html = document.documentElement;
  let escondido = false, aberto = false, pertoDoTopo = false, seguraAte = 0;
  let ultimoY = rolagem.y(), ancora = ultimoY, sentido = 0;
  let tomFixo = null, fundoLigado = null, fundoPosto = null;
  const marca = menu.querySelector(".menu-marca");
  const ligaFundo = (y) => {
    const l = y > TOPO;
    if (l === fundoLigado) return;
    fundoLigado = l;
    menu.dataset.fundo = l ? "sim" : "nao";
  };
  const poe = (esconde) => {
    if (esconde === escondido) return;
    escondido = esconde;
    menu.style.transition = esconde ? "translate .45s cubic-bezier(0.5, 0, 0.2, 1)" : "translate .7s cubic-bezier(0.19, 1, 0.22, 1)";
    menu.style.translate = esconde ? "0 -110%" : "0 0";
    menu.style.pointerEvents = esconde ? "none" : "";
    menu.dataset.escondido = esconde ? "sim" : "nao";
  };
  const focoDentro = () => {
    try {
      return !!menu.querySelector(":focus-visible");
    } catch {
      return false;
    }
  };
  const podeEsconder = () => !reduz && !aberto && !pertoDoTopo && performance.now() > seguraAte && !focoDentro();
  let tintaPosta = null;
  const tiraTinta = () => {
    if (tintaPosta !== null) {
      tintaPosta = null;
      menu.style.removeProperty("--c-tinta");
    }
  };
  let tela = null;
  const cores = /* @__PURE__ */ new Map();
  const rgba = (s) => {
    if (s.startsWith("rgb")) {
      const m = s.match(/[\d.]+/g);
      return m ? m.map(Number) : null;
    }
    if (cores.has(s)) return cores.get(s);
    let v = null;
    try {
      if (!tela) {
        const c = document.createElement("canvas");
        c.width = c.height = 1;
        tela = c.getContext("2d", { willReadFrequently: true });
      }
      tela.clearRect(0, 0, 1, 1);
      tela.fillStyle = "rgba(0, 0, 0, 0)";
      tela.fillStyle = s;
      tela.fillRect(0, 0, 1, 1);
      const d = tela.getImageData(0, 0, 1, 1).data;
      v = [d[0], d[1], d[2], d[3] / 255];
    } catch {
      v = null;
    }
    cores.set(s, v);
    return v;
  };
  const tomPeloFundo = () => {
    const r = menu.getBoundingClientRect();
    const y = Math.max(2, (escondido ? 0 : r.top) + r.height / 2);
    const largo = innerWidth - 8;
    for (const el of document.elementsFromPoint(innerWidth / 2, y)) {
      if (menu.contains(el) || el.closest("#cursores, #cortina, #menu-painel, .fundo-slot")) continue;
      for (let no = el; no && no.nodeType === 1; no = no.parentElement) {
        const cs = getComputedStyle(no);
        const m = rgba(cs.backgroundColor);
        if (!m || m.length > 3 && +m[3] < 0.6) continue;
        if (no !== document.body && no !== document.documentElement && no.getBoundingClientRect().width < largo) continue;
        const [R, G, B] = m.slice(0, 3).map((v) => {
          const c = +v / 255;
          return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return { tom: 0.2126 * R + 0.7152 * G + 0.0722 * B > 0.32 ? "claro" : "escuro", tinta: cs.color, fundo: `rgb(${m.slice(0, 3).join(", ")})` };
      }
      return null;
    }
    return null;
  };
  let pedido = 0;
  const leTom = () => {
    pedido = 0;
    if (aberto) {
      menu.dataset.tom = "escuro";
      return;
    }
    const f = tomPeloFundo();
    if (f?.fundo && f.fundo !== fundoPosto) {
      fundoPosto = f.fundo;
      menu.style.setProperty("--menu-fundo", f.fundo);
    }
    if (tomFixo) {
      const t = f?.tom || tomFixo;
      if (menu.dataset.tom !== t) menu.dataset.tom = t;
      if (f?.tinta) {
        if (tintaPosta !== f.tinta) {
          tintaPosta = f.tinta;
          menu.style.setProperty("--c-tinta", f.tinta);
        }
      } else tiraTinta();
      return;
    }
    tiraTinta();
    const r = menu.getBoundingClientRect();
    const desl = escondido ? r.top : 0;
    const y = Math.max(2, r.top - desl + r.height / 2), x = innerWidth / 2;
    for (const el of document.elementsFromPoint(x, y)) {
      if (menu.contains(el) || el.closest("#cursores, #cortina, #menu-painel, .fundo-slot")) continue;
      const s = el.closest("[data-tom]");
      if (s) {
        if (menu.dataset.tom !== s.dataset.tom) menu.dataset.tom = s.dataset.tom;
        return;
      }
    }
  };
  const pedeTom = () => {
    if (!pedido) pedido = requestAnimationFrame(leTom);
  };
  let medindo = false;
  const aoMedir = () => {
    medindo = true;
  };
  const aoMedido = () => {
    medindo = false;
    const y = rolagem.y();
    ultimoY = y;
    ancora = y;
    ligaFundo(y);
    pedeTom();
  };
  ScrollTrigger.addEventListener("refreshInit", aoMedir);
  ScrollTrigger.addEventListener("refresh", aoMedido);
  const aoRolar = () => {
    if (medindo) return;
    const y = rolagem.y();
    const d = y - ultimoY;
    ultimoY = y;
    ligaFundo(y);
    pedeTom();
    if (!d) return;
    const agora = d > 0 ? 1 : -1;
    if (agora !== sentido) {
      sentido = agora;
      ancora = y - d;
    }
    if (y < TOPO || sentido < 0 && ancora - y > SOBE) poe(false);
    else if (sentido > 0 && y - ancora > DESCE && podeEsconder()) poe(true);
  };
  const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: aoRolar });
  ligaFundo(rolagem.y());
  const aoPonteiro = (e) => {
    if (e.pointerType !== "mouse") return;
    const perto = e.clientY < ALCANCE;
    if (perto === pertoDoTopo) return;
    pertoDoTopo = perto;
    if (perto) poe(false);
  };
  const aoSair = () => {
    pertoDoTopo = false;
  };
  const aoFoco = () => poe(false);
  const aoClique = () => {
    seguraAte = performance.now() + SEGURA;
  };
  addEventListener("pointermove", aoPonteiro, { passive: true });
  document.documentElement.addEventListener("mouseleave", aoSair);
  menu.addEventListener("focusin", aoFoco);
  menu.addEventListener("click", aoClique);
  const relogio = setInterval(pedeTom, 450);
  const botoes = () => $$('[aria-controls="menu-painel"]');
  let ultimoFoco = null, tlPainel = null;
  const focaveis = () => $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', painel).filter((e) => e.offsetParent !== null || e === document.activeElement);
  const prende = (e) => {
    if (!aberto) return;
    if (e.key === "Escape") {
      e.preventDefault();
      fecha();
      return;
    }
    if (e.key !== "Tab") return;
    const lista = focaveis();
    if (!lista.length) return;
    const i = lista.indexOf(document.activeElement);
    const prox = e.shiftKey ? i <= 0 ? lista.length - 1 : i - 1 : i === lista.length - 1 ? 0 : i + 1;
    e.preventDefault();
    lista[prox].focus();
  };
  const travaRoda = (e) => {
    if (aberto && !painel.contains(e.target)) {
      e.preventDefault();
    }
  };
  function abre() {
    if (!painel || aberto) return;
    aberto = true;
    ultimoFoco = document.activeElement;
    poe(false);
    painel.hidden = false;
    html.classList.add("menu-aberto");
    menu.dataset.painel = "aberto";
    botoes().forEach((b) => {
      b.setAttribute("aria-expanded", "true");
      b.setAttribute("aria-label", "Fechar o menu");
    });
    smoother?.paused(true);
    leTom();
    tlPainel?.kill();
    if (!reduz) {
      const links = $$("ol a, .menu-painel-item", painel);
      const pe = $$(".menu-painel-pe > *", painel);
      tlPainel = gsap.timeline().fromTo(painel, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: EASE.reveal, clearProps: "clipPath" }, 0).fromTo(links, { yPercent: 108, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: EASE.reveal, stagger: 0.06, clearProps: "transform,opacity" }, 0.1).fromTo(pe, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.reveal, stagger: 0.08, clearProps: "transform,opacity" }, 0.5);
    }
    const primeiro = focaveis()[0];
    primeiro?.focus({ preventScroll: true });
    document.addEventListener("keydown", prende, true);
    addEventListener("wheel", travaRoda, { passive: false, capture: true });
    addEventListener("touchmove", travaRoda, { passive: false, capture: true });
  }
  function fecha({ devolveFoco = true } = {}) {
    if (!painel || !aberto) return Promise.resolve();
    aberto = false;
    seguraAte = performance.now() + SEGURA;
    botoes().forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-label", "Abrir o menu");
    });
    document.removeEventListener("keydown", prende, true);
    removeEventListener("wheel", travaRoda, true);
    removeEventListener("touchmove", travaRoda, true);
    smoother?.paused(false);
    const termina = () => {
      painel.hidden = true;
      html.classList.remove("menu-aberto");
      delete menu.dataset.painel;
      leTom();
      if (devolveFoco && ultimoFoco?.isConnected) ultimoFoco.focus({ preventScroll: true });
    };
    tlPainel?.kill();
    if (reduz) {
      termina();
      return Promise.resolve();
    }
    return new Promise((ok) => {
      tlPainel = gsap.to(painel, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.45, ease: EASE.sai, onComplete: () => {
        gsap.set(painel, { clearProps: "clipPath" });
        termina();
        ok();
      } });
    });
  }
  const aoBotao = (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    if (t.closest("[data-menu-fecha]")) {
      e.preventDefault();
      fecha();
      return;
    }
    const b = t.closest('[aria-controls="menu-painel"]');
    if (!b) return;
    e.preventDefault();
    if (aberto) fecha();
    else abre();
  };
  document.addEventListener("click", aoBotao);
  if (painel) {
    painel.hidden = true;
    botoes().forEach((b) => b.setAttribute("aria-expanded", "false"));
  }
  return {
    get aberto() {
      return aberto;
    },
    abre,
    fecha,
    /** Na troca de vista: 'bruno' (home) ou o id do projeto. `tom` força o tom (página de projeto). */
    vista(id, { tom = null } = {}) {
      tomFixo = tom;
      const projeto = id !== "bruno";
      menu.dataset.vista = projeto ? "projeto" : "home";
      if (marca && marca.dataset.modo !== menu.dataset.vista) {
        marca.dataset.modo = menu.dataset.vista;
        marca.innerHTML = projeto ? '<svg class="menu-volta-seta" viewBox="0 0 14 12" aria-hidden="true"><path d="M13 6H2M6.5 1.5 2 6l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg>Voltar' : "Bruno Medeiros";
        marca.setAttribute("aria-label", projeto ? "Voltar ao início" : "Bruno Medeiros, início");
      }
      poe(false);
      ultimoY = rolagem.y();
      ancora = ultimoY;
      fundoLigado = null;
      ligaFundo(ultimoY);
      leTom();
    },
    /** Depois de uma rolagem por programa (restaurar posição, link do menu): relê faixa e tom. */
    rele() {
      ultimoY = rolagem.y();
      ancora = ultimoY;
      ligaFundo(ultimoY);
      leTom();
    },
    atualizaTom: leTom,
    mostra: () => poe(false),
    destroi() {
      ScrollTrigger.removeEventListener("refreshInit", aoMedir);
      ScrollTrigger.removeEventListener("refresh", aoMedido);
      st.kill();
      clearInterval(relogio);
      removeEventListener("pointermove", aoPonteiro);
      document.removeEventListener("click", aoBotao);
    }
  };
}
export {
  criaMenu
};
