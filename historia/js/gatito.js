// El gatito como hilo conductor:
// - al terminar un capítulo camina dejando huellitas hasta el botón "Siguiente"
// - si ella se queda quieta, se duerme (Zzz)
// - si toca muy rápido, se sorprende
import { GATITO_CAMINA, HUELLITA, sinMovimiento } from "./comun.js";
import { gsap, animar } from "./anim.js";

const SENTADO = `
  <svg class="compa-sentado" viewBox="0 0 120 104" aria-hidden="true">
    <g fill="none" stroke="#e58aa3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path class="compa-cola" d="M78 94 C96 96 106 82 97 72" />
      <path d="M42 72 C36 84 38 96 44 98 L76 98 C82 96 84 84 78 72" fill="#fffaf3" />
      <path d="M53 98 L53 90 M67 98 L67 90" stroke-width="1.6" />
      <g class="compa-cabeza">
        <path d="M34 38 L32 14 L50 25" fill="#fffaf3" />
        <path d="M86 38 L88 14 L70 25" fill="#fffaf3" />
        <path d="M30 48 C30 28 45 22 60 22 C75 22 90 28 90 48 C90 66 77 74 60 74 C43 74 30 66 30 48 Z" fill="#fffaf3" />
        <g class="ojos-cerrados"><path d="M44 47 Q49 52 54 47" /><path d="M66 47 Q71 52 76 47" /></g>
        <g class="ojos-abiertos" opacity="0"><circle cx="49" cy="47" r="4.2" fill="#45343a" stroke="none" /><circle cx="71" cy="47" r="4.2" fill="#45343a" stroke="none" /><circle cx="50.5" cy="45.5" r="1.3" fill="#fff" stroke="none" /><circle cx="72.5" cy="45.5" r="1.3" fill="#fff" stroke="none" /></g>
        <path d="M58 54 L62 54 L60 56.5 Z" fill="#f4a3b8" />
        <path class="boca" d="M60 56.5 Q57 61 54 59 M60 56.5 Q63 61 66 59" />
        <path d="M31 55 L18 53 M31 59 L19 62 M89 55 L102 53 M89 59 L101 62" stroke-width="1.3" />
        <ellipse cx="41" cy="57" rx="6" ry="3.4" fill="#ffb3c4" stroke="none" opacity="0.75" />
        <ellipse cx="79" cy="57" rx="6" ry="3.4" fill="#ffb3c4" stroke="none" opacity="0.75" />
      </g>
    </g>
  </svg>`;

