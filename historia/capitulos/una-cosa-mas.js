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

    // Cassette con la voz de Santiago: lado A y lado B (solo si existen los archivos)
    const sec = el.querySelector(".cassette-sec");
    const V = S.voz;
    let voz = null, musicaSonaba = false, lado = 0;
    const lados = (V && V.lados) || [];
    // Si el navegador lee Opus, suena el audio original sin re-comprimir
    const leeOpus = /probably|maybe/.test(new Audio().canPlayType('audio/ogg; codecs="opus"'));
    const fuente = (l) => encodeURI(leeOpus && l.original ? l.original : l.archivo);
    if (lados.length) {
      fetch(fuente(lados[0]), { method: "HEAD" }).then((r) => {
        if (!r.ok || !el.isConnected) return;
        sec.hidden = false;
        sec.innerHTML = `
          <p class="cassette-intro">${esc(V.texto)}</p>
          <div class="cassette-giro">
            <button class="cassette" type="button" aria-label="Escuchar el mensaje de voz">
              <span class="cassette-etiqueta">${esc(V.etiqueta)} · <b class="cassette-lado">${esc(lados[0].nombre)}</b></span>
              <span class="cassette-ventana">
                <span class="carrete izq"><i></i></span>
                <span class="cinta-cinta"></span>
                <span class="carrete der"><i></i></span>
              </span>
              <span class="cassette-tornillos" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              <span class="cassette-boca" aria-hidden="true"></span>
            </button>
          </div>
          <div class="cassette-control">
            <button class="cassette-play" type="button" aria-label="Reproducir">▶</button>
            <span class="cassette-barra"><span class="cassette-progreso"></span></span>
            <span class="cassette-tiempo">0:00</span>
          </div>
          ${lados.length > 1 ? `<div class="cassette-lados" role="tablist">${lados.map((l, k) => `<button type="button" role="tab" data-lado="${k}" aria-selected="${k === 0}">${esc(l.nombre)}</button>`).join("")}</div>` : ""}`;
        voz = new Audio();
        voz.preload = "metadata";
        const prog = sec.querySelector(".cassette-progreso");
        const tiempo = sec.querySelector(".cassette-tiempo");
        const play = sec.querySelector(".cassette-play");
        const giro = sec.querySelector(".cassette-giro");
        const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
        const pintarDuracion = () => { if (voz.paused && !voz.currentTime && voz.duration) tiempo.textContent = mmss(voz.duration); };
        const ponerLado = (k, voltear) => {
          lado = k;
          voz.src = fuente(lados[k]);
          prog.style.transform = "scaleX(0)";
          sec.querySelectorAll("[data-lado]").forEach((b) => b.setAttribute("aria-selected", String(+b.dataset.lado === k)));
          const cambiarTexto = () => { sec.querySelector(".cassette-lado").textContent = lados[k].nombre; };
          if (voltear && !ctx.sinMovimiento) {
            giro.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(90deg)" }], { duration: 260, easing: "ease-in" }).onfinish = () => {
              cambiarTexto();
              giro.animate([{ transform: "rotateY(-90deg)" }, { transform: "rotateY(0)" }], { duration: 320, easing: "ease-out" });
            };
          } else cambiarTexto();
        };
        ponerLado(0, false);
        const reproducir = () => {
          if (!voz.paused) return voz.pause();
          if (!ctx.musica.paused) { musicaSonaba = true; ctx.musica.pause(); }
          voz.play().catch(() => {});
        };
        sec.querySelector(".cassette").addEventListener("click", reproducir);
        play.addEventListener("click", reproducir);
        sec.querySelectorAll("[data-lado]").forEach((b) => b.addEventListener("click", () => {
          const k = +b.dataset.lado;
          if (k === lado) return;
          const sonaba = !voz.paused;
          ponerLado(k, true);
          if (sonaba) voz.play().catch(() => {});
        }));
        voz.addEventListener("loadedmetadata", pintarDuracion);
        voz.addEventListener("play", () => { sec.classList.add("sonando"); play.textContent = "❚❚"; play.setAttribute("aria-label", "Pausar"); });
        voz.addEventListener("pause", () => { sec.classList.remove("sonando"); play.textContent = "▶"; play.setAttribute("aria-label", "Reproducir"); });
        voz.addEventListener("timeupdate", () => {
          prog.style.transform = `scaleX(${voz.duration ? voz.currentTime / voz.duration : 0})`;
          tiempo.textContent = mmss(voz.currentTime);
        });
        voz.addEventListener("ended", () => {
          if (lado < lados.length - 1) {
            // se voltea el cassette y sigue el otro lado
            setTimeout(() => { ponerLado(lado + 1, true); setTimeout(() => voz.play().catch(() => {}), 700); }, 600);
          } else {
            ponerLado(0, true);
            if (musicaSonaba) { musicaSonaba = false; ctx.musica.play().catch(() => {}); }
          }
        });
      }).catch(() => {});
    }
    return { desmontar: () => { if (voz) { const sonaba = !voz.paused; voz.pause(); voz.src = ""; if (sonaba && musicaSonaba) ctx.musica.play().catch(() => {}); } } };
  },
};
