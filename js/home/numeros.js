import { gsap, ScrollTrigger, SplitText, $, $$, reduz, celular, prende } from "../motion.js";
const PESO = { simples: 1, enche: 3, inclina: 1.6, cliques: 7 };
const FANTASMA = 0.14, PRIMEIRA = 0.03, ULTIMA = 0.94, SOBE = 0.32;
const CLIQUES = 4;
const SOME = 0.04;
const TORTO = [[-16, 0.1, 0.05], [12, -0.12, -0.06], [-8, 0.09, 0.07], [15, -0.08, -0.05], [-12, 0.11, 0.03], [9, -0.1, -0.04], [-14, 0.07, 0.05]];
const ANTES = 0.3, TELAS = 1.1, FOLGA = 0.5;
const PASSO = 1.4, FOLGA_V = 0.2, ESCALONA = 0.07, DURA = 1.8;
const limita = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
const saiCubica = (t) => 1 - Math.pow(1 - t, 3);
const vaiVolta = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const dois = (n) => (n < 10 ? "0" : "") + n;
const papelDe = (t) => {
  const k = t.toLowerCase().replace(/[^a-zà-ú]/g, "");
  return k === "resultado" ? "enche" : k === "confere" ? "inclina" : k === "fonte" ? "cliques" : "simples";
};
function odometro(dd) {
  const texto = dd.textContent.trim();
  const m = texto.match(/^(\D*)(\d[\d.,]*)(.*)$/s);
  if (!m) return null;
  dd.textContent = "";
  const plano = document.createElement("span");
  plano.className = "n-odo-texto";
  plano.textContent = texto;
  const palco = document.createElement("span");
  palco.className = "n-odo-palco";
  palco.setAttribute("aria-hidden", "true");
  dd.append(plano, palco);
  const tweens = [];
  let fim = 0;
  const descansa = () => {
    plano.style.opacity = "";
    palco.textContent = "";
  };
  return {
    esconde() {
      plano.style.opacity = "0";
    },
    roda(atraso = 0) {
      try {
        const no = plano.firstChild;
        const base = dd.getBoundingClientRect();
        const fs = parseFloat(getComputedStyle(dd).fontSize) || 60;
        const passo = PASSO * fs;
        const range = document.createRange();
        const lugar = (de, ate) => {
          range.setStart(no, de);
          range.setEnd(no, ate);
          return range.getBoundingClientRect();
        };
        const coluna = (r, solto) => {
          const c = document.createElement("span");
          c.className = "n-odo-col";
          Object.assign(c.style, {
            left: `${(r.left - base.left).toFixed(2)}px`,
            top: `${(r.top - base.top).toFixed(2)}px`,
            width: `${r.width.toFixed(2)}px`,
            height: `${r.height.toFixed(2)}px`,
            clipPath: solto ? `inset(-${FOLGA_V}em -0.4em)` : "inset(0 -0.4em)"
          });
          palco.append(c);
          return c;
        };
        const sobe = (de, ate, espera, dur) => {
          const r = lugar(de, ate);
          const c = coluna(r, true);
          const w = document.createElement("span");
          w.className = "n-odo-fita";
          w.textContent = texto.slice(de, ate);
          Object.assign(w.style, { height: `${passo}px`, lineHeight: `${passo}px`, left: "0" });
          c.append(w);
          const off = (r.height - passo) / 2;
          tweens.push(gsap.fromTo(w, { y: off + passo }, { y: off, duration: dur, ease: "reveal", delay: espera }));
          fim = Math.max(fim, espera + dur);
        };
        const a = m[1].length, b = a + m[2].length;
        let k = 0, algs = 0;
        if (a > 0) sobe(0, a, atraso, Math.min(1, DURA));
        for (let i = a; i < b; i++, k++) {
          const ch = texto.charCodeAt(i) - 48;
          const espera = atraso + k * ESCALONA;
          if (ch < 0 || ch > 9) {
            sobe(i, i + 1, espera, Math.min(1, DURA));
            continue;
          }
          const voltas = ch + 10 * Math.min(3, algs++) || 10;
          const r = lugar(i, i + 1);
          const c = coluna(r, false);
          const fita = document.createElement("span");
          fita.className = "n-odo-fita n-odo-fita--alg";
          let html = "";
          for (let s = 0; s <= voltas; s++) html += `<i style="height:${passo}px;line-height:${passo}px">${s % 10}</i>`;
          fita.innerHTML = html;
          c.append(fita);
          const off = (r.height - passo) / 2;
          gsap.set(fita, { xPercent: -50 });
          tweens.push(gsap.fromTo(fita, { y: off }, { y: off - voltas * passo, duration: DURA, ease: "reveal", delay: espera }));
          fim = Math.max(fim, espera + DURA);
        }
        if (b < texto.length) sobe(b, texto.length, atraso + k * ESCALONA + DURA * 0.3, Math.min(1, DURA));
        tweens.push(gsap.delayedCall(fim + 0.06, descansa));
      } catch (e) {
        console.error(e);
        descansa();
      }
    },
    desfaz() {
      tweens.forEach((t) => t.kill());
      dd.textContent = texto;
    }
  };
}
const cabePreso = (palco) => !celular() && !!palco && palco.offsetHeight <= innerHeight * 1.04;
function monta(secao) {
  const palco = $(".numeros-palco", secao);
  const titulo = $("[data-numeros-titulo]", secao);
  const dds = $$("[data-odometro]", secao);
  if (!titulo || reduz) return () => {
  };
  const desfazeres = [];
  const split = SplitText.create(titulo, { type: "words", wordsClass: "n-palavra" });
  const palavras = split.words.map((el) => {
    const papel = papelDe(el.textContent);
    let letras = [], extra = null;
    if (papel === "enche" || papel === "cliques") {
      const t = el.textContent;
      el.textContent = "";
      letras = [...t].map((ch) => {
        const s = document.createElement("span");
        s.className = "n-letra";
        s.textContent = ch;
        el.append(s);
        return s;
      });
      el.setAttribute("aria-label", t);
      if (papel === "cliques") {
        extra = document.createElement("span");
        extra.className = "n-contador rotulo";
        extra.setAttribute("aria-hidden", "true");
        el.append(extra);
      }
    }
    return { el, papel, letras, extra, s: 0, e: 0, passo: -1 };
  });
  const soma = palavras.reduce((n, w) => n + PESO[w.papel], 0);
  let acc = 0;
  for (const w of palavras) {
    w.s = PRIMEIRA + (ULTIMA - PRIMEIRA) * acc / soma;
    acc += PESO[w.papel];
    w.e = PRIMEIRA + (ULTIMA - PRIMEIRA) * acc / soma;
  }
  const cheio = palavras.find((w) => w.papel === "enche");
  const pose = (s, j, a) => {
    const c = TORTO[j % TORTO.length];
    s.transform = a <= 0 ? "" : `translate(${(c[2] * a).toFixed(3)}em,${(c[1] * a).toFixed(3)}em) rotate(${(c[0] * a).toFixed(2)}deg)`;
  };
  const desenha = (p) => {
    for (const w of palavras) {
      const t = limita((p - w.s) / (w.e - w.s));
      const n = w.letras.length;
      if (w.papel === "simples") {
        const k = saiCubica(t);
        w.el.style.opacity = (FANTASMA + (1 - FANTASMA) * k).toFixed(3);
        w.el.style.transform = k >= 1 ? "" : `translateY(${((1 - k) * SOBE).toFixed(3)}em)`;
      } else if (w.papel === "inclina") {
        const k = saiCubica(t);
        w.el.style.opacity = (FANTASMA + (1 - FANTASMA) * limita(t * 2.5)).toFixed(3);
        w.el.style.transform = k >= 1 ? "" : `translateX(${((1 - k) * -0.5).toFixed(3)}em) skewX(${((1 - k) * -18).toFixed(2)}deg)`;
      } else if (w.papel === "enche") {
        for (let j = 0; j < n; j++) {
          const k = saiCubica(limita((t * (n + 1.5) - j) / 1.5));
          const s = w.letras[j].style;
          s.opacity = (FANTASMA + (1 - FANTASMA) * k).toFixed(3);
          s.transform = k >= 1 ? "" : `translateY(${((1 - k) * 0.16).toFixed(3)}em)`;
        }
      } else {
        const tinta = limita(t / 0.14);
        const u = limita((t - 0.14) / 0.8) * CLIQUES;
        const feito = Math.min(CLIQUES, Math.floor(u + 1e-6));
        const a = 1 - (feito + (feito >= CLIQUES ? 0 : vaiVolta(limita((u - feito - 0.25) / 0.5)))) / CLIQUES;
        for (let j = 0; j < n; j++) {
          const s = w.letras[j].style;
          s.opacity = (FANTASMA + (1 - FANTASMA) * tinta).toFixed(3);
          pose(s, j, a);
        }
        if (w.extra) {
          if (feito !== w.passo) {
            w.passo = feito;
            w.extra.dataset.n = `Fontes ${dois(feito)}/${dois(CLIQUES)}`;
          }
          w.extra.style.opacity = t <= 0.02 ? "0" : (limita(t / 0.14) * (1 - limita((p - w.e) / SOME))).toFixed(3);
        }
      }
    }
    if (cheio && p >= cheio.e - 2e-3 && !encheu) {
      encheu = true;
      tenta();
    }
  };
  let encheu = false;
  const odos = dds.map((dd) => ({ dd, o: odometro(dd), visto: false, foi: false }));
  const armar = odos.length && dds[0].getBoundingClientRect().top >= innerHeight * 0.9;
  if (!armar) encheu = true;
  let fila = 0;
  function tenta() {
    const agora = performance.now() / 1e3;
    for (const c of odos) {
      if (c.foi || !c.o || !c.visto) continue;
      c.foi = true;
      const em = Math.max(agora, fila);
      fila = em + 0.14;
      c.o.roda(em - agora);
    }
  }
  if (armar) {
    odos.forEach((c) => {
      c.o?.esconde();
      const st = ScrollTrigger.create({ trigger: c.dd, start: "top 88%", once: true, onEnter: () => {
        c.visto = true;
        tenta();
      } });
      desfazeres.push(() => st.kill());
    });
  } else odos.forEach((c) => {
    c.foi = true;
  });
  desfazeres.push(() => odos.forEach((c) => c.o?.desfaz()));
  let alvo = 0, atual = -1, mostrado = -1, rodando = false, ultimo = 0;
  const passo = () => {
    const agora = performance.now();
    const dt = Math.min(0.05, Math.max(1e-3, (agora - (ultimo || agora)) / 1e3));
    ultimo = agora;
    atual = atual < 0 ? alvo : atual + (alvo - atual) * (1 - Math.exp(-dt / 0.11));
    if (Math.abs(alvo - atual) < 4e-4) atual = alvo;
    if (Math.abs(atual - mostrado) > 2e-4) {
      mostrado = atual;
      desenha(atual);
    }
    if (atual === alvo) {
      rodando = false;
      gsap.ticker.remove(passo);
    }
  };
  const liga = () => {
    if (!rodando) {
      rodando = true;
      ultimo = 0;
      gsap.ticker.add(passo);
    }
  };
  const prender = cabePreso(palco);
  let stHist;
  if (prender) {
    desfazeres.push(prende(secao, { telas: TELAS, folga: FOLGA, palco, monta: (tl) => {
      tl.to({}, { duration: 1 });
    } }).desfaz);
    stHist = ScrollTrigger.create({
      trigger: secao,
      start: () => `top ${Math.round(innerHeight * ANTES)}px`,
      end: () => `+=${Math.round(innerHeight * (ANTES + TELAS))}`,
      invalidateOnRefresh: true,
      onUpdate: (s) => {
        alvo = s.progress;
        liga();
      }
    });
  } else {
    stHist = ScrollTrigger.create({ trigger: titulo, start: "top 82%", end: "top 18%", onUpdate: (s) => {
      alvo = s.progress;
      liga();
    } });
  }
  alvo = stHist.progress;
  atual = alvo;
  desenha(alvo);
  if (stHist.progress >= 1) {
    encheu = true;
  }
  return () => {
    stHist.kill();
    gsap.ticker.remove(passo);
    desfazeres.forEach((d) => {
      try {
        d();
      } catch (e) {
        console.error(e);
      }
    });
    try {
      split.revert();
    } catch {
    }
  };
}
function inicia(secao, app) {
  let desfaz = monta(secao);
  if (reduz) return desfaz;
  const palco = $(".numeros-palco", secao);
  let preso = cabePreso(palco), espera = 0;
  const confere = () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      if (cabePreso(palco) === preso) return;
      const refaz = () => {
        desfaz?.();
        desfaz = monta(secao);
        preso = cabePreso(palco);
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };
      if (app?.agora) app.agora(refaz);
      else refaz();
    }, 280);
  };
  addEventListener("resize", confere);
  return () => {
    removeEventListener("resize", confere);
    clearTimeout(espera);
    desfaz?.();
    desfaz = null;
  };
}
export {
  inicia
};
