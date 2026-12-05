// Transiciones entre páginas. Solo animan transform y opacity (60 fps en celular).
import { GATITO_CAMINA, PETALO, gema, espera } from "./comun.js";

const fin = (a) => a.finished.catch(() => {});

const mostrar = (el) => { el.style.visibility = ""; };

export async function transicion(tipo, vieja, nueva, capa, adelante) {
  const fn = TIPOS[tipo] || TIPOS.fundido;
  capa.innerHTML = "";
  capa.className = `capa-transicion activa t-${tipo}`;
  try {
    await fn(vieja, nueva, capa, adelante);
  } finally {
    capa.className = "capa-transicion";
    capa.innerHTML = "";
    nueva.style.zIndex = "";
    vieja.style.zIndex = "";
  }
}

const TIPOS = {
  // Fundido simple (también para movimiento reducido)
  async fundido(vieja, nueva) {
    mostrar(nueva);
    nueva.style.zIndex = 2;
    await fin(nueva.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: "ease" }));
  },

  // Fundido a blanco, como un recuerdo que se ilumina
  async blanco(vieja, nueva, capa) {
    const velo = document.createElement("div");
    velo.className = "velo-blanco";
    capa.appendChild(velo);
    await fin(velo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 550, easing: "ease-in", fill: "forwards" }));
    vieja.style.visibility = "hidden";
    mostrar(nueva);
    await espera(120);
    nueva.animate([{ transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 1100, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    await fin(velo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 750, easing: "ease-out", fill: "forwards" }));
  },

  // Pasar la página de un libro
  async libro(vieja, nueva, capa, adelante) {
    mostrar(nueva);
    const arriba = adelante ? vieja : nueva;
    arriba.style.zIndex = 3;
    nueva.style.zIndex = adelante ? 1 : 3;
    const sombra = document.createElement("div");
    sombra.className = "sombra-libro";
    capa.appendChild(sombra);
    const giro = [{ transform: "perspective(1600px) rotateY(0deg)" }, { transform: "perspective(1600px) rotateY(-110deg)" }];
    const opts = { duration: 1000, easing: "cubic-bezier(0.45, 0.05, 0.25, 1)", fill: "both" };
    arriba.style.transformOrigin = "left center";
    const a = arriba.animate(adelante ? giro : [...giro].reverse(), opts);
    sombra.animate(
      adelante ? [{ opacity: 0.45 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0.45 }, { opacity: 0 }],
      { duration: 1000, easing: "ease", fill: "both" }
    );
    await fin(a);
    vieja.style.visibility = "hidden";
    a.cancel();
    arriba.style.transformOrigin = "";
  },

  // Un sobre que se cierra sobre la página y se abre en la siguiente
  async sobre(vieja, nueva, capa) {
    capa.innerHTML = `
      <div class="sobre-t sobre-t-arriba"></div>
      <div class="sobre-t sobre-t-abajo"></div>
      <div class="sobre-t-sello">${gema()}</div>`;
    const [arriba, abajo, sello] = capa.children;
    const e = { duration: 650, easing: "cubic-bezier(0.6, 0, 0.3, 1)", fill: "both" };
    abajo.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], e);
    await fin(arriba.animate([{ transform: "translateY(-100%)" }, { transform: "translateY(0)" }], e));
    await fin(sello.animate([{ transform: "translate(-50%, -50%) scale(0)", opacity: 0 }, { transform: "translate(-50%, -50%) scale(1.15)", opacity: 1, offset: 0.7 }, { transform: "translate(-50%, -50%) scale(1)", opacity: 1 }], { duration: 450, fill: "both" }));
    vieja.style.visibility = "hidden";
    mostrar(nueva);
    await espera(250);
    await fin(sello.animate([{ opacity: 1 }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.6)" }], { duration: 300, fill: "both" }));
    const s = { duration: 800, easing: "cubic-bezier(0.6, 0, 0.3, 1)", fill: "both" };
    abajo.animate([{ transform: "translateY(0)" }, { transform: "translateY(100%)" }], s);
    await fin(arriba.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], s));
  },

  // Cortina de pétalos
  async petalos(vieja, nueva, capa) {
    const velo = document.createElement("div");
    velo.className = "velo-rosa";
    capa.appendChild(velo);
    const W = innerWidth, H = innerHeight;
    const n = Math.min(70, Math.round((W * H) / 9000));
    for (let k = 0; k < n; k++) {
      const p = document.createElement("span");
      p.className = "petalo";
      p.innerHTML = PETALO;
      const x = Math.random() * W;
      const s = 0.6 + Math.random() * 1.1;
      p.style.left = `${x}px`;
      capa.appendChild(p);
      const deriva = (Math.random() - 0.5) * 160;
      p.animate([
        { transform: `translate(0, -60px) rotate(0deg) scale(${s})`, opacity: 0 },
        { opacity: 1, offset: 0.1 },
        { opacity: 1, offset: 0.85 },
        { transform: `translate(${deriva}px, ${H + 80}px) rotate(${Math.random() * 540}deg) scale(${s})`, opacity: 0 },
      ], { duration: 1700 + Math.random() * 900, delay: Math.random() * 700, easing: "cubic-bezier(0.3, 0, 0.6, 1)", fill: "both" });
    }
    await fin(velo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 300, easing: "ease-in", fill: "forwards" }));
    vieja.style.visibility = "hidden";
    mostrar(nueva);
    await fin(velo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1000, easing: "ease-out", fill: "forwards" }));
    await espera(500);
  },

  // El gatito cruza la pantalla y arrastra la siguiente página
  async gatito(vieja, nueva, capa, adelante) {
    capa.innerHTML = `<div class="gato-cruza ${adelante ? "" : "al-reves"}">${GATITO_CAMINA}<span class="gato-cuerda"></span></div>`;
    const gato = capa.firstElementChild;
    const W = innerWidth;
    const desde = adelante ? W + 40 : -200;
    const hasta = adelante ? -200 : W + 40;
    mostrar(nueva);
    nueva.style.zIndex = 3;
    const dur = 1500;
    const e = { duration: dur, easing: "cubic-bezier(0.5, 0, 0.3, 1)", fill: "both" };
    gato.animate([{ transform: `translateX(${desde}px)` }, { transform: `translateX(${hasta}px)` }], e);
    vieja.animate([{ transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${adelante ? -30 : 30}%)`, opacity: 0.4 }], e);
    // La página nueva va pegada detrás del gato
    const a = nueva.animate([
      { transform: `translateX(${adelante ? 100 : -100}%)` },
      { transform: "translateX(0)" },
    ], { ...e, delay: 140, duration: dur - 140 });
    await fin(a);
    a.cancel();
    vieja.style.visibility = "hidden";
    vieja.getAnimations().forEach((x) => x.cancel());
  },
};
