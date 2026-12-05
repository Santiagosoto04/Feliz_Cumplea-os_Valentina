// Línea de tiempo vertical: al bajar, las fotos aparecen en orden con fecha y frase
import { S, esc, foto, fotosDe, fechaLarga, cabecera, numeroDe, observarRevelar, GATITO, sinMovimiento } from "../js/comun.js";
import { gsap, animar, contexto } from "../js/anim.js";

const VW = 300, VH = 170;

// Saca puntos del trazo de las iniciales (dibujadas en un canvas) y los encadena como constelación
function puntosDeIniciales(texto) {
  const c = document.createElement("canvas");
  c.width = VW; c.height = VH;
  const g = c.getContext("2d");
  g.font = "700 128px Caveat, cursive";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = 3;
  g.strokeStyle = "#000";
  g.strokeText(texto, VW / 2, VH / 2 + 6);
  const datos = g.getImageData(0, 0, VW, VH).data;
  const pts = [];
  for (let y = 0; y < VH; y += 3) for (let x = 0; x < VW; x += 3) if (datos[(y * VW + x) * 4 + 3] > 120) pts.push([x, y]);
  // Cadenas por vecino más cercano
  const libres = new Set(pts.map((_, i) => i));
  const cadenas = [];
  while (libres.size) {
    let i = [...libres].reduce((a, b) => (pts[b][0] + pts[b][1] * 0.2 < pts[a][0] + pts[a][1] * 0.2 ? b : a));
    const cad = [];
    while (i != null) {
      libres.delete(i);
      cad.push(pts[i]);
      let mejor = null, dm = 81;
      for (const j of libres) {
        const d = (pts[j][0] - pts[i][0]) ** 2 + (pts[j][1] - pts[i][1]) ** 2;
        if (d < dm) { dm = d; mejor = j; }
      }
      i = mejor;
    }
    if (cad.length > 6) cadenas.push(cad);
  }
  // Una estrella cada ~5 puntos
  const estrellas = [], lineas = [];
  cadenas.forEach((cad) => {
    let previa = null;
    cad.forEach((p, k) => {
      if (k % 5 && k !== cad.length - 1) return;
      estrellas.push(p);
      if (previa) lineas.push([previa, p]);
      previa = p;
    });
  });
  return { estrellas, lineas };
}

function constelacion() {
  return `
    <section class="cielo-c">
      <div class="cielo-c-fijo">
        <p class="cielo-c-texto">Cada estrella es un día contigo…<br><span>baja y mira lo que forman.</span></p>
        <svg class="cielo-c-svg" viewBox="0 0 ${VW} ${VH}" aria-label="Constelación con nuestras iniciales"></svg>
      </div>
    </section>`;
}

const RUTA = "linea-de-tiempo";

