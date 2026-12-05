// Nuestra película: dos tiras de película que avanzan solas, con botón de pausa
import { S, esc, foto, fotosDe, cabecera, numeroDe, fechaCorta } from "../js/comun.js";

const RUTA = "pelicula";

const cuadro = (f, n) => `
  <figure class="cuadro">
    ${foto(f, { sizes: "180px" })}
    <figcaption><span>${String(n).padStart(2, "0")}</span>${esc(fechaCorta(f.fecha))}</figcaption>
  </figure>`;

function tira(fotos, desde, clase) {
  const cuadros = fotos.map((f, i) => cuadro(f, desde + i)).join("");
  // Se duplica para que el movimiento sea infinito sin saltos
  return `
    <div class="tira ${clase}" style="--n:${fotos.length}">
      <div class="tira-pista">${cuadros}<div class="tira-copia" aria-hidden="true">${cuadros}</div></div>
    </div>`;
}

export default {
  montar(el) {
    const T = S.textos[RUTA];
    const fotos = fotosDe(RUTA);
    const mitad = Math.ceil(fotos.length / 2);

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), T.titulo, T.intro)}
      <div class="cine">
        <p class="cine-claqueta"><span>Escena 1</span><span>Toma ${fotos.length}</span><span>${new Date().getFullYear()}</span></p>
        ${tira(fotos.slice(0, mitad), 1, "a")}
        ${tira(fotos.slice(mitad), mitad + 1, "b")}
        <button class="boton-suave cine-pausa" type="button" aria-pressed="false">❚❚ Pausar</button>
      </div>`;

    // La copia no se lee dos veces ni abre el visor por duplicado en el teclado
    el.querySelectorAll(".tira-copia img").forEach((img) => img.setAttribute("tabindex", "-1"));

    const boton = el.querySelector(".cine-pausa");
    boton.addEventListener("click", () => {
      const pausada = el.classList.toggle("pausada");
      boton.setAttribute("aria-pressed", String(pausada));
      boton.textContent = pausada ? "▶ Seguir" : "❚❚ Pausar";
    });
  },
};
