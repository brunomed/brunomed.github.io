import { gsap, ScrollTrigger, SplitText, $, $$, reduz, fino, celular, EASE } from "../motion.js";
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const clamp01 = (v) => clamp(v, 0, 1);
const outCubic = (t) => 1 - Math.pow(1 - t, 3);
function inicia(secao, app) {
  const desfazeres = [];
  const ao = (alvo, tipo, fn, op) => {
    alvo.addEventListener(tipo, fn, op);
    desfazeres.push(() => alvo.removeEventListener(tipo, fn, op));
  };
  const titulo = $("[data-videos-titulo]", secao);
  const janela = $("[data-videos-janela]", secao);
  const tira = $("[data-videos-tira]", secao);
  if (!janela || !tira) return () => {
  };
  const originais = $$(".video-cartao", tira);
  let mudo = null;
  const cheio = criaCheio(secao, app, () => mudo);
  desfazeres.push(cheio.desfaz);
  ao(janela, "click", (e) => {
    const capa = e.target instanceof Element ? e.target.closest(".video-capa") : null;
    if (!capa || !janela.contains(capa)) return;
    e.preventDefault();
    if (tira.__arrastou) {
      tira.__arrastou = false;
      e.stopPropagation();
      return;
    }
    cheio.abre(capa.closest(".video-cartao"));
  });
  if (reduz) return () => desfazeres.forEach((f) => f());
  if (titulo) desfazeres.push(historia(titulo));
  secao.dataset.videos = "vivo";
  janela.dataset.voce = "Arrastar";
  const copia = () => originais.map((li) => {
    const c = li.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    c.dataset.copia = "";
    c.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
    c.querySelectorAll("a, button").forEach((n) => n.setAttribute("tabindex", "-1"));
    return c;
  });
  const antes = copia();
  const depois = copia();
  tira.prepend(...antes);
  tira.append(...depois);
  const todos = $$(".video-cartao", tira);
  todos.forEach((li) => li.querySelectorAll("a, img").forEach((n) => n.setAttribute("draggable", "false")));
  desfazeres.push(() => {
    antes.concat(depois).forEach((c) => c.remove());
    todos.forEach((li) => li.querySelectorAll("[draggable]").forEach((n) => n.removeAttribute("draggable")));
    delete secao.dataset.videos;
    tira.style.transform = "";
  });
  let W = 1, esq = 0, yRef = 0;
  const mede = () => {
    W = Math.max(1, originais[0].offsetLeft - antes[0].offsetLeft);
    esq = titulo ? titulo.getBoundingClientRect().left : 20;
    const r = janela.getBoundingClientRect();
    yRef = app.rolagem() + (r.top + r.height / 2 - innerHeight / 2);
  };
  mede();
  const aoRefresh = () => {
    mede();
  };
  ScrollTrigger.addEventListener("refresh", aoRefresh);
  desfazeres.push(() => ScrollTrigger.removeEventListener("refresh", aoRefresh));
  const K_ROLA = celular() ? 0.32 : 0.42;
  const DERIVA = celular() ? 18 : 24;
  let livre = 0;
  let arremesso = 0;
  let deriva = 0, derivaAlvo = 1;
  let inclina = 0;
  let posAnt = null, vel = 0;
  let arrastando = false;
  const pos = () => livre + K_ROLA * (app.rolagem() - yRef);
  let faixa = 1;
  const xDe = (p) => {
    const m = ((p + (W - esq)) % W + W) % W;
    return -m - faixa * W;
  };
  let p0 = null, x0 = 0, y0 = 0, livre0 = 0, amostras = [];
  ao(janela, "dragstart", (e) => e.preventDefault());
  ao(janela, "pointerdown", (e) => {
    if (e.button !== 0 || cheio.aberto) return;
    if (e.target instanceof Element && e.target.closest(".info")) return;
    p0 = e.pointerId;
    x0 = e.clientX;
    y0 = e.clientY;
    livre0 = livre;
    amostras = [[performance.now(), e.clientX]];
    arremesso = 0;
    tira.__arrastou = false;
  });
  ao(janela, "pointermove", (e) => {
    if (e.pointerId !== p0) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!arrastando) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
      arrastando = true;
      tira.__arrastou = true;
      secao.dataset.arrastando = "";
      disco(e.target);
      try {
        janela.setPointerCapture(e.pointerId);
      } catch {
      }
      x0 = e.clientX;
      livre0 = livre;
    }
    livre = livre0 - (e.clientX - x0);
    const agora = performance.now();
    amostras.push([agora, e.clientX]);
    while (amostras.length > 2 && agora - amostras[0][0] > 110) amostras.shift();
    liga();
  });
  const solta = (e) => {
    if (e.pointerId !== p0) return;
    p0 = null;
    if (!arrastando) return;
    arrastando = false;
    delete secao.dataset.arrastando;
    disco(document.elementFromPoint(e.clientX, e.clientY));
    const [ta, xa] = amostras[0];
    const [tb, xb] = amostras[amostras.length - 1];
    const v = tb - ta > 8 ? (xb - xa) / ((tb - ta) / 1e3) : 0;
    arremesso = clamp(-v, -4200, 4200);
    liga();
  };
  ao(janela, "pointerup", solta);
  ao(janela, "pointercancel", solta);
  ao(janela, "wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || cheio.aberto) return;
    e.preventDefault();
    livre += e.deltaX;
    arremesso = 0;
    liga();
  }, { passive: false });
  if (fino) {
    ao(janela, "pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        sobJanela = true;
        derivaAlvo = 0;
      }
    });
    ao(janela, "pointerleave", (e) => {
      if (e.pointerType === "mouse") {
        sobJanela = false;
        if (!focoDentro) derivaAlvo = 1;
      }
    });
  }
  let sobJanela = false, focoDentro = false;
  ao(tira, "focusin", (e) => {
    focoDentro = true;
    derivaAlvo = 0;
    deriva = 0;
    const li = e.target instanceof Element ? e.target.closest(".video-cartao") : null;
    janela.scrollLeft = 0;
    const i = originais.indexOf(li);
    if (i < 0) {
      passo();
      return;
    }
    const r = li.getBoundingClientRect();
    arremesso = 0;
    if (r.left >= esq - 2 && r.right <= innerWidth - 8) {
      passo();
      return;
    }
    const x = esq - (li.offsetLeft - antes[0].offsetLeft);
    faixa = x < -W ? 1 : 0;
    const m = -x - faixa * W;
    const alvo = m - (W - esq);
    const atual = pos();
    const p = alvo + Math.round((atual - alvo) / W) * W;
    livre += p - atual;
    liga();
    passo();
  });
  ao(tira, "focusout", (e) => {
    if (e.relatedTarget instanceof Node && tira.contains(e.relatedTarget)) return;
    focoDentro = false;
    derivaAlvo = sobJanela ? 0 : 1;
  });
  const voce = fino ? app.cursores?.voce : null;
  const ponteiro = { x: 0, y: 0, ok: false, sobre: null, em: 0 };
  const disco = (alvo) => {
    if (!voce) return;
    const zona = alvo instanceof Element ? alvo.closest("[data-videos-janela]") : null;
    if (zona && janela.contains(zona) && !cheio.aberto) {
      const t = alvo.closest("[data-voce]")?.dataset.voce || "Arrastar";
      if (voce.dataset.discoTexto !== t) voce.dataset.discoTexto = t;
      const est = arrastando ? "aperta" : "1";
      if (voce.dataset.disco !== est) voce.dataset.disco = est;
    } else if (voce.dataset.disco) delete voce.dataset.disco;
  };
  if (voce) {
    ao(window, "pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      if (!e.__videos) {
        ponteiro.x = e.clientX;
        ponteiro.y = e.clientY;
        ponteiro.ok = true;
      }
      disco(e.target);
    }, { passive: true });
    ao(document.documentElement, "mouseleave", () => {
      ponteiro.ok = false;
      delete voce.dataset.disco;
    });
    desfazeres.push(() => {
      delete voce.dataset.disco;
      delete voce.dataset.discoTexto;
    });
  }
  const releVoce = (agora) => {
    if (!voce || !ponteiro.ok || p0 !== null || agora - ponteiro.em < 120) return;
    ponteiro.em = agora;
    const el = document.elementFromPoint(ponteiro.x, ponteiro.y);
    if (!el || el === ponteiro.sobre) return;
    const antes2 = ponteiro.sobre;
    ponteiro.sobre = el;
    if (!secao.contains(el) && !(antes2 && secao.contains(antes2))) return;
    const ev = new PointerEvent("pointermove", { bubbles: true, clientX: ponteiro.x, clientY: ponteiro.y, pointerType: "mouse", isPrimary: true });
    ev.__videos = true;
    ev.__trabalhos = true;
    el.dispatchEvent(ev);
  };
  let candidato = null, desde = 0;
  const tocaMudo = (li) => {
    if (mudo?.li === li) return;
    paraMudo();
    const capa = $(".video-capa", li);
    const video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-hidden", "true");
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.className = "video-mudo";
    video.src = capa.dataset.src;
    const barra = document.createElement("i");
    barra.className = "video-progresso";
    barra.setAttribute("aria-hidden", "true");
    capa.append(video, barra);
    video.addEventListener("playing", () => li.classList.add("tocando"), { once: true });
    video.play().catch(() => {
    });
    mudo = { li, video, barra };
  };
  function paraMudo() {
    if (!mudo) return;
    const { li, video, barra } = mudo;
    li.classList.remove("tocando");
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.remove();
    barra.remove();
    mudo = null;
  }
  desfazeres.push(paraMudo);
  const procuraCentro = (agora) => {
    const meio = innerWidth / 2;
    let melhor = null, menor = Infinity;
    for (const li of todos) {
      const r = li.getBoundingClientRect();
      if (r.right < 0 || r.left > innerWidth) continue;
      const d = Math.abs(r.left + r.width / 2 - meio);
      if (d < menor) {
        menor = d;
        melhor = li;
      }
    }
    if (melhor !== candidato) {
      candidato = melhor;
      desde = agora;
    }
    if (candidato && candidato !== mudo?.li && agora - desde > 420 && Math.abs(vel) < 320 && !arrastando) tocaMudo(candidato);
  };
  let rodando = false, visivel = false, ult = 0;
  const passo = () => {
    const agora = performance.now();
    const dt = clamp((agora - (ult || agora)) / 1e3, 1e-3, 0.05);
    ult = agora;
    if (!arrastando && !cheio.aberto) {
      deriva += (derivaAlvo - deriva) * (1 - Math.exp(-dt / 0.45));
      livre += DERIVA * deriva * dt;
      if (arremesso) {
        livre += arremesso * dt;
        arremesso *= Math.exp(-dt / 0.38);
        if (Math.abs(arremesso) < 4) arremesso = 0;
      }
    }
    const p = pos();
    if (posAnt === null) posAnt = p;
    const v = (p - posAnt) / dt;
    posAnt = p;
    vel += (v - vel) * (1 - Math.exp(-dt / 0.08));
    const alvoInc = clamp(vel / 230, -6, 6);
    inclina += (alvoInc - inclina) * Math.min(1, dt * 7);
    if (Math.abs(inclina) < 0.01) inclina = 0;
    tira.style.transform = `translate3d(${xDe(p).toFixed(2)}px,0,0) skewX(${inclina.toFixed(2)}deg)`;
    if (!cheio.aberto) {
      procuraCentro(agora);
      releVoce(agora);
    }
    if (mudo?.video.duration) mudo.barra.style.transform = `scaleX(${(mudo.video.currentTime / mudo.video.duration).toFixed(4)})`;
  };
  function liga() {
    if (!rodando && visivel) {
      rodando = true;
      ult = 0;
      gsap.ticker.add(passo);
    }
  }
  function para() {
    if (rodando) {
      rodando = false;
      gsap.ticker.remove(passo);
    }
  }
  desfazeres.push(para);
  const io = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel) {
      liga();
      if (!cheio.aberto) mudo?.video.play().catch(() => {
      });
    } else {
      para();
      mudo?.video.pause();
      candidato = null;
    }
  }, { rootMargin: "10% 0px 10% 0px" });
  io.observe(janela);
  desfazeres.push(() => io.disconnect());
  ao(document, "visibilitychange", () => {
    if (document.hidden) mudo?.video.pause();
    else if (visivel && !cheio.aberto) mudo?.video.play().catch(() => {
    });
  });
  if (!ScrollTrigger.isInViewport(janela, 0.1)) {
    const tw = gsap.fromTo(todos, { y: 70, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 1.1,
      ease: EASE.reveal,
      stagger: { each: 0.05, from: "start" },
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: janela, start: "top 92%", once: true }
    });
    desfazeres.push(() => {
      tw.scrollTrigger?.kill();
      tw.kill();
      gsap.set(todos, { clearProps: "transform,opacity" });
    });
  }
  passo();
  return () => desfazeres.splice(0).reverse().forEach((f) => {
    try {
      f();
    } catch (e) {
      console.error(e);
    }
  });
  function historia(el) {
    const GHOST = 0.14, RISE = 0.32, FIRST = 0.03, LAST = 0.94;
    const em = $("em", el);
    const linhas = $$(".linha", el).filter((l) => l !== em);
    const nome = el.textContent.replace(/\s+/g, " ").trim();
    el.setAttribute("aria-label", nome);
    const sp = SplitText.create(linhas, { type: "words", wordsClass: "vt-p" });
    const sl = em ? SplitText.create(em, { type: "chars", charsClass: "vt-l" }) : null;
    const palavras = sp.words.map((w) => ({ el: w, papel: /^dirigidos$/i.test(w.textContent.trim()) ? "lean" : "plain" }));
    const letras = sl ? sl.chars.filter((c) => c.textContent.trim()) : [];
    if (sl) palavras.push({ el: em, papel: "gera" });
    const PESO = { plain: 1, lean: 1.6, gera: 7 };
    const soma = palavras.reduce((n, w) => n + PESO[w.papel], 0);
    let acc = 0;
    for (const w of palavras) {
      w.s = FIRST + (LAST - FIRST) * acc / soma;
      acc += PESO[w.papel];
      w.e = FIRST + (LAST - FIRST) * acc / soma;
    }
    const RUIDO = "#%&*/+=?<>§~aeosxzIA";
    const TORTO = [[-16, 0.1, 0.05], [12, -0.12, -0.06], [-8, 0.09, 0.07], [15, -0.08, -0.05], [-12, 0.11, 0.03], [9, -0.1, -0.04], [-14, 0.07, 0.05], [10, -0.09, -0.03], [-7, 0.12, 0.04], [13, -0.07, -0.06]];
    let semente = 7;
    const sorteia = () => {
      semente = (semente * 9301 + 49297) % 233280;
      return RUIDO[Math.floor(semente / 233280 * RUIDO.length)];
    };
    const gen = letras.map((l, j) => ({ el: l, certa: l.textContent, ruido: [sorteia(), sorteia(), sorteia()], torto: TORTO[j % TORTO.length], mostra: l.textContent, x: 0 }));
    let caret = null, medido = false;
    if (em && gen.length) {
      caret = document.createElement("span");
      caret.className = "vt-caret";
      caret.setAttribute("aria-hidden", "true");
      em.append(caret);
    }
    const mede2 = () => {
      if (!gen.length) return;
      if (document.fonts && !document.fonts.check(`italic 400 40px "Instrument Serif"`)) return;
      const fs = parseFloat(getComputedStyle(em).fontSize) || 1;
      const poses = gen.map((g) => g.el.style.transform);
      for (const g of gen) {
        g.el.style.transform = "none";
        g.el.style.width = "";
        if (g.mostra !== g.certa) g.el.textContent = g.certa;
      }
      const r0 = em.getBoundingClientRect();
      const k = em.offsetWidth ? r0.width / em.offsetWidth : 1;
      const rs = gen.map((g) => g.el.getBoundingClientRect());
      gen.forEach((g, j) => {
        g.el.style.width = `${(rs[j].width / k / fs).toFixed(4)}em`;
        g.x = (rs[j].right - r0.left) / k;
        if (g.mostra !== g.certa) g.el.textContent = g.mostra;
        g.el.style.transform = poses[j];
      });
      medido = true;
    };
    const backOut = (t) => {
      const c1 = 1.9, c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };
    const poe = (g, k) => {
      const s = g.el.style;
      let txt = g.certa, a = 0;
      if (medido && k < 0.62) {
        txt = g.ruido[Math.min(2, Math.floor(k / 0.62 * 3))];
        a = 1;
      } else if (k < 1) a = 1 - backOut((k - 0.62) / 0.38);
      if (g.mostra !== txt) {
        g.mostra = txt;
        g.el.textContent = txt;
      }
      s.opacity = (GHOST + (1 - GHOST) * clamp01(k / 0.4)).toFixed(3);
      const [rot, dy, dx] = g.torto;
      s.transform = Math.abs(a) < 1e-3 ? "" : `translate(${(dx * a).toFixed(3)}em,${(dy * a).toFixed(3)}em) rotate(${(rot * a).toFixed(2)}deg)`;
    };
    const desenha = (p) => {
      for (const w of palavras) {
        const t = clamp01((p - w.s) / (w.e - w.s));
        if (w.papel === "plain") {
          const k = outCubic(t);
          w.el.style.opacity = (GHOST + (1 - GHOST) * k).toFixed(3);
          w.el.style.transform = k >= 1 ? "" : `translateY(${((1 - k) * RISE).toFixed(3)}em)`;
        } else if (w.papel === "lean") {
          const k = outCubic(t);
          w.el.style.opacity = (GHOST + (1 - GHOST) * clamp01(t * 2.5)).toFixed(3);
          w.el.style.transform = k >= 1 ? "" : `translateX(${((1 - k) * -0.5).toFixed(3)}em) skewX(${((1 - k) * -18).toFixed(2)}deg)`;
        } else {
          const n = gen.length, L = 2.4;
          let frente = -1;
          gen.forEach((g, j) => {
            const k = clamp01((t * (n + L) - j) / L);
            poe(g, k);
            if (k > 0) frente = j;
          });
          if (caret) {
            const fim = t >= 1 || frente < 0;
            caret.style.opacity = fim ? "0" : String(Math.min(1, t * 8));
            if (!fim && medido) caret.style.transform = `translate3d(${(gen[frente].x + 2).toFixed(1)}px,0,0)`;
          }
        }
      }
    };
    let alvo = 0, cur = -1, mostrado = -1, ultimo = 0, vivo = false;
    const tique = () => {
      const agora = performance.now();
      const dt = clamp((agora - (ultimo || agora)) / 1e3, 1e-3, 0.05);
      ultimo = agora;
      cur = cur < 0 ? alvo : cur + (alvo - cur) * (1 - Math.exp(-dt / 0.11));
      if (Math.abs(cur - mostrado) > 3e-4) {
        mostrado = cur;
        desenha(cur);
      } else if (Math.abs(alvo - cur) < 5e-4) {
        vivo = false;
        gsap.ticker.remove(tique);
      }
    };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 84%",
      end: () => celular() ? "top 36%" : "top 28%",
      onUpdate: (s) => {
        alvo = s.progress;
        if (!vivo) {
          vivo = true;
          ultimo = 0;
          gsap.ticker.add(tique);
        }
      }
    });
    alvo = st.progress;
    cur = alvo;
    desenha(alvo);
    let ligado = true;
    const remede = () => {
      if (!ligado) return;
      mede2();
      mostrado = -1;
      desenha(cur);
    };
    if (document.fonts) {
      document.fonts.ready.then(remede);
      document.fonts.addEventListener("loadingdone", remede);
    } else remede();
    ScrollTrigger.addEventListener("refresh", remede);
    return () => {
      ligado = false;
      document.fonts?.removeEventListener("loadingdone", remede);
      ScrollTrigger.removeEventListener("refresh", remede);
      st.kill();
      gsap.ticker.remove(tique);
      if (caret) caret.parentNode?.removeChild(caret);
      for (const g of gen) {
        g.el.textContent = g.certa;
        g.el.style.width = "";
        g.el.style.opacity = "";
        g.el.style.transform = "";
      }
      palavras.forEach((w) => {
        w.el.style.opacity = "";
        w.el.style.transform = "";
      });
      el.removeAttribute("aria-label");
      try {
        sl?.revert();
        sp.revert();
      } catch {
      }
    };
  }
}
function criaCheio(secao, app, mudoAtual) {
  const d = document.createElement("dialog");
  d.className = "videos-cheio";
  d.setAttribute("aria-labelledby", "videos-cheio-titulo");
  d.innerHTML = `
    <div class="videos-cheio-fundo" data-fecha></div>
    <div class="videos-cheio-palco">
      <div class="videos-cheio-quadro"><video controls playsinline preload="auto"></video></div>
      <div class="videos-cheio-texto">
        <p class="rotulo videos-cheio-rot"></p>
        <h3 class="videos-cheio-titulo" id="videos-cheio-titulo"></h3>
        <p class="videos-cheio-mostra"></p>
        <p class="rotulo videos-cheio-feito"></p>
        <p class="rotulo videos-cheio-prova" hidden></p>
        <a class="rotulo videos-cheio-link" target="_blank" rel="noopener noreferrer" hidden>Ver no Instagram <span aria-hidden="true">↗</span></a>
      </div>
      <button class="videos-cheio-fecha rotulo" type="button" data-fecha aria-label="Fechar o vídeo">Fechar <span aria-hidden="true">Esc</span></button>
    </div>`;
  secao.append(d);
  const quadro = d.querySelector(".videos-cheio-quadro");
  const video = d.querySelector("video");
  const fundo = d.querySelector(".videos-cheio-fundo");
  const texto = d.querySelector(".videos-cheio-texto");
  const botao = d.querySelector(".videos-cheio-fecha");
  let li = null, tl = null, aberto = false, overflowAntes = "";
  const capaRect = () => li?.querySelector(".video-capa")?.getBoundingClientRect();
  const deCapa = () => {
    const c = capaRect();
    const q = quadro.getBoundingClientRect();
    if (!c || !q.width || c.bottom < 0 || c.top > innerHeight) return null;
    return { x: c.left - q.left, y: c.top - q.top, scale: c.width / q.width };
  };
  const abre = (cartao) => {
    if (aberto || !cartao) return;
    li = cartao;
    aberto = true;
    const capa = li.querySelector(".video-capa");
    const img = capa.querySelector("img");
    const tituloCartao = li.querySelector(".video-titulo")?.textContent.trim() || "";
    d.querySelector(".videos-cheio-titulo").textContent = tituloCartao;
    d.querySelector(".videos-cheio-mostra").textContent = li.querySelector(".video-mostra")?.textContent.trim() || "";
    const info = li.querySelector(".video-feito .info")?.dataset.info;
    d.querySelector(".videos-cheio-feito").textContent = info ? `Feito com IA · ${info.replace(/\.$/, "")}` : li.querySelector(".video-feito")?.textContent.trim() || "";
    d.querySelector(".videos-cheio-rot").textContent = `Vídeo · ${li.querySelector(".cartao-fio__indice")?.textContent.trim() || ""}`;
    const dado = (app.videos || []).find((v) => v.id === li.dataset.video);
    const prova = d.querySelector(".videos-cheio-prova");
    const r = dado?.resultado;
    prova.hidden = !r;
    if (r) {
      prova.replaceChildren(Object.assign(document.createElement("b"), { textContent: `${r.valor} ${r.rotulo}` }), document.createTextNode(r.fonte));
    }
    const link = d.querySelector(".videos-cheio-link");
    link.hidden = !dado?.link;
    if (dado?.link) link.href = dado.link;
    else link.removeAttribute("href");
    video.setAttribute("aria-label", tituloCartao);
    video.poster = img?.currentSrc || img?.src || "";
    video.src = capa.dataset.src;
    const m = mudoAtual();
    const t0 = m && m.li === li && m.video.currentTime ? m.video.currentTime : 0;
    m?.video.pause();
    if (t0) video.currentTime = t0;
    video.muted = false;
    d.showModal();
    app.smoother?.paused(true);
    overflowAntes = document.documentElement.style.overflow;
    if (!app.smoother) document.documentElement.style.overflow = "hidden";
    video.play().catch(() => {
    });
    tl?.kill();
    if (reduz) {
      gsap.set([fundo, quadro, texto, botao], { clearProps: "all" });
      return;
    }
    const de = deCapa();
    tl = gsap.timeline();
    tl.fromTo(fundo, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0);
    if (de) tl.fromTo(quadro, { x: de.x, y: de.y, scale: de.scale, transformOrigin: "0 0" }, { x: 0, y: 0, scale: 1, duration: 0.9, ease: EASE.cortina }, 0);
    else tl.fromTo(quadro, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE.reveal }, 0);
    tl.fromTo(texto.children, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: EASE.reveal, stagger: 0.07 }, 0.45);
    tl.fromTo(botao, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.5);
  };
  const fecha = () => {
    if (!aberto) return;
    aberto = false;
    video.pause();
    const acaba = () => {
      d.close();
      video.removeAttribute("src");
      video.load();
      gsap.set([fundo, quadro, texto, ...texto.children, botao], { clearProps: "all" });
      app.smoother?.paused(false);
      document.documentElement.style.overflow = overflowAntes;
      const m = mudoAtual();
      if (m) m.video.play().catch(() => {
      });
    };
    tl?.kill();
    if (reduz) {
      acaba();
      return;
    }
    const de = deCapa();
    tl = gsap.timeline({ onComplete: acaba });
    tl.to([texto, botao], { opacity: 0, duration: 0.2 }, 0);
    if (de) tl.to(quadro, { x: de.x, y: de.y, scale: de.scale, transformOrigin: "0 0", duration: 0.7, ease: EASE.cortina }, 0);
    else tl.to(quadro, { y: 30, opacity: 0, duration: 0.35, ease: "power2.in" }, 0);
    tl.to(fundo, { opacity: 0, duration: 0.45, ease: "power2.in" }, 0.2);
  };
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    fecha();
  });
  d.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("[data-fecha]")) fecha();
  });
  return {
    abre,
    fecha,
    get aberto() {
      return aberto;
    },
    desfaz() {
      tl?.kill();
      if (d.open) {
        video.pause();
        d.close();
        app.smoother?.paused(false);
        document.documentElement.style.overflow = overflowAntes;
      }
      video.removeAttribute("src");
      video.load();
      d.remove();
    }
  };
}
export {
  inicia
};
