import { gsap, $, reduz, EASE } from "./motion.js";
import { maoEase, preparaDigitacao } from "./cursores.js";
const div = (c) => {
  const d = document.createElement("div");
  d.className = c;
  return d;
};
function criaTransicao({ troca, fundoDe, acentoDe, cursores, aoFim }) {
  let cortina = $("#cortina");
  if (!cortina) {
    cortina = div("");
    cortina.id = "cortina";
    cortina.setAttribute("aria-hidden", "true");
    document.body.append(cortina);
  }
  const tinta = div("cortina-tinta");
  cortina.append(tinta);
  const ag = cursores;
  let corrente = null;
  let inicio = 0;
  let ultimaDuracao = 0;
  function finaliza() {
    const c = corrente;
    if (!c) return;
    c.tl.progress(1);
    if (c.tl2) c.tl2.progress(1);
    if (corrente === c) c.fecha();
    c.tl.kill();
    c.tl2?.kill();
  }
  function vai(id, { x = innerWidth / 2, y = innerHeight * 0.45, rapido = false } = {}) {
    finaliza();
    if (reduz) {
      return new Promise((resolve) => {
        cortina.classList.add("ativa");
        Object.assign(tinta.style, { left: "0px", top: "0px", width: "100vw", height: "100vh", borderRadius: "0", background: fundoDe(id), boxShadow: "none" });
        gsap.fromTo(tinta, { opacity: 0, scale: 1 }, { opacity: 1, duration: 0.12, onComplete: () => {
          troca(id, { entrada: true });
          gsap.to(tinta, { opacity: 0, duration: 0.12, onComplete: () => {
            cortina.classList.remove("ativa");
            gsap.set(tinta, { clearProps: "all" });
            aoFim?.(id);
            resolve();
          } });
        } });
      });
    }
    const paraHome = id === "bruno";
    const k = rapido ? 0.7 : 1;
    const fundo = fundoDe(id);
    const acento = acentoDe(id);
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 24;
    const lista = ag.lista;
    ag.recolhe();
    ag.voceVisivel(false);
    for (const a of lista) {
      a.ajustaVisivel();
      a.ferramenta("seta");
      a.etiqueta(null);
    }
    inicio = performance.now();
    return new Promise((resolve) => {
      const limpa = [];
      const tl = gsap.timeline({ onComplete: () => {
        if (corrente === estado && !estado.tl2) fecha();
      } });
      const estado = { tl, tl2: null, limpa, resolve, fecha: () => fecha() };
      corrente = estado;
      cortina.classList.add("ativa");
      Object.assign(tinta.style, {
        width: `${2 * R}px`,
        height: `${2 * R}px`,
        left: `${x - R}px`,
        top: `${y - R}px`,
        background: fundo,
        opacity: "1",
        borderRadius: "50%",
        boxShadow: `0 0 0 ${Math.round(R / 220) + 5}px ${acento}`
      });
      gsap.set(tinta, { scale: 0 });
      const fora = [[-60, -40], [innerWidth + 60, -40], [-60, innerHeight + 40], [innerWidth + 60, innerHeight + 40]];
      const perto = [[0, 0], [34, -28], [-38, -22], [28, 32]];
      lista.forEach((a, i) => a.poe(fora[i][0], fora[i][1]));
      const dVem = (paraHome ? 0.2 : 0.22) * k;
      lista.forEach((a, i) => tl.add(a.vai(x + perto[i][0], y + perto[i][1], { dur: dVem }), i * 0.025));
      const cor = ag.cor;
      const t0 = dVem + 0.02;
      tl.add(() => cor.ferramenta("balde"), t0 - 0.1);
      tl.add(cor.clica(), t0);
      const durTinta = (paraHome ? 0.34 : 0.4) * k;
      tl.to(tinta, { scale: 1, duration: durTinta, ease: EASE.cortina }, t0);
      tl.add(() => {
        const info = troca(id, { entrada: false });
        const tl2 = montaEntrada(info, { paraHome, x, y, estado, k: paraHome ? k : k * 0.8 });
        estado.tl2 = tl2;
        tl2.eventCallback("onComplete", () => {
          if (corrente === estado) fecha();
        });
      }, t0 + durTinta);
      function fecha() {
        if (corrente !== estado) return;
        corrente = null;
        estado.limpa.forEach((f) => {
          try {
            f();
          } catch {
          }
        });
        cortina.classList.remove("ativa");
        gsap.set(tinta, { clearProps: "all" });
        ag.recolhe();
        ag.voceVisivel(true);
        ultimaDuracao = performance.now() - inicio;
        aoFim?.(id);
        resolve();
      }
    });
  }
  function montaEntrada(info, { paraHome, x, y, estado, k }) {
    const tl = gsap.timeline();
    const { cor, tipo, forma, conteudo } = ag;
    tl.to(tinta, { opacity: 0, duration: 0.2 * k, ease: "power1.out" }, 0.02);
    const saida = (em) => {
      [cor, tipo, forma, conteudo].forEach((a, i) => {
        const dx = i % 2 ? innerWidth + 80 : -80, dy = i < 2 ? -60 : innerHeight + 60;
        tl.add(() => a.ferramenta("seta"), em + i * 0.025);
        tl.add(a.vai(dx, dy, { dur: (paraHome ? 0.26 : 0.3) * k, arco: 0.12, passa: 0, assenta: 0.01 }), em + i * 0.025);
      });
    };
    if (paraHome || !info?.titulo) {
      if (info?.entrada) tl.add(info.entrada, 0.02);
      saida(0.02);
      return tl;
    }
    const el = info.titulo;
    const novo = el.textContent.replace(/\s+/g, " ").trim();
    el.style.minHeight = `${el.getBoundingClientRect().height}px`;
    el.setAttribute("aria-label", novo);
    const dg = preparaDigitacao(el);
    dg.poe(0);
    const p0 = dg.ponto();
    tl.add(() => tipo.ferramenta("texto"), 0.04);
    tl.add(tipo.vai(p0.x + 1, p0.y, { dur: 0.24 * k }), 0.04);
    const prog = { t: 0 };
    const durDigita = Math.min(0.6, Math.max(0.3, dg.total * 0.016)) * k;
    tl.to(prog, {
      t: 1,
      duration: durDigita,
      ease: "power1.in",
      onUpdate: () => {
        dg.poe(Math.round(prog.t * dg.total));
        const c = dg.ponto();
        if (c) tipo.poe(c.x + 1, c.y);
      }
    }, 0.26 * k);
    const fechaTitulo = () => {
      dg.fecha();
      if (!el.isConnected) return;
      el.removeAttribute("aria-label");
      el.style.removeProperty("min-height");
    };
    tl.add(fechaTitulo, 0.26 * k + durDigita + 0.02);
    estado.limpa.push(fechaTitulo);
    if (info.linha) tl.fromTo(info.linha, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: EASE.reveal, clearProps: "opacity,transform" }, 0.4 * k);
    if (info.rotulo) tl.fromTo(info.rotulo, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: EASE.reveal, clearProps: "opacity,transform" }, 0.18 * k);
    const mold = info.moldura;
    let fimEntrada = 0.26 * k + durDigita + 0.1;
    if (mold) {
      const r = mold.getBoundingClientRect();
      const visivel = r.bottom > 0 && r.top < innerHeight;
      const rFinal = Math.min(parseFloat(getComputedStyle(mold).borderTopLeftRadius) || 0, Math.min(r.width, r.height) / 2);
      if (visivel) {
        const caixa = div("selecao-caixa");
        caixa.innerHTML = "<i></i><i></i><i></i><i></i>";
        Object.assign(caixa.style, { left: `${r.left - 1}px`, top: `${r.top - 1}px`, width: `${r.width + 2}px`, height: `${r.height + 2}px` });
        const alca = div("alca-raio");
        const valor = div("valor");
        const pos = (rr) => ({ x: r.left + 9 + rr * 0.42, y: Math.max(12, r.top + 9 + rr * 0.42) });
        const o = { r: 0 };
        tl.add(forma.vai(pos(0).x, pos(0).y, { dur: 0.26 * k }), 0.05);
        tl.add(() => {
          cortina.append(caixa, alca, valor);
          forma.ferramenta("raio");
          mold.style.setProperty("--f-raio-g", "0px");
          mold.style.transition = "none";
        }, 0.3 * k);
        tl.fromTo([caixa, alca, valor], { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.3 * k);
        tl.to(o, { r: rFinal, duration: 0.36 * k, ease: "power2.inOut", onUpdate: () => {
          mold.style.setProperty("--f-raio-g", `${o.r}px`);
          const p = pos(o.r);
          Object.assign(alca.style, { left: `${p.x}px`, top: `${p.y}px` });
          Object.assign(valor.style, { left: `${p.x + 14}px`, top: `${p.y + 10}px` });
          valor.textContent = `Raio ${Math.round(o.r)}`;
          forma.poe(p.x, p.y);
        } }, 0.38 * k);
        const tira = () => {
          caixa.remove();
          alca.remove();
          valor.remove();
          mold.style.removeProperty("--f-raio-g");
          mold.style.removeProperty("transition");
        };
        tl.to([caixa, alca, valor], { opacity: 0, duration: 0.12 }, 0.8 * k);
        tl.add(tira, 0.93 * k);
        estado.limpa.push(tira);
        const filhos = [...mold.children];
        gsap.set(filhos, { opacity: 0 });
        const fant = div("fantasma");
        const vf = div("valor");
        fant.append(vf);
        const de = { x: x - 60, y: y - 40, w: 120, h: 80 };
        const alvoH = Math.min(r.height, innerHeight - Math.max(0, r.top));
        const v = { t: 0 };
        tl.add(() => {
          conteudo.ferramenta("agarra");
          Object.assign(fant.style, { width: `${de.w}px`, height: `${de.h}px`, transform: `translate(${de.x}px, ${de.y}px)` });
          cortina.append(fant);
        }, 0.08 * k);
        tl.to(v, { t: 1, duration: 0.48 * k, ease: maoEase, onUpdate: () => {
          const s = v.t;
          const cx = (de.x + r.left) / 2 + 60, cy = Math.min(de.y, r.top) - 60;
          const a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, c = s * s;
          const px = a * de.x + b * cx + c * r.left, py = a * de.y + b * cy + c * r.top;
          const w = de.w + (r.width - de.w) * s, h = de.h + (alvoH - de.h) * s;
          fant.style.transform = `translate(${px}px, ${py}px)`;
          fant.style.width = `${w}px`;
          fant.style.height = `${h}px`;
          vf.textContent = `${Math.round(w)} × ${Math.round(r.height * s + de.h * (1 - s))}`;
          conteudo.poe(px + 16, py + 12);
        } }, 0.1 * k);
        tl.add(() => conteudo.ferramenta("mao"), 0.58 * k);
        tl.fromTo(filhos, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.4)", clearProps: "opacity,transform" }, 0.58 * k);
        tl.to(fant, { opacity: 0, duration: 0.14 }, 0.62 * k);
        tl.add(() => fant.remove(), 0.8 * k);
        estado.limpa.push(() => {
          fant.remove();
          gsap.set(filhos, { clearProps: "opacity,transform" });
        });
        fimEntrada = Math.max(fimEntrada, 0.8 * k);
      }
    }
    tl.add(() => cor.ferramenta("seta"), 0.2);
    saida(Math.max(0.3, fimEntrada - 0.14));
    return tl;
  }
  return { vai, finaliza, get emCurso() {
    return !!corrente;
  }, get ultimaDuracao() {
    return ultimaDuracao;
  } };
}
export {
  criaTransicao
};
