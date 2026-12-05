// Cosas que me encantan de ti: tarjetas que se voltean en 3D
import { S, esc, cabecera, numeroDe, CORAZON } from "../js/comun.js";

const RUTA = "cosas";

export default {
  montar(el, ctx) {
    const T = S.textos[RUTA];
    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <div class="cartas">
        ${S.cosas.map((c, i) => `
          <button class="carta3d" type="button" style="--i:${i}" aria-label="Tarjeta ${i + 1}">
            <span class="carta3d-in">
              <span class="cara frente">${CORAZON()}<span class="cara-num">${i + 1}</span></span>
              <span class="cara reverso"><span class="cara-emoji" aria-hidden="true">${c.emoji}</span><span>${esc(c.texto)}</span></span>
            </span>
          </button>`).join("")}
      </div>
      <p class="cartas-final">…y podría seguir toda la vida 💖</p>`;

    const cartas = [...el.querySelectorAll(".carta3d")];
    cartas.forEach((c, i) => c.addEventListener("click", () => {
      if (c.classList.contains("volteada")) return;
      c.classList.add("volteada");
      c.setAttribute("aria-label", S.cosas[i].texto);
      if (cartas.every((x) => x.classList.contains("volteada"))) {
        el.querySelector(".cartas-final").classList.add("visible");
        const r = c.getBoundingClientRect();
        ctx.lluviaDeCorazones(r.left + r.width / 2, r.top);
      }
    }));
  },
};
