// Ayudas de animación con GSAP + ScrollTrigger (cargados por CDN).
// Si GSAP no carga o ella prefiere menos movimiento, todo queda en su estado final.
import { sinMovimiento } from "./comun.js";

export const gsap = window.gsap;
export const ST = window.ScrollTrigger;
if (gsap && ST) gsap.registerPlugin(ST);

export const animar = !!gsap && !sinMovimiento;

// Prepara trazos SVG para "dibujarse" (dashoffset)
export function prepararTrazo(els) {
  [].concat(els).forEach((p) => {
    const L = p.getTotalLength ? p.getTotalLength() : 1;
    p.style.strokeDasharray = `${L} ${L}`;
    p.style.strokeDashoffset = animar ? L : 0;
    p.dataset.largo = L;
  });
}

// Contexto de GSAP por capítulo: al salir, se revierte todo
export function contexto(raiz, fn) {
  if (!gsap) { fn && fn(); return { revert() {} }; }
  return gsap.context(fn || (() => {}), raiz);
}

// La esmeralda se forma faceta por faceta y brilla
export function formarGema(svg, { delay = 0 } = {}) {
  if (!animar || !svg) return null;
  const borde = svg.querySelector(".faceta-0");
  const mesa = svg.querySelector(".faceta-1");
  const lineas = svg.querySelector(".faceta-2");
  const reflejo = svg.querySelector(".gema-reflejo");
  prepararTrazo([borde, lineas]);
  gsap.set(svg, { animation: "none" });
  gsap.set(borde, { fillOpacity: 0 });
  gsap.set([mesa, reflejo], { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });
  const tl = gsap.timeline({ delay });
  tl.to(borde, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" })
    .to(borde, { fillOpacity: 1, duration: 0.6 }, "-=0.2")
    .to(mesa, { opacity: 0.55, scale: 1, duration: 0.5, ease: "back.out(2)" }, "-=0.3")
    .to(lineas, { strokeDashoffset: 0, duration: 0.7, ease: "power1.inOut" }, "-=0.2")
    .to(reflejo, { opacity: 0.85, scale: 1, duration: 0.4, ease: "back.out(3)" })
    .fromTo(svg, { scale: 1 }, { scale: 1.18, duration: 0.25, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, "<")
    .add(() => { svg.style.animation = ""; destellar(svg); });
  return tl;
}

// Pequeña explosión de destellos verdes alrededor de un elemento
export function destellar(el, n = 10) {
  if (!animar) return;
  const r = el.getBoundingClientRect();
  for (let k = 0; k < n; k++) {
    const d = document.createElement("span");
    d.className = "destello";
    d.style.left = `${r.left + r.width / 2}px`;
    d.style.top = `${r.top + r.height / 2}px`;
    document.body.appendChild(d);
    const a = (Math.PI * 2 * k) / n;
    gsap.fromTo(d, { xPercent: -50, yPercent: -50, rotate: 45, scale: 1.4, opacity: 1 },
      { x: Math.cos(a) * (40 + Math.random() * 30), y: Math.sin(a) * (40 + Math.random() * 30), scale: 0, opacity: 0, duration: 0.9, ease: "power2.out", onComplete: () => d.remove() });
  }
}
