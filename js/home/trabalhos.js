import { gsap, ScrollTrigger, $, $$, reduz, fino, sobeLinhas, chega, trilho, comColetor } from "../motion.js";
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const DASH = 10, GAP = 7, ESPESSURA = 2, ALCANCE = 5;
const SUAVE = 0.5, TAU = 110;
const INUNDA = 0.85;
const PROF = [
  [".objeto-celular--a", 0.55],
  [".objeto-celular--b", 1],
  [".objeto-capa--a", 0.45],
  [".objeto-capa--b", 1],
  [".objeto-capa--c", 0.7],
  [".objeto-anel", 0.85],
  [".objeto-va--alinhador", 0.4],
  [".objeto-va--scanner", 1.15],
  [".objeto-poster-nome", 0.9],
  [".objeto-poster-rotulo", 0.35]
];
const MQ = "(max-width: 809px)";
function ruido(i, sal) {
  const v = Math.sin((i + 1) * sal) * 43758.5453;
  return v - Math.floor(v);
}
function inicia(secao, app) {
  const palco = $(".trabalhos-palco", secao);
  const pista = $("[data-trilho]", secao);
  const passos = $$("[data-passo]", secao);
  const fim = $(".trabalhos-fim", secao);
  const titulo = $(".trabalhos-titulo", secao);
  if (!palco || !pista || !passos.length) return () => {
  };
  sobeLinhas(titulo, { gatilho: titulo, inicio: "top 82%" });
  chega($$(".trabalhos-abertura .rotulo", secao), { gatilho: titulo, inicio: "top 82%", y: 14, stagger: 0.12 });
  if (reduz) return () => {
  };
  const pecas = { palco, pista, passos, fim, titulo };
  const vistos = { entradas: /* @__PURE__ */ new Set(), fim: false };
  let coisas = [], limpa = null;
  const arma = () => {
    coisas = [];
    limpa = comColetor(coisas, () => monta(secao, app, pecas, vistos));
  };
  const desarma = () => {
    try {
      limpa?.();
    } catch (e) {
      console.error(e);
    }
    limpa = null;
    coisas.splice(0).forEach((f) => {
      try {
        f();
      } catch (e) {
        console.error(e);
      }
    });
  };
  arma();
  const mq = matchMedia(MQ);
  const cruzou = () => {
    const refaz = () => {
      desarma();
      arma();
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    if (app?.agora) app.agora(refaz);
    else refaz();
  };
  mq.addEventListener("change", cruzou);
  return () => {
    mq.removeEventListener("change", cruzou);
    desarma();
  };
}
function monta(secao, app, { palco, pista, passos, fim, titulo }, vistos) {
  const limpezas = [];
  const tomBase = secao.dataset.tom || "escuro";
  secao.dataset.papel = "palco";
  const sonda = document.createElement("i");
  sonda.style.cssText = "position:absolute;width:0;height:0;visibility:hidden;background-color:var(--c-fundo)";
  secao.append(sonda);
  const fundos = { base: getComputedStyle(sonda).backgroundColor };
  for (const li of passos) {
    sonda.dataset.cor = li.dataset.projeto;
    fundos[li.dataset.projeto] = getComputedStyle(sonda).backgroundColor;
  }
  sonda.remove();
  const claro = (rgb) => {
    const m = rgb.match(/[\d.]+/g);
    if (!m) return false;
    const [r, g, b] = m.slice(0, 3).map((v) => {
      const c = +v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32;
  };
  const respiro = () => fim ? parseFloat(getComputedStyle(fim).marginRight) || 0 : 0;
  const tr = trilho(secao, { trilho: pista, passos, palco, folga: 0.75, pausa: 0.55, margem: respiro() });
  const largo = tr.modo === "trilho";
  const objetos = passos.map((li) => $("[data-objeto]", li));
  const camadas = objetos.map((o) => PROF.flatMap(([s, p]) => $$(s, o).map((el) => ({ el, p }))));
  const pairo = passos.map(() => ({ v: 0, alvo: 0 }));
  if (fino) passos.forEach((li, i) => {
    const link = $(".passo-link", li);
    const entra = () => {
      pairo[i].alvo = 1;
      acorda();
    }, sai = () => {
      pairo[i].alvo = 0;
      acorda();
    };
    link.addEventListener("pointerenter", entra);
    link.addEventListener("pointerleave", sai);
    limpezas.push(() => {
      link.removeEventListener("pointerenter", entra);
      link.removeEventListener("pointerleave", sai);
    });
  });
  const reguas = passos.map((li, idx) => ({ host: $(".passo-traco", li), idx, tracos: [], a: 0, novo: true, largura: -1 }));
  const montaRegua = (rg) => {
    const w = rg.host.clientWidth;
    if (w === rg.largura) return;
    rg.largura = w;
    rg.host.textContent = "";
    rg.tracos = [];
    const passo = DASH + GAP, n = Math.floor((w + GAP) / passo);
    if (n < 3) {
      rg.host.classList.remove("traco-vivo");
      return;
    }
    rg.host.classList.add("traco-vivo");
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "traco";
      el.style.left = `${i * passo}px`;
      rg.host.append(el);
      const j = i + rg.idx * 61;
      const giro = (ruido(j, 12.9898) < 0.5 ? -1 : 1) * (16 + 30 * ruido(j, 78.233));
      rg.tracos.push({ el, r: giro, y: (ruido(j, 39.425) * 2 - 1) * ALCANCE, u: i / (n - 1), a: -1 });
    }
    pintaRegua(rg, true);
  };
  function pintaRegua(rg, forca) {
    const cabeca = rg.a * (1 + SUAVE);
    for (const t of rg.tracos) {
      let a = clamp((cabeca - t.u) / SUAVE, 0, 1);
      a = a * a * (3 - 2 * a);
      if (!forca && (a === t.a || a > 0 && a < 1 && Math.abs(a - t.a) < 4e-3)) continue;
      t.a = a;
      const k = 1 - a;
      t.el.style.transform = `translate3d(0,${(t.y * k).toFixed(2)}px,0) rotate(${(t.r * k).toFixed(2)}deg)`;
      t.el.style.opacity = (0.5 + 0.5 * a).toFixed(3);
    }
  }
  reguas.forEach(montaRegua);
  const ro = new ResizeObserver(() => reguas.forEach(montaRegua));
  reguas.forEach((rg) => ro.observe(rg.host));
  const entradas = passos.map((li, i) => {
    const tl = gsap.timeline({ paused: true });
    sobeLinhas($(".passo-num", li), { timeline: tl, posicao: 0, duracao: 1.1 });
    sobeLinhas($(".passo-nome", li), { timeline: tl, posicao: 0.08, duracao: 1.1 });
    chega($(".passo-linha", li), { timeline: tl, posicao: 0.22, y: 16 });
    const foi = vistos.entradas.has(i);
    if (foi) tl.progress(1);
    return { tl, foi };
  });
  let fimTl = null, fimFoi = vistos.fim;
  if (fim) {
    fimTl = gsap.timeline({ paused: true });
    sobeLinhas($(".trabalhos-fim-titulo", fim), { timeline: fimTl, posicao: 0, duracao: 1.1 });
    chega($(".trabalhos-fim-botao", fim), { timeline: fimTl, posicao: 0.3, y: 16 });
    if (fimFoi) fimTl.progress(1);
  }
  const camada = document.createElement("div");
  camada.className = "trabalhos-inunda";
  camada.setAttribute("aria-hidden", "true");
  palco.prepend(camada);
  let corDaSecao = null, inundando = null, coreo = null;
  function aplica(id) {
    if (id) secao.dataset.cor = id;
    else delete secao.dataset.cor;
    secao.dataset.tom = id ? claro(fundos[id] || "") ? "claro" : "escuro" : tomBase;
    corDaSecao = id;
    passos.forEach((li) => li.classList.toggle("passo--ativo", !!id && li.dataset.projeto === id));
    try {
      app.fundo?.atualizaCores?.();
    } catch {
    }
    try {
      app.menu?.atualizaTom?.();
    } catch {
    }
  }
  function inunda(id, ponto) {
    if (inundando) inundando.progress(1);
    if (id === corDaSecao) return;
    const cor = id ? fundos[id] : fundos.base;
    const antes = getComputedStyle(secao).backgroundColor;
    const rc = camada.getBoundingClientRect();
    const ox = ponto.x - rc.left, oy = ponto.y - rc.top;
    const cantos = [[-rc.left, -rc.top], [innerWidth - rc.left, -rc.top], [-rc.left, innerHeight - rc.top], [innerWidth - rc.left, innerHeight - rc.top]];
    const R = Math.ceil(Math.max(...cantos.map(([x, y]) => Math.hypot(x - ox, y - oy)))) + 8;
    const bola = document.createElement("i");
    bola.className = "trabalhos-bola";
    Object.assign(bola.style, { left: `${ox - R}px`, top: `${oy - R}px`, width: `${2 * R}px`, height: `${2 * R}px`, backgroundColor: cor });
    camada.append(bola);
    const tl = gsap.timeline({ onComplete: () => {
      if (inundando === tl) inundando = null;
    } });
    tl.fromTo(bola, { scale: 0 }, { scale: 1, duration: INUNDA, ease: "folha" }, 0);
    tl.add(() => {
      secao.style.setProperty("--secao-fundo", antes);
      aplica(id);
    }, INUNDA * 0.3);
    tl.add(() => {
      secao.style.removeProperty("--secao-fundo");
    }, INUNDA);
    tl.to(bola, { opacity: 0, duration: 0.35, ease: "power1.out", onComplete: () => bola.remove() }, INUNDA);
    inundando = tl;
  }
  const cursor = () => app.cursores?.cor || null;
  const cursorAqui = () => {
    const c = cursor();
    return !!(c && c.preso && secao.contains(c.preso.el));
  };
  function paraCoreo() {
    if (!coreo) return;
    const c = cursor();
    if (coreo.isActive() && c) [...c.tls].forEach((t) => t.kill());
    coreo.kill();
    coreo = null;
  }
  function ativa(i) {
    const id = i >= 0 ? passos[i].dataset.projeto : null;
    paraCoreo();
    const alvo = i >= 0 ? objetos[i] : titulo.querySelector("em") || titulo;
    const c = cursor();
    if (!c) {
      const r = alvo.getBoundingClientRect();
      inunda(id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      return;
    }
    coreo = gsap.timeline();
    coreo.add(c.ir(alvo, { onde: i >= 0 ? { x: 0.7, y: 0.64 } : { x: 0.62, y: 0.55 }, ferramenta: "balde", dur: 0.42 }));
    coreo.add(c.clica());
    coreo.add(() => inunda(id, { x: c.x, y: c.y }), "-=0.2");
    if (i < 0) coreo.add(() => {
      if (cursorAqui()) c.sai();
    }, "+=0.5");
  }
  let limiar = 0.08;
  if (largo) {
    const xAgora = +gsap.getProperty(pista, "x") || 0;
    const r0 = passos[0].getBoundingClientRect();
    const d0 = (r0.left - xAgora + r0.width / 2 - innerWidth / 2) / innerWidth;
    limiar = Math.min(0.06, d0 - 0.05);
  }
  let rodando = false, ultimo = 0, ativo = null, candidato = null, confirma = 0, pedidoEm = 0;
  let direto = true;
  const pedeAssentar = requestAnimationFrame(() => app.quandoAssentar(() => {
    const t = setTimeout(() => {
      direto = false;
    }, 900);
    limpezas.push(() => clearTimeout(t));
  }));
  limpezas.push(() => cancelAnimationFrame(pedeAssentar));
  const ultimoD = passos.map(() => NaN);
  const HISTERESE = 0.05;
  const ponteiro = { x: 0, y: 0, ok: false, ultimoX: NaN, em: 0, sobre: null };
  if (fino) {
    const anota = (e) => {
      if (e.pointerType !== "mouse" || e.__trabalhos) return;
      ponteiro.x = e.clientX;
      ponteiro.y = e.clientY;
      ponteiro.ok = true;
    };
    const some = () => {
      ponteiro.ok = false;
    };
    addEventListener("pointermove", anota, { passive: true });
    document.documentElement.addEventListener("mouseleave", some);
    limpezas.push(() => {
      removeEventListener("pointermove", anota);
      document.documentElement.removeEventListener("mouseleave", some);
    });
  }
  function releVoce(posicao, agora) {
    if (!ponteiro.ok || Math.abs(posicao - ponteiro.ultimoX) < 1 || agora - ponteiro.em < 90) return;
    ponteiro.ultimoX = posicao;
    ponteiro.em = agora;
    const el = document.elementFromPoint(ponteiro.x, ponteiro.y);
    if (!el || !secao.contains(el) && !secao.contains(ponteiro.sobre)) {
      ponteiro.sobre = el;
      return;
    }
    ponteiro.sobre = el;
    const ev = new PointerEvent("pointermove", { bubbles: true, clientX: ponteiro.x, clientY: ponteiro.y, pointerType: "mouse", isPrimary: true });
    ev.__trabalhos = true;
    el.dispatchEvent(ev);
    const link = el.closest(".passo-link");
    passos.forEach((li, i) => {
      const a = !!link && li.contains(link) ? 1 : 0;
      if (pairo[i].alvo !== a) pairo[i].alvo = a;
    });
  }
  function tick() {
    const agora = performance.now();
    const dt = ultimo ? Math.min(64, agora - ultimo) : 16;
    ultimo = agora;
    const vw = innerWidth, vh = innerHeight;
    const rs = passos.map((li) => li.getBoundingClientRect());
    const ds = rs.map((r) => largo ? (r.left + r.width / 2 - vw / 2) / vw : (r.top + r.height / 2 - vh / 2) / vh);
    const rr = reguas.map((rg) => rg.host.getBoundingClientRect());
    const rf = fim && !fimFoi ? fim.getBoundingClientRect() : null;
    let resta = 0, xTrilho = 0;
    if (largo) {
      xTrilho = +gsap.getProperty(pista, "x") || 0;
      resta = Math.max(0, pista.scrollWidth - palco.clientWidth + xTrilho);
    }
    releVoce(xTrilho + rs[0].top, agora);
    let cand = -1;
    if (ds[0] < limiar) {
      let menor = Infinity;
      ds.forEach((d, i) => {
        if (Math.abs(d) < menor) {
          menor = Math.abs(d);
          cand = i;
        }
      });
      if (ativo !== null && ativo >= 0 && ativo !== cand && Math.abs(ds[ativo]) - menor < HISTERESE) cand = ativo;
    }
    if (cand === candidato) confirma++;
    else {
      candidato = cand;
      confirma = 0;
    }
    const idDe = (i) => i >= 0 ? passos[i].dataset.projeto : null;
    if (ativo === null || direto && cand !== ativo) {
      ativo = cand;
      paraCoreo();
      inundando?.progress(1);
      aplica(idDe(cand));
    } else if (confirma >= 1 && cand !== ativo) {
      ativo = cand;
      pedidoEm = agora;
      ativa(cand);
    } else if (idDe(ativo) !== corDaSecao && !inundando && agora - pedidoEm > 1500) {
      pedidoEm = agora;
      const o = (ativo >= 0 ? objetos[ativo] : titulo).getBoundingClientRect();
      inunda(idDe(ativo), { x: o.left + o.width / 2, y: o.top + o.height / 2 });
    }
    entradas.forEach((e, i) => {
      if (e.foi) return;
      const r = rs[i];
      const vem = largo ? ds[i] < 0.62 && r.top < vh * 0.82 : r.top < vh * 0.86;
      if (vem) {
        e.foi = true;
        vistos.entradas.add(i);
        e.tl.play();
      }
    });
    if (rf && (largo ? rf.left < vw * 0.92 && rf.top < vh * 0.85 : rf.top < vh * 0.86)) {
      fimFoi = true;
      vistos.fim = true;
      fimTl?.play();
    }
    passos.forEach((li, i) => {
      const h = pairo[i];
      let pairou = false;
      if (h.v !== h.alvo) {
        h.v += (h.alvo - h.v) * (1 - Math.exp(-dt / 90));
        if (Math.abs(h.alvo - h.v) < 2e-3) h.v = h.alvo;
        pairou = true;
      }
      const d = ds[i];
      if (!pairou && !Number.isNaN(ultimoD[i]) && Math.abs(d - ultimoD[i]) < 4e-4) return;
      ultimoD[i] = d;
      if (Math.abs(d) > 1.6) return;
      gira(i, d, h.v);
    });
    const k = 1 - Math.exp(-dt / TAU);
    reguas.forEach((rg, i) => {
      const r = rr[i];
      if (!rg.tracos.length || r.width === 0) return;
      if (r.right < -vw * 0.2 || r.left > vw * 1.2 || r.bottom < -vh * 0.2 || r.top > vh * 1.2) {
        rg.novo = true;
        return;
      }
      let meta;
      if (largo) {
        const cx = r.left + r.width / 2, entra = vw * 0.94;
        const alvo = Math.min(entra - vw * 0.12, Math.max(vw * 0.5, cx - resta + vw * 0.03));
        const ax = (entra - cx) / (entra - alvo);
        const ay = (vh * 0.96 - (r.top + r.height / 2)) / (vh * 0.42);
        meta = clamp(Math.min(ax, ay), 0, 1);
      } else {
        meta = clamp((vh * 0.96 - (r.top + r.height / 2)) / (vh * 0.42), 0, 1);
      }
      const dif = meta - rg.a;
      if (rg.novo || Math.abs(dif) < 8e-4) rg.a = meta;
      else rg.a += dif * k;
      rg.novo = false;
      pintaRegua(rg);
    });
  }
  function gira(i, d, h) {
    const k = clamp(d / (largo ? 0.5 : 0.56), -1, 1);
    const e = Math.sign(k) * Math.abs(k) ** 1.2;
    const a = Math.abs(e);
    objetos[i].style.transform = `perspective(1300px) translate3d(${(-e * 34).toFixed(1)}px,${(a * 18 - h * 8).toFixed(1)}px,0) rotateY(${(e * -34).toFixed(2)}deg) rotateX(${(a * 7).toFixed(2)}deg) rotate(${(e * 5).toFixed(2)}deg) scale(${(1 - a * 0.1 + h * 0.025).toFixed(4)})`;
    for (const { el, p } of camadas[i]) el.style.transform = `translate3d(${(-e * p * 30).toFixed(1)}px,${(-h * p * 6).toFixed(1)}px,0)`;
  }
  function acorda() {
    if (!rodando) {
      rodando = true;
      ultimo = 0;
      gsap.ticker.add(tick);
    }
  }
  function dorme() {
    if (rodando) {
      rodando = false;
      gsap.ticker.remove(tick);
    }
  }
  const perto = ScrollTrigger.create({
    trigger: secao,
    start: "top bottom",
    end: "bottom top",
    onToggle: (s) => {
      if (s.isActive) {
        reguas.forEach((rg) => {
          rg.novo = true;
        });
        acorda();
      } else {
        dorme();
        paraCoreo();
        if (cursorAqui()) cursor().sai();
      }
    }
  });
  if (perto.isActive) acorda();
  const aoRefresh = () => {
    if (perto.isActive) acorda();
    else dorme();
  };
  ScrollTrigger.addEventListener("refresh", aoRefresh);
  const clique = (ev) => {
    if (ev.target instanceof Element && ev.target.closest(".passo-link")) paraCoreo();
  };
  secao.addEventListener("click", clique, true);
  const suave = document.getElementById("suave");
  const conteineres = [suave, palco, pista, palco.parentElement, document.scrollingElement].filter(Boolean);
  const zeraLado = () => {
    for (const el of conteineres) if (el.scrollLeft) el.scrollLeft = 0;
    if (suave && app.smoother && suave.scrollTop) suave.scrollTop = 0;
  };
  const focou = (ev) => {
    if (!largo || !(ev.target instanceof Element)) return;
    const alvo = ev.target.closest(".passo, .trabalhos-fim");
    if (!alvo || !tr.st) return;
    zeraLado();
    requestAnimationFrame(zeraLado);
    const dist = Math.max(0, tr.st.end - tr.st.start - innerHeight * 0.75);
    const centro = alvo.offsetLeft + alvo.offsetWidth / 2;
    const y = Math.round(tr.st.start + clamp(centro - innerWidth / 2, 0, dist));
    if (Math.abs(app.rolagem() - y) > 2) app.rolaPara(y);
  };
  secao.addEventListener("focusin", focou);
  const vigia = () => zeraLado();
  for (const el of [suave, palco, pista]) el?.addEventListener("scroll", vigia, { passive: true });
  return () => {
    ScrollTrigger.removeEventListener("refresh", aoRefresh);
    dorme();
    perto.kill();
    ro.disconnect();
    secao.removeEventListener("click", clique, true);
    secao.removeEventListener("focusin", focou);
    for (const el of [suave, palco, pista]) el?.removeEventListener("scroll", vigia);
    paraCoreo();
    inundando?.kill();
    limpezas.forEach((f) => f());
    entradas.forEach((e) => e.tl.kill());
    fimTl?.kill();
    camada.remove();
    reguas.forEach((rg) => {
      rg.host.textContent = "";
      rg.host.classList.remove("traco-vivo");
    });
    objetos.forEach((o) => {
      o.style.transform = "";
    });
    camadas.flat().forEach(({ el }) => {
      el.style.transform = "";
    });
    secao.style.removeProperty("--secao-fundo");
    passos.forEach((li) => li.classList.remove("passo--ativo"));
    delete secao.dataset.cor;
    delete secao.dataset.papel;
    secao.dataset.tom = tomBase;
  };
}
export {
  inicia
};
