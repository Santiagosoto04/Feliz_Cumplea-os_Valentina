// Final: cielo de atardecer que pasa a amanecer, el gatito mirando el sol y el mensaje final
import { S, esc, foto, fotosDe, collar } from "../js/comun.js";
import { gsap, animar, contexto, prepararTrazo, formarGema } from "../js/anim.js";

const RUTA = "final";

const GATO_ESPALDA = `
  <svg class="gato-espalda" viewBox="0 0 80 100" aria-hidden="true">
    <g fill="#fffaf3" stroke="#e58aa3" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <path class="gato-cola" d="M62 92 C78 92 84 78 76 68" fill="none" />
      <path d="M20 96 C10 80 14 54 28 46 C22 38 22 24 28 16 L30 4 L39 14 C40 13.5 42 13.5 43 14 L52 4 L54 16 C60 24 60 38 54 46 C68 54 72 80 62 96 Z" />
      <path d="M33 14 L31 9 M49 14 L51 9" stroke-width="1.3" />
    </g>
  </svg>`;

export default {
  montar(el, ctx) {
    const T = S.textos[RUTA];
    const f = fotosDe(RUTA)[0];
    const estrellas = Array.from({ length: 40 }, () =>
      `<span style="left:${Math.random() * 100}%; top:${Math.random() * 55}%; --t:${(1.5 + Math.random() * 3).toFixed(1)}s; --s:${(0.6 + Math.random()).toFixed(2)}"></span>`).join("");

    el.innerHTML = `
      <section class="cielo">
        <div class="cielo-capa atardecer"></div>
        <div class="cielo-capa amanecer"></div>
        <div class="estrellas" aria-hidden="true">${estrellas}</div>
        <div class="sol" aria-hidden="true"><span class="sol-rayos"></span></div>
        <div class="nube n1" aria-hidden="true"></div>
        <div class="nube n2" aria-hidden="true"></div>
        <div class="nube n3" aria-hidden="true"></div>
        <svg class="colinas" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 70 C60 40 120 60 180 50 C240 40 300 20 400 46 V120 H0 Z" fill="#c98aa0" opacity="0.55" />
          <path d="M0 90 C80 70 140 86 210 76 C280 66 330 72 400 84 V120 H0 Z" fill="#8c5a6e" />
        </svg>
        <div class="final-gato">${GATO_ESPALDA}</div>
        <div class="final-mensaje">
          ${collar()}
          <h1>${esc(T.titulo).split(" ").map((p) => `<span class="pal">${p}</span>`).join(" ")}</h1>
          <p>${esc(T.texto)}</p>
        </div>
      </section>
      <section class="final-abajo">
        ${f ? `<figure class="final-foto">${foto(f, { sizes: "(max-width: 600px) 70vw, 320px" })}</figure>` : ""}
        <button class="boton-rosa final-juego" type="button">${esc(S.juego.boton)}</button>
        <a class="boton-suave" href="../cumpleanos/">${esc(T.enlaceCumple)}</a>
        <button class="boton-suave final-volver" type="button">Volver a empezar</button>
      </section>`;

    el.querySelector(".final-volver").addEventListener("click", () => ctx.irA("inicio"));
    el.querySelector(".final-juego").addEventListener("click", () => import("../js/juego.js").then((m) => m.abrirJuego(ctx)));
    if (!animar) return { alMostrar: () => el.classList.add("amaneciendo") };

    // --- Con GSAP: del atardecer al amanecer, el gatito mira el sol y aparece el mensaje ---
    el.classList.add("con-gsap");
    let tl;
    const c = contexto(el, () => {
      const cadena = el.querySelector(".collar-cadena path");
      const aro = el.querySelector(".collar-cadena circle");
      prepararTrazo([cadena, aro]);
      gsap.set(".collar-gema", { opacity: 0 });
      gsap.set(".final-mensaje", { opacity: 1, y: 0 });
      gsap.set([".final-mensaje .pal", ".final-mensaje p"], { opacity: 0, y: 14 });
      gsap.set(".amanecer", { opacity: 0 });
      gsap.set(".sol", { y: 120, scale: 0.85 });
      gsap.set(".nube", { opacity: 0 });
      gsap.to(".gato-cola", { rotate: 18, transformOrigin: "0% 100%", duration: 1.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".sol-rayos", { rotate: 360, duration: 60, repeat: -1, ease: "none" });
      gsap.utils.toArray(".nube").forEach((n, i) => gsap.to(n, { x: i % 2 ? -40 : 50, duration: 18 + i * 6, yoyo: true, repeat: -1, ease: "sine.inOut" }));

      tl = gsap.timeline({ paused: true });
      tl.to(".amanecer", { opacity: 1, duration: 9, ease: "sine.inOut" }, 0.6)
        .to(".estrellas", { opacity: 0, duration: 5, ease: "power1.in" }, 0.8)
        .to(".sol", { y: -140, scale: 1.05, duration: 9, ease: "power2.out" }, 0.6)
        .to(".nube", { opacity: 0.9, duration: 4, stagger: 0.8 }, 3)
        .to(".final-gato", { y: -3, duration: 0.4, yoyo: true, repeat: 1 }, 5)
        .to(cadena, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 5.2)
        .to(aro, { strokeDashoffset: 0, duration: 0.3 }, ">-0.1")
        .set(".collar-gema", { opacity: 1 })
        .add(formarGema(el.querySelector(".collar-gema .gema")))
        .to(".final-mensaje .pal", { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power2.out" }, "-=0.8")
        .to(".final-mensaje p", { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.2");
    });
    return { alMostrar: () => tl && tl.play(), desmontar: () => c.revert() };
  },
};
