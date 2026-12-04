import indice from "./dados/indice.js";
import bruno from "./dados/bruno.js";
import * as monta from "./monta.js";
const $ = (s) => document.querySelector(s);
async function carregaTema(id) {
  let d;
  try {
    d = (await import(`./dados/${id}.js`))?.default;
  } catch (e) {
    if (!(e instanceof TypeError && /fetch|import/i.test(e.message))) console.warn(`[${id}] js/dados/${id}.js não carregou:`, e);
    return null;
  }
  if (!d || d.id !== id) {
    console.warn(`[${id}] js/dados/${id}.js não exporta um tema com id "${id}"`);
    return null;
  }
  try {
    monta.frame({ id, dados: d });
    monta.caso(d, []);
    monta.partesDaMidia(d);
    monta.ficha(d);
  } catch (e) {
    console.warn(`[${id}] os dados não montam:`, e);
    return null;
  }
  return d;
}
function ligaEstilos(d) {
  const lista = Array.isArray(d.estilos) && d.estilos.length ? d.estilos : [`${d.id}.tokens.css`];
  const prontos = lista.map((nome) => new Promise((ok) => {
    const href = `css/temas/${nome}`;
    if (document.querySelector(`link[href="${href}"]`)) return ok();
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    l.onload = l.onerror = () => ok();
    document.head.append(l);
  }));
  if (d.css) {
    const s = document.createElement("style");
    s.dataset.tema = d.id;
    s.textContent = d.css;
    document.head.append(s);
  }
  return Promise.all(prontos);
}
function acentoLegivel(ids) {
  const cv = document.createElement("canvas").getContext("2d");
  const rgb = (c) => {
    cv.fillStyle = "#000";
    cv.fillStyle = c;
    const h = cv.fillStyle;
    return h.startsWith("#") ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : null;
  };
  const lum = (v) => {
    const [r, g, b] = v.map((x) => x / 255).map((x) => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const razao = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const hex = (v) => `#${v.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("")}`;
  const sonda = document.createElement("div");
  sonda.style.cssText = "position:absolute;visibility:hidden";
  document.body.append(sonda);
  const palco = document.createElement("div");
  palco.dataset.papel = "palco";
  sonda.append(palco);
  const regras = [];
  for (const id of ids) {
    const deste = [];
    let precisa = false;
    for (const [lugar, sel] of [[sonda, `:where([data-cor="${id}"])`], [palco, `:where([data-papel="palco"][data-cor="${id}"], [data-papel="palco"] [data-cor="${id}"])`]]) {
      const s = document.createElement("i");
      s.dataset.cor = id;
      lugar.append(s);
      const cs = getComputedStyle(s);
      const t = (k) => rgb(cs.getPropertyValue(k).trim());
      const [ac, tx, fu, su, dado] = [t("--c-acento"), t("--c-tinta"), t("--c-fundo"), t("--c-superficie"), t("--c-acento-texto")];
      s.remove();
      if (!ac || !tx || !fu || !su || !dado) continue;
      let valor = "var(--c-acento)";
      if (Math.min(razao(dado, fu), razao(dado, su)) < 4.5) {
        for (let k = 0.1; k <= 1.001; k += 0.05) {
          const mix = ac.map((c, i) => c + (tx[i] - c) * k);
          if (Math.min(razao(mix, fu), razao(mix, su)) >= 4.5) {
            valor = hex(mix);
            precisa = true;
            break;
          }
        }
      }
      deste.push(`${sel} { --c-acento-texto: ${valor}; }`);
    }
    if (precisa) regras.push(...deste);
  }
  sonda.remove();
  if (regras.length) {
    const st = document.createElement("style");
    st.textContent = regras.join("\n");
    document.head.append(st);
  }
}
async function carregaTemas() {
  const temas = /* @__PURE__ */ new Map([["bruno", bruno]]);
  const achados = await Promise.all(indice.map((i) => carregaTema(i.id)));
  const ordem = indice.map((item, k) => ({ ...item, dados: achados[k] || null }));
  for (const o of ordem) if (o.dados) temas.set(o.id, o.dados);
  await Promise.all([...temas.values()].filter((d) => d.id !== "bruno").map(ligaEstilos));
  acentoLegivel([...temas.keys()]);
  try {
    const v = (await import("./dados/videos.js")).default;
    monta.defineVideos(Array.isArray(v) ? v : []);
  } catch {
  }
  let outros = null;
  try {
    outros = (await import("./dados/outros.js")).default;
  } catch {
  }
  return { temas, ordem, bruno, outros, videos: [...await import("./dados/videos.js").then((m) => m.default).catch(() => [])] };
}
function token(id, prop, { palco = false } = {}) {
  const raiz = document.createElement("div");
  raiz.style.cssText = "position:absolute;visibility:hidden";
  if (palco) raiz.dataset.papel = "palco";
  const s = document.createElement("i");
  s.dataset.cor = id;
  s.dataset.forma = id;
  s.dataset.tipo = id;
  raiz.append(s);
  document.body.append(raiz);
  const v = getComputedStyle(s).getPropertyValue(prop).trim();
  raiz.remove();
  return v;
}
export {
  carregaTemas,
  token
};
