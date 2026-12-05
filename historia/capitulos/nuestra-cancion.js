// Nuestra canción: un vinilo que gira mientras suena
import { S, esc, urlFoto, cabecera, numeroDe, FLORECITA } from "../js/comun.js";
import { RITMO } from "../js/ritmo.js";

const RUTA = "nuestra-cancion";

export default {
  montar(el, ctx) {
    const T = S.textos[RUTA];
    const etiqueta = S.fotos.find((f) => f.capitulo === RUTA);
    const m = ctx.musica;

    el.innerHTML = `
      <canvas class="cielo-cancion" aria-hidden="true"></canvas>
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <p class="frase-estrella" aria-live="polite"></p>
      <div class="tocadiscos">
        <div class="halo" aria-hidden="true"></div>
        <div class="tocadiscos-base">
          <div class="vinilo">
            <div class="vinilo-surcos"></div>
            <div class="vinilo-etiqueta" style="background-image:url('${etiqueta ? urlFoto(etiqueta.src, 480) : ""}')"></div>
            <div class="vinilo-brillo"></div>
          </div>
          <div class="brazo" aria-hidden="true"><span class="brazo-cabeza"></span></div>
          <span class="tocadiscos-flor">${FLORECITA}</span>
        </div>
        <p class="cancion-titulo">${esc(S.musica.titulo || "Nuestra canción")}</p>
        ${S.musica.artista ? `<p class="cancion-artista">${esc(S.musica.artista)}</p>` : ""}
        <button class="boton-rosa cancion-play" type="button"></button>
        <div class="notas" aria-hidden="true"></div>
      </div>`;

    const boton = el.querySelector(".cancion-play");
    const pintar = () => {
      const suena = !m.paused;
      el.classList.toggle("sonando", suena);
      boton.textContent = suena ? "❚❚ Pausar" : "▶ Reproducir";
    };
    boton.addEventListener("click", () => (m.paused ? m.play().catch(() => {}) : m.pause()));
    m.addEventListener("play", pintar);
    m.addEventListener("pause", pintar);
    pintar();

    // Notitas que salen flotando mientras suena
    const notas = el.querySelector(".notas");
    const timer = setInterval(() => {
      if (m.paused || ctx.sinMovimiento) return;
      const n = document.createElement("span");
      n.textContent = ["♪", "♫", "♥", "♪"][Math.floor(Math.random() * 4)];
      n.style.left = `${20 + Math.random() * 60}%`;
      notas.appendChild(n);
      n.animate([
        { transform: "translateY(0) scale(0.6)", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${(Math.random() - 0.5) * 80}px, -180px) scale(1.2) rotate(${(Math.random() - 0.5) * 50}deg)`, opacity: 0 },
      ], { duration: 2800, easing: "ease-out" }).onfinish = () => n.remove();
    }, 650);

    // ---- Cielo que late con la canción ----
    const A = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
    const nivel = (cad, t) => {
      const i = Math.floor(t / RITMO.paso);
      if (i < 0 || i >= cad.length - 1) return 0;
      const f = t / RITMO.paso - i;
      return (A.indexOf(cad[i]) * (1 - f) + A.indexOf(cad[i + 1]) * f) / 63;
    };
    const archivo = S.musica.archivo.split("/").pop();
    const esNuestra = () => decodeURI(m.currentSrc || m.src).endsWith(archivo);
    const lienzo = el.querySelector(".cielo-cancion");
    const g = lienzo.getContext("2d");
    const halo = el.querySelector(".halo");
    let W = 0, H = 0, dpr = 1, estrellas = [], fugaces = [], raf = 0, bajoAntes = 0, tUlt = 0;
    const medir = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = el.clientWidth; H = Math.max(el.scrollHeight, el.clientHeight);
      lienzo.width = W * dpr; lienzo.height = H * dpr;
      lienzo.style.height = `${H}px`;
      estrellas = Array.from({ length: Math.round((W * H) / 2600) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + 0.3,
        f: Math.random() * 6.28, v: 0.6 + Math.random() * 1.6, bajo: Math.random() < 0.18,
        c: Math.random() < 0.12 ? "124,240,191" : Math.random() < 0.2 ? "255,199,212" : "255,248,235",
      }));
    };
    medir();
    const alCambiarTam = () => medir();
    addEventListener("resize", alCambiarTam);

    const dibujar = (ms) => {
      raf = requestAnimationFrame(dibujar);
      const t = ms / 1000, dt = Math.min(0.05, t - tUlt); tUlt = t;
      const suena = !m.paused && esNuestra();
      const ct = m.currentTime;
      const tot = suena ? nivel(RITMO.total, ct) : 0.15 + 0.05 * Math.sin(t);
      const bajo = suena ? nivel(RITMO.bajo, ct) : 0;
      // golpe de bajo: estrella fugaz
      if (suena && bajo - bajoAntes > 0.28 && fugaces.length < 3) {
        fugaces.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.4 + el.scrollTop, vx: 380 + Math.random() * 200, vy: 160 + Math.random() * 90, vida: 1 });
      }
      bajoAntes = bajo * 0.6 + bajoAntes * 0.4;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      const y0 = el.scrollTop - 40, y1 = el.scrollTop + el.clientHeight + 40;
      for (const e of estrellas) {
        if (e.y < y0 || e.y > y1) continue;
        const tw = 0.55 + 0.45 * Math.sin(t * e.v + e.f);
        const a = Math.min(1, tw * (0.45 + tot * 0.8) + (e.bajo ? bajo * 0.9 : 0));
        const r = e.r * (1 + (e.bajo ? bajo * 1.6 : tot * 0.4));
        g.fillStyle = `rgba(${e.c},${a})`;
        g.beginPath(); g.arc(e.x, e.y, r, 0, 6.283); g.fill();
        if (r > 1.4) { g.fillStyle = `rgba(${e.c},${a * 0.18})`; g.beginPath(); g.arc(e.x, e.y, r * 3.2, 0, 6.283); g.fill(); }
      }
      for (const f of fugaces) {
        f.x += f.vx * dt; f.y += f.vy * dt; f.vida -= dt * 1.1;
        const gr = g.createLinearGradient(f.x, f.y, f.x - f.vx * 0.22, f.y - f.vy * 0.22);
        gr.addColorStop(0, `rgba(255,250,240,${Math.max(0, f.vida)})`); gr.addColorStop(1, "rgba(255,250,240,0)");
        g.strokeStyle = gr; g.lineWidth = 1.8; g.lineCap = "round";
        g.beginPath(); g.moveTo(f.x, f.y); g.lineTo(f.x - f.vx * 0.22, f.y - f.vy * 0.22); g.stroke();
      }
      fugaces = fugaces.filter((f) => f.vida > 0);
      halo.style.transform = `scale(${1 + bajo * 0.18 + tot * 0.06})`;
      halo.style.opacity = String(suena ? 0.35 + tot * 0.65 : 0.25);
    };
    if (!ctx.sinMovimiento) raf = requestAnimationFrame(dibujar);
    else { tUlt = 0; dibujar(0); cancelAnimationFrame(raf); }

    // ---- Frases que aparecen como estrellas ----
    const fraseEl = el.querySelector(".frase-estrella");
    let kFrase = 0;
    const mostrarFrase = () => {
      const f = S.cancionEstrellas[kFrase++ % S.cancionEstrellas.length];
      let i = 0;
      fraseEl.innerHTML = f.split(" ").map((w) => `<b class="palabra">${[...w].map((c) => `<span style="--i:${i++}">${esc(c)}</span>`).join("")}</b>`).join(" ");
      fraseEl.classList.remove("ve"); void fraseEl.offsetWidth; fraseEl.classList.add("ve");
    };
    mostrarFrase();
    const timerFrase = setInterval(() => { if (!m.paused) mostrarFrase(); }, 7000);

    return {
      desmontar: () => {
        cancelAnimationFrame(raf);
        clearInterval(timerFrase);
        removeEventListener("resize", alCambiarTam);
        clearInterval(timer);
        m.removeEventListener("play", pintar);
        m.removeEventListener("pause", pintar);
      },
    };
  },
};
