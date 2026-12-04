const REVELA = 2.35;
const TOTAL = 2.8;
function inicia(el, app) {
  const html = document.documentElement;
  if (!el || !html.classList.contains("abre")) {
    app.abriu();
    return () => {
    };
  }
  const anim = el.getAnimations?.().find((a) => a.animationName === "ab-fim");
  const passou = anim && typeof anim.currentTime === "number" ? anim.currentTime / 1e3 : performance.now() / 1e3;
  const t1 = setTimeout(() => app.abriu(), Math.max(0, (REVELA - passou) * 1e3));
  const t2 = setTimeout(() => {
    el.replaceChildren();
    el.style.display = "none";
  }, Math.max(0, (TOTAL + 0.1 - passou) * 1e3));
  return () => {
    clearTimeout(t1);
    clearTimeout(t2);
  };
}
export {
  inicia
};
