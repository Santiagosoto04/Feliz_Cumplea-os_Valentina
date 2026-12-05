// Cómo nos conocimos: Ken Burns a pantalla completa, dos caminos que se encuentran y el contador
import { S, esc, foto, fotosDe, diasDesde, fechaLarga, cabecera, numeroDe, observarRevelar, sinMovimiento, MESES_CORTOS, CORAZON } from "../js/comun.js";
import { gsap, animar, contexto, prepararTrazo } from "../js/anim.js";

// Hojas del calendario: desde hoy hacia atrás, hasta la fecha importante
function hojasHasta(iso, n = 9) {
  const [a, m, d] = iso.split("-").map(Number);
  const fin = new Date(a, m - 1, d).getTime();
  const hoy = Date.now();
  return Array.from({ length: n }, (_, k) => new Date(hoy - ((hoy - fin) * k) / n));
}

const RUTA = "como-nos-conocimos";

export default {
  montar(el) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA);
    const [a, m, d] = S.fechaConocimos.split("-").map(Number);

    el.innerHTML = `
      <section class="kb" aria-roledescription="carrusel">
        ${fotos.map((f, i) => `
          <figure class="kb-cuadro ${i === 0 ? "activo" : ""}" style="--i:${i}">
            ${foto(f, { sizes: "100vw", clase: "kb-img", eager: i === 0 })}
            <figcaption class="kb-pie">${esc(f.pie || "")}</figcaption>
          </figure>`).join("")}
        <div class="kb-titulo">
          <p class="cabecera-numero">${esc(numeroDe(RUTA))}</p>
          <h1>${esc(T.titulo)}</h1>
        </div>
        <p class="kb-baja" aria-hidden="true">desliza hacia abajo ↓</p>
      </section>

      <section class="calendario revelar">
        <p class="relato">Todo empezó con un mensaje…</p>
        <div class="calendario-pila">
        ${hojasHasta(S.fechaConocimos).reverse().map((f) => `
          <div class="calendario-hoja hoja-vuela" aria-hidden="true">
            <span class="calendario-aros"></span>
            <p class="calendario-mes">${MESES_CORTOS[f.getMonth()]} · ${f.getFullYear()}</p>
            <p class="calendario-dia">${f.getDate()}</p>
          </div>`).join("")}
        <div class="calendario-hoja hoja-final">
          <span class="calendario-sello">${CORAZON()}</span>
          <span class="calendario-aros" aria-hidden="true"></span>
          <p class="calendario-mes">${MESES_CORTOS[m - 1]} · ${a}</p>
          <p class="calendario-dia">${d}</p>
          <p class="calendario-nota">${esc(S.fechaImportanteTexto)}</p>
        </div>
        </div>
      </section>

      <section class="caminos revelar">
        <p class="cabecera-intro">${esc(T.intro)}</p>
        <svg class="caminos-svg" viewBox="0 0 360 300" aria-hidden="true">
          <path class="camino camino-rosa" pathLength="1"
            d="M-10 60 C60 40 90 120 60 170 C40 210 90 250 180 268" />
          <path class="camino camino-verde" pathLength="1"
            d="M370 240 C300 260 270 180 300 130 C320 90 290 40 250 40 C215 40 186 90 180 132" />
          <path class="camino-corazon" pathLength="1"
            d="M180 268 C120 225 100 190 100 160 C100 130 125 112 148 112 C164 112 175 122 180 132 C185 122 196 112 212 112 C235 112 260 130 260 160 C260 190 240 225 180 268 Z" />
        </svg>
      </section>

      <section class="cine-sec">
        <p class="relato">${esc(T.cine.titulo)}…</p>
        <div class="sala" role="img" aria-label="Ilustración: dos personas en el cine viendo la pantalla">
          <div class="sala-luz" aria-hidden="true"></div>
          <svg class="sala-svg" viewBox="0 0 360 300" aria-hidden="true">
            <defs>
              <linearGradient id="haz" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stop-color="#fff3d6" stop-opacity="0.55" />
                <stop offset="1" stop-color="#fff3d6" stop-opacity="0.05" />
              </linearGradient>
              <radialGradient id="brilloPantalla" cx="0.5" cy="0.5" r="0.6">
                <stop offset="0" stop-color="#fff8ea" />
                <stop offset="1" stop-color="#ffd9c2" />
              </radialGradient>
            </defs>
            <!-- telón -->
            <path d="M0 0 H360 V26 C300 40 260 18 180 22 C100 18 60 40 0 26 Z" fill="#7d1f35" />
            <path d="M0 0 C18 60 10 140 0 190 Z M360 0 C342 60 350 140 360 190 Z" fill="#6a1a2d" />
            <!-- pantalla -->
            <g class="pantalla">
              <rect class="pantalla-luz" x="38" y="34" width="284" height="112" rx="4" fill="#ffd9c2" opacity="0.35" />
              <rect class="pantalla-marco" x="44" y="40" width="272" height="100" rx="3" fill="url(#brilloPantalla)" />
              <text class="pantalla-texto" x="180" y="98" text-anchor="middle" font-family="Caveat, cursive" font-size="30" font-weight="700" fill="#a8405f">${esc(T.cine.pantalla)}</text>
              <path class="pantalla-corazon" d="M180 124 C174 119 171 116 171 112.5 C171 110 173 108 175.5 108 C177.5 108 179 109.5 180 111 C181 109.5 182.5 108 184.5 108 C187 108 189 110 189 112.5 C189 116 186 119 180 124 Z" fill="#ff5c7a" />
            </g>
            <!-- haz del proyector -->
            <polygon class="haz" points="170,300 190,300 316,140 44,140" fill="url(#haz)" />
            <g class="polvo" fill="#fff6e0">
              ${Array.from({ length: 14 }, (_, k) => `<circle cx="${110 + ((k * 37) % 140)}" cy="${160 + ((k * 53) % 120)}" r="${0.8 + (k % 3) * 0.4}" />`).join("")}
            </g>
            <!-- fila de atrás -->
            <g fill="#3a1520">
              ${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${-14 + k * 56}" y="236" width="48" height="70" rx="12" />`).join("")}
            </g>
            <!-- nosotros -->
            <g class="nosotros">
              <g class="ella">
                <path d="M128 250 C128 226 140 214 156 214 C172 214 184 226 184 250 Z" fill="#241016" stroke="#ff9ab0" stroke-width="1.6" />
                <path d="M138 214 C134 196 142 178 158 178 C174 178 182 194 178 212 C176 222 168 228 158 228 C148 228 140 222 138 214 Z" fill="#241016" stroke="#ff9ab0" stroke-width="1.6" />
                <path d="M140 200 C136 218 132 236 134 250 M176 200 C180 218 182 232 180 248" fill="none" stroke="#ff9ab0" stroke-width="1.6" stroke-linecap="round" />
              </g>
              <g class="el">
                <path d="M190 252 C190 226 202 214 220 214 C238 214 250 226 250 252 Z" fill="#241016" stroke="#5fe0a8" stroke-width="1.6" />
                <path d="M203 200 C203 186 210 178 221 178 C232 178 239 186 239 200 C239 212 231 220 221 220 C211 220 203 212 203 200 Z" fill="#241016" stroke="#5fe0a8" stroke-width="1.6" />
                <path d="M204 192 C208 182 230 178 238 190" fill="none" stroke="#5fe0a8" stroke-width="1.6" stroke-linecap="round" />
              </g>
              <!-- crispetas en el apoyabrazos -->
              <g class="crispetas">
                <g class="pops" fill="#fff4cf" stroke="#e8c879" stroke-width="0.8">
                  <circle cx="181" cy="226" r="4" /><circle cx="188" cy="224" r="4.2" /><circle cx="194" cy="227" r="3.8" /><circle cx="185" cy="220" r="3.6" /><circle cx="191" cy="219" r="3.4" />
                </g>
                <path d="M178 228 L198 228 L195 254 L181 254 Z" fill="#fff" />
                <path d="M182 228 L184 254 M188 228 L188 254 M194 228 L192 254" stroke="#ff5c7a" stroke-width="2.4" />
              </g>
            </g>
            <!-- fila de adelante -->
            <g fill="#4a1a27">
              ${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${-30 + k * 74}" y="262" width="66" height="60" rx="14" />`).join("")}
            </g>
            <path class="corazon-sale" d="M189 212 C181 205 177 201 177 196.5 C177 193 180 190 183.5 190 C186 190 188 191.8 189 193.6 C190 191.8 192 190 194.5 190 C198 190 201 193 201 196.5 C201 201 197 205 189 212 Z" fill="#ff5c7a" opacity="0" />
          </svg>
          <span class="pop-suelta" aria-hidden="true"></span>
        </div>
        <p class="cine-texto">${esc(T.cine.texto)}</p>
        <div class="boletos" aria-hidden="true">
          ${[0, 1].map((k) => `
            <div class="boleto b${k}">
              <div class="boleto-cuerpo">
                <span class="boleto-titulo">ADMITE UNO</span>
                <span class="boleto-linea">${esc(T.cine.boleto[0])}</span>
                <span class="boleto-linea">${esc(T.cine.boleto[1])}</span>
              </div>
              <div class="boleto-talon"><span>${k ? "♥" : "★"}</span></div>
            </div>`).join("")}
        </div>
      </section>

      <section class="contador revelar">
        <p class="contador-antes">${esc(T.contador[0])}</p>
        <p class="contador-numero"><span id="contadorDias">0</span></p>
        <p class="contador-despues">${esc(T.contador[1])}</p>
        <p class="contador-fecha">desde el ${esc(fechaLarga(S.fechaConocimos))}</p>
      </section>`;

    // Ken Burns: cambia de foto cada 6 s
    const cuadros = [...el.querySelectorAll(".kb-cuadro")];
    let i = 0;
    const timer = sinMovimiento ? null : setInterval(() => {
      cuadros[i].classList.remove("activo");
      i = (i + 1) % cuadros.length;
      cuadros[i].classList.add("activo");
    }, 6000);

    // Contador que sube hasta los días
    const dias = diasDesde(S.fechaConocimos);
    const num = el.querySelector("#contadorDias");
    const parar = observarRevelar(el, ".revelar", {
      alVer: (s) => {
        if (!s.classList.contains("contador")) return;
        if (sinMovimiento) return (num.textContent = dias.toLocaleString("es-CO"));
        const t0 = performance.now();
        const paso = (t) => {
          const p = Math.min(1, (t - t0) / 1800);
          num.textContent = Math.round(dias * (1 - Math.pow(1 - p, 3))).toLocaleString("es-CO");
          if (p < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
      },
    });

    // --- Animaciones que cuentan la historia (GSAP) ---
    const c = contexto(el, () => {
      if (!animar) return;
      el.classList.add("con-gsap");
      const rosa = el.querySelector(".camino-rosa");
      const verde = el.querySelector(".camino-verde");
      const corazon = el.querySelector(".camino-corazon");
      prepararTrazo([rosa, verde, corazon]);
      gsap.set(corazon, { fillOpacity: 0 });
      // Dos caminos que salen de lados opuestos y se encuentran al bajar
      gsap.timeline({ scrollTrigger: { trigger: ".caminos", scroller: el, start: "top 85%", end: "bottom 45%", scrub: 0.8 } })
        .to(rosa, { strokeDashoffset: 0, ease: "none", duration: 1 })
        .to(verde, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0)
        .to(corazon, { strokeDashoffset: 0, ease: "power1.inOut", duration: 0.8 })
        .to(corazon, { fillOpacity: 0.18, duration: 0.3 });
      // Al completarse, el corazón late una vez
      gsap.to(".caminos-svg", { scrollTrigger: { trigger: ".caminos", scroller: el, start: "bottom 45%", toggleActions: "play none none none" }, scale: 1.06, duration: 0.25, yoyo: true, repeat: 3, transformOrigin: "50% 80%", ease: "power1.inOut" });

      // Hojas del calendario que vuelan hasta el 29 de agosto
      const hojas = gsap.utils.toArray(".hoja-vuela").reverse();
      gsap.set(".calendario-sello", { scale: 0, rotate: -30 });
      gsap.timeline({ scrollTrigger: { trigger: ".calendario", scroller: el, start: "top 70%", once: true } })
        .to(hojas, {
          y: () => -260 - Math.random() * 120,
          x: () => (Math.random() - 0.5) * 300,
          rotate: () => (Math.random() - 0.5) * 120,
          opacity: 0,
          duration: 0.9,
          ease: "power2.in",
          stagger: { each: 0.22, ease: "power1.in" },
        })
        .to(".calendario-sello", { scale: 1, rotate: 12, duration: 0.6, ease: "back.out(3)" }, "-=0.2")
        .fromTo(".hoja-final", { rotate: -3 }, { rotate: 2, duration: 0.15, yoyo: true, repeat: 3 }, "<");

      // El cine: se apagan las luces, se enciende la pantalla y nos acercamos un poquito
      gsap.set(".sala-luz", { opacity: 0.85 });
      gsap.set(".pantalla-marco, .pantalla-luz", { opacity: 0.08 });
      gsap.set(".pantalla-texto, .pantalla-corazon", { opacity: 0, y: 6 });
      gsap.set(".haz, .polvo", { opacity: 0 });
      gsap.set(".nosotros", { opacity: 0, y: 14 });
      gsap.set(".cine-texto", { opacity: 0, y: 12 });
      gsap.set(".boleto", { opacity: 0, y: 30, rotate: (i) => (i ? 8 : -10) });
      const cine = gsap.timeline({ scrollTrigger: { trigger: ".sala", scroller: el, start: "top 72%", once: true } });
      cine.to(".sala-luz", { opacity: 0, duration: 1.6, ease: "power2.inOut" })
        .to(".nosotros", { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, "-=1.1")
        // la pantalla parpadea al encender
        .to(".pantalla-marco, .pantalla-luz", { opacity: 1, duration: 0.08, repeat: 5, yoyo: true, ease: "steps(1)" }, "-=0.3")
        .to(".pantalla-marco", { opacity: 1, duration: 0.2 })
        .to(".pantalla-luz", { opacity: 0.35, duration: 0.2 }, "<")
        .to(".haz", { opacity: 1, duration: 0.6 }, "<")
        .to(".polvo", { opacity: 0.8, duration: 1 }, "<")
        .to(".pantalla-texto", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
        .to(".pantalla-corazon", { opacity: 1, y: 0, duration: 0.5, ease: "back.out(3)" }, "-=0.2")
        // se inclinan el uno hacia el otro
        .to(".ella", { rotate: 7, x: 4, transformOrigin: "50% 100%", duration: 1.4, ease: "sine.inOut" }, "+=0.2")
        .to(".el", { rotate: -6, x: -3, transformOrigin: "50% 100%", duration: 1.4, ease: "sine.inOut" }, "<")
        .fromTo(".corazon-sale", { opacity: 0, y: 0, scale: 0.4, transformOrigin: "50% 100%" }, { opacity: 1, y: -46, scale: 1.3, duration: 1.4, ease: "power1.out" }, "-=0.6")
        .to(".corazon-sale", { opacity: 0, y: -80, duration: 0.8 })
        .to(".cine-texto", { opacity: 1, y: 0, duration: 0.8 }, "-=1.2")
        .to(".boleto", { opacity: 1, y: 0, rotate: (i) => (i ? 5 : -6), duration: 0.8, stagger: 0.18, ease: "back.out(1.6)" }, "-=0.6")
        .to(".boleto-talon", { x: 14, rotate: 10, duration: 0.5, stagger: 0.15, ease: "power2.out" }, "+=0.2");
      // detalles que siguen vivos: haz que titila, polvo flotando, crispetas que saltan
      gsap.to(".haz", { opacity: 0.75, duration: 0.18, repeat: -1, yoyo: true, repeatDelay: 1.8, ease: "steps(1)", delay: 6 });
      gsap.utils.toArray(".polvo circle").forEach((c, k) => gsap.to(c, { y: -18 - (k % 4) * 6, x: (k % 2 ? 6 : -6), duration: 4 + (k % 5), repeat: -1, yoyo: true, ease: "sine.inOut" }));
      gsap.to(".pops circle", { y: -5, duration: 0.25, stagger: { each: 0.4, repeat: -1, yoyo: true, repeatDelay: 1.6 }, ease: "power2.out", delay: 4 });
    });

    return { desmontar: () => { clearInterval(timer); parar(); c.revert(); } };
  },
};
