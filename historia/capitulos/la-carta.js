// La carta: sobre con sello de cera que se rompe al tocarlo; la carta sale desplegándose
import { S, esc, gema, GATITO, FLOR, cabecera, numeroDe, sinMovimiento } from "../js/comun.js";
import { gsap, animar, contexto } from "../js/anim.js";

const RUTA = "la-carta";

export default {
  montar(el, ctx) {
    const C = S.carta;
    const lineas = [
      `<p class="c-saludo">${esc(C.saludo)}</p>`,
      ...C.parrafos.map((t) => `<p>${esc(t)}</p>`),
      `<p class="c-despedida">${esc(C.despedida)}</p>`,
      `<p class="c-firma">${esc(C.firma)}</p>`,
    ].map((h, k) => h.replace("<p", `<p style="--d:${(0.9 + k * 0.35).toFixed(2)}s"`));

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), "La carta")}
      <div class="sobre-zona">
        <button class="sobre" type="button" aria-label="Romper el sello y abrir la carta">
          <span class="sobre-fondo"></span>
          <span class="sobre-papel"></span>
          <span class="sobre-frente"></span>
          <span class="sobre-solapa"></span>
          <span class="sello">
            <span class="sello-mitad izq"><span class="sello-cera"></span></span>
            <span class="sello-mitad der"><span class="sello-cera"></span></span>
            <span class="sello-gema">${gema()}</span>
            <svg class="sello-grieta" viewBox="0 0 62 62" aria-hidden="true"><path d="M32 0 L27 18 L35 34 L28 62" /></svg>
          </span>
        </button>
        <p class="sobre-para">${esc(C.sobre)}</p>
        <p class="sobre-pista">Toca el sello</p>
      </div>
      <article class="carta">
        <span class="carta-pliegue p1" aria-hidden="true"></span>
        <span class="carta-pliegue p2" aria-hidden="true"></span>
        <span class="carta-flor ai">${FLOR}</span>
        <span class="carta-flor ad">${FLOR}</span>
        <span class="carta-flor bi">${FLOR}</span>
        <span class="carta-flor bd">${FLOR}</span>
        <div class="carta-texto">${lineas.join("")}</div>
        <div class="carta-pie">
          <div class="carta-gato">${GATITO}</div>
          <div class="carta-gema">${gema()}</div>
        </div>
      </article>`;

    const sobre = el.querySelector(".sobre");
    let c = { revert() {} };

    // Con GSAP: el sello tiembla, se agrieta y se rompe en pedazos; la carta sale y se despliega en pliegues
    function abrirConGsap() {
      el.classList.add("con-gsap", "rota");
      ctx.vibrar(25);
      c = contexto(el, () => {
        const centro = el.querySelector(".sello").getBoundingClientRect();
        const migas = Array.from({ length: 10 }, () => {
          const m = document.createElement("span");
          m.className = "miga";
          el.querySelector(".sello").appendChild(m);
          return m;
        });
        const tl = gsap.timeline();
        tl.to(".sello", { x: -3, duration: 0.05, yoyo: true, repeat: 7, ease: "none" })
          .fromTo(".sello-grieta path", { strokeDashoffset: 70 }, { strokeDashoffset: 0, duration: 0.25, ease: "power2.in" })
          .addLabel("rompe")
          .to(".sello-mitad.izq", { x: -80, rotate: -75, duration: 0.9, ease: "power1.out" }, "rompe")
          .to(".sello-mitad.izq", { y: 160, opacity: 0, duration: 0.9, ease: "power2.in" }, "rompe")
          .to(".sello-mitad.der", { x: 90, rotate: 60, duration: 0.9, ease: "power1.out" }, "rompe")
          .to(".sello-mitad.der", { y: 170, opacity: 0, duration: 0.9, ease: "power2.in" }, "rompe")
          .to(".sello-grieta", { opacity: 0, duration: 0.1 }, "rompe")
          .to(migas, { x: () => (Math.random() - 0.5) * 140, duration: 0.8, ease: "power1.out" }, "rompe")
          .fromTo(migas, { y: 0, opacity: 1 }, { y: () => 80 + Math.random() * 110, opacity: 0, duration: 0.8, ease: "power2.in", stagger: 0.01 }, "rompe")
          .to(".sello-gema", { y: -50, scale: 1.7, opacity: 0, duration: 0.7, ease: "power2.out" }, "rompe")
          .to(".sobre-para, .sobre-pista", { opacity: 0, duration: 0.3 }, "rompe")
          // La solapa se abre y la carta sube
          .to(".sobre-solapa", { rotationX: 180, duration: 0.7, ease: "power2.inOut", transformPerspective: 600 }, "rompe+=0.35")
          .set(".sobre-solapa", { zIndex: 0 }, "rompe+=0.7")
          .to(".sobre-papel", { y: -120, duration: 0.9, ease: "power2.out" }, "rompe+=0.8")
          .to(".sobre-zona", { opacity: 0, y: -30, duration: 0.5 }, "+=0.15")
          .add(() => {
            el.classList.add("leyendo");
            const carta = el.querySelector(".carta");
            el.scrollTo({ top: Math.max(0, carta.offsetTop - 70), behavior: "auto" });
          })
          // Se despliega como una carta doblada en tres
          .fromTo(".carta", { scaleY: 0.12, opacity: 0, y: -30, transformOrigin: "50% 0%" }, { scaleY: 0.34, opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
          .to(".carta", { scaleY: 0.67, duration: 0.45, ease: "back.out(1.6)" }, "+=0.15")
          .to(".carta", { scaleY: 1, duration: 0.5, ease: "back.out(1.6)" }, "+=0.15")
          .fromTo(".carta-pliegue", { opacity: 1 }, { opacity: 0.35, duration: 1 })
          .fromTo(".carta-flor", { scale: 0, rotate: -40 }, { scaleY: 1, scaleX: (i) => [-1, 1, 1, -1][i], rotate: (i) => [180, 180, 0, 0][i], duration: 0.6, stagger: 0.1, ease: "back.out(2)" }, "<")
          .fromTo(".carta-texto p", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.3, ease: "power2.out" }, "<0.2")
          .fromTo(".carta-pie > *", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.2 });
      });
    }

    sobre.addEventListener("click", () => {
      if (el.classList.contains("rota")) return;
      if (animar) return abrirConGsap();
      el.classList.add("rota");
      ctx.vibrar(25);
      setTimeout(() => el.classList.add("abierta"), sinMovimiento ? 0 : 700);
      setTimeout(() => {
        el.classList.add("leyendo");
        const carta = el.querySelector(".carta");
        el.scrollTo({ top: carta.offsetTop - 70, behavior: sinMovimiento ? "auto" : "smooth" });
      }, sinMovimiento ? 0 : 2000);
    });
    return { desmontar: () => c.revert(), soloAlFinal: true };
  },
};
