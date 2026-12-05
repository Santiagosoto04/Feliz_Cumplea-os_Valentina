// La futura doctora: la bata dibujada en línea se ilumina y el electrocardiograma late hasta formar un corazón
import { S, esc, cabecera, numeroDe, observarRevelar, sinMovimiento } from "../js/comun.js";
import { gsap, animar, contexto, prepararTrazo, destellar } from "../js/anim.js";
import { montarCapsula } from "../js/capsula.js";

const RUTA = "la-futura-doctora";

const BATA = (placa) => `
  <svg class="bata" viewBox="0 0 160 184" role="img" aria-label="Una bata blanca de médica con estetoscopio">
    <g class="bata-trazo" fill="#fff" stroke="#e58aa3" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
      <path pathLength="1" d="M52 24 L28 36 L14 124 L32 128 L40 72 L40 176 L120 176 L120 72 L128 128 L146 124 L132 36 L108 24 L80 74 Z" />
      <path pathLength="1" d="M52 24 L66 22 L80 50 L94 22 L108 24 L80 74 Z" fill="#fffaf3" />
      <path pathLength="1" d="M80 74 L80 176" fill="none" />
      <path pathLength="1" d="M50 136 h22 v16 h-22 z" />
      <path pathLength="1" d="M94 96 h22 v14 h-22 z" />
    </g>
    <g class="bata-detalle">
      <circle cx="86" cy="98" r="2" fill="#e58aa3" />
      <circle cx="86" cy="122" r="2" fill="#e58aa3" />
      <circle cx="86" cy="146" r="2" fill="#e58aa3" />
      <path d="M100 96 L100 84" stroke="#14a26c" stroke-width="2.4" stroke-linecap="round" />
      <g fill="none" stroke="#14a26c" stroke-width="2" stroke-linecap="round">
        <path d="M62 26 C52 64 56 98 72 104 C86 108 98 96 98 74 L98 26" />
        <circle cx="72" cy="110" r="6" fill="#e8fff4" />
      </g>
      <rect x="34" y="82" width="44" height="15" rx="3" fill="#fffaf3" stroke="#e58aa3" stroke-width="1.2" />
      <text x="56" y="92.5" text-anchor="middle" font-family="Caveat, cursive" font-size="9.5" font-weight="700" fill="#a8405f">${placa}</text>
    </g>
  </svg>`;

const ECG = `
  <svg class="ecg" viewBox="0 0 360 120" aria-hidden="true">
    <path class="ecg-guia" d="M0 70 H360" />
    <path class="ecg-linea" pathLength="1"
      d="M0 70 H54 L62 70 L70 56 L78 84 L90 14 L102 104 L112 70 H140 L150 60 L160 78 L168 70 H210 C222 70 230 56 236 44
         C236 30 248 22 260 22 C272 22 282 30 290 40 C298 30 308 22 320 22 C332 22 344 30 344 44 C344 58 330 76 290 100 C250 76 236 58 236 44" />
    <path class="ecg-corazon" d="M236 44 C236 30 248 22 260 22 C272 22 282 30 290 40 C298 30 308 22 320 22 C332 22 344 30 344 44 C344 58 330 76 290 100 C250 76 236 58 236 44 Z" />
  </svg>`;

export default {
  montar(el, ctx) {
    const T = S.textos[RUTA];
    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo)}
      <div class="doctora revelar">
        <div class="bata-luz" aria-hidden="true"></div>
        ${BATA(esc(T.placa))}
      </div>
      <div class="monitor revelar">${ECG}<span class="monitor-bpm">♥ <b>72</b> lpm</span></div>
      <p class="doctora-texto revelar">${esc(T.texto)}</p>
      <section class="capsula-sec"></section>`;
    const quitarCapsula = montarCapsula(el.querySelector(".capsula-sec"), ctx);

    let t;
    if (!animar) {
      const parar = observarRevelar(el, ".revelar", {
        alVer: (x) => {
          if (!x.classList.contains("monitor")) return;
          t = setTimeout(() => { x.classList.add("latiendo"); ctx.vibrar([40, 80, 40]); }, sinMovimiento ? 0 : 3200);
        },
      });
      return { desmontar: () => { parar(); clearTimeout(t); quitarCapsula(); } };
    }

    // --- Con GSAP: la bata se dibuja y se ilumina; el electrocardiograma late y se vuelve corazón ---
    el.classList.add("con-gsap");
    el.querySelectorAll(".revelar").forEach((x) => x.classList.add("visible"));
    const c = contexto(el, () => {
      const trazos = gsap.utils.toArray(".bata-trazo path");
      prepararTrazo(trazos);
      gsap.set(trazos, { fillOpacity: 0 });
      gsap.set(".bata-detalle", { opacity: 0 });
      gsap.set(".bata-luz", { opacity: 0, scale: 0.6 });
      gsap.set([".monitor", ".doctora-texto"], { opacity: 0, y: 20 });
      const linea = el.querySelector(".ecg-linea");
      prepararTrazo(linea);
      gsap.set(".ecg-corazon", { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" });

      const tl = gsap.timeline({ scrollTrigger: { trigger: ".doctora", scroller: el, start: "top 80%", once: true } });
      tl.to(trazos, { strokeDashoffset: 0, duration: 1.6, stagger: 0.15, ease: "power2.inOut" })
        .to(trazos, { fillOpacity: 1, duration: 0.6 }, "-=0.4")
        .to(".bata-detalle", { opacity: 1, duration: 0.6 }, "-=0.2")
        // Se ilumina
        .to(".bata-luz", { opacity: 1, scale: 1.08, duration: 0.8, ease: "power2.out" })
        .to(".bata-luz", { opacity: 0.55, scale: 1, duration: 1.2, ease: "sine.inOut" })
        .add(() => destellar(el.querySelector(".bata"), 12), "<")
        .to(".monitor", { opacity: 1, y: 0, duration: 0.6 }, "-=1")
        // Dos latidos y la línea se convierte en corazón
        .to(linea, { strokeDashoffset: 0, duration: 3, ease: "power1.inOut" }, "-=0.4")
        .to(linea, { stroke: "#ffb3c4", duration: 0.4 })
        .to(".ecg-corazon", { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)" }, "<")
        .add(() => {
          ctx.vibrar([40, 80, 40]);
          el.querySelector(".monitor").classList.add("latiendo");
        })
        .to(".doctora-texto", { opacity: 1, y: 0, duration: 0.8 }, "-=0.2");
    });
    return { desmontar: () => { c.revert(); quitarCapsula(); } };
  },
};
