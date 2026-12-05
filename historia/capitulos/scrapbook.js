// Una Navidad de rojo: collage tipo scrapbook con recortes y stickers
import { S, esc, foto, fotosDe, cabecera, numeroDe, observarRevelar, GATITO, FLORECITA, CORAZON, gema, fechaCorta } from "../js/comun.js";

const RUTA = "scrapbook";

// Formas de recorte y stickers que se van alternando
const FORMAS = ["rasgado", "circulo", "estampilla", "rasgado-2", "corazon-forma", "recto"];
const STICKERS = [
  () => `<span class="st st-flor">${FLORECITA}</span>`,
  () => `<span class="st st-gato">${GATITO}</span>`,
  () => `<span class="st st-corazon">${CORAZON()}</span>`,
  () => `<span class="st st-gema">${gema()}</span>`,
];
const ROTULOS = ["Nochebuena", "24 · 12", "de rojo", "mi favorita", "♥", "diciembre"];

export default {
  montar(el) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA);

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <div class="album">
        ${fotos.map((f, i) => `
          <figure class="recorte revelar forma-${FORMAS[i % FORMAS.length]}" style="--r:${[-5, 4, -2, 6, -4, 2][i % 6]}deg">
            <div class="recorte-marco">${foto(f, { sizes: "(max-width: 600px) 50vw, 280px" })}</div>
            ${i % 2 === 0 ? `<span class="washi washi-${i % 3}" aria-hidden="true"></span>` : ""}
            ${STICKERS[i % STICKERS.length]()}
            <figcaption class="rotulo">${esc(f.pie ? f.pie : (ROTULOS[i % ROTULOS.length] || fechaCorta(f.fecha)))}</figcaption>
          </figure>`).join("")}
      </div>`;

    const parar = observarRevelar(el, ".recorte");
    return { desmontar: parar };
  },
};
