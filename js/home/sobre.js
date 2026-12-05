import { gsap, ScrollTrigger, $, $$, reduz, sobeLinhas, chega } from "../motion.js";
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const abaixo = (el) => {
  const r = el.getBoundingClientRect();
  return r.height > 0 && r.top >= innerHeight * 0.92;
};
function armaVarre(el, { entra = 0.45, sai = 0.45 } = {}) {
  const caixa = document.createElement("span");
  caixa.className = "varre";
  const texto = document.createElement("span");
  texto.className = "varre-texto";
  while (el.firstChild) texto.append(el.firstChild);
  const barra = document.createElement("span");
  barra.className = "varre-barra";
  barra.setAttribute("aria-hidden", "true");
  caixa.append(texto, barra);
  el.append(caixa);
  gsap.set(texto, { opacity: 0 });
  gsap.set(barra, { scaleX: 0, transformOrigin: "0% 50%" });
  const solta = () => {
    if (!caixa.isConnected) return;
    while (texto.firstChild) el.insertBefore(texto.firstChild, caixa);
    caixa.remove();
  };
  const tl = gsap.timeline({ paused: true }).to(barra, { scaleX: 1, duration: entra, ease: "cortina" }).set(texto, { opacity: 1 }).set(barra, { transformOrigin: "100% 50%" }).to(barra, { scaleX: 0, duration: sai, ease: "cortina" }).add(solta);
  return { tl, desfaz: () => {
    tl.kill();
    solta();
  } };
}
function varre(el, { inicio = "top 88%", gatilho = el, atraso = 0, manual = false } = {}) {
  const nada = { toca() {
  }, desfaz() {
  } };
  if (!el || reduz || !abaixo(gatilho)) return nada;
  const { tl, desfaz: solta } = armaVarre(el);
  tl.delay(atraso);
  let tocou = false;
  const toca = () => {
    if (!tocou) {
      tocou = true;
      tl.restart(true);
    }
  };
  const st = manual ? null : ScrollTrigger.create({ trigger: gatilho, start: inicio, once: true, onEnter: toca });
  return { toca, desfaz: () => {
    st?.kill();
    solta();
  } };
}
const SPAN = 0.46;
const DOBRA = 1.6;
function cresceBarras(lista, { gatilho = lista[0], inicio = "top 90%", dur = 1.5, entra = 1, curso = 0.4, aoTerminar, desenha } = {}) {
  const nada = () => {
  };
  if (!lista.length || reduz || !abaixo(gatilho)) {
    aoTerminar?.();
    return nada;
  }
  const n = lista.length;
  const umaBarra = dur * (n > 1 ? SPAN : 1);
  const intervalo = n > 1 ? dur * (1 - SPAN) / (n - 1) : 0;
  const pontas = new Array(n).fill(null);
  const ponta = (i) => {
    if (!pontas[i]) {
      const p = document.createElement("span");
      p.className = "cresce-ponta";
      p.setAttribute("aria-hidden", "true");
      lista[i].append(p);
      pontas[i] = p;
    }
    return pontas[i];
  };
  const tiraPonta = (i) => {
    if (pontas[i]) {
      pontas[i].remove();
      pontas[i] = null;
    }
  };
  let larguras = lista.map((b) => b.offsetWidth);
  const ro = new ResizeObserver(() => {
    larguras = lista.map((b) => b.offsetWidth);
    pintado.fill(-1);
  });
  lista.forEach((b) => ro.observe(b));
  const valor = new Array(n).fill(0);
  const pintado = new Array(n).fill(-1);
  const saida = new Array(n).fill(null);
  const pinta = (i, t) => {
    if (t === pintado[i]) return;
    pintado[i] = t;
    const b = lista[i];
    if (desenha) {
      desenha(b, t);
      return;
    }
    if (t >= 1 || t <= 0) {
      b.style.clipPath = t >= 1 ? "" : "inset(0px 100% 0px 0px)";
      tiraPonta(i);
      return;
    }
    const w = larguras[i];
    const cresceu = (1 - Math.pow(1 - t, DOBRA)) * w;
    b.style.clipPath = `inset(0px ${(w - cresceu).toFixed(2)}px 0px 0px)`;
    const p = ponta(i);
    p.style.transform = `translate3d(${(cresceu - 2).toFixed(2)}px, 0, 0)`;
    p.style.opacity = (Math.min(1, t / 0.06) * Math.min(1, (1 - t) / 0.35)).toFixed(3);
  };
  let rodando = false, terminou = false, volta = null;
  const passo = () => {
    const agora = gsap.ticker.time, vh = innerHeight;
    const meios = lista.map((b) => {
      const r = b.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    let todas = true;
    for (let i = 0; i < n; i++) {
      if (saida[i] === null && meios[i] < vh * entra) {
        const anterior = i ? saida[i - 1] ?? agora : -Infinity;
        saida[i] = Math.max(agora, anterior + intervalo) - valor[i] * umaBarra;
      }
      const relogio = saida[i] === null ? 0 : clamp((agora - saida[i]) / umaBarra, 0, 1);
      const rolou = clamp((vh * entra - meios[i]) / (vh * curso), 0, 1);
      valor[i] = Math.max(valor[i], relogio, rolou);
      if (valor[i] < 1) todas = false;
    }
    for (let i = 0; i < n; i++) pinta(i, valor[i]);
    if (todas) {
      para();
      if (!terminou) {
        terminou = true;
        aoTerminar?.();
      }
    }
  };
  const liga = () => {
    if (!rodando) {
      rodando = true;
      gsap.ticker.add(passo);
    }
  };
  const para = () => {
    if (rodando) {
      rodando = false;
      gsap.ticker.remove(passo);
    }
  };
  for (let i = 0; i < n; i++) pinta(i, 0);
  const st = ScrollTrigger.create({
    trigger: gatilho,
    start: inicio,
    onEnter: () => {
      volta?.kill();
      volta = null;
      liga();
    },
    onLeaveBack: () => {
      para();
      volta?.kill();
      terminou = false;
      saida.fill(null);
      const de = valor.slice(), k = { v: 1 };
      volta = gsap.to(k, {
        v: 0,
        duration: 0.5,
        ease: "power2.in",
        onUpdate: () => {
          for (let i = 0; i < n; i++) {
            valor[i] = de[i] * k.v;
            pinta(i, valor[i]);
          }
        }
      });
    }
  });
  return () => {
    st.kill();
    para();
    volta?.kill();
    ro.disconnect();
    pontas.forEach((_, i) => tiraPonta(i));
    lista.forEach((b) => {
      if (desenha) desenha(b, 1);
      else b.style.clipPath = "";
    });
  };
}
function sobeESolta(el, o) {
  const r = sobeLinhas(el, o);
  r.tl?.eventCallback("onComplete", () => r.desfaz());
  return r;
}
const saiDe = (t) => 1 - Math.pow(1 - t, 3);
function desenhaFicha() {
  const partes = /* @__PURE__ */ new Map();
  return (li, t) => {
    let p = partes.get(li);
    if (!p) {
      p = { fios: $$(".ficha-fio", li), textos: [$(".ficha-periodo", li), $("b", li), $(".ficha-o-que > span", li)].filter(Boolean) };
      partes.set(li, p);
    }
    if (t >= 1) {
      p.fios.forEach((f2) => {
        f2.style.transform = "";
      });
      p.textos.forEach((x) => {
        x.style.transform = "";
        x.style.opacity = "";
      });
      return;
    }
    const f = saiDe(clamp(t / 0.7, 0, 1));
    p.fios.forEach((el, k) => {
      el.style.transform = `scaleX(${(k ? saiDe(clamp((t - 0.3) / 0.7, 0, 1)) : f).toFixed(4)})`;
    });
    p.textos.forEach((x, k) => {
      const u = saiDe(clamp((t - 0.12 - k * 0.1) / 0.62, 0, 1));
      x.style.transform = `translate3d(0, ${((1 - u) * 18).toFixed(2)}px, 0)`;
      x.style.opacity = u.toFixed(3);
    });
  };
}
function inicia(secao) {
  const desfaz = [];
  const grade = $(".sobre-grade", secao) || secao;
  const quadro = $(".sobre-quadro", secao);
  const lista = $$(".sobre-ficha > li", secao);
  const rotulo = varre($(".sobre-texto > .rotulo", secao), { gatilho: grade, inicio: "top 80%" });
  const umaColuna = matchMedia("(max-width: 980px)").matches;
  const nome = varre($(".sobre-quadro-nome", secao), { gatilho: umaColuna ? quadro : grade, inicio: umaColuna ? "top 88%" : "top 80%", atraso: 0.1 });
  desfaz.push(rotulo.desfaz, nome.desfaz);
  const titulo = $("[data-sobre-titulo]", secao);
  sobeESolta(titulo, { inicio: "top 86%" });
  sobeESolta($(".sobre-paragrafo", secao), { gatilho: titulo, inicio: "top 86%", atraso: 0.38, duracao: 1.05 });
  chega($$(".sobre-botoes > *", secao), { gatilho: titulo, inicio: "top 86%", atraso: 0.62, y: 18, stagger: 0.07 });
  if (quadro && lista.length) desfaz.push(cresceBarras(lista, { gatilho: quadro, inicio: "top 88%", dur: 1.6, desenha: desenhaFicha() }));
  return () => {
    desfaz.forEach((d) => {
      try {
        d();
      } catch {
      }
    });
  };
}
export {
  abaixo,
  armaVarre,
  cresceBarras,
  inicia,
  sobeESolta,
  varre
};
