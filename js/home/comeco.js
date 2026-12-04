import { gsap, $, $$, reduz, chega } from "../motion.js";
import { varre, cresceBarras, sobeESolta } from "./sobre.js";
const dois = (n) => String(n).padStart(2, "0");
function inicia(secao) {
  const desfaz = [];
  const itens = $$(".comeco-barras > li", secao);
  const botoes = itens.map((li) => $(".comeco-barra", li));
  const cartao = $("#comeco-cartao", secao) || $(".comeco-cartao", secao);
  const miolo = cartao && $("[data-cartao-miolo]", cartao);
  const campo = (k) => cartao && $(`[data-cartao-${k}]`, cartao);
  const mq = matchMedia("(max-width: 860px)");
  let modo = "", atual = 0, troca = null;
  const preenche = (i) => {
    const li = itens[i], b = botoes[i];
    campo("grupo").textContent = li.dataset.grupo || "";
    campo("ano").textContent = $(".rotulo", b)?.textContent || "";
    campo("nome").textContent = $("b", b)?.textContent || "";
    campo("linha").textContent = $(".comeco-linha", li)?.textContent || "";
    campo("indice").textContent = dois(i + 1);
  };
  const mostra = (i, { seco = false } = {}) => {
    if (!cartao || i === atual && !seco) return;
    botoes.forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
    atual = i;
    troca?.kill();
    const sobe = [miolo, campo("indice"), $(".comeco-cartao-rot", cartao)].filter(Boolean);
    if (seco || reduz) {
      preenche(i);
      gsap.set(sobe, { clearProps: "opacity,transform" });
      return;
    }
    troca = gsap.timeline().to(sobe, { y: -10, opacity: 0, duration: 0.16, ease: "power2.in" }).add(() => preenche(i)).fromTo(sobe, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "reveal", stagger: 0.04, clearProps: "opacity,transform" });
  };
  const abre = (i) => {
    itens.forEach((li, k) => {
      const sim = k === i && !li.classList.contains("aberta");
      li.classList.toggle("aberta", sim);
      botoes[k].setAttribute("aria-expanded", sim ? "true" : "false");
      if (sim && !reduz) {
        const l = $(".comeco-linha", li);
        if (l) gsap.fromTo(l, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "reveal", clearProps: "opacity,transform" });
      }
    });
  };
  const poeModo = () => {
    const novo = mq.matches || !cartao ? "sanfona" : "cartao";
    if (novo === modo) return;
    modo = novo;
    secao.dataset.comeco = modo;
    botoes.forEach((b) => {
      b.removeAttribute("aria-current");
      b.removeAttribute("aria-expanded");
    });
    itens.forEach((li) => li.classList.remove("aberta"));
    if (modo === "cartao") {
      cartao.hidden = false;
      mostra(atual, { seco: true });
      mede();
    } else {
      if (cartao) cartao.hidden = true;
      abre(atual);
    }
  };
  const mede = () => {
    if (modo !== "cartao" || !cartao) return;
    cartao.style.minHeight = "0px";
    let alto = 0;
    itens.forEach((_, i) => {
      preenche(i);
      alto = Math.max(alto, cartao.offsetHeight);
    });
    preenche(atual);
    cartao.style.minHeight = `${Math.ceil(alto)}px`;
  };
  let larguraAntes = innerWidth;
  const aoRedimensionar = () => {
    if (innerWidth !== larguraAntes) {
      larguraAntes = innerWidth;
      mede();
    }
  };
  poeModo();
  mq.addEventListener("change", poeModo);
  addEventListener("resize", aoRedimensionar);
  document.fonts?.ready.then(() => {
    if (cartao?.isConnected) mede();
  });
  const ouvintes = [];
  const ouve = (el, ev, fn) => {
    el.addEventListener(ev, fn);
    ouvintes.push(() => el.removeEventListener(ev, fn));
  };
  botoes.forEach((b, i) => {
    ouve(b, "pointermove", (e) => {
      if (modo === "cartao" && e.pointerType === "mouse" && (e.movementX || e.movementY)) mostra(i);
    });
    ouve(b, "focus", () => {
      if (modo === "cartao") mostra(i);
    });
    ouve(b, "click", () => {
      if (modo === "cartao") mostra(i);
      else {
        atual = i;
        abre(i);
      }
    });
  });
  const rot = varre($(".comeco-rotulo", secao), { inicio: "top 88%" });
  desfaz.push(rot.desfaz);
  const titulo = $("[data-comeco-titulo]", secao);
  sobeESolta(titulo, { inicio: "top 86%" });
  const ol = $(".comeco-barras", secao);
  if (ol && botoes.length) desfaz.push(cresceBarras(botoes, { gatilho: ol, inicio: "top 92%", dur: 1.7 }));
  if (cartao && modo === "cartao") {
    chega([cartao], { gatilho: ol, inicio: "top 82%", y: 40, atraso: 0.25 });
    const rc = varre($(".comeco-cartao-rot", cartao), { gatilho: ol, inicio: "top 82%", atraso: 0.6 });
    desfaz.push(rc.desfaz);
  }
  return () => {
    troca?.kill();
    mq.removeEventListener("change", poeModo);
    removeEventListener("resize", aoRedimensionar);
    if (cartao) cartao.style.minHeight = "";
    ouvintes.forEach((f) => f());
    desfaz.forEach((d) => {
      try {
        d();
      } catch {
      }
    });
    delete secao.dataset.comeco;
    botoes.forEach((b) => {
      b.removeAttribute("aria-current");
      b.removeAttribute("aria-expanded");
    });
    itens.forEach((li) => li.classList.remove("aberta"));
    if (cartao) cartao.hidden = true;
  };
}
export {
  inicia
};
