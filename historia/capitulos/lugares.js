// Lugares que fueron nuestros: mapa ilustrado a mano con pines de corazón
import { S, esc, foto, fotosDe, cabecera, numeroDe, CORAZON, GATITO } from "../js/comun.js";

const RUTA = "lugares";

const MAPA = `
  <svg class="mapa-dibujo" viewBox="0 0 360 480" aria-hidden="true">
    <defs>
      <pattern id="olas" width="34" height="20" patternUnits="userSpaceOnUse">
        <path d="M2 12 q6 -6 12 0 t12 0" fill="none" stroke="#7fb6c9" stroke-width="1.2" stroke-linecap="round" />
      </pattern>
    </defs>
    <!-- mar -->
    <path d="M0 0 H92 C80 40 106 70 88 110 C72 150 100 186 84 230 C70 270 96 300 80 344 C68 380 92 420 78 480 H0 Z" fill="#d5ecf0" />
    <path d="M0 0 H92 C80 40 106 70 88 110 C72 150 100 186 84 230 C70 270 96 300 80 344 C68 380 92 420 78 480 H0 Z" fill="url(#olas)" opacity="0.8" />
    <path d="M92 0 C80 40 106 70 88 110 C72 150 100 186 84 230 C70 270 96 300 80 344 C68 380 92 420 78 480" fill="none" stroke="#c2a27a" stroke-width="2" stroke-linecap="round" />
    <path d="M100 0 C88 40 114 70 96 110 C80 150 108 186 92 230 C78 270 104 300 88 344 C76 380 100 420 86 480" fill="none" stroke="#e9d6b5" stroke-width="7" stroke-linecap="round" opacity="0.8" />
    <!-- río -->
    <path d="M360 120 C320 130 300 170 260 176 C220 182 200 214 170 230 C140 246 120 236 94 244" fill="none" stroke="#a9d4e0" stroke-width="7" stroke-linecap="round" />
    <!-- caminos -->
    <g fill="none" stroke="#b9a48c" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="round">
      <path d="M110 40 C170 60 200 110 250 120 C300 130 320 160 350 150" />
      <path d="M130 470 C150 400 210 380 220 320 C230 260 170 220 150 160 C136 116 160 80 140 40" />
      <path d="M220 320 C260 330 300 360 350 350" />
    </g>
    <!-- montañas -->
    <g fill="#f3e8d6" stroke="#a38b74" stroke-width="1.6" stroke-linejoin="round">
      <path d="M250 70 L272 34 L294 70 Z" /><path d="M280 70 L304 26 L330 70 Z" />
      <path d="M266 46 l6 -10 l6 10" fill="#fff" />
    </g>
    <!-- arbolitos -->
    <g stroke="#7fae8e" stroke-width="1.4">
      ${[[130,120],[150,300],[300,240],[320,420],[190,440],[250,200],[118,380],[330,300]].map(([x,y]) =>
        `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+10}" /><circle cx="${x}" cy="${y-2}" r="8" fill="#cfe8d3" />`).join("")}
    </g>
    <!-- casitas -->
    <g fill="#fff" stroke="#c48a9a" stroke-width="1.4" stroke-linejoin="round">
      <path d="M190 140 h18 v14 h-18 z M187 141 l12 -10 l12 10" />
      <path d="M262 380 h18 v14 h-18 z M259 381 l12 -10 l12 10" />
    </g>
    <!-- rosa de los vientos -->
    <g transform="translate(316 450)" stroke="#a8405f" stroke-width="1.2" fill="none">
      <circle r="16" stroke-dasharray="2 3" />
      <path d="M0 -20 L4 0 L0 20 L-4 0 Z" fill="#ffc7d4" />
      <path d="M-20 0 L0 4 L20 0 L0 -4 Z" fill="#fff" />
      <text y="-24" text-anchor="middle" font-family="Caveat" font-size="12" fill="#a8405f" stroke="none">N</text>
    </g>
    <!-- cartela -->
    <g transform="translate(176 24)">
      <path d="M-56 -16 h112 l-8 16 l8 16 h-112 l8 -16 z" fill="#fffaf1" stroke="#d9b870" stroke-width="1.4" />
      <text y="6" text-anchor="middle" font-family="Caveat" font-size="18" fill="#a8405f">Nuestro mapa</text>
    </g>
    <text x="34" y="200" font-family="Caveat" font-size="16" fill="#5f97aa" transform="rotate(-80 34 200)">el mar</text>
  </svg>`;

export default {
  montar(el, ctx) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA);

    // Agrupa las fotos por lugar; el primero con x,y fija la posición del pin
    const lugares = [];
    fotos.forEach((f) => {
      let l = lugares.find((x) => x.nombre === f.lugar);
      if (!l) lugares.push((l = { nombre: f.lugar, x: f.x ?? 50, y: f.y ?? 50, fotos: [] }));
      if (f.x != null) { l.x = f.x; l.y = f.y; }
      l.fotos.push(f);
    });

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <div class="mapa">
        ${MAPA}
        ${lugares.map((l, i) => `
          <button class="pin" type="button" style="left:${l.x}%; top:${l.y}%; --d:${0.3 + i * 0.15}s" data-i="${i}" aria-label="${esc(l.nombre)}">
            ${CORAZON()}<span class="pin-nombre">${esc(l.nombre)}</span>
          </button>`).join("")}
        <div class="mapa-gato">${GATITO}</div>
      </div>
      <div class="lugar" role="dialog" aria-modal="true" aria-labelledby="lugarNombre" aria-hidden="true">
        <div class="lugar-tarjeta">
          <button class="lugar-cerrar" type="button" aria-label="Cerrar">×</button>
          <h2 id="lugarNombre"></h2>
          <div class="lugar-fotos"></div>
          <p class="lugar-pie"></p>
        </div>
      </div>`;

    const panel = el.querySelector(".lugar");
    const abrir = (i) => {
      const l = lugares[i];
      panel.querySelector("h2").textContent = l.nombre;
      panel.querySelector(".lugar-fotos").innerHTML = l.fotos
        .map((f, k) => `<figure style="--r:${[-4, 3, -2, 5][k % 4]}deg">${foto(f, { sizes: "45vw" })}</figure>`).join("");
      panel.querySelector(".lugar-pie").textContent = l.fotos[0].pie || "";
      panel.classList.add("abierto");
      panel.setAttribute("aria-hidden", "false");
      panel.querySelector(".lugar-cerrar").focus();
      el.querySelectorAll(".pin").forEach((p) => p.classList.toggle("visto", p.classList.contains("visto") || +p.dataset.i === i));
    };
    const cerrar = () => { panel.classList.remove("abierto"); panel.setAttribute("aria-hidden", "true"); };

    el.querySelectorAll(".pin").forEach((p) => p.addEventListener("click", () => abrir(+p.dataset.i)));
    panel.addEventListener("click", (e) => { if (e.target === panel || e.target.closest(".lugar-cerrar")) cerrar(); });
    const esc_ = (e) => { if (e.key === "Escape" && panel.classList.contains("abierto")) { e.stopPropagation(); cerrar(); } };
    document.addEventListener("keydown", esc_, true);
    return { desmontar: () => document.removeEventListener("keydown", esc_, true) };
  },
};
