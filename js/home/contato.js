import { gsap, $, $$, magnetico, chega, reduz, EASE } from "../motion.js";
function inicia(secao) {
  const email = $(".contato-email", secao);
  const desfaz = [];
  if (!reduz && email && email.firstChild?.nodeType === 3) {
    const original = email.firstChild;
    const texto = original.textContent;
    const letras = document.createElement("span");
    letras.setAttribute("aria-hidden", "true");
    letras.innerHTML = [...texto].map((c) => `<span class="letra">${c}</span>`).join("");
    email.setAttribute("aria-label", `${texto}, clique pra copiar`);
    original.replaceWith(letras);
    gsap.fromTo(letras.querySelectorAll(".letra"), { yPercent: 110, opacity: 0 }, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: EASE.reveal,
      stagger: 0.02,
      scrollTrigger: { trigger: secao, start: "top 80%", once: true }
    });
    desfaz.push(() => {
      letras.replaceWith(document.createTextNode(texto));
      email.removeAttribute("aria-label");
    });
  }
  chega([$(".contato-dica", secao), ...$$(".contato-links > *", secao)], { gatilho: secao, inicio: "top 75%", y: 18, atraso: 0.3 });
  for (const b of $$(".contato-links .botao")) desfaz.push(magnetico(b));
  return () => desfaz.forEach((f) => f && f());
}
export {
  inicia
};
