const MAX = 3;
const PAR = 0.85;
const SOBRA = 120;
const RAIO = 240;
const CEDE = 26;
const QUADRO = 0.5;
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
const TOM = {
  // a alça no claro é mais leve (0,34): perto da frase gigante do manifesto, a 0,55 ela lia como um risco no texto
  claro: { linha: "rgba(1, 1, 13, 0.14)", ancora: "rgba(1, 1, 13, 0.32)", alca: "rgba(1, 1, 13, 0.34)", fundo: "#F4F4F6" },
  escuro: { linha: "rgba(244, 244, 246, 0.16)", ancora: "rgba(244, 244, 246, 0.34)", alca: "rgba(244, 244, 246, 0.6)", fundo: "#01010D" }
};
function semente(k, i) {
  const s = Math.sin(k * 127.1 + i * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function corComAlfa(cor, a) {
  const m = /rgba?\(([^)]+)\)/.exec(cor || "");
  if (m) {
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
    return `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${a})`;
  }
  const h = /^#([0-9a-f]{6})$/i.exec((cor || "").trim());
  if (h) {
    const n = parseInt(h[1], 16);
    return `rgba(${n >> 16}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
  }
  return cor;
}
const opaca = (c) => c && !/transparent|rgba\([^)]*,\s*0\)$/.test(c);
function criaFundo({ rolagem }) {
  const g = window.gsap;
  const hosts = [];
  const reserva = [];
  let feitos = 0, rodando = false, contador = 0, quieto = 0, T = 0, ultimo = 0, ultimaY = 0;
  let mx = -1e5, my = -1e5, mexeu = 0;
  let sobreTitulo = false, alcaK = 1;
  const grande = /* @__PURE__ */ new WeakMap();
  const ehTituloGrande = (el) => {
    if (!(el instanceof Element)) return false;
    if (el.closest("p, dd, dt, li, figcaption, blockquote, h3, h4, .nota, .rotulo, .fonte")) return true;
    const t = el.closest("h1, h2, .titulo, [data-frase]");
    if (!t) return false;
    let v = grande.get(t);
    if (v === void 0) {
      v = parseFloat(getComputedStyle(t).fontSize) >= 40;
      grande.set(t, v);
    }
    return v;
  };
  const ceder = /* @__PURE__ */ new Map();
  let io = null;
  function novoCanvas() {
    feitos++;
    const c = document.createElement("canvas");
    c.className = "fundo-canvas";
    c.width = 2;
    c.height = 2;
    const ctx = c.getContext("2d");
    return ctx ? { c, ctx, w: 0, h: 0 } : null;
  }
  const empresta = (h) => {
    if (h.d || !h.perto) return;
    const d = reserva.pop() || (feitos < MAX ? novoCanvas() : null);
    if (!d) return;
    h.d = d;
    h.slot.append(d.c);
  };
  const devolve = (h) => {
    const d = h.d;
    if (!d) return;
    h.d = null;
    d.c.remove();
    reserva.push(d);
  };
  function reparte() {
    for (const h of hosts) if (h.perto && !h.d) empresta(h);
    const algum = hosts.some((h) => h.d);
    if (algum && !rodando && !document.hidden) {
      rodando = true;
      ultimo = 0;
      g.ticker.add(tick);
    } else if ((!algum || document.hidden) && rodando) {
      rodando = false;
      g.ticker.remove(tick);
    }
  }
  function leCores(h) {
    const cs = getComputedStyle(h.secao);
    const tom = h.secao.dataset.tom === "escuro" ? TOM.escuro : h.secao.dataset.tom === "claro" ? TOM.claro : null;
    const propria = cs.getPropertyValue("--fundo-linha").trim();
    let base = tom || TOM.claro, linha = base.linha, ancora = base.ancora, alca = base.alca;
    if (propria) {
      linha = propria;
      ancora = corComAlfa(propria, 0.4);
      alca = corComAlfa(propria, 0.7);
    } else if (h.projeto) {
      const l = cs.getPropertyValue("--c-linha").trim(), t = cs.getPropertyValue("--c-tinta").trim();
      if (l) {
        linha = l;
        ancora = corComAlfa(t || l, 0.3);
        alca = corComAlfa(t || l, 0.5);
      }
    }
    const bg = cs.backgroundColor;
    const fundoTema = h.projeto ? cs.getPropertyValue("--c-fundo").trim() || base.fundo : base.fundo;
    h.cor = { linha, ancora, alca, fundo: opaca(bg) ? bg : fundoTema };
  }
  function curva(k, W, esp, t) {
    const n = W < 700 ? 3 : 5;
    const amp = esp * 0.62;
    const passo = W * 1.2 / (n - 1);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const r1 = semente(k, i), r2 = semente(k + 0.37, i + 5.1), r3 = semente(k - 0.71, i + 9.3), r4 = semente(k + 1.9, i + 2.2);
      const x = -W * 0.1 + i * passo + (r1 - 0.5) * passo * 0.32 + Math.sin(t * 0.07 + r4 * 6.28) * 8;
      const y = k * esp + (r2 - 0.5) * 2 * amp + Math.sin(t * 0.12 + r3 * 6.28) * 12;
      const a = (r3 - 0.5) * 1.3 + Math.sin(t * 0.09 + r1 * 6.28) * 0.12;
      const L = passo * (0.3 + r4 * 0.16);
      pts.push({ x, y, hx: Math.cos(a) * L, hy: Math.sin(a) * L, chave: `${k}:${i}` });
    }
    return pts;
  }
  function desenha(h, off, W, esp, t, perto) {
    const d = h.d, ctx = d.ctx;
    const r = h.slot.getBoundingClientRect();
    const sh = h.slot.offsetHeight, sw = h.slot.offsetWidth;
    if (sw < 2 || sh < 2) return;
    const janela = reduz ? sh : Math.min(sh, Math.ceil((innerHeight + SOBRA * 2) / 32) * 32);
    const desl = reduz ? 0 : Math.max(0, Math.min(sh - janela, -r.top - SOBRA));
    const topo = r.top + desl;
    if (topo > innerHeight + SOBRA || topo + janela < -SOBRA) return;
    let dpr = Math.min(devicePixelRatio || 1, 1.5);
    if (sw * janela * dpr * dpr > 42e5) dpr = Math.sqrt(42e5 / (sw * janela));
    const Wc = Math.max(2, Math.round(sw * dpr)), Hc = Math.max(2, Math.round(janela * dpr));
    if (d.c.width !== Wc || d.c.height !== Hc) {
      d.c.width = Wc;
      d.c.height = Hc;
    }
    if (d.w !== sw || d.h !== janela) {
      d.w = sw;
      d.h = janela;
      d.c.style.width = `${sw}px`;
      d.c.style.height = `${janela}px`;
    }
    d.c.style.transform = `translate3d(0, ${desl}px, 0)`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, sw, janela);
    const ox = -r.left, oy = -off - topo;
    const y0 = topo + off - esp, y1 = topo + janela + off + esp;
    const k0 = Math.floor(y0 / esp) - 1, k1 = Math.ceil(y1 / esp) + 1;
    const c = h.cor;
    ctx.lineWidth = 1;
    const quadrados = [];
    let alvo = null;
    for (let k = k0; k <= k1; k++) {
      const pts = curva(k, W, esp, t);
      for (const p of pts) {
        const cd = ceder.get(p.chave);
        if (cd) {
          p.x += cd.x;
          p.y += cd.y;
        }
        if (perto) {
          const dd = Math.hypot(p.x - perto.x, p.y - perto.y);
          if (dd < RAIO && (!alvo || dd < alvo.dd)) alvo = { p, dd };
        }
      }
      ctx.strokeStyle = c.linha;
      ctx.beginPath();
      ctx.moveTo(pts[0].x + ox, pts[0].y + oy);
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        ctx.bezierCurveTo(a.x + a.hx + ox, a.y + a.hy + oy, b.x - b.hx + ox, b.y - b.hy + oy, b.x + ox, b.y + oy);
      }
      ctx.stroke();
      for (const p of pts) quadrados.push(p);
    }
    if (alvo && alcaK > 0.02) {
      const f = 1 - alvo.dd / RAIO;
      const p = alvo.p;
      ctx.globalAlpha = Math.min(1, f * 1.6) * alcaK;
      ctx.strokeStyle = c.alca;
      ctx.beginPath();
      ctx.moveTo(p.x - p.hx + ox, p.y - p.hy + oy);
      ctx.lineTo(p.x + p.hx + ox, p.y + p.hy + oy);
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(p.x + s * p.hx + ox, p.y + s * p.hy + oy, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = c.fundo;
        ctx.fill();
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    h.ancoras = [];
    for (const p of quadrados) {
      const x = Math.round(p.x + ox) + QUADRO, y = Math.round(p.y + oy) + QUADRO;
      if (x < -6 || x > sw + 6 || y < -6 || y > janela + 6) continue;
      h.ancoras.push({ x: x + r.left, y: y + topo });
      const sel = alvo && alvo.p === p && alcaK > 0.5;
      ctx.fillStyle = sel ? c.alca : c.fundo;
      ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
      ctx.strokeStyle = sel ? c.alca : c.ancora;
      ctx.strokeRect(x - 2.5, y - 2.5, 5, 5);
    }
    return alvo;
  }
  function tick() {
    const agora = performance.now();
    const dt = Math.min(0.05, Math.max(1e-3, ultimo ? (agora - ultimo) / 1e3 : 0.016));
    ultimo = agora;
    const y = rolagem.y();
    const andou = Math.abs(y - ultimaY) > 0.5;
    ultimaY = y;
    if (andou || agora - mexeu < 1200 || ceder.size) quieto = agora;
    contador++;
    if (agora - quieto > 1500 && contador % 3) return;
    T += dt * (agora - quieto > 1500 ? 3 : 1);
    if (contador % 40 === 0) hosts.forEach((h) => {
      if (h.d) leCores(h);
    });
    const W = innerWidth;
    const esp = Math.max(260, innerHeight * 0.46);
    const off = reduz ? y : y * PAR;
    const perto = fino && mx > -1e4 ? { x: mx, y: my + off } : null;
    if (perto && andou && contador % 6 === 0) sobreTitulo = ehTituloGrande(document.elementFromPoint(mx, my));
    alcaK += ((sobreTitulo ? 0 : 1) - alcaK) * (1 - Math.exp(-dt / 0.12));
    let alvo = null;
    for (const h of hosts) {
      if (!h.d) continue;
      const a = desenha(h, off, W, esp, reduz ? 0 : T, perto);
      if (a && (!alvo || a.dd < alvo.dd)) alvo = a;
    }
    const k = 1 - Math.exp(-dt / 0.18);
    if (alvo && perto) {
      const p = alvo.p;
      const cd = ceder.get(p.chave) || { x: 0, y: 0 };
      const bx = p.x - cd.x, by = p.y - cd.y;
      const dx = bx - perto.x, dy = by - perto.y, dd = Math.hypot(dx, dy) || 1;
      const f = Math.pow(Math.max(0, 1 - dd / RAIO), 1.5) * CEDE;
      cd.x += (dx / dd * f - cd.x) * k;
      cd.y += (dy / dd * f - cd.y) * k;
      ceder.set(p.chave, cd);
    }
    for (const [chave, cd] of ceder) {
      if (alvo && chave === alvo.p.chave) continue;
      cd.x -= cd.x * k;
      cd.y -= cd.y * k;
      if (Math.abs(cd.x) < 0.05 && Math.abs(cd.y) < 0.05) ceder.delete(chave);
    }
  }
  const move = (e) => {
    if (e.pointerType === "touch") return;
    mx = e.clientX;
    my = e.clientY;
    mexeu = performance.now();
    sobreTitulo = ehTituloGrande(e.target);
  };
  const sai = () => {
    mx = my = -1e5;
    mexeu = performance.now();
  };
  const visivel = () => {
    if (document.hidden) {
      if (rodando) {
        rodando = false;
        g.ticker.remove(tick);
      }
    } else reparte();
  };
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("mouseleave", sai);
  document.addEventListener("visibilitychange", visivel);
  function poeSlot(secao, projeto = false) {
    if (secao.querySelector(":scope > .fundo-slot")) return;
    if (secao.dataset.fundo === "nao") return;
    const slot = document.createElement("div");
    slot.className = "fundo-slot";
    slot.setAttribute("aria-hidden", "true");
    secao.prepend(slot);
    const h = { secao, slot, projeto, perto: false, d: null, cor: null };
    leCores(h);
    hosts.push(h);
    io.observe(slot);
  }
  return {
    /** Põe as janelas nas seções da vista (home: cada [data-secao]; projeto: a vista inteira). */
    liga(vista) {
      if (!vista) return;
      if (!io) io = new IntersectionObserver((lista) => {
        for (const e of lista) {
          const h = hosts.find((x) => x.slot === e.target);
          if (!h) continue;
          h.perto = e.isIntersecting;
          if (!h.perto) devolve(h);
        }
        reparte();
      }, { rootMargin: "30% 0px 30% 0px" });
      if (vista.dataset.escopo === "projeto") poeSlot(vista, true);
      else vista.querySelectorAll("[data-secao]").forEach((s) => {
        if (!s.hidden) poeSlot(s);
      });
    },
    /** Tira todas as janelas (troca de vista). */
    desliga() {
      for (const h of hosts.splice(0)) {
        io?.unobserve(h.slot);
        devolve(h);
        h.slot.remove();
      }
      ceder.clear();
      reparte();
    },
    /** Relê as cores (chame depois de mudar data-tom/data-cor/fundo de uma seção, se quiser na hora). */
    atualizaCores() {
      hosts.forEach(leCores);
    },
    get vivos() {
      return hosts.filter((h) => h.d).length;
    },
    /** As âncoras desenhadas no último quadro, em coordenadas da tela (pro harness). */
    ancoras() {
      return hosts.flatMap((h) => h.d && h.ancoras || []).filter((p) => p.y > 0 && p.y < innerHeight && p.x > 0 && p.x < innerWidth);
    }
  };
}
export {
  criaFundo
};
