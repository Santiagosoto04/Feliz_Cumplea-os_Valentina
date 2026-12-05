// Piezas compartidas por todos los capítulos: datos, fotos y dibujos.

export const S = window.STORY;
export const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

export const esc = (t) =>
  String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- Fotos ----------
const base = (src) => "fotos/" + src.toLowerCase();

export const fotosDe = (capitulo) => S.fotos.filter((f) => f.capitulo === capitulo);

// <img> con varios tamaños y carga diferida. data-foto la hace abrir en el visor.
export function foto(f, { sizes = "(max-width: 600px) 92vw, 560px", clase = "", eager = false, visor = true, galeria = "" } = {}) {
  const b = base(f.src);
  return `<img class="${clase}" src="${b}-960.webp"
    srcset="${b}-480.webp 480w, ${b}-960.webp 960w, ${b}-1600.webp 1600w"
    sizes="${sizes}" alt="${esc(textoAlt(f))}" draggable="false"
    ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
    ${visor ? `data-foto="${esc(f.src)}" data-galeria="${esc(galeria || f.capitulo)}"` : ""} />`;
}

export const urlFoto = (src, ancho = 960) => `${base(src)}-${ancho}.webp`;

function textoAlt(f) {
  const pie = (f.pie || "").replace(/[\p{Extended_Pictographic}‍️✏️]/gu, "").trim();
  return pie || (f.fecha ? `Foto del ${fechaLarga(f.fecha)}` : "Foto de Valentina");
}

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const MESES_CORTOS = MESES.map((m) => m.slice(0, 3));

export function fechaLarga(iso) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

export function fechaCorta(iso) {
  if (!iso) return "";
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MESES_CORTOS[m - 1]}`;
}

export function diasDesde(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  const inicio = new Date(a, m - 1, d);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((hoy - inicio) / 86400000));
}

// ---------- Dibujos (línea fina rosada, como en la carta) ----------
export const GATITO = `
  <svg class="gatito" viewBox="0 0 120 104" aria-hidden="true">
    <g fill="none" stroke="#e58aa3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M34 38 L32 14 L50 25" />
      <path d="M86 38 L88 14 L70 25" />
      <path d="M30 48 C30 28 45 22 60 22 C75 22 90 28 90 48 C90 66 77 74 60 74 C43 74 30 66 30 48 Z" fill="#fffaf3" />
      <path d="M37 22 L38 30 M83 22 L82 30" stroke-width="1.4" />
      <path class="ojo" d="M44 47 Q49 52 54 47" />
      <path class="ojo" d="M66 47 Q71 52 76 47" />
      <path d="M58 54 L62 54 L60 56.5 Z" fill="#f4a3b8" />
      <path d="M60 56.5 Q57 61 54 59 M60 56.5 Q63 61 66 59" />
      <path d="M31 55 L18 53 M31 59 L19 62 M89 55 L102 53 M89 59 L101 62" stroke-width="1.3" />
      <path d="M42 72 C36 84 38 96 44 98 L76 98 C82 96 84 84 78 72" fill="#fffaf3" />
      <path d="M53 98 L53 90 M67 98 L67 90" stroke-width="1.6" />
      <path class="cola" d="M78 94 C96 96 106 82 97 72" />
    </g>
    <ellipse cx="41" cy="57" rx="6" ry="3.4" fill="#ffb3c4" opacity="0.75" />
    <ellipse cx="79" cy="57" rx="6" ry="3.4" fill="#ffb3c4" opacity="0.75" />
  </svg>`;

// Gatito de perfil caminando (para la transición y el hilo conductor)
export const GATITO_CAMINA = `
  <svg class="gatito-camina" viewBox="0 0 150 100" aria-hidden="true">
    <g fill="#fffaf3" stroke="#e58aa3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path class="cola" d="M30 52 C14 46 10 28 20 18" fill="none" />
      <path d="M30 50 C30 38 44 34 70 36 C90 37 100 40 104 48 C108 60 100 70 84 70 L44 70 C34 70 28 62 30 50 Z" />
      <path class="pata pata-a" d="M44 68 L42 88" fill="none" />
      <path class="pata pata-b" d="M56 68 L58 88" fill="none" />
      <path class="pata pata-a" d="M82 68 L84 88" fill="none" />
      <path class="pata pata-b" d="M94 66 L92 88" fill="none" />
      <path d="M100 42 C98 26 108 18 122 18 C136 18 142 28 140 40 C138 52 128 56 118 56 C108 56 101 50 100 42 Z" />
      <path d="M106 26 L104 8 L118 18 M132 20 L140 6 L140 26" />
    </g>
    <g fill="none" stroke="#e58aa3" stroke-width="1.8" stroke-linecap="round">
      <path d="M118 36 Q122 40 126 36" />
      <path d="M134 34 Q137 37 140 34" />
      <path d="M140 44 L150 42 M139 48 L149 50" stroke-width="1.2" />
    </g>
    <ellipse cx="128" cy="46" rx="4.5" ry="2.6" fill="#ffb3c4" opacity="0.8" />
  </svg>`;

let gemaId = 0;
export function gema(clase = "") {
  const id = `g${++gemaId}`;
  return `
    <svg class="gema ${clase}" viewBox="0 0 40 52" aria-hidden="true">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#7cf0bf" />
          <stop offset="0.45" stop-color="#14a26c" />
          <stop offset="1" stop-color="#075238" />
        </linearGradient>
      </defs>
      <path class="faceta faceta-0" d="M12 2 H28 L38 12 V40 L28 50 H12 L2 40 V12 Z" fill="url(#${id})" stroke="#0a6b48" stroke-width="1" />
      <path class="faceta faceta-1" d="M15 10 H25 L30 15 V37 L25 42 H15 L10 37 V15 Z" fill="#2fc48a" opacity="0.55" />
      <path class="faceta faceta-2" d="M12 2 L15 10 M28 2 L25 10 M38 12 L30 15 M38 40 L30 37 M28 50 L25 42 M12 50 L15 42 M2 40 L10 37 M2 12 L10 15"
            stroke="#b8ffe0" stroke-width="0.7" opacity="0.7" />
      <path class="gema-reflejo" d="M14 13 L19 13 L13 24 Z" fill="#fff" />
    </svg>`;
}

export const collar = () => `
  <div class="collar">
    <svg class="collar-cadena" viewBox="0 0 220 150" aria-hidden="true">
      <path d="M8 0 Q110 150 212 0" fill="none" stroke="#d9b870" stroke-width="1.4" stroke-dasharray="2.5 2" />
      <circle cx="110" cy="76" r="3.2" fill="none" stroke="#d9b870" stroke-width="1.4" />
    </svg>
    <div class="collar-gema">${gema()}</div>
  </div>`;

export const HUELLITA = `
  <svg class="huellita" viewBox="0 0 40 40" aria-hidden="true">
    <g fill="#f4a3b8">
      <ellipse cx="20" cy="27" rx="9" ry="7.5" />
      <ellipse cx="9" cy="16" rx="3.6" ry="4.6" />
      <ellipse cx="16" cy="9.5" rx="3.6" ry="4.8" />
      <ellipse cx="24" cy="9.5" rx="3.6" ry="4.8" />
      <ellipse cx="31" cy="16" rx="3.6" ry="4.6" />
    </g>
  </svg>`;

const petalos = (r = 8) =>
  [0, 72, 144, 216, 288].map((g) => `<ellipse rx="5" ry="9" transform="rotate(${g}) translate(0 -${r})" />`).join("");

export const FLOR = `
  <svg class="flor" viewBox="0 0 60 60" aria-hidden="true">
    <path d="M8 52 Q22 40 30 30" fill="none" stroke="#8cc7a1" stroke-width="1.6" stroke-linecap="round" />
    <path d="M16 46 Q8 38 14 34 Q20 40 16 46 Z" fill="#b9e3c6" stroke="#8cc7a1" stroke-width="1" />
    <g transform="translate(32 26)" fill="#ffc7d4" stroke="#e58aa3" stroke-width="1">${petalos()}<circle r="4" fill="#ffe08a" stroke="#e0b44c" /></g>
    <g transform="translate(50 46) scale(0.5)" fill="#ffdbe3" stroke="#e58aa3" stroke-width="1.6">${petalos()}<circle r="4" fill="#ffe08a" stroke="#e0b44c" /></g>
  </svg>`;

export const FLORECITA = `
  <svg class="florecita" viewBox="-14 -14 28 28" aria-hidden="true">
    <g fill="#ffc7d4" stroke="#e58aa3" stroke-width="1">${petalos(6)}<circle r="3.6" fill="#ffe08a" stroke="#e0b44c" /></g>
  </svg>`;

export const CORAZON = (color = "#ff5c7a") => `
  <svg class="corazon" viewBox="0 0 32 30" aria-hidden="true">
    <path d="M16 28 C6 20 1 14 1 8.5 C1 4 4.5 1 8.5 1 C11.5 1 14 3 16 6 C18 3 20.5 1 23.5 1 C27.5 1 31 4 31 8.5 C31 14 26 20 16 28 Z"
          fill="${color}" stroke="#fff" stroke-width="1.4" />
  </svg>`;

export const PETALO = `
  <svg viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1 C17 8 19 18 10 27 C1 18 3 8 10 1 Z" fill="#ffc7d4" stroke="#f29bb2" stroke-width="0.8" /></svg>`;

