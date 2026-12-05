// Mini juego del final: el gatito atrapa esmeraldas y esquiva nubes de lluvia
import { S, esc, gema, GATITO, urlFoto } from "./comun.js";

const svgAImagen = (svg, w, h) => new Promise((ok) => {
  const img = new Image();
  const conTam = svg.replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`);
  img.onload = () => ok(img);
  img.onerror = () => ok(null);
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(conTam);
});

export async function abrirJuego(ctx) {
  const J = S.juego;
  const capa = document.createElement("div");
  capa.className = "juego";
  capa.setAttribute("role", "dialog");
  capa.setAttribute("aria-modal", "true");
  capa.setAttribute("aria-label", J.titulo);
  capa.innerHTML = `
    <canvas class="juego-lienzo"></canvas>
    <div class="juego-hud">
      <div class="juego-gemas" aria-live="polite">${Array.from({ length: J.meta }, () => `<i></i>`).join("")}</div>
      <button class="juego-cerrar" type="button" aria-label="Cerrar el juego">×</button>
    </div>
    <div class="juego-inicio">
      <div class="juego-tarjeta">
        <h2>${esc(J.titulo)}</h2>
        <p>${esc(J.instruccion)}</p>
        <button class="boton-rosa juego-empezar" type="button">¡Jugar!</button>
      </div>
    </div>
    <div class="juego-premio" hidden>
      <div class="juego-tarjeta premio">
        <figure class="juego-foto"><img alt="" src="${urlFoto(J.premioFoto, 960)}"></figure>
        <p class="juego-frase">${esc(J.premio)}</p>
        <div class="juego-botones">
          <button class="boton-suave juego-otra" type="button">Otra vez</button>
          <button class="boton-rosa juego-salir" type="button">Volver</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(capa);
  requestAnimationFrame(() => capa.classList.add("abierto"));

  const lienzo = capa.querySelector(".juego-lienzo");
  const g = lienzo.getContext("2d");
  const [imgGato, imgGema] = await Promise.all([svgAImagen(GATITO, 240, 208), svgAImagen(gema(), 80, 104)]);

  let W, H, dpr, raf = 0, jugando = false, t0 = 0, tUlt = 0;
  let gato, cosas, puntos, chispas, dolor, siguienteCosa;
  const medir = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    lienzo.width = W * dpr; lienzo.height = H * dpr;
  };
  medir();
  addEventListener("resize", medir);

  const reiniciar = () => {
    gato = { x: W / 2, meta: W / 2, ancho: 96, y: H - 150, salto: 0 };
    cosas = []; chispas = []; puntos = 0; dolor = 0; siguienteCosa = 0.6;
    pintarHud();
  };
  const pintarHud = () => capa.querySelectorAll(".juego-gemas i").forEach((i, k) => i.classList.toggle("lleno", k < puntos));

  // Controles: arrastrar o tocar en cualquier parte; flechas en teclado
  const mover = (e) => { if (gato) gato.meta = Math.max(40, Math.min(W - 40, e.clientX)); };
  lienzo.addEventListener("pointerdown", (e) => { mover(e); lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType !== "mouse") mover(e); else mover(e); });
  const teclas = (e) => {
    if (e.key === "Escape") return cerrar();
    if (!gato) return;
    if (e.key === "ArrowLeft") gato.meta = Math.max(40, gato.meta - 60);
    if (e.key === "ArrowRight") gato.meta = Math.min(W - 40, gato.meta + 60);
  };
  addEventListener("keydown", teclas);

  const chispazo = (x, y, color, n = 12) => {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.283, v = 80 + Math.random() * 160;
      chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, vida: 1, color });
    }
  };

  function nube(x, y, s, a) {
    g.save(); g.globalAlpha = a; g.fillStyle = "#9aa3b8";
    g.beginPath();
    g.arc(x - 16 * s, y, 14 * s, 0, 6.283); g.arc(x, y - 8 * s, 18 * s, 0, 6.283); g.arc(x + 17 * s, y, 13 * s, 0, 6.283);
    g.rect(x - 30 * s, y, 60 * s, 12 * s); g.fill();
    g.strokeStyle = "#6f9fd8"; g.lineWidth = 2 * s; g.lineCap = "round";
    for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(x + k * 14 * s, y + 18 * s); g.lineTo(x + k * 14 * s - 3 * s, y + 28 * s); g.stroke(); }
    g.restore();
  }

  function cuadro(ms) {
    raf = requestAnimationFrame(cuadro);
    const t = ms / 1000, dt = Math.min(0.033, t - (tUlt || t)); tUlt = t;
    const tiempo = t - t0;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    // cielo
    const cielo = g.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, "#ffe9d6"); cielo.addColorStop(0.6, "#ffd3dd"); cielo.addColorStop(1, "#f7c0cf");
    g.fillStyle = cielo; g.fillRect(0, 0, W, H);
    g.fillStyle = "rgba(255,255,255,.55)";
    for (let k = 0; k < 4; k++) { const x = ((k * 173 + tiempo * 12) % (W + 160)) - 80; g.beginPath(); g.ellipse(x, 90 + k * 70, 60, 16, 0, 0, 6.283); g.fill(); }
    g.fillStyle = "#e9b3c2"; g.beginPath(); g.ellipse(W / 2, H + 40, W * 0.9, 120, 0, 0, 6.283); g.fill();

    if (jugando) {
      // caen cosas, cada vez un poquito más rápido
      siguienteCosa -= dt;
      if (siguienteCosa <= 0) {
        const esNube = puntos > 1 && Math.random() < Math.min(0.35, 0.12 + puntos * 0.025);
        cosas.push({ x: 30 + Math.random() * (W - 60), y: -40, v: 150 + puntos * 14 + Math.random() * 60, giro: Math.random() * 6, nube: esNube });
        siguienteCosa = Math.max(0.45, 1.05 - puntos * 0.05);
      }
      gato.x += (gato.meta - gato.x) * Math.min(1, dt * 12);
      for (const c of cosas) {
        c.y += c.v * dt; c.giro += dt * 2;
        const cerca = Math.abs(c.x - gato.x) < gato.ancho * 0.48 && c.y > gato.y - 30 && c.y < gato.y + 40;
        if (cerca) {
          c.fuera = true;
          if (c.nube) { dolor = 0.6; puntos = Math.max(0, puntos - 1); ctx.vibrar && ctx.vibrar(80); chispazo(c.x, c.y, "111,159,216", 8); }
          else { puntos++; gato.salto = 1; ctx.vibrar && ctx.vibrar(15); chispazo(c.x, c.y, "124,240,191", 14); }
          pintarHud();
          if (puntos >= J.meta) ganar();
        }
        if (c.y > H + 40) c.fuera = true;
      }
      cosas = cosas.filter((c) => !c.fuera);
    }

    for (const c of cosas) {
      if (c.nube) nube(c.x, c.y, 1, 0.95);
      else if (imgGema) {
        g.save(); g.translate(c.x, c.y); g.rotate(Math.sin(c.giro) * 0.3);
        g.fillStyle = "rgba(124,240,191,.25)"; g.beginPath(); g.arc(0, 0, 26, 0, 6.283); g.fill();
        g.drawImage(imgGema, -16, -21, 32, 42); g.restore();
      }
    }
    for (const p of chispas) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.vida -= dt * 1.6;
      g.fillStyle = `rgba(${p.color},${Math.max(0, p.vida)})`;
      g.beginPath(); g.arc(p.x, p.y, 3 * p.vida + 1, 0, 6.283); g.fill();
    }
    chispas = chispas.filter((p) => p.vida > 0);

    if (gato) {
      gato.salto = Math.max(0, gato.salto - dt * 3);
      dolor = Math.max(0, dolor - dt);
      const sy = Math.sin(gato.salto * Math.PI) * 18;
      const temblor = dolor ? Math.sin(t * 60) * 4 : 0;
      g.fillStyle = "rgba(120,50,70,.18)"; g.beginPath(); g.ellipse(gato.x, gato.y + 52, 40 - sy, 8, 0, 0, 6.283); g.fill();
      if (imgGato) g.drawImage(imgGato, gato.x - 54 + temblor, gato.y - 48 - sy, 108, 94);
      if (dolor) { g.font = "28px serif"; g.fillText("💧", gato.x + 30, gato.y - 40); }
    }
  }

  function ganar() {
    jugando = false;
    ctx.vibrar && ctx.vibrar([40, 60, 40, 60, 120]);
    for (let k = 0; k < 6; k++) setTimeout(() => chispazo(Math.random() * W, Math.random() * H * 0.6, k % 2 ? "255,92,122" : "124,240,191", 20), k * 160);
    setTimeout(() => {
      const p = capa.querySelector(".juego-premio");
      p.hidden = false;
      ctx.lluviaDeCorazones && ctx.lluviaDeCorazones(innerWidth / 2, innerHeight / 3);
    }, 900);
  }

  function empezar() {
    capa.querySelector(".juego-inicio").hidden = true;
    capa.querySelector(".juego-premio").hidden = true;
    reiniciar();
    t0 = performance.now() / 1000;
    jugando = true;
  }

  function cerrar() {
    cancelAnimationFrame(raf);
    removeEventListener("resize", medir);
    removeEventListener("keydown", teclas);
    capa.classList.remove("abierto");
    setTimeout(() => capa.remove(), 400);
  }

  capa.querySelector(".juego-empezar").addEventListener("click", empezar);
  capa.querySelector(".juego-otra").addEventListener("click", empezar);
  capa.querySelector(".juego-salir").addEventListener("click", cerrar);
  capa.querySelector(".juego-cerrar").addEventListener("click", cerrar);
  reiniciar();
  raf = requestAnimationFrame(cuadro);
  capa.querySelector(".juego-empezar").focus();
}
