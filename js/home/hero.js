import { gsap, ScrollTrigger, $, $$, reduz, fino, celular, prende, faixa, profundidade } from "../motion.js";
let montagens = 0;
const CENAS = ["stud", "palco", "spryte", "sono", "interlude"];
const PAPEL = { stud: true, sono: true };
const CHIP = { stud: [0, 2, 5], palco: [0, 2, 5], spryte: [0, 1, 2], sono: [0, 2, 3], interlude: [0, 3, 4] };
const ESPERA = 1.5;
const CLARO = { stud: true, spryte: true, interlude: true };
const ESPERA_PINO = 5;
const NO_PINO = 0.4;
const SAINDO = 0.2;
const OBJETOS = {
  palco: `<img class="obj-capa obj-capa--a" src="midia/palco/capa-estagio-probatorio.webp" width="720" height="1280" alt="" decoding="async">
    <img class="obj-capa obj-capa--c" src="midia/palco/capa-lei-de-drogas.webp" width="720" height="1280" alt="" decoding="async">
    <img class="obj-capa obj-capa--b" src="midia/palco/capa-prf-3-motivos.webp" width="720" height="1280" alt="" decoding="async">`,
  spryte: '<img class="obj-spryte" src="midia-hero/spryte-trial-recorte.webp" width="974" height="1000" alt="" decoding="async">',
  sono: `<span class="obj-sol-caixa"><span class="obj-sol"></span></span>
    <span class="obj-vidro"><b>Construtor de fluxos</b><span>Conteúdo</span><span>Escolha</span><span>Ação</span><span>Processamento</span></span>`,
  interlude: `<span class="obj-fone"><img src="midia/interlude/conceito-resultado.webp" width="741" height="1600" alt="" decoding="async"></span>
    <span class="obj-selo">Conceito gerado com IA</span>`
};
function inicia(secao, app) {
  montagens += 1;
  const primeira = montagens === 1 && !document.documentElement.classList.contains("cedo");
  const desfaz = [];
  const palco = $(".hero-palco", secao);
  const objeto = $("[data-hero-objeto]", secao);
  const tela = $("[data-tela]", secao);
  const quadro = $("[data-tela-quadro]", tela);
  const rotulo = $("[data-tela-rotulo]", tela);
  const nome = $("[data-tela-nome]", tela);
  const atras = $(".tela-camada--atras", tela);
  const frente = $(".tela-camada--frente", tela);
  const chip = $("[data-tela-chip]", tela);
  const texto = $(".hero-texto", secao);
  const passo = $("[data-hero-passo]", secao);
  const role = $(".hero-role", secao);
  const noite = $(".hero-noite", secao);
  const h1 = $("[data-hero-titulo]", secao);
  const menuAlt = () => document.getElementById("menu")?.offsetHeight || 68;
  let pinoMontado = false;
  const alturaNaMontagem = tela.offsetHeight;
  document.fonts?.ready.then(() => {
    if (pinoMontado && tela.offsetHeight !== alturaNaMontagem) ScrollTrigger.refresh();
  });
  if (primeira) {
    const marca = () => {
      secao.dataset.entrou = "";
    };
    if (reduz) marca();
    else app.fimDaAbertura.then(() => app.agora(() => gsap.delayedCall(2.2, marca)));
  } else {
    secao.dataset.entrou = "";
    if (!reduz) {
      gsap.from($$("[data-hero-titulo] .hp-i", secao), { yPercent: 150, rotate: 5, transformOrigin: "0% 100%", duration: 1.15, ease: "reveal", stagger: 0.07, delay: 0.3 });
      gsap.from($$("[data-hero-apoio] .hp-i", secao), { yPercent: 150, rotate: 5, transformOrigin: "0% 100%", duration: 1.15, ease: "reveal", stagger: 0.028, delay: 0.62 });
    }
  }
  const original = {
    projeto: tela.dataset.projeto,
    cor: tela.dataset.cor,
    tipo: tela.dataset.tipo,
    forma: tela.dataset.forma,
    papel: tela.dataset.papel,
    rotulo: rotulo.innerHTML,
    nome: nome.textContent,
    href: quadro.getAttribute("href"),
    voce: quadro.dataset.voce,
    aria: quadro.getAttribute("aria-label"),
    chip: chip.innerHTML
  };
  const objs = /* @__PURE__ */ new Map([["stud", $('.tela-obj[data-obj="stud"]', tela)]]);
  const cenas = CENAS.filter((id) => id === "stud" || app.temas.get(id));
  for (const id of cenas) {
    if (objs.has(id) || !OBJETOS[id]) continue;
    const o = document.createElement("div");
    o.className = "tela-obj";
    o.dataset.obj = id;
    o.setAttribute("aria-hidden", "true");
    o.innerHTML = OBJETOS[id];
    frente.before(o);
    objs.set(id, o);
  }
  desfaz.push(() => {
    for (const [id, o] of objs) {
      if (id !== "stud") o.remove();
      else {
        o.classList.add("ativo");
        gsap.set(o, { clearProps: "all" });
      }
    }
    Object.assign(tela.dataset, { projeto: original.projeto, cor: original.cor, tipo: original.tipo, forma: original.forma });
    if (original.papel) tela.dataset.papel = original.papel;
    rotulo.innerHTML = original.rotulo;
    nome.textContent = original.nome;
    nome.removeAttribute("aria-label");
    nome.style.minHeight = "";
    quadro.setAttribute("href", original.href);
    quadro.dataset.voce = original.voce;
    quadro.setAttribute("aria-label", original.aria);
    chip.innerHTML = original.chip;
    $$(".tela-inunda", quadro).forEach((d) => d.remove());
    gsap.set([rotulo, chip, atras, nome], { clearProps: "opacity,transform,visibility" });
  });
  const dados = (id) => app.temas.get(id);
  const nomeDe = (id) => {
    const d = dados(id);
    return d?.nomeCurto && id !== "palco" ? d.nomeCurto : d?.nome || id;
  };
  const px = (v) => parseFloat(v) || 0;
  function chipHtml(id) {
    const d = dados(id);
    const s = d?.sistema || {};
    const cores = (CHIP[id] || [0, 1, 2]).map((i2) => s.cores?.[i2]).filter(Boolean).map((c) => `<li><i style="--amostra:${c.hex}"></i><b>${c.nome}</b><code>${c.hex}</code></li>`).join("");
    const familia = (s.tipo?.familia || "").split(" e ")[0];
    const peso = (app.token(id, "--t-peso-titulo") || "").trim();
    const raio = px(app.token(id, "--f-raio-g"));
    return `<span class="tela-chip-cab">Sistema · <b data-chip-nome>${nomeDe(id)}</b></span>
      <ul class="tela-chip-cores" data-chip-cores>${cores}</ul>
      <span class="tela-chip-pe" data-chip-pe><b>${familia} ${peso}</b><span>raio ${raio}</span></span>`;
  }
  const C = app.cursores;
  const PONTO_COR = { x: 0.22, y: 0.5 };
  const local = (x, y) => {
    const r = quadro.getBoundingClientRect();
    const k = quadro.offsetWidth / (r.width || 1);
    return { x: (x - r.left) * k, y: (y - r.top) * k };
  };
  function inunda(id) {
    const w = quadro.offsetWidth, h = quadro.offsetHeight;
    const p = C.cor.visivel ? local(C.cor.x, C.cor.y) : { x: w * PONTO_COR.x, y: h * PONTO_COR.y };
    const R = Math.max(Math.hypot(p.x, p.y), Math.hypot(w - p.x, p.y), Math.hypot(p.x, h - p.y), Math.hypot(w - p.x, h - p.y)) + 2;
    const d = document.createElement("i");
    d.className = "tela-inunda";
    d.dataset.cor = id;
    if (PAPEL[id]) d.dataset.papel = "palco";
    Object.assign(d.style, { width: `${R * 2}px`, height: `${R * 2}px`, left: `${p.x - R}px`, top: `${p.y - R}px` });
    quadro.append(d);
    return gsap.fromTo(d, { scale: 0 }, { scale: 1, duration: 0.78, ease: "cortina" });
  }
  function aplica(id) {
    const d = dados(id);
    tela.dataset.projeto = id;
    tela.dataset.cor = id;
    if (PAPEL[id]) tela.dataset.papel = "palco";
    else delete tela.dataset.papel;
    for (const o of objs.values()) {
      o.classList.remove("ativo");
      gsap.set(o, { opacity: 0 });
    }
    const sep = document.createElement("span");
    sep.className = "sep";
    sep.textContent = " · ";
    const ano = document.createElement("span");
    ano.className = "nq";
    ano.textContent = d?.ano || "";
    rotulo.replaceChildren(d?.papel || "", sep, ano);
    gsap.set(nome, { opacity: 0 });
    quadro.setAttribute("href", `#/${id}`);
    quadro.dataset.voce = `Abrir ${nomeDe(id)}`;
    quadro.setAttribute("aria-label", `Abrir o projeto ${d?.nome || id}`);
    $$(".tela-inunda", quadro).forEach((x) => x.remove());
    gsap.fromTo(rotulo, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, ease: "reveal", delay: 0.05 });
    gsap.to(atras, { autoAlpha: id === "stud" ? 1 : 0, duration: 0.4, ease: "power1.out" });
    gsap.timeline().to(chip, { opacity: 0, y: -6, duration: 0.16, ease: "power1.in" }).add(() => {
      chip.innerHTML = chipHtml(id);
    }).fromTo(chip, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "reveal" });
  }
  function formaPuxa(id) {
    const tl2 = gsap.timeline();
    const r = px(app.token(id, "--f-raio-g"));
    tl2.add(C.forma.ir(quadro, { onde: "canto-dir", ferramenta: "raio" }));
    tl2.add(() => {
      tela.dataset.forma = id;
    });
    tl2.add(C.forma.ir(quadro, { onde: { fx: 1, fy: 0, ox: -Math.max(6, r * 0.6), oy: Math.max(6, r * 0.6) }, dur: 0.5, ferramenta: "raio", fica: false }));
    return tl2;
  }
  function conteudoSolta(id) {
    const o = objs.get(id);
    const tl2 = gsap.timeline();
    if (!o) return tl2;
    const pega = o.querySelector(".obj-capa--b, .obj-fone, .obj-vidro, img") || o;
    tl2.add(C.conteudo.ir(pega, { onde: "cima", ferramenta: "agarra", fica: false }));
    tl2.add(() => o.classList.add("ativo"), "<0.2");
    tl2.fromTo(o, { y: -46, rotate: -2.5, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 0.9, ease: "passa", immediateRender: false }, "<");
    tl2.add(() => C.conteudo.ferramenta("mao"), "-=0.4");
    return tl2;
  }
  let pinoP = 0;
  const noPino = () => pinoP > NO_PINO;
  const evitaEscuro = () => pinoP > SAINDO;
  const PARADA = () => celular() ? noPino() ? { cor: "sai", tipo: "sai" } : { cor: [{ fx: 0.9, fy: 0, oy: -14 }, "esq"], tipo: [{ fx: 0.06, fy: 0, oy: -acimaNoCelular() }, null] } : noPino() ? { cor: [{ fx: 0.66, fy: 0, oy: -34 }, null], tipo: [{ fx: 0.3, fy: 0, oy: -34 }, null], forma: "sai", conteudo: "sai" } : { cor: corAoLado(), tipo: [{ fx: 0.34, fy: 0, oy: -40 }, null], forma: "sai", conteudo: "sai" };
  const acimaNoCelular = () => Math.min(38, Math.max(14, quadro.getBoundingClientRect().top - menuAlt() + 10));
  const corAoLado = () => quadro.getBoundingClientRect().left - (passo?.getBoundingClientRect().right || 0) > 150 ? [{ fx: 0, fy: 0.62, ox: -30 }, "esq"] : [{ fx: 0, fy: 0.6, ox: 10 }, null];
  function estaciona(dur, menos = null) {
    const p = PARADA();
    const tl2 = gsap.timeline();
    for (const id of ["cor", "tipo", "forma", "conteudo"]) {
      const a = C[id];
      if (!p[id] || !a.visivel || id === menos) continue;
      if (p[id] === "sai") {
        tl2.add(() => a.etiqueta(null), 0);
        tl2.add(a.sai({ dur: 0.5 }), id === "cor" || id === "tipo" ? 0 : 0.12);
        continue;
      }
      const [onde, lado] = p[id];
      tl2.add(() => a.etiqueta(lado), 0);
      tl2.add(a.ir(quadro, { onde, ferramenta: "seta", dur }), id === "cor" ? 0 : 0.06);
    }
    return tl2;
  }
  function trocaPara(id) {
    const tl2 = gsap.timeline();
    tl2.add(() => {
      C.cor.etiqueta(null);
      C.cor.mostra();
    });
    tl2.add(C.cor.ir(quadro, { onde: PONTO_COR, ferramenta: "balde" }));
    tl2.add(C.cor.clica());
    tl2.add(() => inunda(id), "-=0.16");
    tl2.add(() => aplica(id), "+=0.74");
    tl2.add(() => {
      tela.dataset.tipo = id;
      C.tipo.etiqueta(null);
      C.tipo.mostra();
    });
    const dg = C.tipo.digita(nome, nomeDe(id), { porLetra: 0.055, max: 0.75 });
    const ida = dg.getChildren(false)[0];
    dg.add(() => gsap.set(nome, { opacity: 1 }), ida ? ida.endTime() : 0);
    tl2.add(dg, "<");
    tl2.add(formaPuxa(id), "<0.12");
    tl2.add(conteudoSolta(id), "<0.18");
    tl2.add(() => {
      if (vivo) estaciona(0.7);
    }, "+=0.1");
    tl2.to({}, { duration: 0.8 });
    return tl2;
  }
  let vivo = false, pronto = false, visivel = true, mexeu = -1e9, i = 0, tl = null, prox = null, chegada = null;
  const pode = () => vivo && visivel && performance.now() - mexeu > 1400 && !document.hidden && !window.__portfolio?.emCurso && !app.menu?.aberto;
  function ciclo() {
    prox = null;
    if (!vivo) return;
    if (!pode()) {
      prox = gsap.delayedCall(0.6, ciclo);
      return;
    }
    const pressa = evitaEscuro() && !CLARO[cenas[i]];
    i = (i + 1) % cenas.length;
    if (evitaEscuro()) for (let k = 0; k < cenas.length && !CLARO[cenas[i]]; k++) i = (i + 1) % cenas.length;
    tl = trocaPara(cenas[i]);
    if (pressa) tl.timeScale(1.8);
    tl.eventCallback("onComplete", () => {
      tl = null;
      if (vivo) prox = gsap.delayedCall(espera(), ciclo);
    });
  }
  const espera = () => noPino() ? CLARO[cenas[i]] ? ESPERA_PINO : 0.3 : evitaEscuro() && !CLARO[cenas[i]] ? 0.3 : ESPERA;
  function mudouPino() {
    if (!vivo) return;
    rotulaAgentes(!noPino());
    if (tl) {
      if (noPino() && !CLARO[cenas[i]]) tl.timeScale(2.2);
      return;
    }
    prox?.kill();
    prox = gsap.delayedCall(noPino() && !CLARO[cenas[i]] ? 0.25 : espera(), ciclo);
    if (celular()) {
      if (noPino()) {
        C.cor.sai({ dur: 0.5 });
        C.tipo.sai({ dur: 0.5 });
      } else {
        C.cor.mostra();
        C.tipo.mostra();
        estaciona(0.6);
      }
    } else estaciona(0.6);
  }
  const NOMES = { cor: "Cor", tipo: "Tipo" };
  const rotulaAgentes = (sim) => {
    for (const id of Object.keys(NOMES)) {
      const n = C[id]?.el?.querySelector(".agente-nome");
      if (n) n.textContent = sim ? `Agente · ${NOMES[id]}` : NOMES[id];
    }
  };
  desfaz.push(() => rotulaAgentes(false));
  function liga() {
    if (vivo || !pronto || reduz) return;
    vivo = true;
    rotulaAgentes(!noPino());
    const r = quadro.getBoundingClientRect();
    C.cor.estaciona({ x: -60, y: r.bottom });
    C.tipo.estaciona({ x: r.left + r.width * 0.3, y: -60 });
    C.forma.estaciona({ x: innerWidth + 80, y: r.top });
    C.conteudo.estaciona({ x: innerWidth + 80, y: r.bottom });
    if (pode()) {
      chegada = estaciona(0.8, "cor");
      chegada.eventCallback("onComplete", () => {
        chegada = null;
      });
      ciclo();
    } else {
      tl = estaciona(1.1);
      tl.eventCallback("onComplete", () => {
        tl = null;
        if (vivo) prox = gsap.delayedCall(0.3, ciclo);
      });
    }
  }
  function desliga() {
    if (!vivo) return;
    vivo = false;
    prox?.kill();
    prox = null;
    if (chegada) {
      const t = chegada;
      chegada = null;
      t.progress(1);
    }
    if (tl) {
      const t = tl;
      tl = null;
      t.progress(1);
    }
    gsap.set(nome, { opacity: 1 });
    rotulaAgentes(false);
    C.saem();
  }
  if (!reduz) {
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (visivel) liga();
      else desliga();
    }, { threshold: 0.3 });
    io.observe(tela);
    desfaz.push(() => io.disconnect());
    const mexe = (e) => {
      if (e.pointerType === "mouse" && (e.movementX || e.movementY)) mexeu = performance.now();
    };
    quadro.addEventListener("pointermove", mexe);
    desfaz.push(() => quadro.removeEventListener("pointermove", mexe));
    const comeca = () => {
      pronto = true;
      if (visivel) liga();
    };
    if (primeira) app.fimDaAbertura.then(() => app.quandoAssentar(() => {
      prox = gsap.delayedCall(0.6, comeca);
    }));
    else Promise.resolve().then(() => app.quandoAssentar(() => {
      prox = gsap.delayedCall(0.45, comeca);
    }));
    desfaz.push(() => {
      vivo = false;
      pronto = false;
      prox?.kill();
      tl?.kill();
      chegada?.kill();
    });
  }
  if (fino && !reduz) {
    const liga3d = () => {
      const h12 = $("[data-hero-titulo]", secao);
      desfaz.push(profundidade(palco, [
        { el: tela, x: 16, y: 10, atraso: 0.2 },
        ...[...objs.values()].map((el) => ({ el, x: 10, y: 7, atraso: 0.1 })),
        { el: frente, x: 14, y: 9, atraso: 0.09 },
        { el: atras, x: -9, y: -6, atraso: 0.26 },
        { el: texto, x: 10, y: 7, atraso: 0.15 },
        { el: h12, x: 6, y: 4, atraso: 0.11 },
        { el: passo, x: 22, y: 14, atraso: 0.09 }
      ]));
    };
    if (primeira) app.fimDaAbertura.then(() => app.agora(() => gsap.delayedCall(1.7, liga3d)));
    else Promise.resolve().then(() => app.quandoAssentar(liga3d));
  }
  const pino = document.querySelector('[data-secao="pino"]');
  const faixas = pino && $(".pino-faixas", pino);
  const rot = pino && $(".pino-rotulo", pino);
  if (!reduz && pino && faixas && rot) {
    const pinoPalco = faixas.parentElement, cartao = $("[data-pino-cartao]", pino);
    palco.insertBefore(rot, objeto);
    palco.insertBefore(faixas, objeto);
    pino.hidden = true;
    pino.dataset.fundido = "";
    desfaz.push(() => {
      pinoPalco.insertBefore(faixas, cartao);
      pinoPalco.insertBefore(rot, faixas);
      pino.hidden = false;
      delete pino.dataset.fundido;
      gsap.set([...$$(".faixa", faixas), rot], { clearProps: "opacity,transform" });
    });
    for (const f of $$("[data-faixa]", faixas)) desfaz.push(faixa(f, { sentido: +f.dataset.sentido || 1, velocidade: 58 }));
    ScrollTrigger.refresh();
    const centro = () => objeto.offsetTop + tela.offsetTop + tela.offsetHeight / 2;
    const sobra = () => Math.max(0, palco.offsetHeight - innerHeight);
    const altFaixas = () => [...faixas.children].reduce((a, f) => a + f.offsetHeight, 0);
    const TOPO_FAIXAS = 6, PE_FAIXAS = 12;
    const escala = () => Math.min(
      1,
      innerWidth * (celular() ? 0.64 : 0.31) / (tela.offsetWidth || 1),
      celular() ? Math.max(0.3, (innerHeight - menuAlt() - TOPO_FAIXAS - PE_FAIXAS - altFaixas() - 40) / (tela.offsetHeight || 1)) : 1
    );
    const meio = () => {
      const c = innerHeight * 0.52;
      if (!celular()) return c;
      return Math.max(c, menuAlt() + TOPO_FAIXAS + faixas.firstElementChild.offsetHeight + (tela.offsetHeight * escala() + 40) / 2);
    };
    const posFaixas = () => {
      palco.style.setProperty("--sobra", `${sobra()}px`);
      const vao = Math.round(tela.offsetHeight * escala() + 40);
      const f1 = faixas.firstElementChild.offsetHeight;
      const topoFinal = celular() ? meio() - vao / 2 - f1 : meio() - tela.offsetHeight * escala() / 2;
      rot.style.visibility = rot.offsetTop - sobra() + rot.offsetHeight + 8 > topoFinal ? "hidden" : "";
      if (!celular()) {
        Object.assign(faixas.style, { top: "", rowGap: "", transform: "" });
        return;
      }
      Object.assign(faixas.style, { rowGap: `${vao}px`, transform: "none", top: `${Math.round(sobra() + meio() - f1 - vao / 2)}px` });
    };
    posFaixas();
    ScrollTrigger.addEventListener("refreshInit", posFaixas);
    desfaz.push(() => {
      ScrollTrigger.removeEventListener("refreshInit", posFaixas);
      Object.assign(faixas.style, { top: "", rowGap: "", transform: "" });
      palco.style.removeProperty("--sobra");
      rot.style.visibility = "";
    });
    let pinado = false, dentro = false;
    desfaz.push(() => {
      delete secao.dataset.pinado;
      gsap.set(objeto, { clearProps: "zIndex" });
    });
    const origem = () => `50% ${tela.offsetTop + tela.offsetHeight / 2}px`;
    const campo = secao.dataset.campo || "";
    let noiteLigada = false;
    const poeNoite = (sim) => {
      if (sim === noiteLigada) return;
      noiteLigada = sim;
      if (sim) delete secao.dataset.campo;
      else if (campo) secao.dataset.campo = campo;
      app.fundo?.atualizaCores?.();
      app.menu?.atualizaTom?.();
    };
    desfaz.push(() => {
      if (campo) secao.dataset.campo = campo;
      app.fundo?.atualizaCores?.();
    });
    const relogio = /* @__PURE__ */ new Map();
    if (primeira) {
      const agora = document.timeline?.currentTime ?? performance.now();
      for (const a of secao.getAnimations({ subtree: true })) {
        if (!a.animationName || !a.effect?.target) continue;
        const ini = a.startTime ?? (a.currentTime != null ? agora - a.currentTime : null);
        if (ini == null) continue;
        if (!relogio.has(a.effect.target)) relogio.set(a.effect.target, /* @__PURE__ */ new Map());
        relogio.get(a.effect.target).set(a.animationName, ini);
      }
    }
    const devolveRelogio = () => {
      if (!relogio.size || secao.dataset.entrou !== void 0) return;
      for (const a of secao.getAnimations({ subtree: true })) {
        const ini = relogio.get(a.effect?.target)?.get(a.animationName);
        if (ini != null && a.startTime !== ini) a.startTime = ini;
      }
    };
    prende(secao, {
      telas: 1.6,
      folga: 0.6,
      scrub: 0.7,
      inicio: () => sobra() > 1 ? "bottom bottom" : "top top",
      aoAtualizar: (p) => {
        pinoP = p;
        poeNoite(p > 0.17);
        if (p > 0.22 !== pinado) {
          pinado = p > 0.22;
          if (pinado) secao.dataset.pinado = "";
          else delete secao.dataset.pinado;
        }
        if (noPino() !== dentro) {
          dentro = noPino();
          mudouPino();
        }
      },
      monta: (t) => {
        t.fromTo([texto, passo, role], { opacity: 1, x: 0, y: 0 }, { opacity: 0, x: 0, y: -36, duration: 0.22, ease: "power1.in" }, 0);
        t.fromTo(noite, { opacity: 0 }, { opacity: 1, duration: 0.42, ease: "none" }, 0.05);
        t.fromTo(objeto, { y: 0, scale: 1, transformOrigin: origem }, { y: () => sobra() + meio() - centro(), scale: escala, transformOrigin: origem, duration: 1, ease: "power1.inOut" }, 0);
        t.set(objeto, { zIndex: 4 }, 0.1);
        const kObj = (k, el) => el?.dataset.obj === "spryte" ? celular() ? 0.74 : 0.8 : celular() ? 0.8 : 0.88;
        const ALEM = { stud: 7, palco: 9, spryte: 29, sono: 6, interlude: 5 };
        const sobe = (el) => ALEM[el.dataset.obj] || 0;
        t.fromTo([...objs.values()], { yPercent: 0, xPercent: 0, scale: 1 }, { yPercent: (k, el) => 3 - sobe(el), scale: kObj, xPercent: (k, el) => el.dataset.obj === "spryte" ? -9 : 0, transformOrigin: "50% 100%", duration: 0.6, ease: "power1.inOut" }, 0.12);
        const selo = objs.get("interlude")?.querySelector(".obj-selo");
        if (selo) t.fromTo(selo, { scale: 1 }, { scale: () => 1 / (escala() * kObj()), transformOrigin: "100% 100%", duration: 1, ease: "power1.inOut" }, 0);
        t.fromTo(frente, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none" }, 0);
        t.fromTo($$(".faixa", faixas), { opacity: 0, y: (k) => k ? 70 : -70 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out", stagger: 0.04 }, 0.26);
        t.fromTo(rot, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.24, ease: "power1.out" }, 0.62);
      }
    });
    pinoMontado = true;
    devolveRelogio();
    requestAnimationFrame(devolveRelogio);
    ScrollTrigger.addEventListener("refresh", devolveRelogio);
    desfaz.push(() => ScrollTrigger.removeEventListener("refresh", devolveRelogio));
  }
  return () => desfaz.reverse().forEach((f) => {
    try {
      f?.();
    } catch (e) {
      console.warn("[hero] desfazer", e);
    }
  });
}
export {
  inicia
};
