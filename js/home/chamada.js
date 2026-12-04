import { gsap, ScrollTrigger, $, $$, reduz, sobeLinhas, magnetico, EASE } from "../motion.js";
function inicia(secao, app) {
  const rotulo = $(".chamada-rotulo", secao);
  const titulo = $("[data-chamada-titulo]", secao);
  const caixa = $(".chamada-botoes", secao);
  const botoes = $$(".chamada-botoes .botao", secao);
  const email = $(".chamada-email", secao);
  const desf = [];
  for (const b of botoes) desf.push(magnetico(b));
  if (reduz || !caixa) return () => desf.forEach((f) => f && f());
  if (!ScrollTrigger.isInViewport(titulo || caixa, 0.1)) {
    const tl = gsap.timeline({ paused: true, onComplete: () => gsap.set([...botoes, email].filter(Boolean), { clearProps: "transform,opacity" }) });
    if (rotulo) tl.fromTo(rotulo, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE.reveal, immediateRender: true }, 0);
    if (titulo) sobeLinhas(titulo, { timeline: tl, posicao: 0.06, duracao: 1.2 });
    tl.fromTo(botoes, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.reveal, stagger: 0.08, immediateRender: true }, 0.5);
    if (email) tl.fromTo(email, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: EASE.reveal, immediateRender: true }, 0.72);
    ScrollTrigger.create({ trigger: titulo || caixa, start: "top 84%", once: true, onEnter: () => tl.play() });
  }
  const C = app?.cursores;
  if (C?.pegar && C?.saem) {
    let tl = null;
    const varre = () => {
      tl?.kill();
      const solta = C.pegar("chamada");
      C.lista.forEach((a) => {
        a.solta();
        a.etiqueta(null);
        a.ferramenta("seta");
      });
      tl = C.saem().add(solta);
    };
    ScrollTrigger.create({ trigger: secao, start: "top 70%", end: "bottom top", onEnter: varre, onEnterBack: varre });
    desf.push(() => {
      tl?.kill();
      C.soltar?.("chamada");
    });
  }
  return () => desf.forEach((f) => f && f());
}
export {
  inicia
};
