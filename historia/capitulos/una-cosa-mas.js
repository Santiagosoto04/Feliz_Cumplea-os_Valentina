// Una cosa más… (la confesión, con el mismo texto de la página de cumpleaños)
import { S, esc, foto, fotosDe, gema, numeroDe } from "../js/comun.js";

const RUTA = "una-cosa-mas";

export default {
  montar(el, ctx) {
    const A = S.confesion;
    const fotos = fotosDe(RUTA);
    const n = A.parrafos.length;
    el.innerHTML = `
      <article class="confesion">
        <div class="polas">
          ${fotos.map((f, k) => `
            <figure class="pola-c" style="--r:${[-7, 3, 8][k % 3]}deg; --d:${0.3 + k * 0.3}s">
              ${foto(f, { sizes: "30vw" })}
              <figcaption>${esc(f.pie || "")}</figcaption>
            </figure>`).join("")}
        </div>
        <p class="cabecera-numero">${esc(numeroDe(RUTA))}</p>
        <h1>Una cosa más…</h1>
        ${A.parrafos.map((t, k) => `<p class="ap" style="--d:${1.3 + k * 0.6}s">${t}</p>`).join("")}
        <p class="te-quiero ap" style="--d:${1.3 + n * 0.6}s">${esc(A.teQuiero)}</p>
        <div class="cassette-sec" hidden></div>
        <a class="boton-rosa escribir ap" style="--d:${1.9 + n * 0.6}s" href="${A.enlace}" target="_blank" rel="noopener">${A.boton}</a>
        <div class="conf-gema ap" style="--d:${2.2 + n * 0.6}s">${gema()}</div>
        <p class="firma ap" style="--d:${2.5 + n * 0.6}s">${A.firma}</p>
      </article>`;

    // Cassette con la voz de Santiago (solo si existe el archivo)
    const sec = el.querySelector(".cassette-sec");
    let voz = null, musicaSonaba = false;
    const V = S.voz;
    if (V && V.archivo) {
      fetch(encodeURI(V.archivo), { method: "HEAD" }).then((r) => {
        if (!r.ok || !el.isConnected) return;
        sec.hidden = false;
        sec.innerHTML = `
          <p class="cassette-intro">${esc(V.texto)}</p>
          <button class="cassette" type="button" aria-label="Escuchar un mensaje de voz">
            <span class="cassette-etiqueta">${esc(V.etiqueta)}</span>
            <span class="cassette-ventana">
              <span class="carrete izq"><i></i></span>
              <span class="cinta-cinta"></span>
              <span class="carrete der"><i></i></span>
            </span>
            <span class="cassette-tornillos" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <span class="cassette-boca" aria-hidden="true"></span>
          </button>
          <div class="cassette-control">
            <span class="cassette-play">▶</span>
            <span class="cassette-barra"><span class="cassette-progreso"></span></span>
            <span class="cassette-tiempo">0:00</span>
          </div>`;
        voz = new Audio(encodeURI(V.archivo));
        voz.preload = "metadata";
        const caja = sec;
        const prog = sec.querySelector(".cassette-progreso");
        const tiempo = sec.querySelector(".cassette-tiempo");
        const play = sec.querySelector(".cassette-play");
        const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
        const alternar = () => {
          if (voz.paused) {
            musicaSonaba = !ctx.musica.paused;
            ctx.musica.pause();
            voz.play().catch(() => {});
          } else voz.pause();
        };
        sec.querySelector(".cassette").addEventListener("click", alternar);
        sec.querySelector(".cassette-control").addEventListener("click", alternar);
        voz.addEventListener("play", () => { caja.classList.add("sonando"); play.textContent = "❚❚"; });
        voz.addEventListener("pause", () => { caja.classList.remove("sonando"); play.textContent = "▶"; });
        voz.addEventListener("timeupdate", () => {
          prog.style.transform = `scaleX(${voz.duration ? voz.currentTime / voz.duration : 0})`;
          tiempo.textContent = mmss(voz.currentTime);
        });
        voz.addEventListener("ended", () => { if (musicaSonaba) ctx.musica.play().catch(() => {}); });
      }).catch(() => {});
    }
    return { desmontar: () => { if (voz) { const sonaba = !voz.paused; voz.pause(); voz.src = ""; if (sonaba && musicaSonaba) ctx.musica.play().catch(() => {}); } } };
  },
};
