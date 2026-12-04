import { gsap, ScrollTrigger, $, $$, reduz, fino, celular, EASE, sobeLinhas, rabisco, magnetico } from "../motion.js";
const NS = "http://www.w3.org/2000/svg";
const DESENHO = 1.25;
const SOBE = 0.9;
const PRIMEIRA = 0.3;
const ENTRE = 0.08;
const RECORTE = 0.95;
const PROXIMO = 130;
const INCLINA = 4;
const DERIVA = 5;
const DEMO = 1;
const ESCONDE = "inset(-8px -8px 100% -8px)";
const MOSTRA = "inset(-8px -8px -16px -8px)";
const ENCOLHE = 0.06, SOBE_TELA = 0.05, SOMBRA = 0.4;
const f = (v) => +v.toFixed(2);
function caminho(w, h, r) {
  const a = 0.5, W = w - 0.5, H = h - 0.5;
  const N = Math.min(124, w * 0.38), D = 28, x0 = W - N;
  return `M${f(x0)} ${f(H)} H${f(a + r)} Q${a} ${f(H)} ${a} ${f(H - r)} V${f(a + r)} Q${a} ${a} ${f(a + r)} ${a} H${f(W - r)} Q${f(W)} ${a} ${f(W)} ${f(a + r)} V${f(H - D - r)} Q${f(W)} ${f(H - D)} ${f(W - r)} ${f(H - D)} H${f(x0 + 36)} C${f(x0 + 31)} ${f(H - D)} ${f(x0 + 27.5)} ${f(H - D + 1.5)} ${f(x0 + 24.5)} ${f(H - D + 5)} L${f(x0 + 13)} ${f(H - 5)} C${f(x0 + 10)} ${f(H - 1)} ${f(x0 + 5.5)} ${f(H)} ${f(x0)} ${f(H)} Z`;
}
let vez = 0;
function turno() {
  const agora = performance.now();
  const em = Math.max(agora, vez);
  vez = em + PROXIMO;
  return (em - agora) / 1e3;
}
function demoPrototipo(card) {
  const wire = $("[data-demo-antes]", card), ui = $("[data-demo-depois]", card);
  if (!wire || !ui) return null;
  const pecas = $$("i", wire), partes = [...ui.children], botao = $("em", ui), seta = $(".demo-leg span", card);
  return {
    arma() {
      gsap.set(wire, { opacity: 1 });
      gsap.set(pecas, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(partes, { opacity: 0, y: 8 });
      if (seta) gsap.set(seta, { x: -8, opacity: 0.3 });
    },
    // o wireframe se desenha junto com a entrada do cartão (a caixa nunca fica vazia)
    entra() {
      return gsap.to(pecas, { scaleX: 1, duration: 0.7, ease: "reveal", stagger: 0.08 });
    },
    roda() {
      const tl = gsap.timeline();
      tl.to(pecas, { scaleX: 1, duration: 0.3, ease: "reveal" }).to(wire, { opacity: 0, duration: 0.45, ease: "power1.inOut" }, "+=0.35").to(partes, { opacity: 1, y: 0, duration: 0.7, ease: "reveal", stagger: 0.07 }, "<0.1");
      if (seta) tl.to(seta, { x: 0, opacity: 1, duration: 0.6, ease: "reveal" }, "<0.15");
      if (botao) tl.to(botao, { scale: 0.88, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1 }, "+=0.05");
      return tl;
    },
    desfaz() {
      gsap.set([wire, ...pecas, ...partes, seta, botao].filter(Boolean), { clearProps: "opacity,transform" });
    }
  };
}
function demoSistema(card) {
  const bts = $$("[data-demo-botao]", card);
  if (bts.length < 2) return null;
  const orig = bts.map((b) => ({ cor: b.dataset.cor, tipo: b.dataset.tipo, forma: b.dataset.forma }));
  const comoBruno = (b) => {
    b.dataset.cor = "bruno";
    b.dataset.tipo = "bruno";
    b.dataset.forma = "bruno";
  };
  const fixaLargura = () => bts.forEach((b, i) => {
    let maior = 0;
    for (const cor of ["bruno", orig[i].cor]) for (const tipo of ["bruno", orig[i].tipo]) {
      b.dataset.cor = cor;
      b.dataset.tipo = tipo;
      maior = Math.max(maior, b.getBoundingClientRect().width);
    }
    Object.assign(b.dataset, orig[i]);
    b.style.minWidth = `${Math.ceil(maior)}px`;
  });
  return {
    arma() {
      fixaLargura();
      bts.forEach(comoBruno);
      gsap.set(bts.slice(1), { opacity: 0, x: -14 });
    },
    roda() {
      fixaLargura();
      bts.forEach(comoBruno);
      const tl = gsap.timeline();
      tl.fromTo(bts[0], { scale: 0.92 }, { scale: 1, duration: 0.45, ease: "back.out(3)" });
      bts.slice(1).forEach((b, k) => {
        const i = k + 1, t0 = 0.2 + k * 0.42;
        tl.to(b, { opacity: 1, x: 0, duration: 0.5, ease: "reveal" }, t0);
        ["cor", "tipo", "forma"].forEach((camada, c) => {
          const t = t0 + 0.42 + c * 0.24;
          tl.call(() => {
            b.dataset[camada] = orig[i][camada];
          }, null, t);
          tl.fromTo(b, { scale: 0.93 }, { scale: 1, duration: 0.4, ease: "back.out(3)", immediateRender: false }, t);
        });
      });
      return tl;
    },
    desfaz() {
      bts.forEach((b, i) => {
        Object.assign(b.dataset, orig[i]);
        b.style.minWidth = "";
      });
      gsap.set(bts, { clearProps: "opacity,transform" });
    }
  };
}
function demoAgentes(card) {
  const raias = $$("[data-raia]", card);
  if (!raias.length) return null;
  const barras = raias.map((r) => $("i", r)), checks = raias.map((r) => $("b", r));
  const revisor = raias.findIndex((r) => r.classList.contains("demo-raia--revisor"));
  return {
    porRolagem: true,
    // no celular a demo anda com a rolagem (o recede de Números cobre o cartão logo depois)
    arma() {
      barras.forEach((b) => b.style.setProperty("--raia", "0"));
      gsap.set(checks, { scale: 0, opacity: 0 });
    },
    roda() {
      const tl = gsap.timeline();
      const durs = [0.95, 1.3, 0.7], comeca = [0, 0.12, 0.24];
      let fim = 0;
      raias.forEach((r, i) => {
        if (i === revisor) return;
        const d = durs[i % 3], s = comeca[i % 3];
        tl.to(barras[i], { "--raia": 1, duration: d, ease: "power2.inOut" }, s);
        tl.to(checks[i], { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(2.6)" }, s + d - 0.04);
        fim = Math.max(fim, s + d);
      });
      if (revisor >= 0) {
        tl.to(barras[revisor], { "--raia": 1, duration: 0.65, ease: "power2.inOut" }, fim + 0.14);
        tl.to(checks[revisor], { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(3)" }, fim + 0.14 + 0.62);
      }
      return tl;
    },
    desfaz() {
      barras.forEach((b) => b.style.setProperty("--raia", "1"));
      gsap.set(checks, { clearProps: "opacity,transform" });
    }
  };
}
const DEMOS = { prototipo: demoPrototipo, sistema: demoSistema, agentes: demoAgentes };
function cartao(card, desfazeres) {
  const cs = getComputedStyle(card);
  const raio = parseFloat(cs.borderTopLeftRadius) || 6;
  const camadas = [...card.children];
  const kids = camadas.filter((k) => getComputedStyle(k).position !== "absolute");
  const recorte = camadas.filter((k) => getComputedStyle(k).position === "absolute");
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "como-contorno");
  svg.setAttribute("aria-hidden", "true");
  const linha = document.createElementNS(NS, "path");
  linha.setAttribute("pathLength", "1");
  svg.append(linha);
  const svgT = document.createElementNS(NS, "svg");
  svgT.setAttribute("class", "como-contorno como-contorno--traco");
  svgT.setAttribute("aria-hidden", "true");
  const traco = document.createElementNS(NS, "path");
  svgT.append(traco);
  card.append(svg, svgT);
  card.dataset.contorno = "vivo";
  const mede = () => {
    const w = card.offsetWidth, h = card.offsetHeight;
    if (!w || !h) return;
    for (const s of [svg, svgT]) {
      s.setAttribute("viewBox", `0 0 ${w} ${h}`);
      s.style.width = `${w}px`;
      s.style.height = `${h}px`;
    }
    const d = caminho(w, h, raio);
    linha.setAttribute("d", d);
    traco.setAttribute("d", d);
  };
  mede();
  const ro = new ResizeObserver(mede);
  ro.observe(card);
  const demo = DEMOS[card.dataset.demo]?.(card) || null;
  let livre = true;
  let tl = null, st = null, stDemo = null, tlDemo = null;
  if (!reduz && card.getBoundingClientRect().top >= innerHeight) {
    livre = false;
    gsap.set(kids, { yPercent: 100, clipPath: ESCONDE });
    gsap.set(recorte, { yPercent: 100, clipPath: ESCONDE });
    linha.style.strokeDasharray = "1 1.1";
    linha.style.strokeDashoffset = "1.02";
    demo?.arma();
    tl = gsap.timeline({ paused: true, onComplete: () => {
      gsap.set([...kids, ...recorte], { clearProps: "transform,clipPath" });
      gsap.set(linha, { clearProps: "strokeDasharray,strokeDashoffset" });
      livre = true;
    } });
    const tracado = { v: 1.02 };
    tl.to(tracado, { v: 0, duration: DESENHO, ease: EASE.simetrico, onUpdate: () => {
      linha.style.strokeDashoffset = tracado.v.toFixed(4);
    } }, 0);
    kids.forEach((k, i) => tl.to(k, { yPercent: 0, clipPath: MOSTRA, duration: SOBE, ease: "reveal" }, PRIMEIRA + i * ENTRE));
    if (recorte.length) tl.to(recorte, { yPercent: 0, clipPath: MOSTRA, duration: SOBE, ease: "reveal" }, RECORTE);
    if (demo?.entra) tl.add(demo.entra(), PRIMEIRA + kids.length * ENTRE + 0.15);
    if (demo?.porRolagem && celular()) {
      const pe = parseFloat(getComputedStyle(card).paddingBottom) || 0;
      const respiro = () => parseFloat(getComputedStyle(card.closest(".como-palco") || card).paddingBottom) || 0;
      tlDemo = demo.roda();
      tlDemo.pause(0);
      stDemo = ScrollTrigger.create({
        trigger: card,
        animation: tlDemo,
        scrub: 0.3,
        invalidateOnRefresh: true,
        start: () => `bottom ${Math.round(innerHeight + pe - 12)}px`,
        end: () => `bottom ${Math.round(innerHeight - respiro() + 36)}px`
      });
    } else if (demo) {
      let pronto = false, visto = false, foi = false;
      const tenta = () => {
        if (foi || !pronto || !visto) return;
        foi = true;
        tlDemo = demo.roda();
      };
      tl.call(() => {
        pronto = true;
        tenta();
      }, null, DEMO);
      const palcoDemo = $("[data-demo-palco]", card);
      const peD = parseFloat(getComputedStyle(card).paddingBottom) || 0;
      stDemo = ScrollTrigger.create({
        trigger: card,
        once: true,
        invalidateOnRefresh: true,
        start: () => `bottom bottom+=${Math.round(peD + (palcoDemo?.offsetHeight || 0) * 0.4)}`,
        onEnter: () => {
          visto = true;
          tenta();
        }
      });
    }
    st = ScrollTrigger.create({
      trigger: card,
      start: () => `top ${Math.round(innerHeight - Math.min(card.offsetHeight, innerHeight * 0.8) * 0.5)}px`,
      once: true,
      onEnter: () => {
        tl.delay(turno()).play();
      }
    });
  }
  let tiraPonteiro = () => {
  };
  if (fino && !reduz) {
    gsap.set(card, { transformPerspective: 1200 });
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.55, ease: "power3.out" });
    const deriva = { x: 0, y: 0 };
    const pinta = () => {
      const t = `${deriva.x.toFixed(2)}px ${deriva.y.toFixed(2)}px`;
      kids.forEach((k) => {
        k.style.translate = Math.abs(deriva.x) + Math.abs(deriva.y) < 0.02 ? "" : t;
      });
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
      rx(-y * INCLINA);
      ry(x * INCLINA);
      svgT.style.setProperty("--x", `${((x + 1) * 50).toFixed(2)}%`);
      svgT.style.setProperty("--y", `${((y + 1) * 50).toFixed(2)}%`);
      svgT.classList.add("acende");
      if (livre) gsap.to(deriva, { x: x * DERIVA, y: y * DERIVA, duration: 0.5, ease: "power3.out", overwrite: true, onUpdate: pinta });
    };
    const sai = () => {
      rx(0);
      ry(0);
      svgT.classList.remove("acende");
      gsap.to(deriva, { x: 0, y: 0, duration: 0.6, ease: "power3.out", overwrite: true, onUpdate: pinta });
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", sai);
    tiraPonteiro = () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", sai);
      gsap.killTweensOf(deriva);
      kids.forEach((k) => {
        k.style.translate = "";
      });
      gsap.set(card, { clearProps: "transform" });
    };
  }
  desfazeres.push(() => {
    st?.kill();
    tl?.kill();
    stDemo?.kill();
    tlDemo?.kill();
    ro.disconnect();
    tiraPonteiro();
    gsap.set([...kids, ...recorte], { clearProps: "transform,clipPath" });
    demo?.desfaz();
    svg.remove();
    svgT.remove();
    delete card.dataset.contorno;
  });
}
function inicia(secao, app) {
  const desfazeres = [];
  const titulo = $("[data-como-titulo]", secao);
  const apoio = $(".como-apoio", secao);
  const botao = $(".como-lado .botao", secao);
  const cartoes = $$("[data-cartao]", secao);
  if (titulo) sobeLinhas(titulo, { inicio: "top 84%" });
  if (apoio) sobeLinhas(apoio, { gatilho: titulo || apoio, inicio: "top 84%", atraso: 0.18 });
  if (botao && !reduz && !ScrollTrigger.isInViewport(botao, 0.1)) {
    gsap.fromTo(botao, { y: 18, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "reveal",
      delay: 0.42,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: titulo || botao, start: "top 84%", once: true }
    });
  }
  if (botao) magnetico(botao);
  cartoes.forEach((c) => cartao(c, desfazeres));
  cartoes.forEach((c) => {
    const alvo = $("[data-rabisco]", c);
    if (alvo) rabisco(alvo, { gatilho: c, inicio: "top 80%", fim: "top 50%" });
  });
  let tiraRecua = () => {
  };
  const proxima = secao.nextElementSibling;
  const palco = $(".como-palco", secao);
  if (!reduz && palco && proxima?.matches("[data-secao]")) {
    const sombra = document.createElement("div");
    sombra.className = "como-sombra";
    sombra.setAttribute("aria-hidden", "true");
    secao.append(sombra);
    let mostrado = -1;
    const aplica = (p) => {
      if (Math.abs(p - mostrado) < 5e-4) return;
      mostrado = p;
      if (p <= 0) {
        palco.style.transform = "";
        palco.style.willChange = "";
        sombra.style.opacity = "0";
        return;
      }
      const s = 1 - ENCOLHE * p;
      const oy = Math.max(0, palco.offsetHeight - innerHeight / 2);
      palco.style.transformOrigin = `50% ${oy}px`;
      palco.style.willChange = "transform";
      palco.style.transform = `translate3d(0, ${(-SOBE_TELA * innerHeight * p).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
      sombra.style.opacity = (SOMBRA * p).toFixed(3);
    };
    const st = ScrollTrigger.create({
      trigger: secao,
      start: "bottom bottom",
      end: () => `+=${innerHeight}`,
      pin: true,
      pinSpacing: false,
      anticipatePin: fino ? 0 : 1,
      invalidateOnRefresh: true,
      onUpdate: (s) => aplica(s.progress),
      onLeaveBack: () => aplica(0)
    });
    tiraRecua = () => {
      st.kill(true);
      sombra.remove();
      palco.style.transform = "";
      palco.style.transformOrigin = "";
      palco.style.willChange = "";
    };
  }
  return () => {
    desfazeres.forEach((d) => {
      try {
        d();
      } catch (e) {
        console.error(e);
      }
    });
    tiraRecua();
  };
}
export {
  inicia
};
