import * as M from "./motion.js";
import { gsap, ScrollTrigger, reduz, fino, $, $$ } from "./motion.js";
import { carregaTemas, token } from "./temas.js";
import { criaTransicao } from "./transicao.js";
import { criaCursores } from "./cursores.js";
import { criaFundo } from "./fundo.js";
import { criaMenu } from "./menu.js";
import { montaProjeto, iniciaProjeto, ligaPecas } from "./projeto.js";
const html = document.documentElement;
const SECOES = ["hero", "pino", "manifesto", "camadas", "trabalhos", "como", "numeros", "sobre", "videos", "comeco", "chamada", "rodape"];
const params = new URLSearchParams(location.search);
async function carregaModulos(nomes) {
  const mods = /* @__PURE__ */ new Map();
  await Promise.all(nomes.map(async (nome) => {
    try {
      mods.set(nome, await import(`./home/${nome}.js`));
    } catch (e) {
      if (!/Failed to fetch|Importing a module script failed|404/i.test(String(e?.message))) console.error(`[home] módulo ${nome}`, e);
      else console.warn(`[home] sem módulo pra seção ${nome}`);
    }
  }));
  return mods;
}
const luminancia = (cor) => {
  const cv = document.createElement("canvas").getContext("2d");
  cv.fillStyle = "#000";
  cv.fillStyle = cor || "#000";
  const h = cv.fillStyle;
  if (!h.startsWith("#")) return 0.5;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
async function inicia() {
  const dados = await carregaTemas();
  const { temas, ordem } = dados;
  const Smoother = window.ScrollSmoother;
  const smoother = fino && !reduz && Smoother && $("#suave") && $("#suave-conteudo") ? Smoother.create({ wrapper: "#suave", content: "#suave-conteudo", smooth: 1.5, effects: true, smoothTouch: false, ignoreMobileResize: true }) : null;
  if (smoother) html.classList.add("suave-ligado");
  if (smoother) {
    const suave = $("#suave"), cont = $("#suave-conteudo");
    let focoEm = -1e9;
    document.addEventListener("focusin", () => {
      focoEm = performance.now();
    }, true);
    suave.addEventListener("scroll", () => {
      const dy = suave.scrollTop, dx = suave.scrollLeft;
      if (!dy && !dx) return;
      const naTela = -(+gsap.getProperty(cont, "y") || 0);
      suave.scrollTop = 0;
      suave.scrollLeft = 0;
      const alvo = document.activeElement;
      if (performance.now() - focoEm < 150 && alvo && alvo !== document.body) {
        const r2 = alvo.getBoundingClientRect();
        if (r2.bottom < 0 || r2.top > innerHeight) smoother.scrollTo(alvo, true, "center center");
        return;
      }
      if (dy) smoother.scrollTo(Math.max(0, naTela + dy), true);
    }, { passive: true });
  }
  let velocidade = 0;
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => {
    velocidade = s.getVelocity();
  } });
  M.rolagem.y = () => smoother ? smoother.scrollTop() : scrollY;
  const yDeGuardar = () => smoother ? scrollY : M.rolagem.y();
  M.rolagem.v = () => velocidade;
  const rolaPara = (alvo, { suave = false, onde = "top top" } = {}) => {
    if (typeof alvo === "number") {
      if (smoother) smoother.scrollTo(alvo, suave && !reduz);
      else scrollTo({ top: alvo, behavior: suave && !reduz ? "smooth" : "auto" });
      return;
    }
    const el = typeof alvo === "string" ? document.getElementById(alvo) : alvo;
    if (!el) return;
    if (smoother) smoother.scrollTo(el, suave && !reduz, onde);
    else {
      const y = el.getBoundingClientRect().top + scrollY - (parseInt(onde.split(" ")[1], 10) || 0);
      scrollTo({ top: y, behavior: suave && !reduz ? "smooth" : "auto" });
    }
  };
  const yDaSecao = (el) => {
    let y = smoother ? smoother.offset(el, "top top") : el.getBoundingClientRect().top + scrollY;
    const y0 = y, ih = innerHeight;
    const sts = ScrollTrigger.getAll().filter((st) => st.trigger instanceof Element && el.contains(st.trigger) && !st.pin && st.enabled !== false && (st.vars.scrub || st.vars.onUpdate) && st.end > st.start && (st.end - st.start < ih * 1.3 || st.start >= y0 - ih * 0.6 && st.end - st.start < ih * 3.5));
    for (let volta2 = 0; volta2 < 3; volta2++) {
      let mudou = false;
      for (const st of sts) if (st.start < y - 1 && st.end > y + 1) {
        y = Math.ceil(st.end) + 2;
        mudou = true;
      }
      if (!mudou) break;
    }
    const max = ScrollTrigger.maxScroll(window);
    return Math.max(0, max > 0 ? Math.min(y, max) : y);
  };
  const quandoParar = (fn) => {
    let ultimo = M.rolagem.y(), quietos = 0;
    const t0 = performance.now();
    const passo = () => {
      const y = M.rolagem.y();
      quietos = Math.abs(y - ultimo) < 0.5 ? quietos + 1 : 0;
      ultimo = y;
      if (quietos >= 8 || performance.now() - t0 > 3e3) fn();
      else requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  const focaSem = (el) => {
    if (!el) return;
    if (!el.hasAttribute("tabindex") && !el.matches("a[href], button, input, select, textarea")) el.setAttribute("tabindex", "-1");
    try {
      el.focus({ preventScroll: true });
    } catch {
    }
  };
  const focoDaSecao = (el) => el.matches("h1, h2") ? el : el.querySelector("h1, h2") || el;
  let indo = null;
  const irParaSecao = (id, { suave = true } = {}) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = id === "inicio" ? 0 : yDaSecao(el);
    const esta = { id, el };
    indo = suave ? esta : null;
    rolaPara(y, { suave });
    quandoParar(() => {
      if (indo === esta) indo = null;
      focaSem(focoDaSecao(el));
      menu.rele();
    });
  };
  let camada = $("#cursores");
  if (!camada) {
    camada = document.createElement("div");
    camada.id = "cursores";
    camada.setAttribute("aria-hidden", "true");
    document.body.append(camada);
  }
  const cursores = criaCursores(camada);
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: () => cursores.relerVoce() });
  const fundo = criaFundo({ rolagem: M.rolagem });
  const menu = criaMenu({ smoother, rolagem: M.rolagem });
  const vHome = $("#vista-home"), vProj = $("#vista-projeto");
  let abriu;
  const fimDaAbertura = new Promise((ok) => {
    abriu = ok;
  });
  const primeiraVisita = !sessionStorage.getItem("portfolio-abriu");
  const pulaAbertura = params.get("abertura") === "0" || reduz || !primeiraVisita || /^#\/?[a-z]/.test(location.hash) && temas.has(location.hash.replace(/^#\/?/, ""));
  const app = {
    ...dados,
    temas,
    ordem,
    cursores,
    smoother,
    fundo,
    menu,
    reduz,
    fino,
    celular: M.celular,
    toque: M.toque,
    rolagem: () => M.rolagem.y(),
    velocidade: () => velocidade,
    rolaPara,
    token,
    vai: null,
    // preenchido abaixo: app.vai(id, { x, y })
    limpa: M.limpa,
    // registra um desfazer extra da vista atual
    agora: null,
    // app.agora(fn): roda fn depois (async) dentro do contexto da vista
    ctx: null,
    fimDaAbertura,
    abriu: () => {
      sessionStorage.setItem("portfolio-abriu", "1");
      abriu();
    },
    primeiraVisita,
    pulaAbertura,
    vista: "bruno"
  };
  setTimeout(() => app.abriu(), pulaAbertura ? 0 : 4500);
  const soEstas = params.get("secoes");
  const presentes = SECOES.filter((n) => $(`[data-secao="${n}"]`, vHome)).filter((n) => soEstas == null || soEstas !== "0" && soEstas.split(",").includes(n));
  const comAbertura = $("#abertura") && (soEstas == null || soEstas.split(",").includes("abertura"));
  const mods = await carregaModulos([...comAbertura ? ["abertura"] : [], ...presentes]);
  if (mods.has("abertura")) {
    try {
      mods.get("abertura").inicia?.($("#abertura"), app);
    } catch (e) {
      console.error("[home] abertura", e);
      app.abriu();
    }
  } else app.abriu();
  let ctx = null, coletor = null, desfazSecoes = [], desfazPecas = null, atual = null;
  const posicoes = /* @__PURE__ */ new Map();
  let saidaDaHome = null, marcaDaVolta = null;
  let marcaDaHome = () => null, alvoDaMarca = () => null;
  let saidaPedida = null;
  const anotaSaida = (para) => {
    if (atual === "bruno" && para !== "bruno" && !transicao.emCurso) saidaPedida = { y: yDeGuardar(), marca: marcaDaHome(), w: innerWidth, h: innerHeight };
  };
  const disponiveis = () => ordem.filter((o) => o.dados);
  const proximo = (id) => {
    const ex = disponiveis();
    const i = ex.findIndex((o) => o.id === id);
    return ex[(i + 1) % ex.length]?.dados || null;
  };
  const posicaoNoIndice = (id) => Math.max(1, ordem.findIndex((o) => o.id === id) + 1);
  const fundoHome = () => {
    const h = $('[data-secao="hero"]', vHome);
    const c = h && getComputedStyle(h).backgroundColor;
    return c && !/rgba\([^)]*,\s*0\)|transparent/.test(c) ? c : "#F4F4F6";
  };
  const fundoDe = (id) => id === "bruno" ? fundoHome() : token(id, "--c-fundo", { palco: true }) || "#F4F4F6";
  const acentoDe = (id) => id === "bruno" ? "#6331FB" : token(id, "--c-acento", { palco: true }) || "#01010D";
  function aplicaTema(id) {
    html.dataset.cor = id;
    html.dataset.tipo = id;
    html.dataset.forma = id;
    html.dataset.tema = id;
    const header = $("#menu"), painel = $("#menu-painel");
    for (const s of [vHome, vProj]) if (s) {
      s.dataset.cor = id;
      s.dataset.tipo = id;
      s.dataset.forma = id;
    }
    for (const k of ["cor", "tipo", "forma"]) {
      if (header) {
        if (id === "bruno" || k !== "cor") delete header.dataset[k];
        else header.dataset[k] = id;
      }
      if (painel) delete painel.dataset[k];
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = fundoDe(id);
  }
  function desmonta({ naTransicao = false } = {}) {
    if (atual) posicoes.set(atual, yDeGuardar());
    if (atual === "bruno") {
      saidaDaHome = saidaPedida || { y: yDeGuardar(), marca: marcaDaHome(), w: innerWidth, h: innerHeight };
      if (saidaPedida) posicoes.set("bruno", saidaPedida.y);
    }
    saidaPedida = null;
    desfazPecas?.();
    desfazPecas = null;
    desfazSecoes.forEach((f) => {
      try {
        f();
      } catch (e) {
        console.warn("[motor] desfazer", e);
      }
    });
    desfazSecoes = [];
    (coletor || []).splice(0).forEach((f) => {
      try {
        f();
      } catch (e) {
        console.warn("[motor] desfazer", e);
      }
    });
    try {
      ctx?.revert();
    } catch (e) {
      console.warn("[motor] revert", e);
    }
    ctx = null;
    coletor = null;
    if (!naTransicao) cursores.recolhe();
    fundo.desliga();
    if (menu.aberto) menu.fecha({ devolveFoco: false });
  }
  let assentada = null, resolveAssentada = null, restaurando = null;
  function troca(id, { entrada = true, restaura = false, ancora = null, naTransicao = false } = {}) {
    desmonta({ naTransicao });
    assentada = new Promise((ok) => {
      resolveAssentada = ok;
    });
    if (id !== "bruno" && !temas.has(id)) id = "bruno";
    atual = id;
    app.vista = id;
    let info = {};
    coletor = M.abreColetor();
    if (id === "bruno") {
      vProj.hidden = true;
      vProj.replaceChildren();
      vHome.hidden = false;
      aplicaTema("bruno");
      ctx = gsap.context(() => {
      });
      app.ctx = ctx;
      ctx.add(() => {
        for (const nome of presentes) {
          const s = $(`[data-secao="${nome}"]`, vHome);
          const mod = mods.get(nome);
          if (!s || !mod?.inicia) continue;
          try {
            const f = mod.inicia(s, app);
            if (typeof f === "function") desfazSecoes.push(f);
          } catch (e) {
            console.error(`[home] seção ${nome}`, e);
          }
        }
      });
      fundo.liga(vHome);
      menu.vista("bruno");
    } else {
      const d = temas.get(id);
      vHome.hidden = true;
      vProj.innerHTML = montaProjeto(d, proximo(id), posicaoNoIndice(id));
      vProj.hidden = false;
      aplicaTema(id);
      ctx = gsap.context(() => {
      });
      app.ctx = ctx;
      ctx.add(() => {
        info = iniciaProjeto(vProj, d, { entrada, cursores }) || {};
      });
      ctx.add(() => ligaRoteiro(vProj, d, { naTransicao }));
      if (smoother) try {
        smoother.effects(vProj.querySelectorAll("[data-speed], [data-lag]"));
      } catch {
      }
      fundo.liga(vProj);
      menu.vista(id, { tom: luminancia(fundoDe(id)) > 0.45 ? "claro" : "escuro" });
    }
    M.fechaColetor();
    app.ctx = ctx;
    ScrollTrigger.refresh();
    let y = ancora ? null : id === "bruno" || restaura ? posicoes.get(id) || 0 : 0;
    marcaDaVolta = null;
    if (y && id === "bruno" && saidaDaHome?.marca && Math.abs(saidaDaHome.y - y) < 8 && (saidaDaHome.w !== innerWidth || saidaDaHome.h !== innerHeight)) {
      marcaDaVolta = saidaDaHome.marca;
      y = alvoDaMarca(marcaDaVolta) ?? y;
    }
    restaurando = !ancora && y ? y : null;
    if (ancora) rolaPara(ancora);
    else rolaPara(y);
    ScrollTrigger.update();
    return info;
  }
  app.agora = (fn) => {
    const c = coletor;
    const x = ctx;
    if (!x) return;
    x.add(() => M.comColetor(c, fn));
  };
  app.quandoAssentar = (fn) => {
    const p = assentada, x = ctx;
    p?.then(() => {
      if (ctx === x) app.agora(fn);
    });
  };
  const anuncio = $("#aviso");
  let vistaAnterior = null;
  function assentou(id, { foco = true } = {}) {
    resolveAssentada?.();
    if (id !== "bruno" && temas.has(id)) desfazPecas = ligaPecas(vProj, temas.get(id));
    if (anuncio) {
      anuncio.textContent = "";
      requestAnimationFrame(() => {
        anuncio.textContent = id === "bruno" ? "Início" : `Projeto: ${temas.get(id)?.nome || id}`;
      });
    }
    ScrollTrigger.refresh();
    if (restaurando != null) {
      rolaPara((marcaDaVolta && alvoDaMarca(marcaDaVolta)) ?? restaurando);
      ScrollTrigger.update();
      restaurando = null;
      marcaDaVolta = null;
    }
    menu.rele();
    if (foco) {
      if (id !== "bruno") {
        const h1 = $(".p-titulo", vProj);
        const r2 = h1?.getBoundingClientRect();
        if (r2 && r2.bottom > 0 && r2.top < innerHeight) focaSem(h1);
      } else if (vistaAnterior && vistaAnterior !== "bruno") {
        const c = $$(`a[href="#/${vistaAnterior}"], [data-ir="${vistaAnterior}"]`, vHome).find((a) => {
          const r2 = a.getBoundingClientRect();
          return r2.width && r2.top >= 0 && r2.bottom <= innerHeight && r2.left >= 0 && r2.right <= innerWidth;
        });
        if (c) focaSem(c);
      }
    }
    vistaAnterior = id;
  }
  const transicao = criaTransicao({ troca: (id, o) => troca(id, { ...o, restaura: navegacao.restaura, naTransicao: true }), fundoDe, acentoDe, cursores, aoFim: assentou });
  const navegacao = { restaura: false };
  const rotaDe = (hash) => {
    const m = /^#\/?([a-z][a-z0-9-]*)?\/?$/.exec(hash || "");
    if (!m) return { id: "bruno" };
    const id = m[1] || "bruno";
    if (temas.has(id) && id !== "bruno") return { id, antigo: !hash.startsWith("#/") };
    return { id: "bruno", ancora: id !== "bruno" && document.getElementById(id) ? id : null, antigo: !!id && !hash.startsWith("#/") };
  };
  function navega(id, { x, y, rapido, restaura = id === "bruno" } = {}) {
    if (!temas.has(id)) id = "bruno";
    if (id === atual && !transicao.emCurso) {
      if (id !== "bruno") rolaPara(0, { suave: true });
      return Promise.resolve();
    }
    const alvo = id === "bruno" ? "#/" : `#/${id}`;
    anotaSaida(id);
    guardaLugar();
    if (location.hash !== alvo) history.pushState({ id }, "", alvo);
    navegacao.restaura = restaura;
    return transicao.vai(id, { x, y, rapido });
  }
  app.vai = (id, o = {}) => navega(id, o);
  let timerLugar = 0;
  function guardaLugar() {
    clearTimeout(timerLugar);
    timerLugar = 0;
    if (!atual || transicao.emCurso) return;
    const st = history.state && typeof history.state === "object" ? history.state : {};
    if (st.id && st.id !== atual) return;
    try {
      history.replaceState({ ...st, id: atual, y: Math.round(yDeGuardar()) }, "");
    } catch {
    }
  }
  addEventListener("scroll", () => {
    if (!timerLugar) timerLugar = setTimeout(guardaLugar, 400);
  }, { passive: true });
  addEventListener("popstate", (e) => {
    clearTimeout(timerLugar);
    timerLugar = 0;
    const r2 = rotaDe(location.hash);
    const yGuardado = e.state && e.state.id === r2.id && Number.isFinite(e.state.y) ? e.state.y : null;
    if (yGuardado != null) posicoes.set(r2.id, yGuardado);
    anotaSaida(r2.id);
    navegacao.restaura = true;
    transicao.vai(r2.id, { rapido: true });
  });
  document.addEventListener("click", (ev) => {
    const t = ev.target instanceof Element ? ev.target : null;
    if (!t || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey) return;
    const ir = t.closest('[data-ir], a[href^="#/"]');
    if (ir && !ir.closest('[aria-controls="menu-painel"]')) {
      const id = ir.dataset.ir || ir.getAttribute("href").replace(/^#\/?/, "") || "bruno";
      ev.preventDefault();
      const r2 = ir.getBoundingClientRect();
      const x = ev.clientX || r2.left + r2.width / 2, y = ev.clientY || r2.top + r2.height / 2;
      const fazer = () => navega(id === "home" ? "bruno" : id, { x, y, rapido: ev.shiftKey });
      if (menu.aberto) menu.fecha({ devolveFoco: false }).then(fazer);
      else fazer();
      return;
    }
    const rola = t.closest('a[data-rola], a[href^="#"]:not([href="#"]):not([href^="#/"]):not(.pular)');
    if (rola) {
      const destino = rola.getAttribute("href").slice(1);
      if (temas.has(destino)) {
        ev.preventDefault();
        navega(destino, { x: ev.clientX, y: ev.clientY });
        return;
      }
      if (!document.getElementById(destino) && atual === "bruno") return;
      ev.preventDefault();
      const vaiRolar = () => {
        if (atual !== "bruno") {
          navegacao.restaura = false;
          guardaLugar();
          history.pushState({ id: "bruno" }, "", "#/");
          transicao.vai("bruno", { x: ev.clientX, y: ev.clientY }).then(() => irParaSecao(destino, { suave: false }));
        } else irParaSecao(destino, { suave: true });
      };
      if (menu.aberto) {
        const el = atual === "bruno" ? document.getElementById(destino) : null;
        if (el) {
          const cedo = { id: destino, el };
          indo = cedo;
          setTimeout(() => {
            if (indo === cedo) indo = null;
          }, 1500);
        }
        menu.fecha({ devolveFoco: false }).then(vaiRolar);
      } else vaiRolar();
    }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || menu.aberto) return;
    const a = ev.target;
    if (a instanceof HTMLElement && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    const m = /^(?:Digit|Numpad)([0-6])$/.exec(ev.code);
    if (!m) return;
    const n = +m[1];
    const id = n === 0 ? "bruno" : ordem[n - 1]?.dados ? ordem[n - 1].id : null;
    if (!id) return;
    ev.preventDefault();
    navega(id, { rapido: ev.shiftKey });
  });
  ligaEmail();
  ligaBalao();
  addEventListener("resize", () => cursores.ajusta());
  let alturaAntes = 0, tRefresh = 0;
  const conteudo = $("#conteudo") || document.body;
  new ResizeObserver(() => {
    const h = conteudo.offsetHeight;
    if (Math.abs(h - alturaAntes) < 2) return;
    alturaAntes = h;
    clearTimeout(tRefresh);
    tRefresh = setTimeout(() => {
      if (!transicao.emCurso && !menu.aberto) ScrollTrigger.refresh();
    }, 220);
  }).observe(conteudo);
  try {
    ScrollTrigger.clearScrollMemory("manual");
  } catch {
  }
  try {
    history.scrollRestoration = "manual";
  } catch {
  }
  const CHAVE_ROLAGEM = "portfolio-rolagem";
  const gravaRolagem = () => {
    try {
      sessionStorage.setItem(CHAVE_ROLAGEM, JSON.stringify({ vista: atual, y: Math.round(yDeGuardar()) }));
    } catch {
    }
  };
  addEventListener("pagehide", gravaRolagem);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) gravaRolagem();
  });
  const tipoNav = performance.getEntriesByType?.("navigation")?.[0]?.type;
  let guardada = null;
  if (tipoNav === "reload" || tipoNav === "back_forward") {
    try {
      guardada = JSON.parse(sessionStorage.getItem(CHAVE_ROLAGEM) || "null");
    } catch {
      guardada = null;
    }
  }
  ScrollTrigger.addEventListener("revert", () => {
    if (atual !== "bruno") return;
    const todos = ScrollTrigger.getAll();
    const y0 = scrollY;
    const topoDe = (el) => y0 + el.getBoundingClientRect().top;
    const comEspaco = todos.filter((t) => t.pin && t.trigger && t.vars.pinSpacing !== false);
    const chaves = /* @__PURE__ */ new Map();
    const chaveDe = (t) => {
      let c = chaves.get(t);
      if (c) return c;
      let k = t.trigger ? topoDe(t.trigger) : (t.start || 0) + innerHeight, depois = 0;
      if (t.trigger && !t.pin) {
        for (const p of comEspaco) {
          if (p === t || p.pin === t.trigger || !t.trigger.contains(p.pin)) continue;
          const kp = topoDe(p.trigger);
          if (kp >= k) {
            k = kp;
            depois = 1;
          }
        }
      }
      c = [-(t.vars?.refreshPriority || 0), t.vars?.containerAnimation ? 1e6 : k, depois];
      chaves.set(t, c);
      return c;
    };
    ScrollTrigger.sort((a, b) => {
      const A = chaveDe(a), B = chaveDe(b);
      return A[0] - B[0] || A[1] - B[1] || A[2] - B[2];
    });
  });
  const marcos = SECOES.map((n) => $(`[data-secao="${n}"]`, vHome)).filter(Boolean).map((el) => ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom top", refreshPriority: -100 }));
  const COMECO = 0.03;
  let pinos = [];
  const lePinos = () => {
    const todos = ScrollTrigger.getAll();
    pinos = marcos.map((m) => todos.find((st) => st.pin === m.trigger));
  };
  const tetoTopo = (pino) => pino.start + COMECO * (pino.end - pino.start);
  const restoDe = (i, pino) => [pino.end, Math.max(pino.end + 1, marcos[i + 1]?.start ?? marcos[i].end)];
  const fracao = (y, a, b) => (y - a) / Math.max(1, b - a);
  const marcaDe = (y) => {
    if (pinos.length !== marcos.length) lePinos();
    const max = ScrollTrigger.maxScroll(window);
    if (max > 0 && y >= max - 2) return { tipo: "fim" };
    for (let i = 0; i < marcos.length; i++) {
      const m = marcos[i], pino = pinos[i];
      if (m.trigger.hidden) continue;
      if (pino) {
        if (i === 0 && y < tetoTopo(pino)) return { i, tipo: "topo", y };
        if (y >= pino.start && y < pino.end) return { i, tipo: "pino", p: fracao(y, pino.start, pino.end) };
        if (i > 0 && y >= m.start && y < pino.start) return { i, tipo: "antes", p: fracao(y, m.start, pino.start) };
        const [a, b] = restoDe(i, pino);
        if (y >= a && y < b) return { i, tipo: "resto", p: fracao(y, a, b) };
        if (i === 0) continue;
      }
      if (y >= m.start && y < m.end) return { i, tipo: "marco", p: fracao(y, m.start, m.end) };
    }
    return null;
  };
  const alvoDe = (mc) => {
    if (!mc) return null;
    if (mc.tipo === "fim") return ScrollTrigger.maxScroll(window);
    if (mc.tipo === "secao") return mc.id === "inicio" ? 0 : yDaSecao(mc.el);
    const m = marcos[mc.i], pino = pinos[mc.i];
    if (mc.tipo === "topo") return pino ? Math.min(mc.y, tetoTopo(pino)) : mc.y;
    if (pino && mc.tipo === "pino") return pino.start + mc.p * (pino.end - pino.start);
    if (pino && mc.tipo === "antes") return m.start + mc.p * Math.max(0, pino.start - m.start);
    if (pino && mc.tipo === "resto") {
      const [a, b] = restoDe(mc.i, pino);
      return a + mc.p * (b - a);
    }
    return m.start + mc.p * (m.end - m.start);
  };
  let marcaRedim = null, tRedim = 0;
  let ultima = null, wMedido = innerWidth, hMedido = innerHeight;
  const mesmoTamanho = () => innerWidth === wMedido && (!fino || innerHeight === hMedido);
  const guardaMarca = () => {
    if (!marcaRedim && atual === "bruno" && !transicao.emCurso && mesmoTamanho()) ultima = marcaDe(M.rolagem.y());
  };
  addEventListener("scroll", guardaMarca, { passive: true });
  const marcaAgora = () => atual === "bruno" ? marcaDe(M.rolagem.y()) : null;
  marcaDaHome = () => mesmoTamanho() ? marcaAgora() : ultima;
  alvoDaMarca = (mc) => {
    lePinos();
    const a = alvoDe(mc);
    return a == null ? null : Math.max(0, Math.round(a));
  };
  addEventListener("resize", () => {
    if (!marcaRedim && atual === "bruno") marcaRedim = indo ? { tipo: "secao", ...indo } : ultima || marcaAgora();
    clearTimeout(tRedim);
    tRedim = setTimeout(() => {
      marcaRedim = null;
      guardaMarca();
    }, 1200);
  });
  ScrollTrigger.addEventListener("refresh", () => {
    lePinos();
    wMedido = innerWidth;
    hMedido = innerHeight;
    if (atual !== "bruno" || transicao.emCurso) return;
    if (!marcaRedim) {
      ultima = marcaDe(M.rolagem.y());
      return;
    }
    const alvo = alvoDe(marcaRedim);
    if (alvo == null) return;
    rolaPara(Math.max(0, Math.round(alvo)));
    ScrollTrigger.update();
  });
  if (!reduz) document.addEventListener("focusin", (e) => {
    const el = e.target;
    if (!(el instanceof Element) || el === document.body || el.id === "conteudo") return;
    for (let no = el; no && no !== document.body && !no.matches("[data-secao], #vista-projeto"); no = no.parentElement) {
      if (+getComputedStyle(no).opacity >= 0.99) continue;
      for (const tw of gsap.getTweensOf(no)) {
        let t = tw;
        while (t.parent && t.parent !== gsap.globalTimeline) t = t.parent;
        if (t.scrollTrigger?.vars?.scrub || tw.scrollTrigger?.vars?.scrub) continue;
        if (t.progress() < 1) t.progress(1);
      }
    }
  }, true);
  document.addEventListener("click", (ev) => {
    const a = ev.target instanceof Element ? ev.target.closest(".pular") : null;
    if (!a) return;
    ev.preventDefault();
    focaSem($("#conteudo"));
  });
  const r = rotaDe(location.hash);
  if (r.antigo) history.replaceState({ id: r.id }, "", r.id === "bruno" ? r.ancora ? `#${r.ancora}` : "#/" : `#/${r.id}`);
  const volta = !r.ancora && guardada && guardada.vista === r.id && guardada.y > 0 ? guardada.y : null;
  if (volta) posicoes.set(r.id, volta);
  troca(r.id, { entrada: true, restaura: !!volta });
  assentou(atual, { foco: false });
  try {
    await Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 1200))]);
  } catch {
  }
  html.classList.remove("cedo");
  ScrollTrigger.refresh();
  if (volta) {
    rolaPara(volta);
    ScrollTrigger.update();
    menu.rele();
  }
  if (r.ancora) setTimeout(() => rolaPara(r.ancora), 120);
  window.__portfolio = {
    pronto: true,
    vai: (id, o) => navega(id, o),
    trocaPara: (id, o) => navega(id, o),
    get atual() {
      return atual;
    },
    get emCurso() {
      return transicao.emCurso;
    },
    get ultimaDuracao() {
      return transicao.ultimaDuracao;
    },
    temas: [...temas.keys()].filter((k) => k !== "bruno"),
    dados: (id) => temas.get(id),
    secoes: presentes,
    modulos: [...mods.keys()],
    rolagem: () => M.rolagem.y(),
    rolaPara: (y) => rolaPara(y),
    smoother: !!smoother,
    fundoVivos: () => fundo.vivos,
    app
  };
  document.dispatchEvent(new CustomEvent("portfolio:pronto"));
}
function ligaRoteiro(vista, d, { naTransicao = false } = {}) {
  if (reduz || typeof d?.roteiro !== "function") return;
  let passos = [];
  try {
    passos = d.roteiro([]) || [];
  } catch (e) {
    console.warn("[motor] roteiro", e);
    return;
  }
  for (const p of passos) {
    if (p?.passo !== "alinha" || !p.alvos) continue;
    let els = [];
    try {
      els = $$(p.alvos, vista).filter((el) => !el.closest(".p-proximo"));
    } catch {
      continue;
    }
    els.forEach((el, i) => {
      const s = i % 2 ? 1 : -1;
      const k = Math.min(1, innerWidth / 1100);
      const giro = s * (1.8 + i * 0.9 % 2.2), dx = -s * (16 + i * 11 % 20) * k, dy = 14 + i * 7 % 14;
      const o = { t: 0 };
      const aplica = () => {
        const k2 = 1 - o.t;
        el.style.rotate = `${(giro * k2).toFixed(2)}deg`;
        el.style.translate = `${(dx * k2).toFixed(1)}px ${(dy * k2).toFixed(1)}px`;
      };
      const tira = () => {
        el.style.removeProperty("rotate");
        el.style.removeProperty("translate");
      };
      aplica();
      const tw = gsap.to(o, { t: 1, duration: 1.15, ease: M.EASE.reveal, paused: true, onUpdate: aplica, onComplete: tira });
      const st = ScrollTrigger.create({ trigger: el, start: "top 94%", once: true, onEnter: () => {
        const r = el.getBoundingClientRect();
        tw.delay(naTransicao && r.top < innerHeight ? 0.42 + i % 4 * 0.06 : i % 3 * 0.05).play();
      } });
      M.limpa(() => {
        st.kill();
        tw.kill();
        tira();
      });
    });
  }
}
function ligaEmail() {
  document.addEventListener("click", async (ev) => {
    const a = ev.target instanceof Element ? ev.target.closest('a[href^="mailto:"], [data-copia-email]') : null;
    if (!a) return;
    const endereco = (a.dataset.copiaEmail || a.getAttribute("href") || "").replace(/^mailto:/, "").split("?")[0];
    if (!endereco) return;
    ev.preventDefault();
    let ok = false;
    try {
      await navigator.clipboard.writeText(endereco);
      ok = true;
    } catch {
      const t = document.createElement("textarea");
      t.value = endereco;
      t.style.cssText = "position:fixed;opacity:0";
      document.body.append(t);
      t.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      t.remove();
    }
    let msg = `${endereco} copiado`;
    if (!ok) {
      const escrito = a.matches("[data-email-texto]") ? a : a.closest("section, nav, footer")?.querySelector("[data-email-texto]");
      if (escrito) {
        try {
          getSelection().selectAllChildren(escrito);
        } catch {
        }
        msg = "Selecionado: aperte Cmd+C";
      } else msg = endereco;
    }
    const av = document.createElement("div");
    av.className = "aviso aviso-pop";
    av.setAttribute("aria-hidden", "true");
    av.textContent = msg;
    document.body.append(av);
    const sr = $("#aviso");
    if (sr) {
      sr.textContent = "";
      requestAnimationFrame(() => {
        sr.textContent = msg;
      });
    }
    const r = av.getBoundingClientRect();
    const ar = a.getBoundingClientRect();
    const x = ev.clientX || ar.left + ar.width / 2, y = ev.clientY || ar.top;
    const folga = ev.pointerType === "touch" ? 44 : 14;
    let top = y - r.height - folga;
    if (top < 8) top = y + folga;
    av.style.left = `${Math.max(8, Math.min(x - r.width / 2, innerWidth - r.width - 8))}px`;
    av.style.top = `${top}px`;
    if (reduz) {
      setTimeout(() => av.remove(), 2e3);
      return;
    }
    gsap.timeline({ onComplete: () => av.remove() }).fromTo(av, { opacity: 0, y: 6, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "back.out(2)" }).to(av, { opacity: 0, y: -6, duration: 0.18, ease: "power2.in" }, "+=1.6");
  });
}
function ligaBalao() {
  const b = $("#balao");
  if (!b) return;
  let dono = null, timer = 0, como = "";
  const posiciona = () => {
    if (!dono) return false;
    const t = dono.getBoundingClientRect(), r = b.getBoundingClientRect();
    const prefereBaixo = !!dono.closest('.cap-tit, h1, h2, h3, [data-balao="abaixo"]');
    const cima = t.top - r.height - 10, baixo = t.bottom + 10;
    const cabeBaixo = baixo + r.height <= innerHeight - 8, cabeCima = cima >= 8;
    const embaixo = prefereBaixo ? cabeBaixo || !cabeCima : !cabeCima;
    const y = embaixo ? baixo : cima;
    b.style.left = `${Math.round(Math.max(8, Math.min(t.left + t.width / 2 - r.width / 2, innerWidth - r.width - 8)))}px`;
    b.style.top = `${Math.round(Math.max(8, Math.min(y, innerHeight - r.height - 8)))}px`;
    return embaixo;
  };
  const abre = (botao, espera = 0, jeito = "clique") => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (dono === botao && !b.hidden) return;
      dono = botao;
      como = jeito;
      b.textContent = botao.dataset.info;
      b.hidden = false;
      const embaixo = posiciona();
      gsap.killTweensOf(b);
      if (!reduz) gsap.fromTo(b, { opacity: 0, y: embaixo ? -4 : 4, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" });
    }, espera);
  };
  const fecha = () => {
    clearTimeout(timer);
    if (b.hidden) {
      dono = null;
      return;
    }
    dono = null;
    if (reduz) {
      b.hidden = true;
      return;
    }
    gsap.to(b, { opacity: 0, scale: 0.96, duration: 0.12, ease: "power2.in", onComplete: () => {
      if (!dono) b.hidden = true;
    } });
  };
  const info = (e) => e.target instanceof Element ? e.target.closest(".info[data-info]") : null;
  document.addEventListener("pointerover", (e) => {
    const i = info(e);
    if (i && e.pointerType !== "touch") abre(i, 120, "passa");
  });
  document.addEventListener("pointerout", (e) => {
    const i = info(e);
    if (i && e.pointerType !== "touch" && !i.contains(e.relatedTarget)) fecha();
  });
  document.addEventListener("focusin", (e) => {
    const i = info(e);
    if (i) abre(i, 0, "foco");
  });
  document.addEventListener("focusout", (e) => {
    if (info(e)) fecha();
  });
  document.addEventListener("click", (e) => {
    const i = info(e);
    if (!i) {
      if (dono) fecha();
      return;
    }
    e.preventDefault();
    if (dono === i && !b.hidden) {
      if (e.detail === 0 && document.activeElement === i) return;
      if (e.detail > 0 && como !== "clique") {
        como = "clique";
        return;
      }
      fecha();
    } else abre(i, 0, "clique");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecha();
  });
  addEventListener("scroll", () => {
    if (dono) posiciona();
  }, { passive: true, capture: true });
}
inicia().catch((e) => {
  console.error("[portfolio v3] partida", e);
  html.classList.remove("cedo");
});
