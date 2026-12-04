import { gsap, ScrollTrigger, $, $$, reduz, prende, sobeLinhas, chega } from "../motion.js";
const PASTA = "filme/camadas/";
const nome = (i) => String(i + 1).padStart(3, "0") + ".webp";
const MQ = "(max-width: 809px)";
function inicia(secao, app) {
  if (reduz) return;
  const mq = matchMedia(MQ);
  let desfaz = monta(secao, mq.matches);
  if (!desfaz) return;
  const cruzou = () => {
    const refaz = () => {
      desfaz?.();
      desfaz = monta(secao, mq.matches);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    if (app?.agora) app.agora(refaz);
    else refaz();
  };
  mq.addEventListener("change", cruzou);
  return () => {
    mq.removeEventListener("change", cruzou);
    desfaz?.();
    desfaz = null;
  };
}
function monta(secao, estreito) {
  const palco = $(".camadas-palco", secao), canvas = $(".camadas-filme", secao), miolo = $(".camadas-miolo", secao);
  const poster = $(".camadas-poster", secao);
  if (!palco || !canvas || !miolo) return null;
  const conjunto = estreito ? "m" : "d";
  const [L, A, N] = (canvas.dataset[conjunto] || "").split("x").map(Number);
  if (!(N >= 2)) return null;
  const desfazeres = [];
  secao.dataset.camadas = "vivo";
  delete secao.dataset.filme;
  canvas.width = L;
  canvas.height = A;
  const c2d = canvas.getContext("2d", { alpha: false });
  const fundoDaSecao = () => {
    const c = getComputedStyle(secao).backgroundColor;
    return c && !/rgba\([^)]*,\s*0\)|transparent/.test(c) ? c : "#01010D";
  };
  let base = fundoDaSecao();
  c2d.fillStyle = base;
  c2d.fillRect(0, 0, L, A);
  const blobs = new Array(N).fill(null);
  const bmps = new Array(N).fill(null);
  const decod = /* @__PURE__ */ new Set();
  const R = estreito ? 6 : 8, GRADE = 16, FOLGA_JANELA = 4, DECOD_MAX = 2;
  const temBitmap = "createImageBitmap" in window;
  let vivo = true, acordado = false, baixando = false, pedidos = 0, alvo = 0, sujo = true, gerir = true, pintou = false;
  const fila = [];
  const naFila = /* @__PURE__ */ new Set();
  const poe = (i) => {
    if (i >= 0 && i < N && !naFila.has(i)) {
      naFila.add(i);
      fila.push(i);
    }
  };
  poe(0);
  poe(N - 1);
  for (const passo of [8, 4, 2, 1]) for (let i = 0; i < N; i += passo) poe(i);
  async function baixa(i) {
    try {
      const r = await fetch(`${PASTA}${conjunto}/${nome(i)}`);
      if (!r.ok) throw new Error(String(r.status));
      const blob = await r.blob();
      if (!vivo) return;
      blobs[i] = blob;
      gerir = true;
    } catch (e) {
    }
  }
  function bomba() {
    while (vivo && pedidos < 6 && fila.length) {
      const i = fila.shift();
      pedidos++;
      baixa(i).finally(() => {
        pedidos--;
        bomba();
      });
    }
  }
  const fecha = (i) => {
    const b = bmps[i];
    bmps[i] = null;
    if (!b) return;
    if (b.close) b.close();
    else if (b.__url) URL.revokeObjectURL(b.__url);
  };
  async function decodifica(i) {
    decod.add(i);
    try {
      let img;
      if (temBitmap) img = await createImageBitmap(blobs[i]);
      else {
        img = new Image();
        img.__url = URL.createObjectURL(blobs[i]);
        img.src = img.__url;
        await img.decode();
      }
      if (!vivo || !acordado || bmps[i]) {
        if (img.close) img.close();
        else if (img.__url) URL.revokeObjectURL(img.__url);
      } else {
        bmps[i] = img;
        sujo = true;
      }
    } catch (e) {
    } finally {
      decod.delete(i);
      gerir = true;
    }
  }
  const fica = (i, c, r) => Math.abs(i - c) <= r || i % GRADE === 0 || i === N - 1;
  let centroAntes = -1, sentido = 1;
  function gere() {
    if (!acordado) return;
    const c = Math.round(Math.min(N - 1, Math.max(0, alvo)));
    if (c !== centroAntes) {
      if (centroAntes >= 0) sentido = c > centroAntes ? 1 : -1;
      centroAntes = c;
      gerir = true;
    }
    if (!gerir) return;
    gerir = false;
    for (let i = 0; i < N; i++) if (bmps[i] && !fica(i, c, R + FOLGA_JANELA)) fecha(i);
    if (decod.size >= DECOD_MAX) return;
    const pede = (i) => {
      if (decod.size >= DECOD_MAX) return true;
      if (i >= 0 && i < N && blobs[i] && !bmps[i] && !decod.has(i)) decodifica(i);
      return false;
    };
    for (let d = 0; d <= R; d++) {
      if (pede(c + d * sentido) || d && pede(c - d * sentido)) return;
    }
    for (let i = 0; i < N; i += GRADE) if (pede(i)) return;
    pede(N - 1);
  }
  function acorda() {
    if (!vivo) return;
    acordado = true;
    gerir = true;
    sujo = true;
    if (!baixando) {
      baixando = true;
      if (poster && poster.loading === "lazy") poster.loading = "eager";
      bomba();
    }
  }
  function dorme() {
    acordado = false;
    for (let i = 0; i < N; i++) fecha(i);
  }
  const perto = (i, passo) => {
    for (let k = i; k >= 0 && k < N; k += passo) if (bmps[k]) return k;
    return -1;
  };
  let visto = 0, alvoAntes = -1, mexeu = 0;
  function desenha() {
    if (!vivo || !acordado) return;
    const agora = performance.now();
    if (alvo !== alvoAntes) {
      alvoAntes = alvo;
      mexeu = agora;
      visto = alvo;
      sujo = true;
    } else if (agora - mexeu > 140) {
      const inteiro = Math.round(alvo), d = inteiro - visto;
      if (Math.abs(d) > 4e-3) {
        visto += d * 0.22;
        sujo = true;
      } else if (visto !== inteiro) {
        visto = inteiro;
        sujo = true;
      }
    }
    if (!sujo) return;
    const f = Math.min(N - 1, Math.max(0, visto));
    const i0 = Math.floor(f);
    let a = perto(i0, -1), b = perto(Math.min(N - 1, i0 + 1), 1);
    if (a < 0 && b < 0) return;
    if (a < 0) a = b;
    if (b < 0) b = a;
    if (b - a > 2) {
      if (f - a <= b - f) b = a;
      else a = b;
    }
    const t = b === a ? 0 : Math.min(1, Math.max(0, (f - a) / (b - a)));
    c2d.globalCompositeOperation = "source-over";
    c2d.globalAlpha = 1;
    c2d.fillStyle = base;
    c2d.fillRect(0, 0, L, A);
    c2d.globalCompositeOperation = "lighter";
    if (t < 4e-3) c2d.drawImage(bmps[a], 0, 0, L, A);
    else if (t > 0.996) c2d.drawImage(bmps[b], 0, 0, L, A);
    else {
      c2d.globalAlpha = 1 - t;
      c2d.drawImage(bmps[a], 0, 0, L, A);
      c2d.globalAlpha = t;
      c2d.drawImage(bmps[b], 0, 0, L, A);
    }
    c2d.globalCompositeOperation = "source-over";
    c2d.globalAlpha = 1;
    sujo = false;
    if (!pintou) {
      pintou = true;
      secao.dataset.filme = "pronto";
    }
  }
  const inicio = $(".camadas-bloco--inicio", secao), fim = $(".camadas-bloco--fim", secao);
  const titInicio = inicio && $(".titulo", inicio), titFim = fim && $(".titulo", fim);
  const itens = $$(".camadas-etiquetas .camadas-item", secao);
  const marcas = $$(".camadas-marcas > li > span", secao);
  const apoio = fim ? $$(".camadas-apoio, .camadas-nota", fim) : [];
  const estado = { q: 0 };
  const porItem = itens.slice().reverse().map((it) => [...it.children]).flat();
  if (estreito) {
    const s = titInicio && sobeLinhas(titInicio, { gatilho: titInicio, inicio: "top 94%" });
    if (s?.desfaz) desfazeres.push(s.desfaz);
    const c = chega(porItem, { gatilho: titInicio || secao, inicio: "top 94%", atraso: 0.55, y: 16, stagger: 0.035 });
    if (c) desfazeres.push(() => {
      c.scrollTrigger?.kill();
      c.kill();
    });
  } else {
    const s = titInicio && sobeLinhas(titInicio, { gatilho: secao, inicio: "top 62%" });
    if (s?.desfaz) desfazeres.push(s.desfaz);
    const c = chega(porItem, { gatilho: secao, inicio: "top 46%", y: 18, stagger: 0.03 });
    if (c) desfazeres.push(() => {
      c.scrollTrigger?.kill();
      c.kill();
    });
  }
  const tlFim = gsap.timeline({ paused: true });
  if (titFim) {
    const s = sobeLinhas(titFim, { timeline: tlFim, posicao: 0, duracao: 1 });
    if (s?.desfaz) desfazeres.push(s.desfaz);
  }
  if (apoio.length) tlFim.fromTo(apoio, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out", immediateRender: true }, 0.35);
  const tlMarcas = gsap.timeline({ paused: true });
  if (marcas.length) tlMarcas.fromTo(marcas, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.09, ease: "back.out(2)", immediateRender: true }, 0);
  const FILME0 = 0.2, FILME1 = 8.6;
  const T_FIM = estreito ? 4.5 : 5.5, T_MARCAS = 8.2;
  const { tl, st } = prende(secao, {
    telas: estreito ? 2 : 2.2,
    folga: 0.35,
    palco,
    scrub: 0.5,
    monta: (tl2) => {
      tl2.fromTo(estado, { q: 0 }, { q: N - 1, duration: FILME1 - FILME0, ease: "none", onUpdate: () => {
        alvo = estado.q;
      } }, FILME0);
      gsap.set(miolo, { x: 0, y: 0 });
      tl2.fromTo(miolo, { scale: estreito ? 1 : 0.96 }, { scale: estreito ? 1.14 : 1.03, duration: FILME1 - FILME0, ease: "none" }, FILME0);
      if (!estreito) {
        const centro = () => -(palco.clientWidth * 0.05);
        tl2.fromTo(miolo, { x: 0 }, { x: centro, duration: 1.2, ease: "power1.inOut", immediateRender: false }, 3.2);
        tl2.fromTo(miolo, { x: centro }, { x: 0, duration: 1, ease: "power1.inOut", immediateRender: false }, 4.8);
      }
      if (itens.length) tl2.fromTo(itens.slice().reverse(), { autoAlpha: 1, x: 0 }, { autoAlpha: 0, x: 14, duration: 0.6, stagger: 0.12, ease: "power1.in", immediateRender: false }, estreito ? 2.8 : 0.6);
      if (inicio) tl2.fromTo(inicio, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -28, duration: 0.9, ease: "power1.in", immediateRender: false }, 3.2);
      if (fim) tl2.fromTo(fim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: "none" }, T_FIM - 0.1);
      tl2.to({}, { duration: 0.01 }, 9.3);
    }
  });
  if (st) desfazeres.push(() => {
    st.kill(true);
    tl.kill();
  });
  let fimLigado = false, marcasLigadas = false;
  function fases() {
    const t = tl.time();
    const queFim = t >= T_FIM, queMarcas = t >= T_MARCAS;
    if (queFim !== fimLigado) {
      fimLigado = queFim;
      if (queFim) tlFim.timeScale(1).play();
      else tlFim.timeScale(1.8).reverse();
    }
    if (queMarcas !== marcasLigadas) {
      marcasLigadas = queMarcas;
      if (queMarcas) tlMarcas.timeScale(1).play();
      else tlMarcas.timeScale(1.8).reverse();
    }
  }
  const tique = () => {
    if (!vivo) return;
    fases();
    gere();
    desenha();
  };
  gsap.ticker.add(tique);
  const vigia = ScrollTrigger.create({
    trigger: secao,
    start: () => `top bottom+=${Math.round(innerHeight * 2)}`,
    end: () => `bottom top-=${Math.round(innerHeight)}`,
    invalidateOnRefresh: true,
    onToggle: (s) => {
      if (s.isActive) acorda();
      else dorme();
    }
  });
  if (vigia.isActive) acorda();
  secao.__filme = () => ({ baixados: blobs.filter(Boolean).length, decodificados: bmps.filter(Boolean).length, acordado, conjunto, N });
  const aoRefresh = () => {
    if (!vivo) return;
    base = fundoDaSecao();
    alvo = estado.q;
    alvoAntes = -1;
    sujo = true;
    gerir = true;
  };
  ScrollTrigger.addEventListener("refresh", aoRefresh);
  return () => {
    vivo = false;
    gsap.ticker.remove(tique);
    ScrollTrigger.removeEventListener("refresh", aoRefresh);
    vigia.kill();
    desfazeres.splice(0).forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
    tlFim.kill();
    tlMarcas.kill();
    for (let i = 0; i < N; i++) fecha(i);
    blobs.fill(null);
    gsap.set([miolo, ...itens, ...marcas, ...apoio, ...porItem, inicio, fim].filter(Boolean), { clearProps: "opacity,visibility,transform" });
    delete secao.dataset.camadas;
    delete secao.dataset.filme;
    delete secao.__filme;
  };
}
export {
  inicia
};