export const CINTA = `<span class="cinta" aria-hidden="true"></span>`;

// Muestra los elementos .revelar cuando entran en pantalla (dentro de la página)
export function observarRevelar(pagina, selector = ".revelar", { margen = "0px 0px -12% 0px", alVer } = {}) {
  const els = pagina.querySelectorAll(selector);
  if (sinMovimiento || !("IntersectionObserver" in window)) {
    els.forEach((el) => { el.classList.add("visible"); alVer && alVer(el); });
    return () => {};
  }
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      alVer && alVer(e.target);
      io.unobserve(e.target);
    });
  }, { root: pagina, rootMargin: margen, threshold: 0.15 });
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export const cabecera = (numero, titulo, intro) => `
  <header class="cabecera">
    ${numero ? `<p class="cabecera-numero">${esc(numero)}</p>` : ""}
    <h1>${esc(titulo)}</h1>
    <svg class="floreo" viewBox="0 0 160 18" aria-hidden="true">
      <path d="M4 10 C30 4 50 14 68 9" fill="none" stroke="#e58aa3" stroke-width="1.4" stroke-linecap="round" />
      <path d="M156 10 C130 4 110 14 92 9" fill="none" stroke="#e58aa3" stroke-width="1.4" stroke-linecap="round" />
      <path d="M80 15 C74 11 71 8.5 71 6 C71 4 72.6 2.6 74.6 2.6 C76.2 2.6 77.4 3.6 80 6 C82.6 3.6 83.8 2.6 85.4 2.6 C87.4 2.6 89 4 89 6 C89 8.5 86 11 80 15 Z" fill="#14a26c" />
    </svg>
    ${intro ? `<p class="cabecera-intro">${esc(intro)}</p>` : ""}
  </header>`;

// "Capítulo N" según el orden en story.js
export const numeroDe = (ruta) => {
  const i = S.capitulos.findIndex((c) => c.ruta === ruta);
  return i > 0 ? `Capítulo ${i}` : "";
};
