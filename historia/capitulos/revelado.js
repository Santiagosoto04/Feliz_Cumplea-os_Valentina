// Fotos instantáneas: se revelan de blanco a color, y una se raspa con el dedo
import { S, esc, foto, fotosDe, cabecera, numeroDe, sinMovimiento } from "../js/comun.js";

const RUTA = "revelado";

export default {
  montar(el, ctx) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA);
    const instantaneas = fotos.filter((f) => f.tipo === "revelar");
    const raspar = fotos.find((f) => f.tipo === "raspar");

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <div class="instantaneas">
        ${instantaneas.map((f, i) => `
          <figure class="inst" style="--r:${[-4, 3, -2, 5, -3][i % 5]}deg">
            <button class="inst-foto" type="button" aria-label="Revelar la foto">
              ${foto(f, { sizes: "(max-width: 600px) 44vw, 240px", visor: false })}
              <span class="inst-quimico" aria-hidden="true"></span>
              <span class="inst-pista" aria-hidden="true">toca y sacude</span>
            </button>
            <figcaption>${esc(f.pie || "")}</figcaption>
          </figure>`).join("")}
      </div>
      ${raspar ? `
        <section class="raspa">
          <p class="raspa-titulo">Y esta… ráspala con el dedo</p>
          <div class="raspa-carta">
            ${foto(raspar, { sizes: "(max-width: 600px) 80vw, 360px", clase: "raspa-img" })}
            <canvas class="raspa-capa" aria-label="Capa para raspar"></canvas>
          </div>
          <p class="raspa-pie">${esc(raspar.pie || "")}</p>
        </section>` : ""}`;

    // Revelar: al tocar se sacude y el químico blanco se desvanece
    el.querySelectorAll(".inst-foto").forEach((b, i) => {
      b.addEventListener("click", () => {
        const fig = b.closest(".inst");
        if (fig.classList.contains("revelada")) {
          ctx.abrirVisor(instantaneas, i);
          return;
        }
        fig.classList.add("revelada");
        ctx.vibrar(15);
      });
    });

    // Raspar
    let limpiar = () => {};
    const canvas = el.querySelector(".raspa-capa");
    if (canvas) limpiar = rasca(canvas, () => {
      canvas.closest(".raspa").classList.add("raspada");
      ctx.vibrar([20, 40, 20]);
    });
    return { desmontar: limpiar };
  },
};

function rasca(canvas, alTerminar) {
  const c = canvas.getContext("2d");
  let listo = false, dibujando = false, ultimo = null, cuentas = 0;

  function pintar() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    c.scale(dpr, dpr);
    const g = c.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#d9c6a8");
    g.addColorStop(0.5, "#f3e7d3");
    g.addColorStop(1, "#cdb895");
    c.fillStyle = g;
    c.fillRect(0, 0, r.width, r.height);
    // brillo y textura
    for (let k = 0; k < 260; k++) {
      c.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`;
      c.fillRect(Math.random() * r.width, Math.random() * r.height, 2, 2);
    }
    c.fillStyle = "#a8405f";
    c.textAlign = "center";
    c.font = "700 34px Caveat, cursive";
    c.fillText("Raspa aquí ♥", r.width / 2, r.height / 2);
    c.globalCompositeOperation = "destination-out";
    c.lineCap = "round";
    c.lineJoin = "round";
    c.lineWidth = 46;
  }

  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  function trazo(e) {
    if (!dibujando || listo) return;
    e.preventDefault();
    const [x, y] = pos(e);
    c.beginPath();
    c.moveTo(...(ultimo || [x, y]));
    c.lineTo(x, y);
    c.stroke();
    ultimo = [x, y];
    if (++cuentas % 12 === 0) revisar();
  }

  function revisar() {
    const { width: w, height: h } = canvas;
    const datos = c.getImageData(0, 0, w, h).data;
    let vacio = 0, total = 0;
    for (let k = 3; k < datos.length; k += 4 * 40) { total++; if (datos[k] === 0) vacio++; }
    if (vacio / total > 0.5) { listo = true; alTerminar(); }
  }

  const abajo = (e) => { dibujando = true; ultimo = null; canvas.setPointerCapture(e.pointerId); trazo(e); };
  const arriba = () => { dibujando = false; ultimo = null; };
  canvas.addEventListener("pointerdown", abajo);
  canvas.addEventListener("pointermove", trazo);
  canvas.addEventListener("pointerup", arriba);
  canvas.addEventListener("pointercancel", arriba);

  // Teclado / movimiento reducido: Enter revela directo
  canvas.tabIndex = 0;
  canvas.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { listo = true; alTerminar(); } });

  const fuentes = document.fonts ? document.fonts.load("700 34px Caveat") : Promise.resolve();
  fuentes.then(pintar);
  return () => {};
}
