import { gsap, $, $$, reduz, prende, faixa } from "../motion.js";
function inicia(secao) {
  if (secao.hidden || "fundido" in secao.dataset || reduz) return () => {
  };
  const desfaz = [];
  for (const f of $$("[data-faixa]", secao)) desfaz.push(faixa(f, { sentido: +f.dataset.sentido || 1, velocidade: 58 }));
  const cartao = $("[data-pino-cartao]", secao);
  prende(secao, {
    telas: 1,
    folga: 0.6,
    palco: $(".pino-palco", secao),
    monta: (t) => {
      t.fromTo(cartao, { scale: 1.5 }, { scale: 1, duration: 0.8, ease: "power2.out" }, 0);
      t.fromTo($$(".faixa", secao), { opacity: 0, y: (k) => k ? 60 : -60 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.05 }, 0.15);
      t.fromTo($(".pino-rotulo", secao), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.5);
    }
  });
  return () => desfaz.forEach((f) => f?.());
}
export {
  inicia
};
