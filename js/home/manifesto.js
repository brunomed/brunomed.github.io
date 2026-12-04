import { gsap, ScrollTrigger, SplitText, $, $$, reduz, celular, prende } from "../motion.js";
const PESO = { simples: 1, alinha: 5.5, digita: 4, cresce: 5 };
const FANTASMA = 0.12;
const PRIMEIRA = 0.02;
const ULTIMA = 0.92;
const SOBE = 0.32;
const DESFOQUE = 2.5;
const PEQUENA = 0.34, ALTA = 0.86;
const SOME = 0.035;
const TORTO = [[-13, 0.05, 0.02], [9, -0.07, -0.02], [-6, 0.06, 0.03], [11, -0.04, -0.03], [-9, 0.08, 0.02], [7, -0.06, -0.02], [-11, 0.04, 0]];
const ANTES = 0.35, FIM_FRASE = 1.5, COLUNAS = 1.45, TELAS = 2, FOLGA = 0.6;
const limita = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
const saiCubica = (t) => 1 - Math.pow(1 - t, 3);
const vaiVolta = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const passaUmPouco = (t) => 1 + 3.6 * Math.pow(t - 1, 3) + 2.6 * Math.pow(t - 1, 2);
function inicia(secao, app) {
  const palco = $(".manifesto-palco", secao);
  const rotulo = $(".manifesto-rotulo", secao);
  const frase = $("[data-frase]", secao);
  const colunas = $("[data-colunas]", secao);
  const listaColunas = $$(".manifesto-coluna", secao);
  if (!palco || !frase || reduz) return () => {
  };
  const criados = [];
  const cria = (tag, classe, pai) => {
    const e = document.createElement(tag);
    e.className = classe;
    e.setAttribute("aria-hidden", "true");
    pai.append(e);
    criados.push(e);
    return e;
  };
  const split = SplitText.create(frase, { type: "words,chars", wordsClass: "m-palavra", charsClass: "m-letra" });
  const emForma = $('[data-destaque="forma"]', frase);
  const emTipo = $('[data-destaque="tipo"]', frase);
  const emTodos = $('[data-destaque="todos"]', frase);
  const papelDe = (em) => em === emForma ? "alinha" : em === emTipo ? "digita" : em === emTodos ? "cresce" : "simples";
  const unidades = [];
  for (const w of split.words) {
    const em = w.closest("em[data-destaque]");
    const papel2 = papelDe(em);
    if (papel2 === "simples") {
      unidades.push({ papel: papel2, palavras: [w], letras: [], em: null });
      continue;
    }
    const ja = unidades.find((u) => u.em === em);
    if (ja) {
      ja.palavras.push(w);
      ja.letras.push(...$$(".m-letra", w));
      continue;
    }
    unidades.push({ papel: papel2, palavras: [w], letras: $$(".m-letra", w), em });
  }
  const soma = unidades.reduce((n, u) => n + PESO[u.papel], 0);
  let acc = 0;
  for (const u of unidades) {
    u.s = PRIMEIRA + (ULTIMA - PRIMEIRA) * acc / soma;
    acc += PESO[u.papel];
    u.e = PRIMEIRA + (ULTIMA - PRIMEIRA) * acc / soma;
    u.cache = "";
    u.dirs = u.palavras.map(() => -1);
  }
  const uForma = unidades.find((u) => u.papel === "alinha");
  const uTipo = unidades.find((u) => u.papel === "digita");
  const uTodos = unidades.find((u) => u.papel === "cresce");
  let caneta = null, risco = null, ponta = null, caret = null;
  if (emForma) {
    emForma.classList.add("m-ator");
    caneta = cria("span", "m-caneta", emForma);
    caneta.innerHTML = '<svg focusable="false"><path/></svg>';
    risco = caneta.querySelector("path");
    ponta = cria("i", "m-ponta", emForma);
  }
  if (emTipo) {
    emTipo.classList.add("m-ator");
    caret = cria("i", "m-caret", emTipo);
  }
  secao.dataset.manifesto = "vivo";
  let larguraForma = 0, posCaret = [], comprimento = 1, tamanho = 16;
  const mede = () => {
    for (const w of split.words) w.style.transform = "";
    for (const u of unidades) for (const l of u.letras) l.style.transform = "";
    let linha = -1, topo = -1e9;
    const em = parseFloat(getComputedStyle(frase).fontSize) || 16;
    tamanho = em;
    for (const u of unidades) {
      u.dirs = u.palavras.map((w) => {
        const t = w.getBoundingClientRect().top;
        if (Math.abs(t - topo) > em * 0.4) {
          linha++;
          topo = t;
        }
        return linha % 2 ? 1 : -1;
      });
      u.cache = "";
    }
    if (emForma) {
      larguraForma = emForma.offsetWidth;
      const svg = caneta.firstChild, W = caneta.offsetWidth, H = caneta.offsetHeight || 10, m = H / 2;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      risco.setAttribute("d", `M0 ${(m + H * 0.12).toFixed(1)}C${(W * 0.18).toFixed(1)} ${(m - H * 0.05).toFixed(1)} ${(W * 0.34).toFixed(1)} ${(m + H * 0.22).toFixed(1)} ${(W * 0.52).toFixed(1)} ${(m + H * 0.04).toFixed(1)}S${(W * 0.84).toFixed(1)} ${(m - H * 0.1).toFixed(1)} ${W} ${m.toFixed(1)}`);
      comprimento = risco.getTotalLength() || W;
      risco.style.strokeDasharray = `${comprimento.toFixed(1)} ${comprimento.toFixed(1)}`;
    }
    if (emTipo && uTipo) {
      const base = emTipo.getBoundingClientRect().left;
      posCaret = [0, ...uTipo.letras.map((l) => {
        const r = l.getBoundingClientRect();
        return r.right - base;
      })];
      const r0 = uTipo.letras[0]?.getBoundingClientRect();
      if (r0) posCaret[0] = r0.left - base;
    }
    if (letrasTodos.length) {
      const l = letrasTodos[0], cs = getComputedStyle(l), L = l.getBoundingClientRect().height;
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText("x");
      const A = m.fontBoundingBoxAscent, D = m.fontBoundingBoxDescent, X = m.actualBoundingBoxAscent;
      if (L > 0 && A > 0 && X > 0) altoX = limita(((L - (A + D)) / 2 + A - X) / L);
    }
    desenha(atual, true);
  };
  const deriva = () => celular() ? 0.3 : 0.55;
  let atual = 0;
  const desenha = (p, forca = false) => {
    atual = p;
    const longe = deriva() * (1 - vaiVolta(limita(p / ULTIMA)));
    for (const u of unidades) {
      const t = limita((p - u.s) / (u.e - u.s));
      const chave = `${t.toFixed(4)}|${longe.toFixed(4)}`;
      if (!forca && chave === u.cache) continue;
      u.cache = chave;
      if (u.papel === "simples") {
        const k = saiCubica(t), w = u.palavras[0], s = w.style;
        s.opacity = (FANTASMA + (1 - FANTASMA) * k).toFixed(3);
        s.transform = `translate(${(u.dirs[0] * longe).toFixed(3)}em, ${((1 - k) * SOBE).toFixed(3)}em)`;
        const borra = t > 0 && t < 0.4 ? (1 - k) * limita(1 - t / 0.4) * Math.min(1, t * 10) * DESFOQUE : 0;
        s.filter = borra > 0.05 ? `blur(${borra.toFixed(2)}px)` : "";
        continue;
      }
      u.palavras.forEach((w, i) => {
        w.style.transform = `translate(${(u.dirs[i] * longe).toFixed(3)}em, 0)`;
      });
      const n = u.letras.length;
      if (u.papel === "alinha") {
        const tinta = limita(t / 0.22);
        const pena = limita((t - 0.2) / 0.62);
        u.letras.forEach((l, j) => {
          const a = 1 - saiCubica(limita((pena * (n + 1.2) - j) / 1.2));
          const c = TORTO[j % TORTO.length], s = l.style;
          s.opacity = (FANTASMA + (1 - FANTASMA) * tinta).toFixed(3);
          s.transform = a <= 0 ? "" : `translate(${(c[2] * a).toFixed(3)}em, ${(c[1] * a).toFixed(3)}em) rotate(${(c[0] * a).toFixed(2)}deg)`;
        });
        if (risco) {
          risco.style.strokeDashoffset = (comprimento * (1 - pena)).toFixed(1);
          caneta.style.opacity = pena > 0 ? (1 - limita((p - u.e) / SOME)).toFixed(3) : "0";
          ponta.style.transform = `translateX(${(pena * larguraForma).toFixed(1)}px)`;
        }
        continue;
      }
      if (u.papel === "digita") {
        const g2 = limita(t / 0.86);
        let digitadas = 0;
        u.letras.forEach((l, j) => {
          const k = limita((g2 * (n + 0.4) - j) / 0.4);
          if (k >= 0.5) digitadas = j + 1;
          const s = l.style;
          s.opacity = (FANTASMA + (1 - FANTASMA) * k).toFixed(3);
          s.transform = k >= 1 || k <= 0 ? "" : `translateY(${((1 - k) * 0.12).toFixed(3)}em) scale(${(1 + (1 - k) * 0.08).toFixed(3)})`;
        });
        if (caret) {
          caret.style.transform = `translateX(${(posCaret[digitadas] || 0).toFixed(1)}px)`;
          caret.style.opacity = t > 0 ? (1 - limita((p - u.e) / 0.06)).toFixed(3) : "0";
        }
        continue;
      }
      const g = limita(t / 0.82);
      u.letras.forEach((l, j) => {
        const k = limita((g * (n + 1.4) - j) / 2.4);
        const de = n > 1 ? PEQUENA + (ALTA - PEQUENA) * j / (n - 1) : 0.5;
        const s = l.style;
        s.opacity = (FANTASMA + (1 - FANTASMA) * limita(k * 2.2)).toFixed(3);
        s.transform = k >= 1 ? "" : `scale(${(de + (1 - de) * passaUmPouco(k)).toFixed(4)})`;
      });
    }
    fase(p);
  };
  const C = app.cursores;
  const agentes = C ? { cor: C.cor, tipo: C.tipo, forma: C.forma, conteudo: C.conteudo } : null;
  const limiares = [
    uForma ? uForma.s + (uForma.e - uForma.s) * 0.12 : 2,
    uForma ? uForma.e + SOME : 2,
    uTipo ? uTipo.s : 2,
    uTodos ? uTodos.s + (uTodos.e - uTodos.s) * 0.04 : 2,
    uTodos ? uTodos.s + (uTodos.e - uTodos.s) * 0.85 : 0.985
  ];
  const letrasTodos = uTodos ? uTodos.letras : [];
  let altoX = 0.4;
  const filaDe = (id) => {
    const n = letrasTodos.length, txt = letrasTodos.map((l) => l.textContent.toLowerCase());
    const acha = (c, f) => {
      const i2 = txt.indexOf(c);
      return i2 >= 0 ? i2 : Math.round(f * (n - 1));
    };
    const i = celular() ? { cor: 0, tipo: n - 1, forma: acha("n", 0.3), conteudo: acha("s", 0.6) }[id] : { cor: 0, forma: acha("n", 0.3), tipo: acha("s", 0.6), conteudo: n - 1 }[id];
    return letrasTodos[i];
  };
  const ladoDe = (id) => id === (celular() ? "tipo" : "conteudo") ? "dir" : "cima";
  const alvoDe = (id, f) => {
    if (f === 1 && id === "forma") return { chave: "ponta", el: ponta, onde: "centro", ferramenta: "seta", etiqueta: null };
    if (f === 3 && id === "tipo") return { chave: "caret", el: caret, onde: { fx: 0.5, fy: 1, ox: 1, oy: 2 }, ferramenta: "texto", etiqueta: null };
    if (f === 4 && letrasTodos.length) {
      const lado = ladoDe(id), el = filaDe(id);
      const sobe = celular() ? -Math.round(tamanho * 0.24) : -3;
      const onde = lado === "dir" ? { fx: 1, fy: altoX, ox: 1, oy: -3 } : { fx: 0.5, fy: altoX, ox: id === "cor" ? celular() ? 0 : 3 : -2, oy: sobe };
      return { chave: `fila-${id}`, el, onde, ferramenta: "seta", etiqueta: lado === "cima" ? "cima" : null, nome: lado === "dir" ? "dir" : null, mudo: celular() && lado !== "dir" };
    }
    return null;
  };
  const naTela = (a) => a.x > -20 && a.x < innerWidth + 20 && a.y > -20 && a.y < innerHeight + 20;
  const papel = {};
  let faseAtual = 0, pronto = false, pedido = 0;
  const aplica = () => {
    pedido = 0;
    if (!pronto || !agentes) return;
    let f = 0;
    for (let i = 0; i < limiares.length; i++) if (atual >= limiares[i] - (i < faseAtual ? 0.012 : 0)) f = i + 1;
    const r = secao.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) f = f >= 4 ? 5 : 0;
    if (f === faseAtual && Object.keys(papel).length) return;
    faseAtual = f;
    let saindo = 0;
    for (const [id, a] of Object.entries(agentes)) {
      const alvo = alvoDe(id, f);
      const chave = alvo ? alvo.chave : "fora";
      if (papel[id] === chave) continue;
      const era = papel[id];
      papel[id] = chave;
      if (!alvo && (era === void 0 || era === "fora")) continue;
      for (const t of [...a.tls]) t.kill();
      if (!alvo) {
        a.solta();
        if (f === 5 && era?.startsWith("fila-") && naTela(a)) {
          dissolve(a, saindo++);
          continue;
        }
        a.etiqueta(null);
        delete a.el.dataset.mMudo;
        delete a.el.dataset.mNome;
        if (naTela(a)) a.sai();
        continue;
      }
      a.mostra();
      a.etiqueta(alvo.etiqueta);
      if (alvo.mudo) a.el.dataset.mMudo = "";
      else delete a.el.dataset.mMudo;
      if (alvo.nome) a.el.dataset.mNome = alvo.nome;
      else delete a.el.dataset.mNome;
      const tl = a.ir(alvo.el, { onde: alvo.onde, ferramenta: alvo.ferramenta });
      if (f === 4) tl.add(() => {
        if (papel[id] === chave) a.clica();
      });
    }
  };
  const dissolve = (a, i) => {
    const o = { t: 0 }, x0 = a.x, y0 = a.y;
    const limpa = () => {
      a.etiqueta(null);
      delete a.el.dataset.mMudo;
      delete a.el.dataset.mNome;
    };
    const tw = gsap.to(o, {
      t: 1,
      duration: 0.32,
      delay: i * 0.04,
      ease: "power2.out",
      onUpdate: () => {
        a.poe(x0 + 6 * o.t, y0 - 22 * o.t);
        a.el.style.opacity = (1 - o.t).toFixed(3);
      },
      onComplete: () => {
        a.tls.delete(tw);
        limpa();
        a.poe(a.x, innerHeight + 80);
        a.el.style.opacity = "";
      },
      onInterrupt: () => {
        a.tls.delete(tw);
        a.el.style.opacity = "";
      }
    });
    a.tls.add(tw);
  };
  const fase = () => {
    if (!pedido) pedido = requestAnimationFrame(aplica);
  };
  mede();
  const fios = listaColunas.map((c) => cria("i", "m-fio", c));
  const abreLugar = () => colunas ? (colunas.offsetHeight + parseFloat(getComputedStyle(colunas).marginTop || 0)) / 2 : 0;
  const { st: pino } = prende(secao, { palco, telas: TELAS, folga: FOLGA, monta: (tl) => {
    tl.to({}, { duration: TELAS }, 0);
    tl.fromTo([rotulo, frase].filter(Boolean), { y: () => abreLugar() }, { y: 0, duration: 0.5, ease: "power2.inOut" }, COLUNAS - 0.05);
    listaColunas.forEach((c, i) => {
      const at = COLUNAS + 0.08 + i * 0.09;
      tl.fromTo(fios[i], { scaleX: 0 }, { scaleX: 1, duration: 0.32, ease: "power2.inOut" }, at);
      tl.fromTo(c.children, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.05 }, at + 0.1);
    });
  } });
  const proxy = { p: 0 };
  const historia = gsap.to(proxy, { p: 1, ease: "none", paused: true, onUpdate: () => desenha(proxy.p) });
  const st = ScrollTrigger.create({
    trigger: secao,
    start: `top ${Math.round(ANTES * 100)}%`,
    end: `top -${Math.round(FIM_FRASE * 100)}%`,
    scrub: 0.6,
    animation: historia,
    invalidateOnRefresh: true,
    onLeave: fase,
    onLeaveBack: fase,
    onEnter: fase,
    onEnterBack: fase
  });
  const voce = app.cursores?.voce || null;
  const ponteiro = { x: 0, y: 0, ok: false, sobre: null };
  let pedidoVoce = 0;
  const anota = (e) => {
    if (e.pointerType !== "mouse" || e.__manifesto) return;
    ponteiro.x = e.clientX;
    ponteiro.y = e.clientY;
    ponteiro.ok = true;
  };
  const esquece = () => {
    ponteiro.ok = false;
  };
  if (voce) {
    addEventListener("pointermove", anota, { passive: true });
    document.documentElement.addEventListener("mouseleave", esquece);
  }
  function releVoce() {
    if (!voce || !ponteiro.ok || pedidoVoce) return;
    pedidoVoce = requestAnimationFrame(() => {
      pedidoVoce = 0;
      const el = document.elementFromPoint(ponteiro.x, ponteiro.y);
      if (!el) return;
      const antes = ponteiro.sobre;
      ponteiro.sobre = el;
      if (!secao.contains(el) && !(antes && secao.contains(antes))) return;
      const texto = el.closest("[data-voce]")?.dataset.voce || "Você";
      const tom = el.closest("[data-tom]")?.dataset.tom || "";
      if (voce.textContent === texto && (voce.dataset.tom || "") === tom) return;
      const ev = new PointerEvent("pointermove", { bubbles: true, clientX: ponteiro.x, clientY: ponteiro.y, pointerType: "mouse", isPrimary: true });
      ev.__manifesto = true;
      ev.__trabalhos = true;
      ev.__videos = true;
      el.dispatchEvent(ev);
    });
  }
  const vigia = ScrollTrigger.create({ trigger: secao, start: "top bottom", end: "bottom top", onToggle: () => {
    fase();
    releVoce();
  }, onUpdate: () => {
    releVoce();
    if (faseAtual === 5 || faseAtual === 0) return;
    fase();
  } });
  desenha(proxy.p, true);
  let stRotulo = null, tRotulo = 0;
  if (rotulo && rotulo.getBoundingClientRect().top > innerHeight * 0.92) {
    secao.dataset.rotulo = "armado";
    stRotulo = ScrollTrigger.create({ trigger: rotulo, start: "top 72%", once: true, onEnter: () => {
      secao.dataset.rotulo = "entra";
      tRotulo = setTimeout(() => {
        delete secao.dataset.rotulo;
      }, 1400);
    } });
  }
  let ro = null, pedidoMede = 0;
  const remede = () => {
    if (!pedidoMede) pedidoMede = requestAnimationFrame(() => {
      pedidoMede = 0;
      mede();
    });
  };
  if ("ResizeObserver" in window) {
    ro = new ResizeObserver(remede);
    ro.observe(frase);
  }
  addEventListener("resize", remede);
  document.fonts?.ready?.then(() => remede());
  const liga = () => {
    pronto = true;
    fase();
  };
  const pedidoLiga = requestAnimationFrame(() => {
    if (app.quandoAssentar) app.quandoAssentar(liga);
    else liga();
  });
  return () => {
    cancelAnimationFrame(pedido);
    cancelAnimationFrame(pedidoMede);
    cancelAnimationFrame(pedidoLiga);
    pronto = false;
    clearTimeout(tRotulo);
    ro?.disconnect();
    removeEventListener("resize", remede);
    cancelAnimationFrame(pedidoVoce);
    removeEventListener("pointermove", anota);
    document.documentElement.removeEventListener("mouseleave", esquece);
    st.kill();
    vigia.kill();
    stRotulo?.kill();
    historia.kill();
    pino?.kill?.(true);
    criados.forEach((e) => e.remove());
    if (agentes) for (const a of Object.values(agentes)) {
      delete a.el.dataset.mMudo;
      delete a.el.dataset.mNome;
    }
    try {
      split.revert();
    } catch {
    }
    emForma?.classList.remove("m-ator");
    emTipo?.classList.remove("m-ator");
    delete secao.dataset.manifesto;
    delete secao.dataset.rotulo;
  };
}
export {
  inicia
};
