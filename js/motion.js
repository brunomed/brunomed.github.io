const base = new URL("./vendor/", import.meta.url);
await Promise.all(["CustomEase", "DrawSVGPlugin", "Flip"].filter((g) => !window[g]).map((f) => new Promise((ok) => {
  const s = document.createElement("script");
  s.src = new URL(`${f}.min.js`, base).href;
  s.async = false;
  s.onload = s.onerror = () => ok();
  document.head.append(s);
})));
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const SplitText = window.SplitText;
const Draggable = window.Draggable;
const InertiaPlugin = window.InertiaPlugin;
const Flip = window.Flip;
const CustomEase = window.CustomEase;
const DrawSVGPlugin = window.DrawSVGPlugin;
gsap.registerPlugin(...[ScrollTrigger, SplitText, window.ScrollSmoother, Draggable, InertiaPlugin, Flip, CustomEase, DrawSVGPlugin].filter(Boolean));
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
const toque = !fino;
const celular = () => matchMedia("(max-width: 760px)").matches;
const estreito = () => matchMedia("(max-width: 809px)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const em = (a, b, c, t) => ((a * t + b) * t + c) * t;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let k = 0; k < 24; k++) {
      const v = em(ax, bx, cx, t);
      if (Math.abs(v - x) < 1e-4) break;
      if (v < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return em(ay, by, cy, t);
  };
}
const EASE = {
  reveal: bezier(0.19, 1, 0.22, 1),
  cortina: bezier(0.77, 0, 0.18, 1),
  simetrico: bezier(0.65, 0, 0.35, 1),
  folha: bezier(0.32, 0.72, 0, 1),
  passa: bezier(0.2, 1.45, 0.35, 1),
  // passa um pouco do ponto, como algo que cresceu
  sai: bezier(0.5, 0, 0.2, 1)
  // saída do menu
};
if (CustomEase) {
  CustomEase.create("reveal", "M0,0 C0.19,1 0.22,1 1,1");
  CustomEase.create("cortina", "M0,0 C0.77,0 0.18,1 1,1");
  CustomEase.create("simetrico", "M0,0 C0.65,0 0.35,1 1,1");
  CustomEase.create("folha", "M0,0 C0.32,0.72 0,1 1,1");
  CustomEase.create("passa", "M0,0 C0.2,1.45 0.35,1 1,1");
  CustomEase.create("sai", "M0,0 C0.5,0 0.2,1 1,1");
}
const T = { micro: 0.3, padrao: 0.7, grande: 1.4, letra: 0.02, palavra: 0.07, linha: 0.09 };
const rolagem = { y: () => scrollY, v: () => 0 };
let coletor = null;
function abreColetor() {
  const c = [];
  coletor = c;
  return c;
}
function fechaColetor() {
  coletor = null;
}
function comColetor(c, fn) {
  const antes = coletor;
  coletor = c;
  try {
    return fn();
  } finally {
    coletor = antes;
  }
}
function registra(f) {
  if (typeof f === "function" && coletor) coletor.push(f);
  return f;
}
const limpa = registra;
function segue(gatilho, { inicio = "top 86%", fim = "top 30%", snap = 0.55, livre = 0.3, tau = 0.11, assenta = 0.26, aoValor, timeline = null, posicao = 0, duracao = 1 } = {}) {
  if (!gatilho || typeof aoValor !== "function") return () => {
  };
  if (reduz) {
    aoValor(1);
    return () => {
    };
  }
  if (timeline) {
    const o = { v: 0 };
    aoValor(0);
    timeline.to(o, { v: 1, duration: duracao, ease: "none", onUpdate: () => aoValor(o.v) }, posicao);
    return () => {
    };
  }
  let alvo = 0, v = 0, terminando = false, rodando = false, ultimo = 0;
  const passo = () => {
    const agora = performance.now();
    const dt = clamp((agora - (ultimo || agora)) / 1e3, 1e-3, 0.05);
    ultimo = agora;
    const t = terminando && alvo === 1 ? assenta : tau;
    v += (alvo - v) * (1 - Math.exp(-dt / t));
    if (Math.abs(alvo - v) < 2e-3) {
      v = alvo;
      para();
    }
    aoValor(v);
  };
  const liga = () => {
    if (!rodando) {
      rodando = true;
      ultimo = 0;
      gsap.ticker.add(passo);
    }
  };
  const para = () => {
    if (rodando) {
      rodando = false;
      gsap.ticker.remove(passo);
    }
  };
  const st = ScrollTrigger.create({
    trigger: gatilho,
    start: inicio,
    end: fim,
    onUpdate: (s) => {
      const p = s.progress;
      if (p >= snap) terminando = true;
      else if (p < livre) terminando = false;
      alvo = terminando ? 1 : p;
      liga();
    }
  });
  if (st.progress > 0) {
    v = alvo = st.progress >= snap ? 1 : st.progress;
    terminando = v === 1;
  }
  if (st.start > 0 && st.progress >= 1) {
    v = alvo = 1;
    terminando = true;
  }
  aoValor(v);
  return registra(() => {
    para();
    st.kill();
  });
}
function mascaraPalavras(el) {
  const split = SplitText.create(el, { type: "words", wordsClass: "mp" });
  const miolos = split.words.map((w) => {
    const m = document.createElement("span");
    m.className = "mp-miolo";
    while (w.firstChild) m.append(w.firstChild);
    w.append(m);
    return m;
  });
  const linhas = [];
  let topo = null;
  split.words.forEach((w, i) => {
    const t = Math.round(w.offsetTop);
    if (topo === null || Math.abs(t - topo) > 4) {
      linhas.push([]);
      topo = t;
    }
    linhas[linhas.length - 1].push(i);
  });
  const linhaDe = [];
  linhas.forEach((l, li) => l.forEach((i) => {
    linhaDe[i] = [li, l.indexOf(i)];
  }));
  return { split, miolos, linhaDe, desfaz: () => {
    try {
      split.revert();
    } catch {
    }
  } };
}
const naTela = (el) => {
  const r = el.getBoundingClientRect();
  return r.top < innerHeight * 0.98 && r.bottom > 0;
};
function sobe(el, { porLinha, porPalavra, atraso = 0, inicio = "top 86%", duracao = 1.15, imediato = false, gatilho = el, timeline = null, posicao = 0, giro = 0 } = {}) {
  if (!el) return { tl: null, desfaz: () => {
  } };
  if (reduz) return { tl: null, desfaz: () => {
  } };
  if (!imediato && !timeline && naTela(gatilho) && ScrollTrigger.isInViewport(gatilho, 0.15)) return { tl: null, desfaz: () => {
  } };
  const m = mascaraPalavras(el);
  el.classList.add("mp-pai");
  const atrasos = m.miolos.map((_, i) => {
    const [li, k] = m.linhaDe[i] || [0, i];
    return atraso + li * porLinha + k * porPalavra;
  });
  const tl = gsap.timeline({ paused: !timeline && !imediato });
  tl.fromTo(m.miolos, { yPercent: 140, rotate: giro }, { yPercent: 0, rotate: 0, duration: duracao, ease: EASE.reveal, stagger: (i) => atrasos[i] - atraso, immediateRender: true }, timeline ? 0 : atraso);
  let st = null;
  if (timeline) timeline.add(tl, posicao);
  else if (!imediato) st = ScrollTrigger.create({ trigger: gatilho, start: inicio, once: true, onEnter: () => tl.play() });
  const desfaz = registra(() => {
    st?.kill();
    tl.kill();
    m.desfaz();
    el.classList.remove("mp-pai");
  });
  return { tl, split: m.split, palavras: m.miolos, desfaz };
}
function sobeLinhas(el, o = {}) {
  return sobe(el, { porLinha: T.linha, porPalavra: 0.018, giro: 3, ...o });
}
function sobePalavras(el, o = {}) {
  return sobe(el, { porLinha: 0, porPalavra: T.palavra, duracao: 1.2, ...o });
}
function acendeFrase(el, { gatilho = el, inicio = "top 80%", fim = "bottom 45%", timeline = null, posicao = 0, duracao = null, fantasma = 0.14, desfoque = 6, sobe: subida = 0.28, aoAcender = null, scrub = 0.6 } = {}) {
  if (!el) return { desfaz: () => {
  } };
  if (reduz) {
    return { desfaz: () => {
    } };
  }
  const split = SplitText.create(el, { type: "words", wordsClass: "af" });
  const ws = split.words;
  const n = ws.length;
  const sub = gsap.timeline({ paused: !timeline });
  gsap.set(ws, { opacity: fantasma, y: `${subida}em`, filter: desfoque ? `blur(${desfoque}px)` : "none", willChange: "transform, opacity" });
  ws.forEach((w, i) => sub.to(w, { opacity: 1, y: 0, filter: desfoque ? "blur(0px)" : "none", duration: 1, ease: "none" }, i * 0.5));
  const total = sub.duration();
  const estado = ws.map(() => false);
  if (aoAcender) {
    let pedido = 0;
    const confere = () => {
      pedido = 0;
      const t = sub.time();
      ws.forEach((w, i) => {
        const local = t - i * 0.5;
        if (!estado[i] && local >= 0.55) {
          estado[i] = true;
          try {
            aoAcender(i, w, true);
          } catch (e) {
            console.error(e);
          }
        } else if (estado[i] && local < 0.25) {
          estado[i] = false;
          try {
            aoAcender(i, w, false);
          } catch (e) {
            console.error(e);
          }
        }
      });
    };
    sub.eventCallback("onUpdate", () => {
      if (!pedido) pedido = requestAnimationFrame(confere);
    });
    registra(() => cancelAnimationFrame(pedido));
  }
  let st = null;
  if (timeline) timeline.add(sub.timeScale(total / (duracao || total)), posicao);
  else st = ScrollTrigger.create({ trigger: gatilho, start: inicio, end: fim, scrub, animation: sub });
  const desfaz = registra(() => {
    st?.kill();
    sub.kill();
    try {
      split.revert();
    } catch {
    }
  });
  return { split, palavras: ws, tl: sub, desfaz };
}
const acendePalavras = acendeFrase;
function prende(secao, { telas = 1.5, folga = 0.5, palco = secao, scrub = 0.7, inicio = "top top", monta, aoAtualizar, pinSpacing = true } = {}) {
  const tl = gsap.timeline({ defaults: { ease: "none" }, paused: true });
  monta?.(tl);
  if (reduz || !secao) {
    tl.progress(1);
    return { tl, st: null, desfaz: () => {
    } };
  }
  const d = tl.duration() || 1;
  tl.to({}, { duration: d * (folga / Math.max(telas, 0.01)) });
  const st = ScrollTrigger.create({
    trigger: secao,
    start: inicio,
    end: () => `+=${Math.round(innerHeight * (telas + folga))}`,
    pin: palco,
    pinSpacing,
    scrub,
    animation: tl,
    anticipatePin: fino ? 0 : 1,
    invalidateOnRefresh: true,
    onUpdate: aoAtualizar ? (s) => aoAtualizar(s.progress) : void 0
  });
  const desfaz = registra(() => {
    st.kill(true);
    tl.kill();
  });
  return { tl, st, desfaz };
}
function trilho(secao, { trilho: pista, passos = null, folga = 0.75, palco = secao, scrub = 0.6, pausa = 0.6, aoAtualizar = null, aoPasso = null, margem = 0 } = {}) {
  if (!secao || !pista) return { modo: "nenhum", desfaz: () => {
  } };
  const lista = passos ? [...passos] : [...pista.children];
  if (reduz) {
    secao.dataset.trilho = "parado";
    return { modo: "parado", desfaz: () => {
      delete secao.dataset.trilho;
    } };
  }
  let ativo = -1, pedido = 0, ultimas = null;
  const marca = (ds) => {
    ultimas = ds;
    if (pedido || !aoPasso) return;
    pedido = requestAnimationFrame(() => {
      pedido = 0;
      let melhor = -1, menor = Infinity;
      ultimas.forEach((d, i) => {
        if (Math.abs(d) < menor) {
          menor = Math.abs(d);
          melhor = i;
        }
      });
      if (menor < 0.25 && melhor !== ativo) {
        ativo = melhor;
        try {
          aoPasso(melhor, lista[melhor]);
        } catch (e) {
          console.error(e);
        }
      }
    });
  };
  registra(() => cancelAnimationFrame(pedido));
  if (!estreito()) {
    secao.dataset.trilho = "vivo";
    const ovAntes = pista.style.overflow;
    pista.style.overflow = "visible";
    pista.scrollLeft = 0;
    const dist = () => Math.max(0, pista.scrollWidth - palco.clientWidth + margem);
    const tl = gsap.timeline({ paused: true });
    const px = Math.max(1, dist());
    tl.to(pista, { x: () => -dist(), duration: px, ease: "none" });
    tl.to({}, { duration: innerHeight * folga });
    const centros = () => lista.map((el) => el.offsetLeft + el.offsetWidth / 2);
    let cs = centros();
    const st = ScrollTrigger.create({
      trigger: secao,
      start: "top top",
      end: () => `+=${Math.round(dist() + innerHeight * folga)}`,
      pin: palco,
      scrub,
      animation: tl,
      invalidateOnRefresh: true,
      anticipatePin: fino ? 0 : 1,
      onRefresh: () => {
        cs = centros();
      },
      onUpdate: (s) => {
        const x = +gsap.getProperty(pista, "x") || 0;
        const base2 = pista.getBoundingClientRect().left - x;
        const ds = cs.map((c) => (base2 + c + x - innerWidth / 2) / innerWidth);
        marca(ds);
        aoAtualizar?.({ p: s.progress, x, passos: lista.map((el, i) => ({ el, d: ds[i] })) });
      }
    });
    const desfaz2 = registra(() => {
      st.kill(true);
      tl.kill();
      gsap.set(pista, { clearProps: "transform" });
      pista.style.overflow = ovAntes;
      delete secao.dataset.trilho;
    });
    return { modo: "trilho", tl, st, desfaz: desfaz2 };
  }
  secao.dataset.trilho = "pilha";
  const sts = lista.map((el) => ScrollTrigger.create({ trigger: el, start: "center center", end: () => `+=${Math.round(innerHeight * pausa)}`, pin: el, pinSpacing: true, anticipatePin: 1 }));
  const geral = ScrollTrigger.create({
    trigger: secao,
    start: "top bottom",
    end: "bottom top",
    onUpdate: (s) => {
      const ds = lista.map((el) => {
        const r = el.getBoundingClientRect();
        return (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      });
      marca(ds);
      aoAtualizar?.({ p: s.progress, x: 0, passos: lista.map((el, i) => ({ el, d: ds[i] })) });
    }
  });
  const desfaz = registra(() => {
    sts.forEach((s) => s.kill(true));
    geral.kill();
    delete secao.dataset.trilho;
  });
  return { modo: "pilha", sts, st: geral, desfaz };
}
const faixas = [];
let faixaUltimo = 0, faixaY = 0, faixaVel = 0, faixaMira = 1, faixaFluxo = 1, faixaLigada = false;
function faixaTick() {
  const agora = performance.now();
  const dt = clamp((agora - (faixaUltimo || agora)) / 1e3, 1e-3, 0.05);
  faixaUltimo = agora;
  const y = rolagem.y();
  faixaVel += ((y - faixaY) / dt - faixaVel) * Math.min(1, dt * 7);
  faixaY = y;
  const vel = Math.abs(faixaVel);
  if (vel > 40) faixaMira = faixaVel > 0 ? 1 : -1;
  faixaFluxo += (faixaMira - faixaFluxo) * Math.min(1, dt * 3.5);
  const impulso = 1 + Math.min(6, vel / 240);
  const inclina = Math.min(9, vel / 170);
  for (const f of faixas) {
    if (!f.perto || !(f.periodo > 0)) continue;
    const vai = f.sentido * faixaFluxo;
    f.x = ((f.x + vai * f.base * impulso * dt) % f.periodo + f.periodo) % f.periodo;
    f.lean += ((f.inclina ? vai * inclina : 0) - f.lean) * Math.min(1, dt * 6);
    f.pista.style.transform = `translate3d(${(-48 - f.x).toFixed(2)}px,0,0) skewX(${f.lean.toFixed(2)}deg)`;
  }
}
function faixa(el, { velocidade = 55, sentido = 1, inclina = true, janela = null } = {}) {
  const unidade = el?.querySelector(".faixa-trilho");
  if (!el || !unidade || reduz) return () => {
  };
  const pista = document.createElement("span");
  pista.className = "faixa-pista";
  unidade.before(pista);
  pista.append(unidade);
  const copias = [];
  const f = { pista, sentido, base: velocidade, x: 0, periodo: 0, perto: false, lean: 0, inclina };
  const enche = () => {
    const w = unidade.offsetWidth;
    if (!w) return;
    f.periodo = w;
    const precisa = Math.max(2, Math.ceil((Math.max(innerWidth, janela?.clientWidth || 0) + 96) / w) + 1);
    while (copias.length + 1 < precisa) {
      const c = unidade.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      c.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
      pista.append(c);
      copias.push(c);
    }
  };
  enche();
  const ro = new ResizeObserver(enche);
  ro.observe(unidade);
  addEventListener("resize", enche);
  const io = new IntersectionObserver(([e]) => {
    f.perto = e.isIntersecting;
  }, { rootMargin: "20% 0px 20% 0px" });
  io.observe(el);
  faixas.push(f);
  if (!faixaLigada) {
    faixaLigada = true;
    faixaUltimo = 0;
    faixaY = rolagem.y();
    gsap.ticker.add(faixaTick);
  }
  return registra(() => {
    ro.disconnect();
    io.disconnect();
    removeEventListener("resize", enche);
    const i = faixas.indexOf(f);
    if (i >= 0) faixas.splice(i, 1);
    if (!faixas.length && faixaLigada) {
      faixaLigada = false;
      gsap.ticker.remove(faixaTick);
    }
    copias.forEach((c) => c.remove());
    pista.before(unidade);
    pista.remove();
  });
}
function profundidade(cena, planos = []) {
  if (!fino || reduz || !cena) return () => {
  };
  const ps = planos.filter((p) => p?.el).map((p) => {
    const x = p.x ?? 6 + 16 * (p.prof ?? 0.5), y = p.y ?? 4 + 10 * (p.prof ?? 0.5), atraso = p.atraso ?? 0.2 - 0.11 * (p.prof ?? 0.5);
    return { el: p.el, x, y, atraso, cx: 0, cy: 0, ax: 0, ay: 0, margem: [Infinity, Infinity, Infinity, Infinity], antes: p.el.style.translate };
  });
  const mede = () => {
    const c = cena.getBoundingClientRect();
    for (const p of ps) {
      const r = p.el.getBoundingClientRect();
      p.margem = [r.left - c.left, c.right - r.right, r.top - c.top, c.bottom - r.bottom].map((m) => Math.max(0, m) * 0.5);
    }
  };
  const cabe = (v, sala) => sala === Infinity ? v : sala <= 0 ? 0 : sala * Math.tanh(v / sala);
  let nx = 0, ny = 0, mx = 0, my = 0, ligado = false, ultimo = 0;
  const tick = () => {
    const agora = performance.now();
    const dt = clamp((agora - (ultimo || agora)) / 1e3, 1e-3, 0.05);
    ultimo = agora;
    mx += (nx - mx) * (1 - Math.exp(-dt / 0.1));
    my += (ny - my) * (1 - Math.exp(-dt / 0.1));
    const u = cena.offsetWidth / 1440;
    let quieto = Math.abs(nx - mx) < 1e-3 && Math.abs(ny - my) < 1e-3;
    for (const p of ps) {
      const alvoX = -mx * p.x * u, alvoY = -my * p.y * u;
      const tx = alvoX < 0 ? -cabe(-alvoX, p.margem[0]) : cabe(alvoX, p.margem[1]);
      const ty = alvoY < 0 ? -cabe(-alvoY, p.margem[2]) : cabe(alvoY, p.margem[3]);
      const k = 1 - Math.exp(-dt / p.atraso);
      p.cx += (tx - p.cx) * k;
      p.cy += (ty - p.cy) * k;
      if (Math.abs(tx - p.cx) > 0.02 || Math.abs(ty - p.cy) > 0.02) quieto = false;
      p.el.style.translate = `${p.cx.toFixed(2)}px ${p.cy.toFixed(2)}px`;
    }
    if (quieto) {
      gsap.ticker.remove(tick);
      ligado = false;
    }
  };
  const liga = () => {
    if (!ligado) {
      ligado = true;
      ultimo = 0;
      gsap.ticker.add(tick);
    }
  };
  const move = (ev) => {
    if (ev.pointerType !== "mouse") return;
    const r = cena.getBoundingClientRect();
    nx = clamp((ev.clientX - r.left) / r.width * 2 - 1, -1, 1);
    ny = clamp((ev.clientY - r.top) / r.height * 2 - 1, -1, 1);
    liga();
  };
  const sai = () => {
    nx = 0;
    ny = 0;
    liga();
  };
  mede();
  const ro = new ResizeObserver(mede);
  ro.observe(cena);
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("mouseleave", sai);
  return registra(() => {
    removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("mouseleave", sai);
    ro.disconnect();
    gsap.ticker.remove(tick);
    for (const p of ps) p.el.style.translate = p.antes || "";
  });
}
function odometro(el, { gatilho = el, inicio = "top 88%", imediato = false, timeline = null, posicao = 0, duracao = 1.6 } = {}) {
  if (!el) return () => {
  };
  if (el.dataset.odo) el.textContent = el.dataset.odo;
  if (reduz) return () => {
  };
  const texto = el.textContent;
  const m = String(texto).match(/^(\D*?)(\d[\d.,]*)(.*)$/s);
  if (!m) return () => {
  };
  if (!imediato && !timeline && ScrollTrigger.isInViewport(gatilho, 0.2)) return () => {
  };
  el.dataset.odo = texto;
  el.textContent = "";
  const sl = document.createElement("span");
  sl.className = "so-leitor";
  sl.textContent = texto.trim();
  el.append(sl);
  const fitas = [], soltos = [], partes = [];
  let ini = 0;
  const pedaco = (t) => {
    if (!t) return;
    const s = document.createElement("span");
    s.className = "odo-solto";
    s.textContent = t;
    s.setAttribute("aria-hidden", "true");
    el.append(s);
    soltos.push(s);
    partes.push([s, ini, ini + t.length]);
    ini += t.length;
  };
  pedaco(m[1]);
  const digitos = [...m[2]].filter((c) => /\d/.test(c)).length;
  let k = 0;
  for (const ch of m[2]) {
    if (!/\d/.test(ch)) {
      pedaco(ch);
      continue;
    }
    const voltas = Math.min(3, Math.round(k / Math.max(1, digitos - 1) * 2));
    const d = Number(ch);
    const seq = [];
    for (let v = 0; v <= voltas; v++) for (let n = 0; n < 10; n++) {
      if (v === voltas && n > d) break;
      seq.push(n);
    }
    const col = document.createElement("span");
    col.className = "odo";
    col.setAttribute("aria-hidden", "true");
    const fita = document.createElement("span");
    fita.className = "odo-fita";
    fita.innerHTML = seq.map((n) => `<i>${n}</i>`).join("");
    col.append(fita);
    el.append(col);
    fitas.push([fita, seq.length - 1, seq.length]);
    partes.push([col, ini, ini + 1]);
    ini += 1;
    k++;
  }
  pedaco(m[3]);
  const larguras = () => {
    const med = document.createElement("span");
    med.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;white-space:pre";
    med.textContent = texto;
    el.append(med);
    const tn = med.firstChild, rg = document.createRange(), xs = [];
    for (let i = 0; i < tn.length; i++) {
      rg.setStart(tn, i);
      rg.setEnd(tn, i + 1);
      xs.push(rg.getBoundingClientRect().left);
    }
    rg.setStart(tn, tn.length - 1);
    rg.setEnd(tn, tn.length);
    xs.push(rg.getBoundingClientRect().right);
    med.remove();
    for (const [p, a, b] of partes) {
      const w = xs[b] - xs[a];
      if (!(w > 0)) continue;
      p.style.width = `${w}px`;
      if (p.classList.contains("odo")) {
        p.style.overflow = "visible";
        p.style.clipPath = "inset(0 -0.5em)";
        for (const n of p.firstElementChild.children) n.style.textAlign = "left";
      }
    }
  };
  larguras();
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (partes[0]?.[0].isConnected) larguras();
  });
  const tl = gsap.timeline({ paused: !imediato && !timeline, onComplete: () => {
    el.textContent = texto;
  } });
  fitas.forEach(([fita, alvo, total], i) => tl.fromTo(fita, { yPercent: 0 }, { yPercent: -alvo / total * 100, duration: duracao, ease: EASE.reveal }, i * 0.07));
  if (soltos.length) tl.fromTo(soltos, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: EASE.reveal, stagger: 0.07 }, 0.1);
  let st = null;
  if (timeline) timeline.add(tl, posicao);
  else if (!imediato) st = ScrollTrigger.create({ trigger: gatilho, start: inicio, once: true, onEnter: () => tl.play() });
  return registra(() => {
    st?.kill();
    tl.kill();
    if (el.dataset.odo) el.textContent = el.dataset.odo;
  });
}
function caminhoCaixa(w, h, r, o = 0) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  const X = (v) => (v + o).toFixed(2), Y = X;
  return `M${X(w / 2)} ${Y(h)} H${X(r)} A${r} ${r} 0 0 1 ${X(0)} ${Y(h - r)} V${Y(r)} A${r} ${r} 0 0 1 ${X(r)} ${Y(0)} H${X(w - r)} A${r} ${r} 0 0 1 ${X(w)} ${Y(r)} V${Y(h - r)} A${r} ${r} 0 0 1 ${X(w - r)} ${Y(h)} Z`;
}
function desenhaContorno(cartoes, { gatilho = null, inicio = "top 85%", filhos = null, indice = null, cor = null, inclina = true, timeline = null, posicao = 0 } = {}) {
  const lista = (Array.isArray(cartoes) ? cartoes : [cartoes]).filter(Boolean);
  if (!lista.length || reduz) return () => {
  };
  const desfazeres = [];
  lista.forEach((card, n) => {
    const cs = getComputedStyle(card);
    if (cs.position === "static") card.style.position = "relative";
    const largura = parseFloat(cs.borderTopWidth) || 1;
    const corLinha = cor || (largura && cs.borderTopStyle !== "none" ? cs.borderTopColor : "currentColor");
    const raio = parseFloat(cs.borderTopLeftRadius) || 0;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "contorno-svg");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", corLinha);
    path.setAttribute("stroke-width", String(largura));
    path.setAttribute("pathLength", "1");
    svg.append(path);
    const bw = parseFloat(cs.borderTopWidth) || 0;
    const desenha = () => {
      const w = card.offsetWidth, h = card.offsetHeight;
      Object.assign(svg.style, { left: `${-bw}px`, top: `${-bw}px`, width: `${w}px`, height: `${h}px` });
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      path.setAttribute("d", caminhoCaixa(w - largura, h - largura, Math.max(0, raio - largura / 2), largura / 2));
    };
    const camadas = (filhos ? typeof filhos === "string" ? $$(filhos, card) : filhos : [...card.children]).filter((c) => c !== svg);
    const idx = indice ? typeof indice === "string" ? $(indice, card) : indice : null;
    const corBorda = card.style.borderColor;
    const tl = gsap.timeline({
      paused: !timeline,
      delay: timeline ? 0 : n * 0.13,
      onStart: () => {
        card.append(svg);
        desenha();
        card.style.borderColor = "transparent";
      },
      onComplete: () => {
        card.style.borderColor = corBorda;
        svg.remove();
      }
    });
    path.style.strokeDasharray = "1 1";
    path.style.strokeDashoffset = "1";
    const traco = { v: 1 };
    tl.fromTo(traco, { v: 1 }, { v: 0, duration: 1.25, ease: EASE.simetrico, onUpdate: () => {
      path.style.strokeDashoffset = traco.v.toFixed(4);
    } }, 0);
    const sobem = camadas.filter((c) => c !== idx);
    if (sobem.length) tl.fromTo(sobem, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.reveal, stagger: 0.08, clearProps: "transform,opacity" }, 0.3);
    if (idx) tl.fromTo(idx, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE.reveal, clearProps: "transform,opacity" }, 0.95);
    let st = null;
    if (timeline) timeline.add(tl, posicao + n * 0.13);
    else if (ScrollTrigger.isInViewport(gatilho || card, 0.2)) {
      tl.progress(1).kill();
    } else {
      gsap.set([...sobem, idx].filter(Boolean), { opacity: 0 });
      st = ScrollTrigger.create({ trigger: gatilho || card, start: inicio, once: true, onEnter: () => tl.play() });
    }
    let tira = () => {
    };
    if (inclina && fino) {
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
      gsap.set(card, { transformPerspective: 1200 });
      const move = (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        ry(x * 5);
        rx(-y * 5);
      };
      const sai = () => {
        rx(0);
        ry(0);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", sai);
      tira = () => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", sai);
        gsap.set(card, { clearProps: "transform" });
      };
    }
    desfazeres.push(() => {
      st?.kill();
      tl.kill();
      svg.remove();
      card.style.borderColor = corBorda;
      tira();
      gsap.set([...sobem, idx].filter(Boolean), { clearProps: "transform,opacity" });
    });
  });
  return registra(() => desfazeres.forEach((f) => f()));
}
const TRACOS = ["M3 13 C 34 8, 78 5, 122 8 S 182 14, 197 9", "M14 19 C 58 14, 118 13, 188 16"];
function rabisco(alvo, { cor = null, espessura = null, inicio = "top 82%", fim = "top 40%", timeline = null, posicao = 0, duracao = 1, gatilho = null } = {}) {
  if (!alvo) return () => {
  };
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "rabisco-svg");
  svg.setAttribute("viewBox", "0 0 200 24");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  const fs = parseFloat(getComputedStyle(alvo).fontSize) || 40;
  const traco = TRACOS.map((d) => {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", d);
    p.setAttribute("pathLength", "1");
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", cor || "var(--c-destaque, #6331FB)");
    p.setAttribute("stroke-width", String(espessura || clamp(fs * 0.06, 2, 7)));
    p.setAttribute("stroke-linecap", "round");
    p.setAttribute("vector-effect", "non-scaling-stroke");
    p.style.strokeDasharray = "1 1";
    svg.append(p);
    return p;
  });
  const pos = alvo.style.position;
  if (getComputedStyle(alvo).position === "static") alvo.style.position = "relative";
  alvo.append(svg);
  const aplica = (v) => {
    const a = clamp(v / 0.6, 0, 1), b = clamp((v - 0.68) / 0.32, 0, 1);
    traco[0].style.strokeDashoffset = String(1 - a);
    traco[1].style.strokeDashoffset = String(1 - b);
  };
  if (reduz) aplica(1);
  const para = reduz ? () => {
  } : segue(gatilho || alvo, { inicio, fim, aoValor: aplica, timeline, posicao, duracao });
  return registra(() => {
    para();
    svg.remove();
    alvo.style.position = pos;
  });
}
function barras(itens, { gatilho = null, inicio = "top 88%", fim = "center 55%", span = 0.46, timeline = null, posicao = 0, duracao = 1.2, modo = "recorte" } = {}) {
  const lista = (itens || []).filter(Boolean).slice(0, 12);
  if (!lista.length || reduz) return () => {
  };
  if (modo === "variavel") {
    const passoV = lista.length > 1 ? (1 - span) / (lista.length - 1) : 0;
    const finais = lista.map((b) => b.dataset.barra != null ? +b.dataset.barra : b.classList.contains("ativa") ? 1 : 0);
    const aplicaV = (v) => lista.forEach((b, i) => {
      const t = clamp((v - i * passoV) / span, 0, 1);
      b.style.setProperty("--barra", ((1 - Math.pow(1 - t, 1.6)) * finais[i]).toFixed(4));
    });
    const paraV = segue(gatilho || lista[0], { inicio, fim, snap: 0.6, livre: 0.4, assenta: 0.24, aoValor: aplicaV, timeline, posicao, duracao });
    return registra(() => {
      paraV();
      lista.forEach((b) => b.style.removeProperty("--barra"));
    });
  }
  const passo = lista.length > 1 ? (1 - span) / (lista.length - 1) : 0;
  const pontas = lista.map((b) => {
    if (getComputedStyle(b).position === "static") b.style.position = "relative";
    const p = document.createElement("span");
    p.className = "barra-ponta";
    p.setAttribute("aria-hidden", "true");
    b.append(p);
    return p;
  });
  const raios = lista.map((b) => getComputedStyle(b).borderTopLeftRadius || "0px");
  const aplica = (v) => lista.forEach((b, i) => {
    const t = clamp((v - i * passo) / span, 0, 1);
    const e = 1 - Math.pow(1 - t, 1.6);
    b.style.clipPath = e >= 1 ? "" : `inset(-2px ${((1 - e) * 100).toFixed(2)}% -2px -2px round ${raios[i]})`;
    pontas[i].style.transform = `translateX(${(e * b.offsetWidth - 2).toFixed(1)}px)`;
    pontas[i].style.opacity = String(t > 0 && t < 1 ? 1 - Math.pow(t, 6) : 0);
  });
  const para = segue(gatilho || lista[0], { inicio, fim, snap: 0.6, livre: 0.4, assenta: 0.24, aoValor: aplica, timeline, posicao, duracao });
  return registra(() => {
    para();
    lista.forEach((b) => {
      b.style.clipPath = "";
    });
    pontas.forEach((p) => p.remove());
  });
}
function magnetico(el, { alcance = 40, forca = 1, inunda = true } = {}) {
  if (!el) return () => {
  };
  const desf = [];
  const cs0 = getComputedStyle(el);
  const posAntes = el.style.position, ovAntes = el.style.overflow;
  if (cs0.position === "static") el.style.position = "relative";
  const envoltos = [];
  if (fino && !reduz) {
    for (const no of [...el.childNodes]) {
      if (no.nodeType !== 3 || !/\S/.test(no.data)) continue;
      const s = document.createElement("span");
      s.className = "cta-rotulo";
      no.before(s);
      s.append(no);
      envoltos.push(s);
    }
    if (envoltos.length) desf.push(() => envoltos.forEach((s) => {
      if (s.isConnected) s.replaceWith(...s.childNodes);
    }));
  }
  let capa = null;
  if (inunda && fino) {
    capa = document.createElement("span");
    capa.className = "cta-inunda";
    capa.setAttribute("aria-hidden", "true");
    capa.innerHTML = el.innerHTML;
    capa.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
    el.style.overflow = "hidden";
    el.append(capa);
    const corDe = () => {
      const cs = getComputedStyle(el);
      let fundo = cs.getPropertyValue("--cta-inunda-fundo").trim(), tinta = cs.getPropertyValue("--cta-inunda-tinta").trim();
      if (!fundo) fundo = cs.color;
      if (!tinta) {
        let n = el;
        let bg = "rgba(0, 0, 0, 0)";
        while (n && n !== document.documentElement) {
          bg = getComputedStyle(n).backgroundColor;
          if (!/rgba\(.*,\s*0\)$|transparent/.test(bg)) break;
          n = n.parentElement;
        }
        tinta = bg;
      }
      capa.style.background = fundo;
      capa.style.color = tinta;
    };
    const ponto = (e) => {
      const r = el.getBoundingClientRect();
      return [e ? e.clientX - r.left : r.width / 2, e ? e.clientY - r.top : r.height / 2, Math.hypot(r.width, r.height)];
    };
    const entra = (e) => {
      corDe();
      const [x, y, R] = ponto(e);
      capa.style.transition = "none";
      capa.style.clipPath = `circle(0px at ${x}px ${y}px)`;
      void capa.offsetWidth;
      capa.style.transition = reduz ? "none" : "clip-path .55s cubic-bezier(0.19, 1, 0.22, 1)";
      capa.style.clipPath = `circle(${R}px at ${x}px ${y}px)`;
    };
    const sai = (e) => {
      const [x, y] = ponto(e);
      capa.style.transition = reduz ? "none" : "clip-path .45s cubic-bezier(0.5, 0, 0.2, 1)";
      capa.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    };
    const foco = () => {
      if (el.matches(":focus-visible")) entra(null);
    };
    const desfoca = () => sai(null);
    el.addEventListener("pointerenter", entra);
    el.addEventListener("pointerleave", sai);
    el.addEventListener("focus", foco);
    el.addEventListener("blur", desfoca);
    desf.push(() => {
      el.removeEventListener("pointerenter", entra);
      el.removeEventListener("pointerleave", sai);
      el.removeEventListener("focus", foco);
      el.removeEventListener("blur", desfoca);
      capa.remove();
      el.style.overflow = ovAntes;
    });
  }
  if (fino && !reduz) {
    const p = { x: 0, y: 0 };
    const rotulo = [...el.children].filter((c) => c !== capa);
    const copia = capa ? [...capa.children] : [];
    const aplica = () => {
      el.style.translate = `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`;
      const t = `${(p.x * 0.4).toFixed(2)}px ${(p.y * 0.4).toFixed(2)}px`;
      rotulo.forEach((c) => {
        c.style.translate = t;
      });
      copia.forEach((c) => {
        c.style.translate = t;
      });
    };
    let perto = false;
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const dentro = Math.hypot(dx, dy) < alcance;
      if (dentro) {
        perto = true;
        const cx = (e.clientX - (r.left + r.width / 2 - p.x)) / (r.width / 2 + alcance), cy = (e.clientY - (r.top + r.height / 2 - p.y)) / (r.height / 2 + alcance);
        gsap.to(p, { x: clamp(cx, -1, 1) * 10 * forca, y: clamp(cy, -1, 1) * 7 * forca, duration: 0.45, ease: "power3.out", onUpdate: aplica, overwrite: true });
      } else if (perto) {
        perto = false;
        gsap.to(p, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, .45)", onUpdate: aplica, overwrite: true });
      }
    };
    addEventListener("pointermove", move, { passive: true });
    desf.push(() => {
      removeEventListener("pointermove", move);
      gsap.killTweensOf(p);
      el.style.translate = "";
      rotulo.forEach((c) => {
        c.style.translate = "";
      });
      copia.forEach((c) => {
        c.style.translate = "";
      });
    });
  }
  desf.push(() => {
    el.style.position = posAntes;
  });
  return registra(() => desf.slice().reverse().forEach((f) => f()));
}
function sobePorBaixo(el, { distancia = 0.3, inicio = "top bottom", fim = "top 42%", timeline = null, posicao = 0, duracao = 1 } = {}) {
  if (!el || reduz) return () => {
  };
  const antes = el.style.translate;
  const aplica = (v) => {
    const d = Math.min(innerHeight * distancia, el.offsetHeight);
    const e = 1 - Math.pow(1 - v, 1.35);
    el.style.translate = `0 ${((1 - e) * d).toFixed(1)}px`;
  };
  const para = segue(el.parentElement || el, { inicio, fim, aoValor: aplica, timeline, posicao, duracao });
  return registra(() => {
    para();
    el.style.translate = antes;
  });
}
function arrasta(tira, { janela = tira?.parentElement, itens = null, inclina = 6, aoCentro = null } = {}) {
  if (!tira || !janela || !Draggable) return () => {
  };
  const lista = itens ? [...itens] : [...tira.children];
  if (!janela.dataset.voce) janela.dataset.voce = "Arrastar";
  let atual = -1;
  const centro = () => {
    const jr = janela.getBoundingClientRect();
    const meio = jr.left + jr.width / 2;
    let melhor = -1, menor = Infinity;
    lista.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const d2 = Math.abs(r.left + r.width / 2 - meio);
      if (d2 < menor) {
        menor = d2;
        melhor = i;
      }
    });
    if (melhor !== atual) {
      atual = melhor;
      try {
        aoCentro?.(melhor, lista[melhor]);
      } catch (e) {
        console.error(e);
      }
    }
  };
  const inc = lista.map((el) => gsap.quickTo(el, "rotation", { duration: 0.5, ease: "power3.out" }));
  const limites = () => ({ minX: Math.min(0, janela.clientWidth - tira.scrollWidth), maxX: 0 });
  const [d] = Draggable.create(tira, {
    type: "x",
    inertia: !!InertiaPlugin && !reduz,
    bounds: limites(),
    edgeResistance: 0.85,
    dragClickables: false,
    allowNativeTouchScrolling: true,
    zIndexBoost: false,
    onPress() {
      this.applyBounds(limites());
    },
    onDrag() {
      if (!reduz && InertiaPlugin) {
        const v = InertiaPlugin.getVelocity(tira, "x") || 0;
        inc.forEach((f) => f(clamp(-v / 300, -inclina, inclina)));
      }
      centro();
    },
    onThrowUpdate() {
      if (!reduz && InertiaPlugin) {
        const v = InertiaPlugin.getVelocity(tira, "x") || 0;
        inc.forEach((f) => f(clamp(-v / 300, -inclina, inclina)));
      }
      centro();
    },
    onRelease() {
      if (!this.isThrowing) inc.forEach((f) => f(0));
    },
    onThrowComplete() {
      inc.forEach((f) => f(0));
      centro();
    }
  });
  const ro = new ResizeObserver(() => d.applyBounds(limites()));
  ro.observe(janela);
  centro();
  return registra(() => {
    ro.disconnect();
    d.kill();
    gsap.set(tira, { clearProps: "transform" });
    gsap.set(lista, { clearProps: "transform" });
  });
}
function chega(els, { gatilho, inicio = "top 88%", y = 28, stagger = 0.08, atraso = 0, timeline = null, posicao = 0 } = {}) {
  const lista = (Array.isArray(els) ? els : [els]).filter(Boolean);
  if (!lista.length || reduz) return null;
  if (timeline) return timeline.fromTo(lista, { y, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.reveal, stagger }, posicao);
  if (ScrollTrigger.isInViewport(gatilho || lista[0], 0.15)) return null;
  return gsap.fromTo(lista, { y, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.9,
    ease: EASE.reveal,
    stagger,
    delay: atraso,
    clearProps: "transform,opacity",
    scrollTrigger: { trigger: gatilho || lista[0], start: inicio, once: true }
  });
}
export {
  $,
  $$,
  CustomEase,
  Draggable,
  DrawSVGPlugin,
  EASE,
  Flip,
  InertiaPlugin,
  ScrollTrigger,
  SplitText,
  T,
  abreColetor,
  acendeFrase,
  acendePalavras,
  arrasta,
  barras,
  bezier,
  celular,
  chega,
  comColetor,
  desenhaContorno,
  estreito,
  faixa,
  fechaColetor,
  fino,
  gsap,
  limpa,
  magnetico,
  odometro,
  prende,
  profundidade,
  rabisco,
  reduz,
  rolagem,
  segue,
  sobeLinhas,
  sobePalavras,
  sobePorBaixo,
  toque,
  trilho
};
