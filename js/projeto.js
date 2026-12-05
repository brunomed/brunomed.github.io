import { gsap, ScrollTrigger, $, $$, sobeLinhas, acendeFrase, chega, odometro, segue, reduz, fino, EASE, limpa } from "./motion.js";
import * as monta from "./monta.js";
const dois = (n) => String(n).padStart(2, "0");
const SETA_DIAG = '<svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M4.5 11.5l7-7m0 0H5.5m6 0v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TITULO_HOME = typeof document !== "undefined" ? document.title : "";
const maiuscula = (s) => {
  s = String(s || "").trim();
  return s ? s.charAt(0).toLocaleUpperCase("pt-BR") + s.slice(1) : "";
};
const frase = (s) => {
  s = maiuscula(s);
  return !s || /[.!?…:]$/.test(s) ? s : `${s}.`;
};
const juntas = (h) => String(h).replace(/\S+(?:\u00a0\S+)+/g, (m) => `<span class="junto">${m}</span>`);
const naTela = (el) => !!el && ScrollTrigger.isInViewport(el, 0.08);
function linhas(pares) {
  const l = pares.filter(([, v]) => v && String(v).trim() && String(v).trim() !== "0");
  return l.length ? `<dl class="ficha-dl">${l.map(([r, v]) => `<div><dt>${r}</dt><dd>${monta.esc(maiuscula(v))}</dd></div>`).join("")}</dl>` : "";
}
const cabCol = (nome, obs) => `<span class="ficha-fio" aria-hidden="true"></span><div class="ficha-cab"><h3 class="ficha-rot">${nome}</h3>${monta.info(obs ? frase(obs) : "", `Mais sobre ${nome.toLowerCase()}`)}</div>`;
const valido = (v) => v && String(v).trim() && String(v).trim() !== "0";
function ficha3(d) {
  const s = d.sistema || {};
  const lista = (s.cores || []).slice(0, 6);
  const hex = (c) => String(c.hex).toUpperCase();
  const soAmostras = lista.length > 0 && (d.provas || []).some((p) => p?.tipo === "sistema");
  const cores = lista.map((c) => `<li><i><span class="ficha-tinta" style="background:${monta.esc(c.hex)}"></span></i>${soAmostras ? `<span class="so-leitor">${monta.esc(c.nome)}, ` : `<b>${monta.esc(c.nome)}</b><span class="so-leitor">`}${monta.esc(hex(c))}${c.papel ? `, ${monta.esc(c.papel)}` : ""}</span></li>`).join("");
  const infoCor = lista.map((c) => `${c.nome} ${hex(c)}${c.papel ? ` (${c.papel})` : ""}`).join("; ");
  const t = s.tipo || {};
  const f = s.forma || {};
  const forma = linhas([["Raio", f.raio]]);
  const infoForma = [["Borda", f.borda], ["Degrau", f.degrau], ["Sombra", f.sombra]].filter(([, v]) => valido(v)).map(([r, v]) => `${r}: ${v}.`);
  if (valido(f.obs)) infoForma.push(frase(f.obs));
  return `<div class="ficha ficha3">
    <div class="ficha-col" data-camada="cor">${cabCol("Cor", infoCor)}${cores ? `<ul class="ficha-cores${soAmostras ? " ficha-cores--amostras" : ""}">${cores}</ul>` : ""}</div>
    <div class="ficha-col" data-camada="tipo">${cabCol("Tipo", t.obs)}${t.familia ? `<p class="ficha-aa" aria-hidden="true">Aa</p><p class="ficha-tipo">${monta.esc(t.familia)}</p>${linhas([["Pesos", t.pesos]])}` : ""}</div>
    <div class="ficha-col" data-camada="forma">${cabCol("Forma", infoForma.join(" "))}${forma || infoForma.length ? `<div class="ficha-formas" aria-hidden="true"><i><span class="ficha-reto"></span></i><i><span class="ficha-reto"></span></i></div>${forma}` : ""}</div>
  </div>${s.gesto ? `<p class="ficha-gesto"><span class="p-rot">O gesto</span>${monta.esc(s.gesto)}</p>` : ""}`;
}
function objetoDoProximo(id) {
  if (typeof document === "undefined") return "";
  const o = document.querySelector(`.passo[data-projeto="${id}"] .passo-objeto`);
  if (!o) return "";
  const imgs = [...o.querySelectorAll("img")].slice(0, 3);
  if (!imgs.length) return "";
  const nota = o.querySelector(".objeto-nota")?.textContent.trim();
  const html = imgs.map((im, i) => {
    const w = +im.getAttribute("width") || 0, h = +im.getAttribute("height") || 0;
    const forma = h > w * 1.15 ? "alta" : "larga";
    return `<img class="p-proximo-img p-proximo-img--${forma}" style="--i:${i}" src="${monta.esc(im.getAttribute("src"))}" alt="" ${w ? `width="${w}" height="${h}"` : ""} loading="lazy" decoding="async">`;
  }).join("");
  return `<span class="p-proximo-objeto" data-n="${imgs.length}" aria-hidden="true">${html}${nota ? `<span class="p-proximo-nota">${monta.esc(nota)}</span>` : ""}</span>`;
}
function tituloEmDuas(t) {
  t = String(t || "").trim();
  let i = t.lastIndexOf(", ");
  if (i > 0) i += 1;
  else {
    const meio = t.length / 2;
    i = -1;
    for (let k = t.indexOf(" "); k > 0; k = t.indexOf(" ", k + 1)) if (i < 0 || Math.abs(k - meio) < Math.abs(i - meio)) i = k;
  }
  if (i <= 0) return `<span class="p-t1">${juntas(monta.esc(t))}</span>`;
  return `<span class="p-t1">${juntas(monta.esc(t.slice(0, i)))}</span> <span class="p-t2">${juntas(monta.esc(t.slice(i + 1)))}</span>`;
}
function capitulos(provas, d) {
  const html = provas.map((x, i) => monta.prova(x, null, d, i));
  const eNumero = (i) => provas[i]?.tipo === "numero";
  let s = "";
  for (let i = 0; i < html.length; i++) {
    if (eNumero(i) && eNumero(i + 1)) {
      s += `<div class="cap-dupla">${html[i]}${html[i + 1]}</div>`;
      i++;
    } else s += html[i];
  }
  return s;
}
function montaProjeto(d, prox, n = 1) {
  const p = monta.partesDaMidia(d);
  const fatos = (d.fatos || []).map((f) => `<div class="fato"><dt>${monta.esc(f.rotulo)}</dt><dd>${monta.esc(f.valor)}</dd></div>`).join("");
  const provas = d.provas || [];
  const proc = (d.processo || []).filter((x) => x?.titulo);
  const links = (d.links || []).map((l) => `<a class="botao botao--linha" href="${monta.esc(l.href)}" target="_blank" rel="noopener">${monta.esc(l.rotulo)} ${SETA_DIAG}</a>`).join("");
  const res = monta.resultado(d);
  const olProc = proc.length ? `<ol class="processo">${proc.map((x, i) => `<li><svg class="processo-fio" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="1" x2="100" y2="1" vector-effect="non-scaling-stroke"/></svg><span class="processo-n">${dois(i + 1)}</span><b>${monta.esc(x.titulo)}</b><span>${monta.esc(x.texto)}</span></li>`).join("")}</ol>` : "";
  const papel = monta.papelDe(d).replace(/\s*\(([^)]*)\)/g, " · $1").trim();
  const rotulo = `(${dois(n)} — ${[papel, monta.anoDe(d)].filter(Boolean).join(" · ")})`.toUpperCase();
  return `
  <section class="p-hero hero" data-papel="palco" data-cor="${monta.esc(d.id)}" data-tipo="${monta.esc(d.id)}" data-forma="${monta.esc(d.id)}" aria-labelledby="p-titulo">
    <div class="pagina p-topo">
      <p class="p-rotulo">${monta.esc(rotulo)}</p>
      <h1 class="p-titulo" id="p-titulo">${tituloEmDuas(d.hero?.titulo || d.nome)}</h1>
      <p class="p-linha">${monta.esc(d.hero?.linha || d.frase || "")}</p>
    </div>
    <div class="pagina p-palco">
      <div class="p-midia" data-slot="hero-midia"><div class="moldura ${p.classe}" ${p.rotulo ? `role="img" aria-label="${monta.esc(p.rotulo)}"` : ""}>${p.html}</div></div>
    </div>
  </section>
  <section class="p-secao p-fatos" aria-labelledby="p-resumo"><div class="pagina">
    <h2 class="so-leitor" id="p-resumo">Resumo</h2>
    <div class="caso-cab">
      ${d.frase ? `<div class="cap-frase"><p class="caso-frase">${juntas(monta.esc(d.frase))}</p></div>` : ""}
      ${fatos ? `<div class="cap-fatos"><span class="cap-fatos-fio" aria-hidden="true"></span><dl class="fatos">${fatos}</dl></div>` : ""}
    </div>
    ${res ? `<div class="p-resultado">${res}</div>` : ""}
  </div></section>
  ${provas.length ? `<section class="p-secao p-provas" data-slot="caso" data-de="${monta.esc(d.id)}" aria-label="Provas"><div class="pagina">
    <h2 class="p-rot">Provas</h2>
    <div class="provas">${capitulos(provas, d)}</div>
    ${links ? `<div class="caso-links">${links}</div>` : ""}
    ${olProc ? `<section class="p-processo" aria-labelledby="p-processo-rot"><h2 class="p-rot" id="p-processo-rot">Processo</h2>${olProc}</section>` : ""}
  </div></section>` : ""}
  ${olProc && !provas.length ? `<section class="p-secao p-processo" aria-labelledby="p-processo-rot"><div class="pagina">
    <h2 class="p-rot" id="p-processo-rot">Processo</h2>${olProc}
  </div></section>` : ""}
  <section class="p-secao p-ficha" aria-label="O sistema"><div class="pagina">
    <div class="p-cab"><p class="p-rot">O sistema</p><h2 class="p-cab-titulo">O sistema que os agentes <span class="p-t2">aplicaram nesta página.</span></h2></div>
    ${ficha3(d)}
  </div></section>
  ${prox ? `<a class="p-proximo" href="#/${monta.esc(prox.id)}" data-ir="${monta.esc(prox.id)}" data-voce="Abrir ${monta.esc(monta.nomeCurto(prox))}" data-papel="palco" data-cor="${monta.esc(prox.id)}" data-tipo="${monta.esc(prox.id)}" data-forma="${monta.esc(prox.id)}">
    <div class="pagina"><span class="p-proximo-rot">Próximo projeto</span>${objetoDoProximo(prox.id)}<span class="p-proximo-nome">${juntas(monta.esc(prox.nome))}</span><span class="p-proximo-frase">${monta.esc(prox.frase || "")}</span><span class="p-proximo-seta" aria-hidden="true">${SETA_DIAG}</span></div></a>` : ""}`;
}
const PASSO_TRACO = 17, SUAVE = 0.5;
const ruido = (i, s) => {
  const v = Math.sin((i + 1) * s) * 43758.5453;
  return v - Math.floor(v);
};
function regua(el) {
  const fio = el && $(".cap-regua-fio", el);
  if (!fio || reduz) return;
  let tracos = [], largura = -1;
  const o = { a: 0 };
  const pinta = (forca) => {
    const cabeca = o.a * (1 + SUAVE);
    for (const t of tracos) {
      let a = (cabeca - t.u) / SUAVE;
      a = a < 0 ? 0 : a > 1 ? 1 : a;
      a = a * a * (3 - 2 * a);
      if (!forca && (a === t.a || a > 0 && a < 1 && Math.abs(a - t.a) < 4e-3)) continue;
      t.a = a;
      const k = 1 - a;
      t.el.style.transform = `translate3d(0,${(t.y * k).toFixed(2)}px,0) rotate(${(t.r * k).toFixed(2)}deg)`;
      t.el.style.opacity = (0.45 + 0.55 * a).toFixed(3);
    }
    if (o.a >= 0.999) el.dataset.alinhada = "";
    else delete el.dataset.alinhada;
  };
  const arma = () => {
    const w = fio.clientWidth;
    if (w === largura) return;
    largura = w;
    tracos.forEach((t) => t.el.remove());
    tracos = [];
    const n = Math.floor((w + 7) / PASSO_TRACO);
    if (n < 3) {
      delete el.dataset.tracos;
      return;
    }
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i");
      s.className = "cap-regua-traco";
      s.style.left = `${i * PASSO_TRACO}px`;
      frag.append(s);
      const giro = (ruido(i, 12.9898) < 0.5 ? -1 : 1) * (16 + 30 * ruido(i, 78.233));
      tracos.push({ el: s, r: giro, y: (ruido(i, 39.425) * 2 - 1) * 5, u: i / (n - 1), a: -1 });
    }
    fio.append(frag);
    el.dataset.tracos = "";
    pinta(true);
  };
  arma();
  const tw = gsap.to(o, { a: 1, ease: "none", onUpdate: () => pinta(false), scrollTrigger: { trigger: el, start: "top 96%", end: "top 54%", scrub: 0.35 } });
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => arma()) : null;
  ro?.observe(fio);
  const midia = el.parentElement?.querySelector(":scope > .cap-midia");
  let hMidia = -1, tMed = 0;
  const roM = midia && typeof ResizeObserver === "function" ? new ResizeObserver(() => {
    const h = midia.offsetHeight;
    if (Math.abs(h - hMidia) < 2) return;
    const primeira = hMidia < 0;
    hMidia = h;
    if (primeira) return;
    clearTimeout(tMed);
    tMed = setTimeout(() => tw.scrollTrigger?.refresh(), 120);
  }) : null;
  roM?.observe(midia);
  limpa(() => {
    ro?.disconnect();
    roM?.disconnect();
    clearTimeout(tMed);
    tw.scrollTrigger?.kill();
    tw.kill();
    tracos.forEach((t) => t.el.remove());
    tracos = [];
    delete el.dataset.tracos;
    delete el.dataset.alinhada;
  });
}
const EMPILHA = "(max-width: 860px)", LARGO = "(min-width: 861px)";
const empilhado = () => matchMedia(EMPILHA).matches;
function abreMidia(quadro, tl = null, pos = 0) {
  if (!quadro) return;
  const cortina = $(".cap-cortina", quadro);
  const midia = quadro.firstElementChild;
  const vivo = midia?.matches(".prova-vivo") ? midia : null;
  const zoom = vivo ? null : midia && ($("img", midia) || midia);
  const aberta = () => {
    quadro.classList.remove("cap-abrindo");
    quadro.dataset.aberta = "";
    vivo?.dispatchEvent(new CustomEvent("cap:aberta"));
  };
  if (reduz || !cortina || !tl) {
    aberta();
    return;
  }
  quadro.classList.add("cap-abrindo");
  const sub = gsap.timeline({ onComplete: aberta });
  sub.fromTo(cortina, { scaleX: 1 }, { scaleX: 0, duration: 0.85, ease: EASE.reveal }, 0);
  if (zoom) sub.fromTo(zoom, { scale: 1.1, transformOrigin: "50% 50%" }, { scale: 1, duration: 1.5, ease: EASE.reveal, clearProps: "transform" }, 0.08);
  tl.add(sub, pos);
  limpa(() => {
    gsap.set(cortina, { clearProps: "transform" });
    if (zoom) gsap.set(zoom, { clearProps: "transform" });
    quadro.classList.remove("cap-abrindo");
  });
}
function pintaPaleta(pal, art, tl, pos) {
  const amostras = $$("i", pal), nomes = $$("b", pal);
  const de = art.classList.contains("cap--largo") ? { scaleY: 0 } : { scaleX: 0 };
  const sub = gsap.timeline();
  sub.fromTo(amostras, de, { scaleX: 1, scaleY: 1, duration: 0.9, ease: EASE.reveal, stagger: 0.08, clearProps: "transform" }, 0).fromTo(nomes, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE.reveal, stagger: 0.04, clearProps: "transform,opacity" }, 0.18);
  tl.add(sub, pos);
  limpa(() => gsap.set([...amostras, ...nomes], { clearProps: "transform,opacity" }));
}
function continuo(art) {
  if (reduz) return;
  const midia = $(":scope > .cap-midia", art);
  const quadro = midia && $(".cap-quadro", midia);
  const dentro = quadro?.firstElementChild;
  const vivo = dentro?.matches(".prova-vivo");
  const img = dentro && !vivo ? $("img", dentro) : null;
  const gira = !!dentro && dentro.matches(".cap-tela--retrato, .cap-video");
  const numero = $(".cap-objeto .prova-numero", art);
  const largo = art.classList.contains("cap--largo");
  const cruza = (scrub = 0.5) => ({ trigger: art, start: "top bottom", end: "bottom top", scrub, invalidateOnRefresh: true });
  const corpoNum = numero ? $(":scope > .cap-corpo", art) : null;
  const mm = gsap.matchMedia();
  mm.add({ lado: LARGO, pilha: EMPILHA }, (c) => {
    const lado = c.conditions.lado;
    const desfaz = [];
    if (lado && midia) {
      const [a, b] = largo ? [-0.018, 0.04] : [-0.06, 0.04];
      gsap.fromTo(midia, { y: () => Math.round(innerHeight * a) }, { y: () => Math.round(innerHeight * b), ease: "none", scrollTrigger: cruza() });
    }
    if (lado && numero) {
      gsap.fromTo(numero, { y: 0 }, { y: -72, ease: "none", scrollTrigger: cruza(0.6) });
      if (corpoNum) {
        const o = { y: 0 };
        const tw = gsap.to(o, { y: -72, ease: "none", onUpdate: () => {
          corpoNum.style.translate = `0 ${o.y.toFixed(1)}px`;
        }, scrollTrigger: cruza(0.6) });
        desfaz.push(() => {
          tw.scrollTrigger?.kill();
          tw.kill();
          corpoNum.style.translate = "";
        });
      }
    }
    if (img) {
      const o = { s: 1.06 };
      const tw = gsap.to(o, { s: 1, ease: "none", onUpdate: () => {
        img.style.scale = o.s.toFixed(4);
      }, scrollTrigger: cruza(0.6) });
      desfaz.push(() => {
        tw.scrollTrigger?.kill();
        tw.kill();
        img.style.scale = "";
      });
    }
    return () => desfaz.forEach((f) => f());
  });
  if (gira) {
    mm.add({ lado: LARGO, pilha: EMPILHA }, (c) => {
      const [a, b] = c.conditions.lado ? [-3, 2] : [-2, 1.5];
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: cruza(0.6) });
      tl.fromTo(quadro, { rotate: a }, { rotate: 0, duration: 1 }).to(quadro, { rotate: b, duration: 1 });
      return () => gsap.set(quadro, { clearProps: "transform" });
    });
  }
  limpa(() => mm.revert());
}
function capitulo(art) {
  regua($(".cap-regua", art));
  continuo(art);
  const num = $(".cap-num", art), h = $(".cap-titulo", art), corpo = $(".cap-corpo", art);
  const infoT = $(".cap-tit > .info", art);
  const objeto = $(".cap-objeto", art);
  const numero = objeto && $(".prova-numero", objeto);
  const midia = $(":scope > .cap-midia", art);
  const quadro = midia && $(".cap-quadro", midia);
  const pal = midia && $(".paleta", midia);
  const gatilho = $(".cap-tit", art) || objeto || art;
  if (objeto && corpo) numeroAoLado(art, objeto, corpo);
  if (reduz || naTela(gatilho)) {
    abreMidia(quadro, null);
    return;
  }
  const tl = gsap.timeline({ paused: true });
  if (num) sobeLinhas(num, { timeline: tl, posicao: 0, duracao: 1.2 });
  if (h) sobeLinhas(h, { timeline: tl, posicao: 0.06 });
  if (objeto) chega(objeto, { timeline: tl, posicao: 0, y: 48 });
  if (numero && /\d/.test(numero.textContent)) odometro(numero, { timeline: tl, posicao: 0.05, duracao: 1.9 });
  if (corpo && (objeto || !empilhado())) chega(corpo, { timeline: tl, posicao: objeto ? 0.35 : 0.25, y: 22 });
  else if (corpo) chega(corpo, { gatilho: corpo, inicio: "top 92%", y: 22 });
  if (infoT) chega(infoT, { timeline: tl, posicao: 0.4, y: 8 });
  const midiaPropria = !!midia;
  const tlM = midiaPropria ? gsap.timeline({ paused: true }) : tl;
  const posM = midiaPropria ? 0.05 : 0.45;
  if (quadro) abreMidia(quadro, tlM, posM);
  if (pal && !naTela(pal)) pintaPaleta(pal, art, tlM, posM);
  const stM = midiaPropria ? ScrollTrigger.create({ trigger: midia, start: "top 75%", once: true, onEnter: (s) => {
    const v = Math.abs(s.getVelocity?.() || 0);
    tlM.timeScale(Math.min(2, Math.max(1, v / 500))).play();
  } }) : null;
  const atraso = art.parentElement?.matches(".cap-dupla") && art.previousElementSibling ? 0.16 : 0;
  let espera = null;
  const st = ScrollTrigger.create({ trigger: gatilho, start: "top 90%", once: true, onEnter: () => {
    if (atraso) espera = gsap.delayedCall(atraso, () => tl.play());
    else tl.play();
  } });
  const corpoNaTl = corpo && (objeto || !empilhado());
  const comecou = (t) => t.progress() > 0 || t.isActive();
  const arma = ScrollTrigger.create({ trigger: art, start: "top bottom", once: true, onEnter: () => {
    const cortina = quadro && !comecou(tlM) && !("aberta" in quadro.dataset) ? $(".cap-cortina", quadro) : null;
    if (cortina && gsap.getProperty(cortina, "scaleX") < 0.999) gsap.set(cortina, { scaleX: 1 });
    if (corpoNaTl && !comecou(tl) && +getComputedStyle(corpo).opacity > 0.99) gsap.set(corpo, { opacity: 0, y: 22 });
  } });
  limpa(() => {
    st.kill();
    stM?.kill();
    arma.kill();
    espera?.kill();
    tl.progress(1).kill();
    if (midiaPropria) tlM.progress(1).kill();
  });
}
function numeroAoLado(art, objeto, corpo) {
  if (art.parentElement?.matches(".cap-dupla")) return;
  const h = $(".prova-numero", objeto);
  if (!h) return;
  const mede = () => {
    const lado = !empilhado();
    let cabe = false;
    if (lado) {
      const cols = getComputedStyle(art).gridTemplateColumns.split(" ").map(parseFloat);
      const gap = parseFloat(getComputedStyle(art).columnGap) || 0;
      if (cols.length === 4 && cols.every((n) => n >= 0)) {
        const x4 = cols[0] + cols[1] + cols[2] + 3 * gap;
        const w0 = h.style.width;
        h.style.width = "max-content";
        const largura = h.getBoundingClientRect().width;
        h.style.width = w0;
        cabe = largura > 0 && largura + Math.max(40, gap * 2) <= x4;
      }
    }
    art.classList.toggle("cap--numero-lado", cabe);
  };
  mede();
  document.fonts?.ready?.then(() => {
    if (art.isConnected) mede();
  });
  ScrollTrigger.addEventListener("refreshInit", mede);
  limpa(() => {
    ScrollTrigger.removeEventListener("refreshInit", mede);
    art.classList.remove("cap--numero-lado");
  });
}
function recua(sec, { espera = 0, aoEsperar = null } = {}) {
  if (reduz || !sec || !sec.nextElementSibling) return null;
  const pag = $(":scope > .pagina", sec);
  if (!pag) return null;
  const prox = sec.nextElementSibling;
  const esp = () => Math.round(innerHeight * espera);
  const folga = () => {
    prox.style.marginTop = espera ? `${esp()}px` : "";
  };
  folga();
  if (espera) ScrollTrigger.addEventListener("refreshInit", folga);
  const sombra = document.createElement("div");
  sombra.className = "cap-sombra";
  sombra.setAttribute("aria-hidden", "true");
  sec.append(sombra);
  const tl = gsap.timeline({ defaults: { ease: "none" }, paused: true });
  tl.fromTo(pag, { scale: 1, y: 0 }, { scale: 0.94, y: () => -0.05 * innerHeight, transformOrigin: () => `50% ${Math.max(0, sec.offsetHeight - innerHeight / 2 - pag.offsetTop)}px`, duration: 1 }, 0).fromTo(sombra, { opacity: 0 }, { opacity: 1, duration: 1 }, 0);
  const pino = ScrollTrigger.create({
    trigger: sec,
    start: "bottom bottom",
    end: () => `+=${esp() + innerHeight}`,
    pin: true,
    pinSpacing: false,
    invalidateOnRefresh: true,
    anticipatePin: fino ? 0 : 1
  });
  const st = ScrollTrigger.create({ start: () => pino.start + esp(), end: () => pino.start + esp() + innerHeight, scrub: true, animation: tl, invalidateOnRefresh: true });
  const ste = espera && aoEsperar ? ScrollTrigger.create({
    start: () => pino.start,
    end: () => pino.start + esp(),
    onUpdate: (s) => aoEsperar(s.progress),
    onLeave: () => aoEsperar(1)
  }) : null;
  if (ste && ste.progress > 0) aoEsperar(ste.progress);
  limpa(() => {
    ScrollTrigger.removeEventListener("refreshInit", folga);
    prox.style.marginTop = "";
    ste?.kill();
    st.kill();
    pino.kill(true);
    tl.kill();
    sombra.remove();
    gsap.set(pag, { clearProps: "transform" });
  });
  return pino;
}
function ficha(vista, cursores) {
  const sec = $(".p-ficha", vista);
  if (!sec) return null;
  const cab = $(".p-cab-titulo", sec);
  if (cab) sobeLinhas(cab, { gatilho: cab, inicio: "top 86%" });
  const f3 = $(".ficha3", sec);
  if (!f3 || reduz || naTela(f3)) return null;
  const cols = $$(".ficha-col", f3), fios = $$(".ficha-fio", f3);
  const conteudo = cols.map((c) => [...c.children].filter((e) => !e.matches(".ficha-fio, .ficha-aa, .ficha-tipo")));
  const tintas = $$(".ficha-tinta", f3), retos = $$(".ficha-reto", f3);
  const aa = $(".ficha-aa", f3), tipo = $(".ficha-tipo", f3);
  const col = (id) => cols.find((c) => c.dataset.camada === id) || null;
  gsap.set(fios, { scaleX: 0 });
  gsap.set(conteudo.flat(), { opacity: 0, y: 24 });
  gsap.set(tintas, { scale: 0 });
  if (aa) gsap.set(aa, { opacity: 0 });
  if (tipo) gsap.set(tipo, { opacity: 0 });
  gsap.set(retos, { opacity: 1 });
  const emp = empilhado();
  const vivos = /* @__PURE__ */ new Set();
  const guarda = (t) => {
    if (t) vivos.add(t);
    return t;
  };
  const umaVez = (f) => {
    let foi = false;
    return () => {
      if (!foi) {
        foi = true;
        f?.();
      }
    };
  };
  let pegou = false;
  const agente = (id) => {
    const a = cursores?.[id];
    if (!a || !a.visivel || window.__portfolio?.emCurso) return null;
    if (!pegou && cursores.pegar) {
      cursores.pegar("ficha", ["cor", "tipo", "forma", "conteudo"]);
      pegou = true;
    }
    return a.dono === "ficha" || !cursores.pegar ? a : null;
  };
  const mao = { cor: {}, tipo: {}, forma: {} };
  const fechaDigitacao = (m) => {
    const d = m.d;
    m.d = null;
    if (d && d.progress() < 1) d.progress(1);
  };
  const corta = (id) => {
    const m = mao[id];
    m.saida?.kill();
    m.saida = null;
    fechaDigitacao(m);
    const t = m.tl;
    m.tl = null;
    t?.kill();
  };
  const leva = (id, el, { onde = "centro", ferramenta = "seta", efeito }) => {
    const fx = umaVez(efeito);
    const a = el && agente(id);
    if (!a) {
      fx();
      return;
    }
    corta(id);
    const tl = gsap.timeline({ onInterrupt: fx });
    tl.add(a.ir(el, { onde, ferramenta, dur: 0.26 }));
    tl.add(a.clica(), ">");
    tl.add(fx, "<");
    mao[id].tl = guarda(tl);
  };
  const escreve = (el, depois) => {
    const fim = umaVez(() => {
      if (el) gsap.set(el, { opacity: 1 });
      depois?.();
    });
    const a = el && agente("tipo");
    if (!a) {
      if (el) guarda(gsap.to(el, { opacity: 1, duration: 0.45, onComplete: fim }));
      else fim();
      return;
    }
    corta("tipo");
    const d = a.digita(el, null, { porLetra: 0.035, max: 0.7 });
    const irDur = d.getChildren(false)[0]?.duration?.() ?? 0.45;
    const tl = gsap.timeline({ onComplete: fim, onInterrupt: () => {
      if (mao.tipo.d === d) fechaDigitacao(mao.tipo);
      else if (d.progress() < 1) d.progress(1);
      fim();
    } });
    tl.add(d, 0).set(el, { opacity: 1 }, irDur + 0.02);
    mao.tipo.tl = guarda(tl);
    mao.tipo.d = d;
  };
  const pinta = (t) => guarda(gsap.to(t, { scale: 1, duration: 0.42, ease: EASE.passa }));
  const tira = (r) => guarda(gsap.to(r, { opacity: 0, duration: 0.45, ease: "power2.out" }));
  const L = emp ? { cor: (k) => 0.04 + k * 0.12, tipo: [0.1, 0.5], forma: [0.16, 0.56] } : { cor: (k) => 0.02 + k * 0.08, tipo: [0.07, 0.36], forma: [0.13, 0.5] };
  const colunas = {
    cor: {
      passos: tintas.map((t, k) => [L.cor(k), () => leva("cor", t.parentElement, { ferramenta: "balde", efeito: () => pinta(t) })]),
      pronto: () => {
        gsap.killTweensOf(tintas);
        gsap.set(tintas, { clearProps: "transform" });
      }
    },
    tipo: {
      passos: [aa && [L.tipo[0], () => escreve(aa, null)], tipo && [aa ? L.tipo[1] : L.tipo[0], () => escreve(tipo, () => feito("tipo"))]].filter(Boolean),
      pronto: () => {
        fechaDigitacao(mao.tipo);
        const els = [aa, tipo].filter(Boolean);
        gsap.killTweensOf(els);
        gsap.set(els, { clearProps: "opacity" });
      }
    },
    forma: {
      passos: retos.map((r, k) => [L.forma[Math.min(k, 1)] + Math.max(0, k - 1) * 0.08, () => leva("forma", r.parentElement, { onde: "canto", ferramenta: "raio", efeito: () => tira(r) })]),
      pronto: () => {
        gsap.killTweensOf(retos);
        gsap.set(retos, { clearProps: "opacity" });
      }
    }
  };
  for (const id of ["cor", "forma"]) {
    const ps = colunas[id].passos;
    if (!ps.length) continue;
    const [lim, faz] = ps[ps.length - 1];
    ps[ps.length - 1] = [lim, () => {
      faz();
      guarda(gsap.delayedCall(0.75, () => feito(id)));
    }];
  }
  const dados = Object.fromEntries(Object.keys(colunas).map((id) => [id, { i: 0, pronta: false }]));
  function feito(id) {
    const s = dados[id];
    if (s.pronta) return;
    s.pronta = true;
    const a = cursores?.[id];
    if (pegou && a && a.dono === "ficha") {
      const m = mao[id];
      m.saida?.kill();
      m.saida = guarda(gsap.delayedCall(0.35, () => {
        if (!a.dono || a.dono === "ficha") a.sai();
      }));
    }
    if (Object.values(dados).every((x) => x.pronta)) cursores?.soltar?.("ficha");
  }
  const acaba = (id) => {
    const s = dados[id];
    if (s.pronta) return;
    const c = colunas[id];
    for (; s.i < c.passos.length; s.i++) {
    }
    corta(id);
    c.pronto();
    feito(id);
  };
  const avancaCol = (id, p) => {
    const s = dados[id], c = colunas[id];
    if (s.pronta) return;
    while (s.i < c.passos.length && p >= c.passos[s.i][0]) {
      const faz = c.passos[s.i][1];
      s.i++;
      faz();
    }
    if (!c.passos.length) feito(id);
  };
  const desfazer = [];
  cols.forEach((c, n) => {
    const els = conteudo[n] || [];
    const fio = $(".ficha-fio", c);
    const entra = gsap.timeline({ paused: true });
    if (fio) entra.to(fio, { scaleX: 1, duration: 1.1, ease: EASE.simetrico }, 0);
    entra.to(els, { opacity: 1, y: 0, duration: 0.9, ease: EASE.reveal, stagger: 0.06, clearProps: "transform,opacity" }, 0.15);
    const s1 = ScrollTrigger.create({ trigger: emp ? c : f3, start: "top 84%", once: true, onEnter: () => entra.delay(emp ? 0 : n * 0.12).play() });
    desfazer.push(s1, entra);
  });
  let avanca = null;
  const ids = Object.keys(colunas).filter((id) => col(id));
  Object.keys(colunas).forEach((id) => {
    if (!col(id)) acaba(id);
  });
  if (emp || !$(".p-proximo", vista)) {
    for (const id of ids) {
      const st = ScrollTrigger.create({
        trigger: col(id),
        start: "top 85%",
        end: "top 40%",
        onUpdate: (s) => avancaCol(id, s.progress),
        onLeave: () => acaba(id)
      });
      if (st.progress >= 1) acaba(id);
      else if (st.progress > 0) avancaCol(id, st.progress);
      desfazer.push(st);
    }
  } else {
    avanca = (p) => {
      for (const id of ids) {
        avancaCol(id, p);
        if (p >= 0.97) acaba(id);
      }
    };
  }
  limpa(() => {
    desfazer.forEach((x) => x?.kill?.());
    for (const id of Object.keys(colunas)) {
      const a = cursores?.[id];
      if (pegou && a && a.dono === "ficha" && a.visivel) a.sai();
    }
    vivos.forEach((t) => t?.kill?.());
    vivos.clear();
    cursores?.soltar?.("ficha");
    Object.keys(colunas).forEach((id) => {
      const s = dados[id];
      if (!s.pronta) {
        colunas[id].pronto();
        s.pronta = true;
      }
    });
    gsap.set([...fios, ...conteudo.flat()], { clearProps: "transform,opacity" });
  });
  return avanca;
}
function iniciaProjeto(vista, d, o = {}) {
  const def = gsap.defaults();
  const tinha = Object.prototype.hasOwnProperty.call(def, "lazy"), antes = def.lazy;
  def.lazy = false;
  try {
    return armaProjeto(vista, d, o);
  } finally {
    if (tinha) def.lazy = antes;
    else delete def.lazy;
  }
}
function armaProjeto(vista, d, { entrada = true, cursores = null } = {}) {
  const titulo = $(".p-titulo", vista);
  const midia = $(".p-midia", vista);
  document.title = `${d.nome} · Bruno Medeiros`;
  limpa(() => {
    document.title = TITULO_HOME;
  });
  for (const t2 of $$(".p-t2", vista)) {
    const h = t2.closest("h1, h2");
    if (!h) continue;
    const ref = $(".p-t1", h) || h;
    const cs = getComputedStyle(t2);
    const igual = cs.getPropertyValue("--c-acento-texto").trim() === cs.getPropertyValue("--c-tinta").trim() || getComputedStyle(ref).color === cs.color;
    h.dataset.destaque = igual ? "tinta-2" : "acento";
  }
  const tocaVideo = (e) => {
    const capa = e.target instanceof Element ? e.target.closest(".video-capa") : null;
    if (!capa || !vista.contains(capa) || !capa.dataset.src) return;
    e.preventDefault();
    const v = document.createElement("video");
    v.className = "video-tocando";
    v.src = capa.dataset.src;
    v.controls = true;
    v.playsInline = true;
    v.preload = "auto";
    v.autoplay = true;
    const img = $("img", capa);
    if (img) v.poster = img.currentSrc || img.src;
    v.setAttribute("aria-label", (capa.getAttribute("aria-label") || "").replace(/^Tocar o vídeo:\s*/, "") || "Vídeo");
    capa.replaceWith(v);
    try {
      v.focus({ preventScroll: true });
    } catch {
    }
    v.play()?.catch(() => {
    });
  };
  vista.addEventListener("click", tocaVideo);
  limpa(() => {
    vista.removeEventListener("click", tocaVideo);
    for (const v of $$("video.video-tocando", vista)) {
      try {
        v.pause();
      } catch {
      }
    }
  });
  let prontoPalco = () => {
  };
  vista.__palcoPronto = new Promise((ok) => {
    prontoPalco = ok;
  });
  const molduraViva = $(".p-midia > .moldura--vivo", vista);
  const peca = molduraViva?.firstElementChild;
  if (peca && getComputedStyle(peca).position !== "absolute") {
    molduraViva.classList.add("moldura--natural");
    const fundoPeca = getComputedStyle(peca).backgroundColor;
    if (fundoPeca && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(fundoPeca)) molduraViva.style.backgroundColor = fundoPeca;
  }
  if (entrada && !reduz) {
    gsap.fromTo($(".p-rotulo", vista), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE.reveal, delay: 0.05, clearProps: "opacity,transform" });
    sobeLinhas(titulo, { imediato: true, atraso: 0.1, duracao: 1.2 });
    gsap.fromTo($(".p-linha", vista), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE.reveal, delay: 0.45, clearProps: "opacity,transform" });
  }
  if (midia && !reduz) {
    const r = parseFloat(getComputedStyle(midia.firstElementChild || midia).borderTopLeftRadius) || 0;
    gsap.fromTo(midia, { clipPath: `inset(9% 7% 9% 7% round ${r}px)`, scale: entrada ? 1.06 : 1 }, { clipPath: `inset(0% 0% 0% 0% round ${r}px)`, scale: 1, duration: entrada ? 1.3 : 0.9, ease: EASE.cortina, delay: entrada ? 0.25 : 0, clearProps: "clipPath,transform", onComplete: prontoPalco, onInterrupt: prontoPalco });
    const palco = $(".p-palco", vista);
    if (palco && !empilhado()) gsap.fromTo(palco, { yPercent: 0 }, { yPercent: -6, ease: "none", immediateRender: false, scrollTrigger: { trigger: palco, start: "top 60%", end: "bottom top", scrub: 0.4 } });
  } else prontoPalco();
  const capFrase = $(".cap-frase", vista), fraseEl = $(".caso-frase", vista);
  if (fraseEl && !reduz) {
    const mm = gsap.matchMedia();
    mm.add({ lado: LARGO, pilha: EMPILHA }, (c) => {
      if (c.conditions.lado) {
        const tl = gsap.timeline({ defaults: { ease: "none" }, paused: true });
        const af2 = acendeFrase(fraseEl, { timeline: tl, posicao: 0, duracao: 1, desfoque: 0 });
        const pino = ScrollTrigger.create({ trigger: capFrase, start: "top top", end: () => `+=${Math.round(innerHeight * 1.2)}`, pin: true, anticipatePin: fino ? 0 : 1, refreshPriority: 1 });
        const st = ScrollTrigger.create({ start: () => pino.start - innerHeight * 0.5, end: () => pino.end - innerHeight * 0.35, scrub: 0.7, animation: tl, refreshPriority: 1 });
        return () => {
          st.kill();
          pino.kill(true);
          tl.kill();
          af2.desfaz?.();
        };
      }
      const af = acendeFrase(fraseEl, { inicio: "top 86%", fim: "bottom 52%", desfoque: 0 });
      return () => af.desfaz?.();
    });
    limpa(() => mm.revert());
  }
  const capFatos = $(".cap-fatos", vista);
  if (capFatos && !reduz && !naTela(capFatos)) {
    const fio = $(".cap-fatos-fio", capFatos), fs = $$(".fato", capFatos);
    gsap.set(fio, { scaleX: 0 });
    gsap.set(fs, { opacity: 0, y: 22 });
    const tl = gsap.timeline({ paused: true });
    tl.to(fio, { scaleX: 1, duration: 1.3, ease: EASE.simetrico }, 0).to(fs, { opacity: 1, y: 0, duration: 0.9, ease: EASE.reveal, stagger: 0.2, clearProps: "transform,opacity" }, 0.18);
    const st = ScrollTrigger.create({ trigger: capFatos, start: "top 86%", once: true, onEnter: () => tl.play() });
    limpa(() => {
      st.kill();
      tl.kill();
      gsap.set([fio, ...fs], { clearProps: "transform,opacity" });
    });
  }
  for (const dt of $$(".p-resultado .resultado dt", vista)) odometro(dt, { inicio: "top 90%", duracao: 1.9 });
  chega($$(".p-resultado .resultado dd", vista), { gatilho: $(".p-resultado", vista), inicio: "top 86%", y: 14, stagger: 0.1, atraso: 0.35 });
  for (const art of $$(".provas > .prova, .provas > .cap-dupla > .prova", vista)) capitulo(art);
  const links = $(".caso-links", vista);
  if (links) chega([...links.children], { gatilho: links, inicio: "top 94%", y: 16, stagger: 0.06 });
  const ol = $(".processo", vista);
  if (ol && !reduz) {
    const lis = $$("li", ol);
    const passo = (tl, li, k) => {
      const fio = $(".processo-fio", li);
      const resto = [...li.children].filter((e) => e !== fio);
      if (fio) tl.fromTo(fio, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, k);
      tl.fromTo(resto, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.06 }, k + 0.35);
    };
    const grupos = empilhado() ? lis.map((li) => [li]) : [lis];
    for (const g of grupos) {
      const tl = gsap.timeline({ paused: true });
      g.forEach((li, k) => passo(tl, li, k));
      segue(g.length > 1 ? ol : g[0], { inicio: "top 96%", fim: g.length > 1 ? "top 75%" : "top 80%", aoValor: (v) => tl.progress(v) });
      limpa(() => {
        tl.progress(1).kill();
        gsap.set($$("*", ol), { clearProps: "transform,opacity" });
      });
    }
  }
  const secFicha = $(".p-ficha", vista);
  if (secFicha) recua(secFicha.previousElementSibling, { espera: 0.35 });
  const avancaFicha = ficha(vista, cursores);
  const prox = $(".p-proximo", vista);
  if (prox) recua(secFicha, avancaFicha ? { espera: 1.3, aoEsperar: avancaFicha } : { espera: 0.35 });
  const presas = reduz ? [] : [$(".p-provas > .pagina", vista), $(".p-ficha > .pagina", vista)].filter(Boolean);
  if (presas.length && typeof ResizeObserver === "function") {
    const alturas = /* @__PURE__ */ new Map();
    let tRe = 0;
    const pede = () => {
      clearTimeout(tRe);
      tRe = setTimeout(() => {
        if (window.__portfolio?.emCurso || document.documentElement.classList.contains("menu-aberto")) {
          pede();
          return;
        }
        ScrollTrigger.refresh();
      }, 150);
    };
    const ro = new ResizeObserver((es) => {
      let mudou = false;
      for (const e of es) {
        const h = e.target.offsetHeight, a = alturas.get(e.target);
        alturas.set(e.target, h);
        if (a !== void 0 && Math.abs(h - a) >= 2) mudou = true;
      }
      if (mudou) pede();
    });
    presas.forEach((p) => ro.observe(p));
    limpa(() => {
      ro.disconnect();
      clearTimeout(tRe);
    });
  }
  const nomeProx = prox && $(".p-proximo-nome", prox);
  if (nomeProx) {
    const cabeNome = () => {
      nomeProx.style.fontSize = "";
      const cw = nomeProx.clientWidth, sw = nomeProx.scrollWidth;
      if (cw > 0 && sw > cw + 1) nomeProx.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(nomeProx).fontSize) * (cw / sw) * 0.98)}px`;
    };
    cabeNome();
    document.fonts?.ready?.then(() => {
      if (nomeProx.isConnected) cabeNome();
    });
    ScrollTrigger.addEventListener("refreshInit", cabeNome);
    limpa(() => {
      ScrollTrigger.removeEventListener("refreshInit", cabeNome);
      nomeProx.style.fontSize = "";
    });
  }
  if (prox && !reduz) {
    const imgs = $$(".p-proximo-img", prox);
    if (imgs.length) {
      const meio = (imgs.length - 1) / 2;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: prox, start: "top 90%", end: "top 10%", scrub: 0.6 } });
      imgs.forEach((im, i) => {
        const lado = i - meio;
        tl.fromTo(im, { yPercent: 38 + Math.abs(lado) * 10, rotate: lado * 14 - 4, scale: 0.82, opacity: 0.3 }, { yPercent: 0, rotate: lado * 5, scale: 1, opacity: 1, duration: 1 }, i * 0.08);
      });
      limpa(() => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
    }
    const nome = $(".p-proximo-nome", vista);
    sobeLinhas(nome, { gatilho: nome, inicio: "top 94%" });
  }
  return { titulo, linha: $(".p-linha", vista), rotulo: $(".p-rotulo", vista), moldura: $(".p-midia > .moldura", vista) };
}
function ligaPecas(vista, d) {
  const desfaz = [];
  const c = { gsap, reduzido: reduz, tema: d.id };
  const chama = (fn, raiz, nome) => {
    if (typeof fn !== "function" || !raiz) return;
    try {
      const r = fn(raiz, c);
      if (typeof r === "function") desfaz.push(r);
    } catch (e) {
      console.warn(`[${d.id}] liga (${nome})`, e);
    }
  };
  let vivo = true;
  const moldura = $(".p-midia > .moldura", vista);
  Promise.resolve(vista.__palcoPronto).then(() => {
    if (vivo && moldura?.isConnected) chama(d.hero?.midia?.liga, moldura, "hero");
  });
  for (const el of $$(".prova-vivo[data-liga]", vista)) {
    chama(d.provas?.[+el.dataset.liga]?.liga, el, `prova ${el.dataset.liga}`);
    if (el.closest(".cap-quadro")?.dataset.aberta !== void 0) el.dispatchEvent(new CustomEvent("cap:aberta"));
  }
  return () => {
    vivo = false;
    desfaz.forEach((f) => {
      try {
        f();
      } catch {
      }
    });
  };
}
export {
  iniciaProjeto,
  ligaPecas,
  montaProjeto,
  tituloEmDuas
};