export function crearCompa(btnSiguiente) {
  const el = document.createElement("div");
  el.className = "compa";
  el.innerHTML = `
    <div class="compa-cuerpo">${SENTADO}<div class="compa-camina">${GATITO_CAMINA}</div></div>
    <span class="compa-zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>
    <span class="compa-sorpresa" aria-hidden="true">!</span>`;
  document.body.appendChild(el);

  const cuerpo = el.querySelector(".compa-cuerpo");
  const cabeza = el.querySelector(".compa-cabeza");
  const abiertos = el.querySelector(".ojos-abiertos");
  const cerrados = el.querySelector(".ojos-cerrados");
  const zzz = el.querySelector(".compa-zzz");
  let estado = "quieto"; // quieto | caminando | dormido
  let respira, colaAnim, timerSueno, timerInvitar, invitado = false;
  let quitarScroll = () => {};

  const X_INICIO = 12;
  const xFinal = () => Math.max(X_INICIO, innerWidth - btnSiguiente.offsetWidth - 92);

  function ponerEn(x) { gsap ? gsap.set(el, { x }) : (el.style.transform = `translateX(${x}px)`); }

  // Respiración y cola, siempre suaves
  if (animar) {
    respira = gsap.to(cuerpo, { scaleY: 0.96, scaleX: 1.02, transformOrigin: "50% 100%", duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    colaAnim = gsap.to(el.querySelector(".compa-cola"), { rotate: 14, transformOrigin: "0% 100%", duration: 1.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }

  // ---- Dormirse si no hay actividad ----
  function despertar() {
    clearTimeout(timerSueno);
    if (estado === "dormido") {
      estado = "quieto";
      el.classList.remove("dormido");
      if (animar) { gsap.to(cabeza, { rotate: 0, y: 0, duration: 0.4 }); respira.timeScale(1); }
    }
    timerSueno = setTimeout(dormir, 14000);
  }

  function dormir() {
    if (estado !== "quieto") return;
    estado = "dormido";
    el.classList.add("dormido");
    if (animar) {
      gsap.to(cabeza, { rotate: -14, y: 6, transformOrigin: "50% 80%", duration: 1.2, ease: "sine.inOut" });
      respira.timeScale(0.5);
    }
  }

  ["pointerdown", "keydown", "wheel", "touchmove"].forEach((t) => addEventListener(t, despertar, { passive: true, capture: true }));

  // ---- Sorprenderse si toca rápido ----
  let toques = [];
  addEventListener("pointerdown", () => {
    const t = performance.now();
    toques = toques.filter((x) => t - x < 1100);
    toques.push(t);
    if (toques.length >= 5) { toques = []; sorprender(); }
  }, { capture: true });

  function sorprender() {
    if (!animar || estado === "caminando" || el.style.display === "none") return;
    el.classList.add("sorpresa");
    gsap.set(abiertos, { opacity: 1 });
    gsap.set(cerrados, { opacity: 0 });
    gsap.timeline({ onComplete: () => { el.classList.remove("sorpresa"); gsap.set(abiertos, { opacity: 0 }); gsap.set(cerrados, { opacity: 1 }); } })
      .to(cuerpo, { y: -26, scaleY: 1.12, duration: 0.18, ease: "power2.out" })
      .to(cuerpo, { y: 0, scaleY: 1, duration: 0.45, ease: "bounce.out" })
      .to({}, { duration: 0.9 });
  }

  // ---- Caminar dejando huellitas hasta "Siguiente" ----
  function huella(x, k) {
    const h = document.createElement("span");
    h.className = "huella-camino";
    h.innerHTML = HUELLITA;
    h.style.left = `${x + 20}px`;
    h.style.bottom = `calc(var(--alto-pasar) + var(--seguro-abajo) + ${k % 2 ? 2 : 12}px)`;
    document.body.appendChild(h);
    gsap.fromTo(h, { opacity: 0, scale: 0.4, rotate: 90 }, { opacity: 0.85, scale: 1, duration: 0.25 });
    gsap.to(h, { opacity: 0, duration: 1.2, delay: 2.4, onComplete: () => h.remove() });
  }

  function invitar() {
    if (invitado || estado === "caminando") return;
    invitado = true;
    if (!animar) { ponerEn(xFinal()); btnSiguiente.classList.add("llamando"); return; }
    despertar();
    estado = "caminando";
    el.classList.add("caminando");
    const desde = gsap.getProperty(el, "x");
    let ultima = desde, k = 0;
    gsap.to(el, {
      x: xFinal(),
      duration: Math.max(1.6, (xFinal() - desde) / 120),
      ease: "none",
      onUpdate() {
        const x = gsap.getProperty(el, "x");
        if (x - ultima > 26) { huella(ultima, k++); ultima = x; }
      },
      onComplete() {
        estado = "quieto";
        el.classList.remove("caminando");
        btnSiguiente.classList.add("llamando");
        gsap.fromTo(cuerpo, { y: 0 }, { y: -8, duration: 0.2, yoyo: true, repeat: 1 });
      },
    });
  }

  // ---- Cada capítulo ----
  return {
    alCambiar(pagina, ruta, { soloAlFinal = false } = {}) {
      quitarScroll();
      clearTimeout(timerInvitar);
      if (gsap) gsap.killTweensOf(el);
      invitado = false;
      estado = "quieto";
      el.classList.remove("caminando", "dormido");
      btnSiguiente.classList.remove("llamando");
      const visible = ruta !== "inicio" && ruta !== "final";
      el.style.display = visible ? "" : "none";
      if (!visible) return;
      ponerEn(X_INICIO);
      if (animar) gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.4 });
      despertar();

      // Al llegar al final de la página (o tras un rato si no hay scroll), invita a seguir
      const revisar = () => {
        if (pagina.scrollHeight - pagina.clientHeight < 40) return;
        if (pagina.scrollTop + pagina.clientHeight >= pagina.scrollHeight - 60) invitar();
      };
      pagina.addEventListener("scroll", revisar, { passive: true });
      quitarScroll = () => pagina.removeEventListener("scroll", revisar);
      if (!soloAlFinal) {
        timerInvitar = setTimeout(() => {
          if (pagina.scrollHeight - pagina.clientHeight < 40) invitar();
        }, 9000);
      }
    },
  };
}
