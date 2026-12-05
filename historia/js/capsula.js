// Carta para abrir el día del grado: sobre con candado. Si hay fecha, cuenta regresiva;
// si no, ella decide cuándo abrirla (con una pregunta, sin diálogos del navegador).
import { S, esc, gema, sinMovimiento } from "./comun.js";

const CANDADO = `
  <svg class="candado" viewBox="0 0 40 48" aria-hidden="true">
    <path class="candado-arco" d="M11 22 V14 C11 8 15 4 20 4 C25 4 29 8 29 14 V22" fill="none" stroke="#c49a4a" stroke-width="4" stroke-linecap="round" />
    <rect x="5" y="20" width="30" height="24" rx="5" fill="#e9cf8f" stroke="#c49a4a" stroke-width="2" />
    <path d="M20 29 C17 26.5 15.5 25 15.5 23.6 C15.5 22.5 16.4 21.6 17.5 21.6 C18.5 21.6 19.3 22.2 20 23 C20.7 22.2 21.5 21.6 22.5 21.6 C23.6 21.6 24.5 22.5 24.5 23.6 C24.5 25 23 26.5 20 29 Z" fill="#a8405f" transform="translate(0 6)" />
  </svg>`;

const faltan = (fecha) => {
  const ms = new Date(`${fecha}T08:00:00`) - new Date();
  if (ms <= 0) return null;
  const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
  return { d, h, m };
};

export function montarCapsula(raiz, ctx) {
  const C = S.capsula;
  const yaAbierta = localStorage.getItem("capsula") === "abierta" || (C.fecha && !faltan(C.fecha));
  raiz.innerHTML = `
    <h2 class="capsula-titulo">${esc(C.titulo)}</h2>
    <div class="capsula">
      <button class="capsula-sobre" type="button" aria-label="${esc(C.sobre)}">
        <span class="capsula-fondo"></span>
        <span class="capsula-hoja">
          <span class="capsula-carta"><span class="capsula-p saludo">${esc(C.texto[0])}</span><span class="capsula-renglones"></span></span>
        </span>
        <span class="capsula-frente"><span class="capsula-letrero">${esc(C.sobre)}</span></span>
        <span class="capsula-solapa"></span>
        <span class="capsula-cuerda" aria-hidden="true"></span>
        <span class="capsula-cierre">${CANDADO}<span class="capsula-gema">${gema()}</span></span>
      </button>
      <article class="capsula-leida">
        ${C.texto.map((p, k) => `<p class="${k ? "" : "saludo"}" style="--d:${2 + k * 0.35}s">${esc(p)}</p>`).join("")}
        <p class="capsula-firma" style="--d:${2 + C.texto.length * 0.35}s">${esc(C.firma)}</p>
      </article>
      ${C.fecha ? `<p class="capsula-reloj" aria-live="polite"></p>` : ""}
      <div class="capsula-pregunta" hidden>
        <p>${esc(C.pregunta)}</p>
        <div class="capsula-botones">
          <button class="boton-suave" type="button" data-r="no">${esc(C.noTodavia)}</button>
          <button class="boton-rosa" type="button" data-r="si">${esc(C.si)}</button>
        </div>
      </div>
      <p class="capsula-espera" hidden>${esc(C.esperar)}</p>
    </div>`;

  const caja = raiz.querySelector(".capsula");
  const sobre = raiz.querySelector(".capsula-sobre");
  const pregunta = raiz.querySelector(".capsula-pregunta");
  const espera = raiz.querySelector(".capsula-espera");
  const reloj = raiz.querySelector(".capsula-reloj");
  let timer;

  const pintarReloj = () => {
    const f = faltan(C.fecha);
    if (!f) { reloj.textContent = "¡Ya puedes abrirla! 🎓"; return; }
    reloj.innerHTML = `Faltan <b>${f.d}</b> días · <b>${f.h}</b> h · <b>${f.m}</b> min`;
  };
  if (reloj) { pintarReloj(); timer = setInterval(pintarReloj, 30000); }

  const temblar = () => !sinMovimiento && sobre.animate(
    [0, -6, 6, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px) rotate(${x / 3}deg)` })), { duration: 500 });

  function abrir(conFiesta) {
    localStorage.setItem("capsula", "abierta");
    pregunta.hidden = true;
    espera.hidden = true;
    caja.classList.add("abierta");
    sobre.setAttribute("aria-label", "Carta abierta");
    if (conFiesta) {
      ctx.vibrar && ctx.vibrar([30, 60, 30, 60, 90]);
      const r = sobre.getBoundingClientRect();
      setTimeout(() => ctx.lluviaDeCorazones && ctx.lluviaDeCorazones(r.left + r.width / 2, r.top + 20), 900);
    }
  }

  if (yaAbierta) caja.classList.add("abierta", "sin-anim");

  sobre.addEventListener("click", () => {
    if (caja.classList.contains("abierta")) return;
    if (C.fecha) {
      if (faltan(C.fecha)) { temblar(); reloj.animate([{ transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 400 }); return; }
      return abrir(true);
    }
    espera.hidden = true;
    pregunta.hidden = false;
    temblar();
  });
  pregunta.addEventListener("click", (e) => {
    const b = e.target.closest("[data-r]");
    if (!b) return;
    if (b.dataset.r === "si") abrir(true);
    else { pregunta.hidden = true; espera.hidden = false; }
  });

  return () => clearInterval(timer);
}
