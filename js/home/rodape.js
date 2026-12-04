import { gsap, ScrollTrigger, $, $$, reduz, sobeLinhas, chega, faixa, magnetico, profundidade, segue, EASE } from "../motion.js";
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const assenta = (v) => 1 - Math.pow(1 - v, 1.35);
function inicia(secao, app) {
  const campo = $(".rodape-campo", secao);
  const cartao = $("[data-rodape-cartao]", secao);
  const titulo = $("[data-rodape-titulo]", secao);
  const colunas = $(".rodape-colunas", secao);
  const links = $$(".rodape-col .rotulo, .rodape-col li", secao);
  const figura = $("[data-rodape-figura]", secao);
  const miolo = $("[data-rodape-miolo]", secao);
  const pilula = $("[data-rodape-pilula]", secao);
  const botao = $(".rodape-botao", secao);
  const faixaEl = $("[data-faixa]", secao);
  const desf = [];
  if (botao) desf.push(magnetico(botao));
  if (faixaEl) desf.push(faixa(faixaEl, { velocidade: 55, sentido: 1 }));
  if (reduz || !cartao) return () => desf.forEach((f) => f && f());
  let offCartao = 0;
  const distCartao = () => Math.min(innerHeight * 0.16, 150);
  desf.push(segue(campo, { inicio: "top bottom", fim: "top 40%", aoValor: (v) => {
    offCartao = v >= 1 ? 0 : (1 - assenta(v)) * distCartao();
    cartao.style.transform = offCartao ? `translate3d(0, ${offCartao.toFixed(1)}px, 0)` : "";
  } }));
  desf.push(() => {
    cartao.style.transform = "";
  });
  if (titulo && !ScrollTrigger.isInViewport(titulo, 0.15)) {
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(titulo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: true }, 0);
    sobeLinhas(titulo, { timeline: tl, posicao: 0, duracao: 1.2 });
    ScrollTrigger.create({ trigger: campo || cartao, start: "top 85%", once: true, onEnter: () => tl.play() });
    desf.push(() => {
      tl.kill();
      gsap.set(titulo, { clearProps: "opacity,visibility" });
    });
  }
  if (links.length) chega(links, { gatilho: colunas, inicio: "top 86%", y: 18, stagger: 0.035, atraso: 0.15 });
  if (figura && miolo) {
    const rolY = () => app.rolagem ? app.rolagem() : scrollY;
    const topoNatural = () => figura.getBoundingClientRect().top - offCartao + rolY();
    const maxRol = () => ScrollTrigger.maxScroll(window);
    const de = () => topoNatural() - innerHeight * 0.98;
    const ate = () => Math.max(de() + 30, Math.min(topoNatural() - innerHeight * 0.42, maxRol() - 40));
    const curso = () => figura.offsetHeight * 0.82;
    let letras = [], bordas = [], largura = 0, padDir = 0;
    if (pilula) {
      const texto = pilula.textContent;
      pilula.textContent = "";
      letras = [...texto].map((c) => {
        const i = document.createElement("i");
        i.textContent = c;
        pilula.append(i);
        return i;
      });
      desf.push(() => {
        pilula.textContent = texto;
        pilula.style.clipPath = "";
      });
    }
    const mede = () => {
      largura = pilula.offsetWidth;
      padDir = parseFloat(getComputedStyle(pilula).paddingRight) || 0;
      bordas = letras.map((i) => i.offsetLeft + i.offsetWidth);
    };
    const raio = () => getComputedStyle(pilula).borderRadius;
    const corta = (k) => {
      const dir = k >= letras.length ? 0 : Math.max(0, largura - (bordas[Math.max(0, k - 1)] + padDir));
      pilula.style.clipPath = `inset(0 ${dir.toFixed(1)}px 0 0 round ${raio()})`;
      letras.forEach((l, j) => {
        l.style.opacity = j < k ? "" : "0";
      });
    };
    let etiqueta = null, aberta = true;
    const abre = () => {
      if (aberta || !pilula) return;
      aberta = true;
      etiqueta?.kill();
      mede();
      const n = { k: 1 };
      corta(1);
      etiqueta = gsap.timeline().fromTo(pilula, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.34, ease: "back.out(2.4)" }).to(n, { k: letras.length, duration: (letras.length - 1) * 0.045, ease: "none", onUpdate: () => corta(Math.round(n.k)) }, 0.06);
    };
    const fecha = () => {
      if (!aberta || !pilula) return;
      aberta = false;
      etiqueta?.kill();
      etiqueta = null;
      gsap.set(pilula, { opacity: 0, scale: 0.6 });
    };
    const pinta = (v) => {
      const off = v >= 1 ? 0 : (1 - assenta(v)) * curso();
      miolo.style.transform = off ? `translate3d(0, ${off.toFixed(1)}px, 0)` : "";
      if (v >= 0.97) abre();
      else if (v < 0.5) fecha();
    };
    if (figura.getBoundingClientRect().top > innerHeight * 0.9) {
      fecha();
      desf.push(segue(figura, { inicio: de, fim: ate, aoValor: pinta, snap: 0.55, livre: 0.3 }));
      desf.push(() => {
        miolo.style.transform = "";
        etiqueta?.kill();
        if (pilula) {
          gsap.set(pilula, { clearProps: "opacity,transform" });
          pilula.style.clipPath = "";
          letras.forEach((l) => {
            l.style.opacity = "";
          });
        }
      });
    }
    desf.push(profundidade(cartao, [{ el: miolo, prof: 0.55 }]));
  }
  return () => desf.forEach((f) => f && f());
}
export {
  inicia
};
