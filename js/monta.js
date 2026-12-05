const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const attr = esc;
const ICONE = {
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.6v10.8L13 8z" fill="currentColor"/></svg>'
};
const nomeCurto = (d) => d?.nomeCurto || d?.nome || "";
function amostra(d) {
  if (!d) return "#B5B5B5";
  if (d.amostra) return d.amostra;
  const c = d.sistema?.cores || [];
  return (c.find((x) => /acento/i.test(x.papel || "")) || c[0])?.hex || "#B5B5B5";
}
const fato = (d, rotulo) => d?.fatos?.find((f) => f.rotulo?.toLowerCase() === rotulo)?.valor;
const papelDe = (d) => d?.papel || fato(d, "papel") || "";
const anoDe = (d) => d?.ano || fato(d, "período") || fato(d, "periodo") || "";
function miniPadrao(d) {
  const t = nomeCurto(d);
  return `<span class="mini"><span class="mini-nav"><i></i><i></i><i></i></span><span class="mini-titulo">${esc(t)}</span><span class="mini-pe"><span class="mini-botao"></span><span class="mini-cartoes"><i></i><i></i></span></span></span>`;
}
function frame(item) {
  const d = item.dados;
  const nome = d ? nomeCurto(d) : item.nome;
  if (!d) {
    return `<button class="frame" type="button" disabled data-id="${attr(item.id)}" aria-label="${attr(nome)}, em breve">
      <span class="frame-rotulo"><b>${esc(nome)}</b></span>
      <span class="frame-caixa"><span class="frame-tela"><span class="frame-embreve">em breve</span></span></span></button>`;
  }
  let mini = "";
  try {
    mini = typeof d.miniatura === "function" ? d.miniatura() : miniPadrao(d);
  } catch (e) {
    console.warn(`[${d.id}] miniatura`, e);
    mini = miniPadrao(d);
  }
  return `<button class="frame" type="button" data-id="${attr(d.id)}" aria-pressed="false" aria-label="Trocar o site para ${attr(nome)}">
    <span class="frame-rotulo"><b>${esc(nome)}</b><span>${esc(anoDe(d).replace(/\s*–\s*hoje/i, ""))}</span></span>
    <span class="frame-caixa"><span class="frame-tela" data-proprio data-cor="${attr(d.id)}" data-tipo="${attr(d.id)}" data-forma="${attr(d.id)}">${mini}</span>
    <span class="alcas" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="medida" aria-hidden="true"></span></span></button>`;
}
function indice(ordem) {
  const linhas = ordem.filter((i) => i.dados).map(({ dados: d }) => `<li><button class="indice-linha" type="button" data-id="${attr(d.id)}">
    <span class="indice-nome" data-proprio data-tipo="${attr(d.id)}">${esc(d.nome)}</span><span class="indice-frase">${esc(d.frase)}</span>
    <span class="indice-papel">${esc(papelDe(d))}</span><span class="indice-ano">${esc(anoDe(d))}</span></button></li>`).join("");
  return `<h2 class="quadro-rotulo" id="caso-titulo" data-bloco tabindex="-1">Trabalhos</h2><div class="quadro quadro--indice" data-bloco><ol class="indice" data-indice>${linhas}</ol></div>`;
}
const VIDEOS = /* @__PURE__ */ new Map();
function defineVideos(lista) {
  VIDEOS.clear();
  for (const v of lista || []) if (v?.id) VIDEOS.set(v.id, v);
}
const retrato = (m) => !!m && +m.altura > +m.largura * 1.15;
const alta = (p) => p.tipo === "tela" && retrato(p.midia) || p.tipo === "video";
const larga = (p) => p.tipo === "vivo" || p.tipo === "tela" || p.tipo === "video";
const lim = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v || a)));
function grade(provas) {
  if (provas.some((p) => p.largura || p.altura)) return provas.map((p) => ({ w: lim(p.largura || 6, 4, 12), h: lim(p.altura || 1, 1, 3) }));
  const g = [];
  let i = 0;
  const n = provas.length;
  while (i < n) {
    const [a, b, c] = [provas[i], provas[i + 1], provas[i + 2]];
    if (a && b && c && alta(a) && !alta(b) && !alta(c)) {
      g.push({ w: 7, h: 2 }, { w: 5, h: 1 }, { w: 5, h: 1 });
      i += 3;
      continue;
    }
    if (a && b && c && !alta(a) && !alta(b) && alta(c)) {
      g.push({ w: 5, h: 1 }, { w: 5, h: 1 }, { w: 7, h: 2 });
      i += 3;
      continue;
    }
    if (a && b) {
      const [wa, wb] = larga(a) === larga(b) ? [6, 6] : larga(a) ? [7, 5] : [5, 7];
      g.push({ w: wa, h: 1 }, { w: wb, h: 1 });
      i += 2;
      continue;
    }
    g.push({ w: 12, h: 1 });
    i++;
  }
  return g;
}
const larguras = (provas) => grade(provas).map((x) => x.w);
function img(m, lazy = true) {
  return `<img src="${attr(m.src)}" alt="${attr(m.alt)}" ${m.largura ? `width="${+m.largura}" height="${+m.altura}"` : ""} ${lazy ? 'loading="lazy" ' : ""}decoding="async">`;
}
const SVG_INFO = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.3v3.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="5" r=".95" fill="currentColor"/></svg>';
const info = (texto, rotulo = "De onde vem") => texto ? `<button class="info" type="button" aria-label="${attr(rotulo)}" aria-describedby="balao" data-info="${attr(texto)}">${SVG_INFO}</button>` : "";
const TIPO_PROVA = { tela: "Tela", vivo: "Peça viva", video: "Vídeo", sistema: "Sistema", numero: "Número" };
const dois = (n) => String(n).padStart(2, "0");
function prova(p, g, d, i) {
  const tipo = TIPO_PROVA[p.tipo] ? p.tipo : "sistema";
  const n = dois(i + 1);
  const largo = tipo !== "numero" && +p.largura >= 10;
  const titulo = esc(p.titulo);
  const coresSis = tipo === "sistema" ? (d.sistema?.cores || []).slice(0, 6) : [];
  const papeis = coresSis.filter((c) => c.papel).map((c) => `${c.nome}: ${c.papel}`).join("; ");
  const textoInfo = [p.fonte, papeis && `Papéis: ${papeis}.`].filter(Boolean).join(" ");
  const fonte = info(textoInfo, p.fonte ? `De onde vem: ${p.titulo || "a prova"}` : `Papéis das cores: ${p.titulo || "a paleta"}`);
  const regua = `<div class="cap-regua" aria-hidden="true"><span class="cap-regua-n">${n}</span><span class="cap-regua-fio"><i class="cap-regua-linha"></i></span><span class="cap-regua-tipo">${TIPO_PROVA[tipo]}</span></div>`;
  let midia = "";
  if (tipo === "tela" && p.midia?.src) {
    const r = retrato(p.midia);
    const w = !r && +p.midia.largura ? ` style="--cap-img-w: ${+p.midia.largura}px"` : "";
    midia = `<figure class="${r ? "prova-midia cap-tela cap-tela--retrato" : "prova-tela cap-tela"}"${w}>${img(p.midia)}</figure>`;
  } else if (tipo === "video") {
    const v = VIDEOS.get(p.midia?.id) || {};
    const src = p.midia?.src || v.src;
    const capa = p.midia?.capa || v.capa;
    const dentro = src ? video({ titulo: p.titulo, src, capa }, { solto: true }) : capa ? `<img src="${attr(capa)}" alt="${attr(p.midia?.alt || "")}" loading="lazy" decoding="async">` : "";
    if (dentro) midia = `<div class="prova-midia cap-video">${dentro}</div>`;
  } else if (tipo === "vivo") {
    let h = "";
    try {
      h = typeof p.html === "function" ? p.html() : "";
    } catch (e) {
      console.warn(`[${d.id}] prova viva`, e);
    }
    midia = h ? `<div class="prova-vivo" data-liga="${i}" role="img" aria-label="${attr(p.alt || p.titulo)}">${h}</div>` : '<div class="prova-vivo prova-vivo--vazia so-dev" aria-hidden="true"><span>peça viva em preparo</span></div>';
  }
  const corpo = p.texto ? esc(p.texto) : "";
  let miolo;
  if (tipo === "numero") {
    miolo = `<div class="cap-objeto"><h3 class="prova-numero">${titulo}</h3></div>${corpo || fonte ? `<p class="cap-corpo">${corpo}${fonte ? ` ${fonte}` : ""}</p>` : ""}`;
  } else {
    let dentro = "";
    if (tipo === "sistema") {
      if (coresSis.length) dentro = `<ul class="paleta" aria-label="Paleta">${coresSis.map((c) => `<li><i style="background:${attr(c.hex)}"></i><b>${esc(c.nome)}</b>${c.papel ? `<small class="so-leitor">: ${esc(c.papel)}</small>` : ""}</li>`).join("")}</ul>`;
    } else if (midia) dentro = `<div class="cap-quadro">${midia}<span class="cap-cortina" aria-hidden="true"></span></div>`;
    miolo = `<span class="cap-num" aria-hidden="true">${n}</span><div class="cap-tit"><h3 class="cap-titulo">${titulo}</h3>${fonte}</div>` + (corpo ? `<p class="cap-corpo">${corpo}</p>` : "") + (dentro ? `<div class="cap-midia${tipo === "sistema" ? " cap-midia--paleta" : ""}">${dentro}</div>` : "");
  }
  const classe = `prova cap cap--${largo ? "largo" : "normal"} cap--${tipo}${tipo !== "numero" && !miolo.includes("cap-midia") ? " cap--sem-midia" : ""}`;
  return `<article class="${classe}" data-bloco data-tipo-prova="${tipo}" data-cap="${n}">${regua}${miolo}</article>`;
}
function resultado(d) {
  const r = (d.resultado || []).filter((x) => x?.valor);
  if (!r.length) return "";
  const curto = r.every((x) => String(x.valor).trim().length <= 4);
  return `<dl class="resultado${curto ? " resultado--curto" : ""}">${r.map((x) => `<div><dt>${esc(x.valor)}</dt><dd><span class="resultado-legenda">${esc(x.rotulo)}${x.fonte ? ` ${info(x.fonte, `De onde vem: ${x.valor}`)}` : ""}</span></dd></div>`).join("")}</dl>`;
}
function processo(d) {
  const p = (d.processo || []).filter((x) => x?.titulo);
  if (!p.length) return "";
  return `<div class="quadro" data-bloco><ol class="processo">${p.map((x, i) => `<li><span class="processo-n">${i + 1}</span><b>${esc(x.titulo)}</b><span>${esc(x.texto)}</span></li>`).join("")}</ol></div>`;
}
function caso(d, ordem) {
  if (d.id === "bruno") return indice(ordem);
  const fatos = (d.fatos || []).map((f) => `<div class="fato"><dt>${esc(f.rotulo)}</dt><dd>${esc(f.valor)}</dd></div>`).join("");
  const provas = d.provas || [];
  const g = grade(provas);
  const links = (d.links || []).map((l) => `<a class="botao botao--linha" href="${attr(l.href)}" target="_blank" rel="noopener" data-bloco>${esc(l.rotulo)}</a>`).join("");
  return `<h2 class="quadro-rotulo" id="caso-titulo" data-bloco tabindex="-1">${esc(d.nome)}</h2>
    <div class="quadro caso-cab" data-bloco><p class="caso-frase" data-bloco="titulo">${esc(d.frase)}</p>${fatos ? `<dl class="fatos">${fatos}</dl>` : ""}${resultado(d)}</div>
    <div class="provas">${provas.map((p, i) => prova(p, g[i], d, i)).join("")}</div>
    ${processo(d)}
    ${links ? `<div class="caso-links">${links}</div>` : ""}`;
}
const AGENTES_INSP = [["Cor", "#F24E1E"], ["Tipo", "#A259FF"], ["Forma", "#0ACF83"], ["Conteúdo", "#1ABCFE"]];
function inspetorHTML(d) {
  const s = d.sistema || {};
  const cores = (s.cores || []).slice(0, 4).map((c) => `<li><i style="background:${attr(c.hex)}"></i><span>${esc(c.nome)}</span><code>${esc(String(c.hex).toUpperCase())}</code></li>`).join("");
  const t = s.tipo || {};
  const f = s.forma || {};
  const peso = String(t.pesos || "").match(/\d{3}/)?.[0] || "";
  const forma = [f.raio && `cantos de ${f.raio}`, f.borda && `borda de ${f.borda}`].filter(Boolean).join(", ");
  const agentes = d.id === "bruno" ? `<div class="insp-grupo"><p class="insp-rot">Agentes</p><p class="insp-agentes">${AGENTES_INSP.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</p></div>` : "";
  return `<div class="insp">
    <p class="insp-nome">${esc(d.nome)}<span>Sistema</span></p>
    ${cores ? `<div class="insp-grupo"><p class="insp-rot">Cor</p><ul class="insp-cores">${cores}</ul></div>` : ""}
    ${t.familia ? `<div class="insp-grupo"><p class="insp-rot">Tipo</p><p class="insp-tipo"><span class="insp-aa" aria-hidden="true">Aa</span><span>${esc(t.familia)}<small>${esc(peso ? `${peso} nos títulos` : t.pesos || "")}</small></span></p></div>` : ""}
    ${forma ? `<div class="insp-grupo"><p class="insp-rot">Forma</p><p class="insp-forma"><i aria-hidden="true"></i><span>${esc(forma)}${f.degrau && f.degrau !== "0" ? `<small>degrau de ${esc(f.degrau)}</small>` : ""}</span></p></div>` : ""}
    ${agentes}
  </div>`;
}
function partesDaMidia(d) {
  const m = d?.hero?.midia;
  if (!d) return { classe: "", html: "", rotulo: "" };
  if (m?.tipo === "vivo") {
    let h = "";
    try {
      h = typeof m.html === "function" ? m.html() : "";
    } catch (e) {
      console.warn(`[${d.id}] mídia viva`, e);
    }
    return { classe: "moldura--vivo", html: h, rotulo: m.alt || d.nome };
  }
  if (m?.tipo === "imagem" && m.src) {
    const retrato2 = +m.altura > +m.largura * 1.15;
    return { classe: `moldura--imagem${retrato2 ? " moldura--retrato" : ""}`, html: `<img src="${attr(m.src)}" alt="${attr(m.alt)}" ${m.largura ? `width="${+m.largura}" height="${+m.altura}"` : ""} decoding="async">`, rotulo: "" };
  }
  if (m?.tipo === "video" && m.src) return { classe: "moldura--video", html: video({ titulo: m.alt || d.nome, src: m.src, capa: m.capa }, { legenda: false, solto: true }), rotulo: "" };
  return { classe: "moldura--inspetor", html: inspetorHTML(d), rotulo: `Sistema de ${d.nome}` };
}
function vesteMoldura(slot, d) {
  let mold = slot.querySelector(":scope > .moldura");
  if (!mold) {
    mold = document.createElement("div");
    slot.replaceChildren(mold);
  }
  const p = partesDaMidia(d);
  mold.className = `moldura ${p.classe}`;
  if (p.rotulo) {
    mold.setAttribute("role", "img");
    mold.setAttribute("aria-label", p.rotulo);
  } else {
    mold.removeAttribute("role");
    mold.removeAttribute("aria-label");
  }
  mold.innerHTML = p.html;
  return mold;
}
function video(v, { legenda = true, solto = false } = {}) {
  const capa = v.capa ? `<img src="${attr(v.capa)}" alt="" loading="lazy" decoding="async">` : "";
  const botao = `<button class="video-capa" type="button" data-src="${attr(v.src)}" aria-label="Tocar o vídeo: ${attr(v.titulo)}">${capa}<span class="video-play">${ICONE.play}</span></button>`;
  if (solto) return botao;
  return `<figure class="video" data-bloco><div class="video-moldura">${botao}</div>${legenda && v.titulo ? `<figcaption>${esc(v.titulo)}${v.duracao ? ` <span class="nota">${esc(v.duracao)}</span>` : ""}</figcaption>` : ""}</figure>`;
}
const videoVazio = () => '<figure class="video" data-bloco aria-hidden="true"><div class="video-moldura vazia"><span class="emprep so-dev">em preparo</span></div></figure>';
function ficha(d) {
  const s = d.sistema || {};
  const cores = (s.cores || []).map((c) => `<li><i style="background:${attr(c.hex)}"></i><div><b>${esc(c.nome)}</b><span>${esc(c.papel)}</span></div><code>${esc(String(c.hex).toUpperCase())}</code></li>`).join("");
  const t = s.tipo || {};
  const f = s.forma || {};
  const forma = [f.raio && `cantos de ${f.raio}`, f.borda && `borda de ${f.borda}`, f.degrau && f.degrau !== "0" && `degrau de ${f.degrau}`, f.sombra && `sombra: ${f.sombra}`].filter(Boolean).join(", ");
  return `<div class="ficha">
    ${cores ? `<h3>Cor</h3><ul class="ficha-cores">${cores}</ul>` : ""}
    ${t.familia ? `<h3>Tipo</h3><p class="ficha-tipo">${esc(t.familia)}</p><p class="nota">${esc([t.pesos, t.obs].filter(Boolean).join(". "))}</p>` : ""}
    ${forma ? `<h3>Forma</h3><div class="ficha-formas" aria-hidden="true"><i></i><i></i></div><p class="nota" style="margin-top:12px">${esc(forma)}${f.obs ? `. ${esc(f.obs)}` : ""}</p>` : ""}
    ${s.gesto ? `<h3>O gesto</h3><p>${esc(s.gesto)}</p>` : ""}
  </div>`;
}
const NOME_AGENTE = { cor: "Cor", tipo: "Tipo", forma: "Forma", conteudo: "Conteúdo" };
function linhaPadrao(agente, d) {
  const dada = d.linhas?.[agente];
  if (dada) return new RegExp(`^${NOME_AGENTE[agente]}\\s*:`, "i").test(dada) ? dada : `${NOME_AGENTE[agente]}: ${dada}`;
  const s = d.sistema || {};
  const cores = s.cores || [];
  if (agente === "cor") {
    const ac = cores.find((c) => /acento/i.test(c.papel || "")) || cores[0];
    const fu = cores.find((c) => /fundo/i.test(c.papel || "") && c !== ac) || cores.find((c) => c !== ac);
    if (!ac) return `Cor: ${d.nome}`;
    return `Cor: ${ac.nome} ${String(ac.hex).toUpperCase()}${fu ? ` sobre ${fu.nome} ${String(fu.hex).toUpperCase()}` : ""}`;
  }
  if (agente === "tipo") {
    const t = s.tipo || {};
    const peso = String(t.pesos || "").match(/\d{3}/)?.[0];
    return `Tipo: ${t.familia || d.nome}${peso ? ` ${peso}` : ""}`;
  }
  if (agente === "forma") {
    const f = s.forma || {};
    const extra = f.degrau && f.degrau !== "0" ? `, degrau de ${f.degrau}` : f.borda ? `, borda de ${f.borda}` : "";
    return `Forma: cantos de ${f.raio || "0"}${extra}`;
  }
  if (agente === "conteudo") {
    const n = d.provas?.length || 0;
    return d.id === "bruno" ? "Conteúdo: índice dos trabalhos" : `Conteúdo: case de ${d.nome}${n ? `, ${n} provas` : ""}`;
  }
  return "";
}
export {
  ICONE,
  amostra,
  anoDe,
  caso,
  defineVideos,
  esc,
  ficha,
  frame,
  grade,
  indice,
  info,
  larguras,
  linhaPadrao,
  nomeCurto,
  papelDe,
  partesDaMidia,
  processo,
  prova,
  resultado,
  vesteMoldura,
  video,
  videoVazio
};
