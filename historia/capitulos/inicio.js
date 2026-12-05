// Bienvenida: la cadenita se dibuja, la esmeralda se forma faceta por faceta y aparece el mensaje
import { S, esc, collar, GATITO } from "../js/comun.js";
import { gsap, animar, contexto, prepararTrazo, formarGema } from "../js/anim.js";

export default {
  montar(el, ctx) {
    el.innerHTML = `
      <div class="inicio ${animar ? "con-gsap" : ""}">
        ${collar()}
        <p class="inicio-texto">${esc(S.bienvenida.texto)}</p>
        <button class="boton-rosa inicio-boton" type="button">${esc(S.bienvenida.boton)}</button>
        <div class="inicio-gato">${GATITO}</div>
        <p class="inicio-pista">con sonido 🎧</p>
      </div>`;

    el.querySelector(".inicio-boton").addEventListener("click", () => {
      ctx.empezarMusica();
      ctx.siguiente();
    });

    let tl = null;
    const c = !animar ? { revert() {} } : contexto(el, () => {
          const cadena = el.querySelector(".collar-cadena path");
          const aro = el.querySelector(".collar-cadena circle");
          const gemaBox = el.querySelector(".collar-gema");
          prepararTrazo([cadena, aro]);
          gsap.set(gemaBox, { opacity: 0 });
          gsap.set([".inicio-texto", ".inicio-boton", ".inicio-gato", ".inicio-pista"], { opacity: 0, y: 16 });
          tl = gsap.timeline({ delay: 0.3, paused: true });
          tl.to(cadena, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" })
            .to(aro, { strokeDashoffset: 0, duration: 0.4 }, "-=0.2")
            .set(gemaBox, { opacity: 1 })
            .add(formarGema(gemaBox.querySelector(".gema")))
            .to(".inicio-texto", { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.6")
            .to(".inicio-boton", { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.8)" }, "-=0.4")
            .to([".inicio-gato", ".inicio-pista"], { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 }, "-=0.3");
    });
    return {
      alMostrar: () => tl && tl.play(),
      desmontar: () => c.revert(),
    };
  },
};