export default {
  montar(el) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA).sort((a, b) => a.fecha.localeCompare(b.fecha));
    let mesAnterior = "";

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      ${constelacion()}
      <ol class="linea">
        <li class="linea-mes revelar"><span>${esc(new Date(S.fechaConocimos + "T12:00").toLocaleDateString("es-CO", { month: "long", year: "numeric" }))}</span></li>
        <li class="linea-item linea-primero revelar izq">
          <span class="linea-punto" aria-hidden="true"></span>
          <time class="linea-fecha" datetime="${S.fechaConocimos}">${esc(fechaLarga(S.fechaConocimos))}</time>
          <div class="chat" aria-hidden="true">
            <span class="chat-burbuja"><i></i><i></i><i></i></span>
          </div>
          <p class="linea-pie">${esc(S.primerMensaje)}</p>
        </li>
        <li class="linea-item linea-cine revelar der">
          <span class="linea-punto" aria-hidden="true"></span>
          <span class="linea-fecha">Después…</span>
          <div class="boleto-mini" aria-hidden="true"><span class="bm-cuerpo">🎬 ADMITE DOS</span><span class="bm-talon">♥</span></div>
          <p class="linea-pie">${esc(S.primeraVez)}</p>
        </li>
        ${fotos.map((f, i) => {
          const mes = f.fecha.slice(0, 7);
          const nuevoMes = mes !== mesAnterior;
          mesAnterior = mes;
          const [a, m] = mes.split("-").map(Number);
          const nombreMes = new Date(a, m - 1, 1).toLocaleDateString("es-CO", { month: "long", year: "numeric" });
          return `
            ${nuevoMes ? `<li class="linea-mes revelar"><span>${esc(nombreMes)}</span></li>` : ""}
            <li class="linea-item revelar ${i % 2 ? "der" : "izq"}">
              <span class="linea-punto" aria-hidden="true"></span>
              <time class="linea-fecha" datetime="${f.fecha}">${esc(fechaLarga(f.fecha))}</time>
              <figure class="linea-foto" style="--r:${(i % 2 ? 1 : -1) * (1.5 + (i % 3))}deg">
                ${foto(f, { sizes: "(max-width: 600px) 70vw, 340px" })}
              </figure>
              <p class="linea-pie">${esc(f.pie || "")}</p>
            </li>`;
        }).join("")}
        <li class="linea-fin revelar">
          <div class="linea-gato">${GATITO}</div>
          <p>…y la historia sigue.</p>
        </li>
      </ol>`;

    const parar = observarRevelar(el, ".revelar", { margen: "0px 0px -8% 0px" });

    // Constelación: las estrellas se unen al bajar hasta formar las iniciales
    const svg = el.querySelector(".cielo-c-svg");
    let c = { revert() {} };
    const armar = () => {
      const { estrellas, lineas } = puntosDeIniciales(S.iniciales.join("  "));
      const NS = "http://www.w3.org/2000/svg";
      const fondo = Array.from({ length: 40 }, () => `<circle class="estrella-fondo" cx="${(Math.random() * VW).toFixed(1)}" cy="${(Math.random() * VH).toFixed(1)}" r="${(0.3 + Math.random() * 0.7).toFixed(2)}" />`).join("");
      svg.innerHTML = `${fondo}
        <g class="c-lineas">${lineas.map(([a, b]) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" />`).join("")}</g>
        <g class="c-estrellas">${estrellas.map(() => `<circle r="1.6" />`).join("")}</g>
        <path class="c-corazon" d="M150 104 C138 95 132 89 132 82 C132 77 136 73 141 73 C145 73 148 76 150 79 C152 76 155 73 159 73 C164 73 168 77 168 82 C168 89 162 95 150 104 Z" />`;
      const puntos = [...svg.querySelectorAll(".c-estrellas circle")];
      const lins = [...svg.querySelectorAll(".c-lineas line")];
      if (!animar) {
        puntos.forEach((p, i) => gsap ? gsap.set(p, { x: estrellas[i][0], y: estrellas[i][1] }) : p.setAttribute("transform", `translate(${estrellas[i][0]} ${estrellas[i][1]})`));
        svg.classList.add("formada");
        return;
      }
      c = contexto(el, () => {
        puntos.forEach((p, i) => gsap.set(p, { x: Math.random() * VW, y: Math.random() * VH, scale: 0.6 + Math.random() }));
        lins.forEach((l) => { const L = Math.hypot(l.x2.baseVal.value - l.x1.baseVal.value, l.y2.baseVal.value - l.y1.baseVal.value); gsap.set(l, { strokeDasharray: L, strokeDashoffset: L }); });
        gsap.set(".c-corazon", { scale: 0, transformOrigin: "50% 50%", opacity: 0 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".cielo-c", scroller: el, start: "top top+=60", end: "bottom bottom", scrub: 0.7 } });
        puntos.forEach((p, i) => tl.to(p, { x: estrellas[i][0], y: estrellas[i][1], scale: 1, duration: 1, ease: "power2.inOut" }, i * 0.006));
        tl.to(lins, { strokeDashoffset: 0, duration: 0.6, stagger: 0.004, ease: "none" }, ">-0.1")
          .to(".c-corazon", { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(3)" })
          .to(".estrella-fondo", { opacity: 0.25, duration: 0.3 }, "<")
          .to(".c-estrellas circle", { attr: { r: 2.1 }, duration: 0.2 }, "<");
      });
    };
    (document.fonts ? document.fonts.load("700 128px Caveat") : Promise.resolve()).then(armar);

    return { desmontar: () => { parar(); c.revert(); } };
  },
};
