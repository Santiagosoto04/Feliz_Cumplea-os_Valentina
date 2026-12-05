// Recuerdos: pared de polaroids que caen una por una, con cinta y notas a mano
import { S, esc, foto, fotosDe, cabecera, numeroDe, observarRevelar, CINTA, FLORECITA, gema } from "../js/comun.js";

const RUTA = "recuerdos";
const giro = (i) => [-6, 4, -2, 7, -4, 3, -7, 5][i % 8];

export default {
  montar(el) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA);

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <div class="pared">
        ${fotos.map((f, i) => `
          <figure class="pola revelar" style="--r:${giro(i)}deg; --d:${(i % 2) * 0.18}s">
            ${CINTA}
            ${foto(f, { sizes: "(max-width: 600px) 44vw, 240px" })}
            <figcaption>${esc(f.pie || "")}</figcaption>
            ${i % 5 === 2 ? `<span class="pola-sticker flor-s">${FLORECITA}</span>` : ""}
            ${i % 7 === 4 ? `<span class="pola-sticker gema-s">${gema()}</span>` : ""}
          </figure>`).join("")}
      </div>`;

    const parar = observarRevelar(el, ".pola", { margen: "0px 0px -6% 0px" });
    return { desmontar: parar };
  },
};
