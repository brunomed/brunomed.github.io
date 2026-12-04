const gsap = () => window.gsap;
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
const celular = () => matchMedia("(max-width: 760px)").matches;
const AGENTES = [
  { id: "cor", nome: "Cor", cor: "#F24E1E", tinta: "#FFFFFF", celular: true, lado: 1 },
  { id: "tipo", nome: "Tipo", cor: "#A259FF", tinta: "#FFFFFF", celular: true, lado: -1 },
  { id: "forma", nome: "Forma", cor: "#0ACF83", tinta: "#06281B", celular: false, lado: 1 },
  { id: "conteudo", nome: "Conteúdo", cor: "#1ABCFE", tinta: "#05263A", celular: false, lado: -1 }
];
const SVG = {
  seta: '<svg class="f f-seta" viewBox="0 0 22 24" aria-hidden="true"><path d="M2.5 1.8v17.6l4.6-4.4 3.3 7.2 3.1-1.4-3.2-7.1h6.5z" fill="currentColor" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  balde: '<svg class="f f-balde" viewBox="0 0 26 26" aria-hidden="true"><path d="M9.2 4.6l9.4 9.4-6.4 6.4a2 2 0 0 1-2.8 0l-6.6-6.6a2 2 0 0 1 0-2.8z" fill="currentColor" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.2 3.6l2.4 2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M20.6 15.4c1.6 2.3 2.4 3.9 2.4 4.9a2.4 2.4 0 0 1-4.8 0c0-1 .8-2.6 2.4-4.9z" fill="currentColor" stroke="#fff" stroke-width="1.4"/><circle cx="3" cy="21" r="2.2" fill="currentColor" stroke="#fff" stroke-width="1.2"/></svg>',
  texto: '<svg class="f f-texto" viewBox="0 0 12 22" aria-hidden="true"><path d="M2 1.5h3l1 1 1-1h3M6 2.5v17M2 20.5h3l1-1 1 1h3" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 1.5h3l1 1 1-1h3M6 2.5v17M2 20.5h3l1-1 1 1h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  raio: '<svg class="f f-raio" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 19V11a7 7 0 0 1 7-7h8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M4 19V11a7 7 0 0 1 7-7h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="11" r="3.2" fill="currentColor" stroke="#fff" stroke-width="1.5"/></svg>',
  mao: '<svg class="f f-mao" viewBox="0 0 22 24" aria-hidden="true"><path d="M7.4 11.5V4.2a1.6 1.6 0 0 1 3.2 0v6.3-7.6a1.6 1.6 0 0 1 3.2 0v7.6-6.1a1.6 1.6 0 0 1 3.2 0v6.6-4a1.6 1.6 0 0 1 3.2 0v8.1c0 4.6-3 8.4-7.6 8.4h-1c-2.6 0-4.3-1.1-5.8-3.2L2.1 15a1.7 1.7 0 0 1 2.6-2.2z" fill="currentColor" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  agarra: '<svg class="f f-agarra" viewBox="0 0 22 24" aria-hidden="true"><path d="M5.6 10.6a1.6 1.6 0 0 1 3.1-.4v-.6a1.6 1.6 0 0 1 3.2 0v.3a1.6 1.6 0 0 1 3.2 0v.5a1.6 1.6 0 0 1 3.2 0v4.7c0 4.2-2.8 7.4-7.1 7.4h-1c-2.5 0-4.1-1-5.5-3L3 16.4a1.6 1.6 0 0 1 2.6-1.9z" fill="currentColor" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'
};
const rolagemAgora = () => {
  try {
    return window.__portfolio?.rolagem?.() ?? scrollY;
  } catch {
    return scrollY;
  }
};
const maoEase = (t) => {
  const s = Math.pow(t, 0.8);
  return s * s * s * (10 - 15 * s + 6 * s * s);
};
function pontoEm(el, onde = "centro") {
  if (!el) return null;
  if (typeof el === "object" && "x" in el && "y" in el && !(el instanceof Element)) return { x: el.x, y: el.y };
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return null;
  if (typeof onde === "object") {
    const temD = "dx" in onde || "dy" in onde;
    const fx2 = onde.fx ?? onde.x ?? (temD ? 0 : 0.5), fy2 = onde.fy ?? onde.y ?? (temD ? 0 : 0.5);
    return { x: r.left + r.width * fx2 + (onde.dx || 0) + (onde.ox || 0), y: r.top + r.height * fy2 + (onde.dy || 0) + (onde.oy || 0) };
  }
  if (onde === "fim" || onde === "inicio") {
    const range = document.createRange();
    range.selectNodeContents(el);
    const rs = [...range.getClientRects()].filter((q2) => q2.width > 1);
    const q = onde === "fim" ? rs[rs.length - 1] : rs[0];
    if (q) return onde === "fim" ? { x: q.right + 4, y: q.top + q.height * 0.55 } : { x: q.left - 2, y: q.top + q.height * 0.55 };
  }
  const mapa = { centro: [0.5, 0.5], canto: [0, 0], "canto-dir": [1, 0], "canto-baixo": [1, 1], baixo: [0.5, 1], cima: [0.5, 0], esquerda: [0, 0.5], direita: [1, 0.5] };
  const [fx, fy] = mapa[onde] || mapa.centro;
  return { x: r.left + r.width * fx, y: r.top + r.height * fy };
}
function preparaDigitacao(el) {
  const nos = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) if (n.data.length) nos.push(n);
  const partes = nos.map((n) => {
    const v = document.createElement("span");
    v.className = "dg-v";
    v.setAttribute("aria-hidden", "true");
    const r = document.createElement("span");
    r.className = "dg-r";
    r.setAttribute("aria-hidden", "true");
    r.textContent = n.data;
    n.replaceWith(v, r);
    return { n, v, r, s: [...n.data], k: -1 };
  });
  const total = partes.reduce((a, p) => a + p.s.length, 0);
  const estatico = getComputedStyle(el).position === "static";
  if (estatico) el.style.position = "relative";
  const caret = document.createElement("span");
  caret.className = "caret caret--solto";
  caret.setAttribute("aria-hidden", "true");
  el.append(caret);
  const rg = document.createRange();
  let atual = 0, aberto = true;
  const caixa = () => {
    let resto = atual;
    for (const p of partes) {
      if (resto < p.s.length && p.r.firstChild) {
        const t = p.r.firstChild;
        rg.setStart(t, 0);
        rg.setEnd(t, Math.min(t.length, p.s[resto].length));
        const q = rg.getClientRects()[0];
        if (q && q.height) return { x: q.left, top: q.top, h: q.height };
      }
      resto = Math.max(0, resto - p.s.length);
    }
    for (let i = partes.length - 1; i >= 0; i--) {
      const t = partes[i].v.firstChild;
      if (!t || !t.length) continue;
      rg.setStart(t, t.length - 1);
      rg.setEnd(t, t.length);
      const qs = rg.getClientRects();
      const q = qs[qs.length - 1];
      if (q) return { x: q.right, top: q.top, h: q.height };
    }
    const r = el.getBoundingClientRect();
    return { x: r.left, top: r.top, h: Math.min(r.height, 40) };
  };
  const desenhaCaret = () => {
    const c = caixa();
    const r = el.getBoundingClientRect();
    const h = c.h * 0.78;
    caret.style.left = `${(c.x - r.left - el.clientLeft).toFixed(1)}px`;
    caret.style.top = `${(c.top + (c.h - h) / 2 - r.top - el.clientTop).toFixed(1)}px`;
    caret.style.height = `${h.toFixed(1)}px`;
    return { x: c.x, y: c.top + c.h / 2 };
  };
  let ultimoPonto = null;
  return {
    total,
    poe(n) {
      if (!aberto) return;
      atual = Math.max(0, Math.min(total, n));
      let resto = atual;
      for (const p of partes) {
        const q = Math.max(0, Math.min(p.s.length, resto));
        resto -= q;
        if (q === p.k) continue;
        p.k = q;
        p.v.textContent = p.s.slice(0, q).join("");
        p.r.textContent = p.s.slice(q).join("");
      }
      ultimoPonto = desenhaCaret();
    },
    ponto() {
      return aberto ? desenhaCaret() : ultimoPonto;
    },
    fecha() {
      if (!aberto) return;
      aberto = false;
      for (const p of partes) {
        if (p.v.isConnected) p.v.replaceWith(p.n);
        else if (!p.n.isConnected) el.append(p.n);
        p.r.remove();
      }
      caret.remove();
      if (estatico) el.style.removeProperty("position");
    }
  };
}
class Agente {
  constructor(def, camada, rede) {
    Object.assign(this, def);
    const el = document.createElement("div");
    el.className = "agente";
    el.dataset.agente = def.id;
    el.dataset.ferramenta = "seta";
    el.style.setProperty("--cor", def.cor);
    el.style.setProperty("--tinta-nome", def.tinta);
    el.innerHTML = `${Object.values(SVG).join("")}<span class="agente-nome">${def.nome}</span>`;
    camada.append(el);
    this.el = el;
    this.camada = camada;
    this.rede = rede;
    this.x = -140;
    this.y = -140;
    this.preso = null;
    this.movendo = 0;
    this.tls = /* @__PURE__ */ new Set();
    this.dono = null;
    this.poe(this.x, this.y);
    this.ajustaVisivel();
  }
  ajustaVisivel() {
    this.el.hidden = celular() && !this.celular;
  }
  get visivel() {
    return !this.el.hidden;
  }
  poe(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return this;
    if (x !== this.x || y !== this.y) {
      this.parouEm = performance.now();
      this.rolagemParado = rolagemAgora();
    }
    this.x = x;
    this.y = y;
    this.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    return this;
  }
  ferramenta(nome) {
    this.el.dataset.ferramenta = nome;
    return this;
  }
  etiqueta(l) {
    if (l) this.el.dataset.lado = l;
    else delete this.el.dataset.lado;
    return this;
  }
  static duracao(d) {
    return Math.min(0.6, Math.max(0.25, 0.22 + d / 2600));
  }
  /**
   * Vai até um elemento (ou {x, y} da tela). O destino é lido a cada quadro: se a página rolar no meio, o agente
   * chega no lugar certo. Ao chegar num elemento, fica preso nele (acompanha) até ir pra outro lugar ou `solta()`.
   * opções: { onde, dur, arco, passa, ferramenta, fica (default true) }. Devolve uma timeline (dá pra `await`).
   */
  ir(alvo, { onde = "centro", dur, arco = 0.17, passa = null, ferramenta = null, fica = true, assenta = 0.16, saida = false } = {}) {
    const g = gsap();
    const destino = () => pontoEm(alvo, onde);
    const tl = g.timeline();
    const o = { t: 0 };
    let x0, y0, d, ux, uy, k, alem, pronto = false, contou = false;
    const desconta = () => {
      if (contou) {
        contou = false;
        this.movendo = Math.max(0, this.movendo - 1);
      }
    };
    const inicia = () => {
      pronto = true;
      this.preso = null;
      if (!contou) {
        contou = true;
        this.movendo++;
      }
      if (saida) this.el.dataset.saindo = "";
      else {
        delete this.el.dataset.saindo;
        this.el.style.removeProperty("visibility");
      }
      if (ferramenta) this.ferramenta(ferramenta);
      x0 = this.x;
      y0 = this.y;
      const p = destino() || { x: x0, y: y0 };
      const dx = p.x - x0, dy = p.y - y0;
      d = Math.hypot(dx, dy) || 1;
      ux = dx / d;
      uy = dy / d;
      alem = passa ?? Math.min(7, d * 0.03);
      k = arco * this.lado;
    };
    const p0 = destino();
    const duracao = dur ?? Agente.duracao(p0 ? Math.hypot(p0.x - this.x, p0.y - this.y) : 600);
    tl.to(o, {
      t: 1,
      duration: reduz ? 0.01 : duracao,
      ease: maoEase,
      onStart: () => {
        pronto = false;
      },
      onUpdate: () => {
        if (!pronto) inicia();
        const p = destino() || { x: x0 + ux * d, y: y0 + uy * d };
        const ex = p.x + ux * alem, ey = p.y + uy * alem;
        const cx = (x0 + ex) / 2 - uy * d * k, cy = (y0 + ey) / 2 + ux * d * k;
        const s = o.t, a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, c = s * s;
        this.poe(a * x0 + b * cx + c * ex, a * y0 + b * cy + c * ey);
      }
    });
    const v = { t: 0 };
    tl.to(v, {
      t: 1,
      duration: reduz ? 0.01 : Math.max(0.01, assenta),
      ease: "power2.out",
      onUpdate: () => {
        const p = destino();
        if (!p) return;
        this.poe(p.x + ux * alem * (1 - v.t), p.y + uy * alem * (1 - v.t));
      },
      onComplete: () => {
        desconta();
        if (fica && alvo instanceof Element) this.preso = { el: alvo, onde };
        this.rede.acorda();
      }
    });
    this.tls.add(tl);
    tl.eventCallback("onInterrupt", () => {
      desconta();
      this.tls.delete(tl);
    });
    tl.eventCallback("onComplete", () => this.tls.delete(tl));
    return tl;
  }
  /** Compatível com a v2: vai até um ponto da tela. */
  vai(x, y, o = {}) {
    return this.ir({ x, y }, { ...o, fica: false });
  }
  /** Estaciona num elemento na hora (sem viagem) e acompanha. */
  estaciona(el, onde = "centro") {
    const p = pontoEm(el, onde);
    if (p) this.poe(p.x, p.y);
    this.preso = el instanceof Element ? { el, onde } : null;
    delete this.el.dataset.saindo;
    this.el.style.removeProperty("visibility");
    this.mostra();
    this.rede.acorda();
    return this;
  }
  solta() {
    this.preso = null;
    return this;
  }
  /** Clique: a seta afunda e um anel na cor do agente se abre no ponto. */
  clica() {
    const g = gsap();
    const tl = g.timeline();
    tl.add(() => {
      if (!this.visivel) return;
      const anel = document.createElement("div");
      anel.className = "toque";
      anel.style.setProperty("--cor", this.cor);
      anel.style.left = `${this.x}px`;
      anel.style.top = `${this.y}px`;
      this.camada.append(anel);
      g.fromTo(anel, { scale: 0.3, opacity: 0.9 }, { scale: 1.5, opacity: 0, duration: 0.42, ease: "power2.out", onComplete: () => anel.remove() });
      setTimeout(() => anel.remove(), 900);
    }, 0);
    const f = () => this.el.querySelector(`.f-${this.el.dataset.ferramenta}`) || this.el.querySelector(".f-seta");
    tl.add(() => {
      const s = f();
      g.fromTo(s, { scale: 1 }, { scale: 0.86, duration: 0.07, ease: "power2.in", transformOrigin: "2px 2px", yoyo: true, repeat: 1 });
    }, 0);
    tl.to({}, { duration: 0.2 });
    return tl;
  }
  clique() {
    return this.clica();
  }
  /**
   * Digita `texto` em `el` (padrão: o texto que já está lá). O texto final fica em aria-label; a digitação é num
   * filho aria-hidden, com o caret; a altura do elemento não pula. O agente vai até o começo com o cursor de texto
   * e acompanha o caret. Devolve uma timeline.
   */
  digita(el, texto = null, { porLetra = 0.045, max = 1.6 } = {}) {
    const g = gsap();
    const tl = g.timeline();
    if (!el) return tl;
    const final = texto ?? el.textContent;
    const outro = texto != null && texto !== el.textContent;
    const dur = Math.min(max, [...final].length * porLetra);
    let dg = null, altura = "";
    tl.add(this.ir(el, { onde: "inicio", ferramenta: "texto", fica: false }));
    tl.add(() => {
      altura = el.style.minHeight;
      el.style.minHeight = `${el.getBoundingClientRect().height}px`;
      el.setAttribute("aria-label", final.trim());
      if (outro) el.textContent = final;
      dg = preparaDigitacao(el);
      dg.poe(0);
    });
    const prog = { t: 0 };
    tl.to(prog, { t: 1, duration: reduz ? 0.01 : dur, ease: "none", onUpdate: () => {
      if (!dg) return;
      dg.poe(Math.round(prog.t * dg.total));
      const c = dg.ponto();
      if (c) this.poe(c.x + 1, c.y);
    } });
    const fecha = () => {
      if (!dg) return;
      dg.fecha();
      dg = null;
      el.removeAttribute("aria-label");
      el.style.minHeight = altura;
    };
    tl.add(fecha, "+=0.12");
    tl.eventCallback("onInterrupt", fecha);
    this.rede.pendentes.add(fecha);
    tl.add(() => {
      this.rede.pendentes.delete(fecha);
      this.ferramenta("seta");
      if (el.isConnected && !this.el.dataset.saindo && this.el.style.visibility !== "hidden") {
        this.preso = { el, onde: "fim" };
        this.rede.acorda();
      }
    });
    return tl;
  }
  /** Agarra `el` e arrasta (dx, dy) px; com `volta`, devolve no fim. Escreve `translate` no elemento. */
  arrasta(el, { dx = 0, dy = 0, dur = 0.6, volta = false } = {}) {
    const g = gsap();
    const tl = g.timeline();
    if (!el) return tl;
    const antes = el.style.translate;
    tl.add(this.ir(el, { onde: "centro", ferramenta: "mao", fica: false }));
    tl.add(() => this.ferramenta("agarra"));
    const o = { t: 0 };
    let bx = 0, by = 0;
    tl.to(o, {
      t: 1,
      duration: reduz ? 0.01 : dur,
      ease: maoEase,
      onStart: () => {
        bx = this.x;
        by = this.y;
      },
      onUpdate: () => {
        el.style.translate = `${(dx * o.t).toFixed(1)}px ${(dy * o.t).toFixed(1)}px`;
        this.poe(bx + dx * o.t, by + dy * o.t);
      }
    });
    if (volta) tl.to(o, { t: 0, duration: reduz ? 0.01 : dur * 0.8, ease: "power2.inOut", delay: 0.2, onUpdate: () => {
      el.style.translate = `${(dx * o.t).toFixed(1)}px ${(dy * o.t).toFixed(1)}px`;
      this.poe(bx + dx * o.t, by + dy * o.t);
    }, onComplete: () => {
      el.style.translate = antes;
    } });
    tl.add(() => this.ferramenta("mao"));
    return tl;
  }
  /** Some (fade) e fica onde está; `mostra()` volta. */
  esconde(dur = 0.25) {
    this.preso = null;
    return gsap().to(this.el, { opacity: 0, duration: reduz ? 0 : dur, ease: "power1.out" });
  }
  mostra(dur = 0.2) {
    this.ajustaVisivel();
    delete this.el.dataset.saindo;
    this.el.style.removeProperty("visibility");
    return gsap().to(this.el, { opacity: 1, duration: reduz ? 0 : dur, ease: "power1.out" });
  }
  /**
   * Sai da tela e fica escondido lá fora. `lado`: 'cima' | 'baixo' | 'esq' | 'dir' | 'perto' (a borda mais perto,
   * que é o padrão, igual a antes). O nome some quando a saída começa (volta na próxima viagem, `estaciona` ou `mostra`).
   * Lá fora ele fica a 140 px da borda (o nome e o anel não deixam lasca) e invisível até a próxima viagem.
   */
  sai({ dur = 0.4, lado = "perto" } = {}) {
    const F = 140;
    const bordas = { esq: [-F, this.y], dir: [innerWidth + F, this.y], cima: [this.x, -F], baixo: [this.x, innerHeight + F] };
    let b = bordas[lado];
    if (!b) {
      const dist = [this.x, innerWidth - this.x, this.y, innerHeight - this.y];
      b = Object.values(bordas)[dist.indexOf(Math.min(...dist))];
    }
    const tl = this.ir({ x: b[0], y: b[1] }, { dur, arco: 0.1, ferramenta: "seta", fica: false, saida: true });
    tl.add(() => {
      this.preso = null;
      this.el.style.visibility = "hidden";
    });
    return tl;
  }
}
let instancia = null;
function criaCursores(camada) {
  if (instancia) return instancia;
  const g = gsap();
  const rede = { pendentes: /* @__PURE__ */ new Set(), acorda: () => {
  } };
  const lista = AGENTES.map((def) => new Agente(def, camada, rede));
  const api = Object.fromEntries(lista.map((a) => [a.id, a]));
  let rodando = false;
  const acompanha = () => {
    let algum = false;
    for (const a of lista) {
      if (!a.preso || a.movendo) continue;
      if (!a.preso.el.isConnected) {
        a.preso = null;
        continue;
      }
      const p = pontoEm(a.preso.el, a.preso.onde);
      if (p) {
        algum = true;
        if (Math.abs(p.x - a.x) > 0.2 || Math.abs(p.y - a.y) > 0.2) a.poe(p.x, p.y);
      }
    }
    if (!algum) {
      g.ticker.remove(acompanha);
      rodando = false;
    }
  };
  rede.acorda = () => {
    if (!rodando && lista.some((a) => a.preso)) {
      rodando = true;
      g.ticker.add(acompanha);
    }
  };
  setInterval(() => {
    if (document.hidden) return;
    const agora = performance.now(), y = rolagemAgora();
    for (const a of lista) {
      if (!a.visivel || a.dono || a.preso || a.movendo || a.tls.size || a.el.style.visibility === "hidden" || a.el.dataset.saindo != null) continue;
      if (a.x < -20 || a.y < -20 || a.x > innerWidth + 20 || a.y > innerHeight + 20) continue;
      if (agora - (a.parouEm || agora) < 5e3 || Math.abs(y - (a.rolagemParado ?? y)) < innerHeight * 0.5) continue;
      a.sai();
    }
  }, 1e3);
  let voce = null, relerVoce = () => {
  };
  if (fino) {
    voce = document.createElement("div");
    voce.className = "voce";
    voce.setAttribute("aria-hidden", "true");
    voce.innerHTML = '<span class="voce-nome">Você</span>';
    camada.append(voce);
    const nome = voce.firstChild;
    const qx = g.quickTo(voce, "x", { duration: reduz ? 0.01 : 0.22, ease: "power3.out" });
    const qy = g.quickTo(voce, "y", { duration: reduz ? 0.01 : 0.22, ease: "power3.out" });
    let texto = "Você", visto = false;
    const ultimo = { x: 0, y: 0, ok: false };
    const leAlvo = (el) => {
      const alvo = el instanceof Element ? el.closest("[data-voce]") : null;
      const t = alvo?.dataset.voce || "Você";
      const tom = (el instanceof Element ? el.closest("[data-tom]")?.dataset.tom : "") || "";
      if (voce.dataset.tom !== tom) voce.dataset.tom = tom;
      if (t !== texto) {
        texto = t;
        nome.textContent = t;
        voce.dataset.estado = t === "Você" ? "" : "acao";
      }
    };
    const LADOS = {
      bd: (w, h) => [16, 18],
      cd: (w, h) => [16, -h - 10],
      be: (w, h) => [-w - 10, 18],
      ce: (w, h) => [-w - 10, -h - 10],
      bd2: (w, h) => [16, 46],
      cd2: (w, h) => [16, -h - 38],
      be2: (w, h) => [-w - 38, 18],
      ce2: (w, h) => [-w - 38, -h - 38]
    };
    const ORDEM = Object.keys(LADOS);
    const AMOSTRAS = [[0.03, 0.15], [0.5, 0.15], [0.97, 0.15], [0.03, 0.88], [0.5, 0.88], [0.97, 0.88]];
    const PEQUENO = 'button, .botao, [role="button"], input, select, textarea, summary';
    const letra = (x, y) => {
      const c = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
      const no = c?.startContainer;
      if (!no || no.nodeType !== 3 || !no.parentElement || no.parentElement.closest("#cursores")) return false;
      const rg = document.createRange();
      for (const o of [c.startOffset, c.startOffset - 1]) {
        if (o < 0 || o >= no.length || !/\S/.test(no.data[o])) continue;
        rg.setStart(no, o);
        rg.setEnd(no, o + 1);
        for (const q of rg.getClientRects()) {
          const h = q.bottom - q.top;
          if (x >= q.left - 1 && x <= q.right + 1 && y >= q.top + h * 0.1 && y <= q.bottom - h * 0.15) return true;
        }
      }
      return false;
    };
    const ocupado = (x, y) => {
      if (x < 4 || y < 4 || x > innerWidth - 4 || y > innerHeight - 4) return true;
      const el = document.elementFromPoint(x, y);
      if (!el) return false;
      const b = el.closest(PEQUENO);
      if (b) {
        const r = b.getBoundingClientRect();
        if (r.width * r.height < 9e4) return true;
      }
      return letra(x, y);
    };
    let lado = "bd", desde = 0, pedidoLado = 0, posto = "";
    const livre = (k, w, h) => {
      const [dx, dy] = LADOS[k](w, h);
      const L = ultimo.x + dx, T = ultimo.y + dy;
      for (const [fx, fy] of AMOSTRAS) if (ocupado(L + w * fx, T + h * fy)) return false;
      return true;
    };
    const escolheLado = () => {
      pedidoLado = 0;
      if (!ultimo.ok || !voce.classList.contains("visivel") || voce.dataset.disco) return;
      const w = nome.offsetWidth, h = nome.offsetHeight;
      if (!w || !h) return;
      const agora = performance.now();
      let novo = lado;
      if (lado !== "bd" && agora - desde > 500 && livre("bd", w, h)) novo = "bd";
      else if (lado === "nenhum" || !livre(lado, w, h)) novo = ORDEM.find((k) => k !== lado && livre(k, w, h)) || "nenhum";
      if (novo !== lado) {
        lado = novo;
        desde = agora;
      }
      if (voce.dataset.lado !== lado) voce.dataset.lado = lado;
      if (lado !== "nenhum") {
        const [dx, dy] = LADOS[lado](w, h);
        const t = `${dx}px ${dy}px`;
        if (t !== posto) {
          posto = t;
          nome.style.translate = t;
        }
      }
    };
    const pedeLado = () => {
      if (!pedidoLado) pedidoLado = requestAnimationFrame(escolheLado);
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      if (!visto) {
        visto = true;
        g.set(voce, { x: e.clientX, y: e.clientY });
      }
      qx(e.clientX);
      qy(e.clientY);
      ultimo.x = e.clientX;
      ultimo.y = e.clientY;
      ultimo.ok = true;
      leAlvo(e.target);
      voce.classList.add("visivel");
      pedeLado();
    };
    const sai = () => {
      ultimo.ok = false;
      voce.classList.remove("visivel");
    };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", sai);
    addEventListener("blur", sai);
    let pedidoRele = 0;
    const rele = () => {
      pedidoRele = 0;
      if (!ultimo.ok) return;
      leAlvo(document.elementFromPoint(ultimo.x, ultimo.y));
      escolheLado();
    };
    relerVoce = () => {
      if (ultimo.ok && !pedidoRele) pedidoRele = requestAnimationFrame(rele);
    };
    setInterval(() => {
      if (!document.hidden) relerVoce();
    }, 300);
  }
  instancia = {
    ...api,
    lista,
    agentes: lista,
    get voce() {
      return voce;
    },
    /** Esconde/mostra a etiqueta "Você" (a transição esconde). */
    voceVisivel(v) {
      voce?.classList.toggle("oculto", !v);
    },
    /**
     * Relê o texto, o tom e o lado da etiqueta "Você" pelo que está debaixo do ponteiro parado (o motor já chama a
     * cada quadro de rolagem; uma seção que mexe a página por baixo do ponteiro sem rolar pode chamar também).
     */
    relerVoce() {
      relerVoce();
    },
    /**
     * Uma seção "pega" agentes (todos, ou os ids da lista): as viagens de quem estava com eles param e o `dono` fica
     * marcado em cada um (`a.dono`). Quem não é o dono deve deixar esse agente em paz (conferir `a.dono` antes de
     * mandar). Devolve o soltar. `soltar(dono)` libera os que ainda são dele.
     */
    pegar(dono, ids = null) {
      for (const a of lista) {
        if (ids && !ids.includes(a.id)) continue;
        if (a.dono !== dono) {
          a.tls.forEach((t) => t.kill());
          a.tls.clear();
          a.movendo = 0;
        }
        a.dono = dono;
      }
      return () => instancia.soltar(dono);
    },
    soltar(dono) {
      for (const a of lista) if (a.dono === dono) a.dono = null;
    },
    /** Quem está com o agente (`'cor'`, ...), ou null. */
    donoDe(id) {
      return api[id]?.dono ?? null;
    },
    /**
     * Os quatro se juntam em volta de um elemento: cada um aponta um canto dele, com a etiqueta pra fora (os de cima
     * com o nome em cima, os de baixo embaixo), então ninguém cobre o texto. Devolve uma timeline.
     */
    juntar(el, { ferramenta = "seta", folga = 4 } = {}) {
      const tl = g.timeline();
      const cantos = [[0, 0, -folga, -folga, "cima"], [1, 0, folga, -folga, "cima"], [0, 1, -folga, folga, "esq"], [1, 1, folga, folga, null]];
      lista.forEach((a, i) => {
        const [fx, fy, ox, oy, et] = cantos[i];
        tl.add(() => a.etiqueta(et), i * 0.05);
        tl.add(a.ir(el, { onde: { dx: 0, dy: 0, fx, fy, ox, oy }, ferramenta }), i * 0.05);
      });
      return tl;
    },
    /** Todos saem da tela. */
    saem() {
      const tl = g.timeline();
      lista.forEach((a, i) => tl.add(a.sai(), i * 0.04));
      return tl;
    },
    /** Chamado pelo motor na troca de vista: para tudo, solta e põe os agentes fora da tela. */
    recolhe() {
      for (const f of rede.pendentes) {
        try {
          f();
        } catch {
        }
      }
      rede.pendentes.clear();
      camada.querySelectorAll(":scope > .toque").forEach((n) => n.remove());
      for (const a of lista) {
        a.tls.forEach((t) => t.kill());
        a.tls.clear();
        g.killTweensOf(a.el);
        a.preso = null;
        a.movendo = 0;
        a.dono = null;
        delete a.el.dataset.saindo;
        a.ferramenta("seta");
        a.etiqueta(null);
        a.poe(-140, -140);
        a.el.style.opacity = "";
        a.el.style.removeProperty("visibility");
        a.ajustaVisivel();
      }
    },
    ajusta() {
      lista.forEach((a) => a.ajustaVisivel());
    }
  };
  return instancia;
}
function criaAgentes(camada) {
  const c = criaCursores(camada || document.getElementById("cursores") || document.body);
  return new Map(c.lista.map((a) => [a.id, a]));
}
export {
  AGENTES,
  criaAgentes,
  criaCursores,
  maoEase,
  preparaDigitacao
};
