// Un frasco de razones: se sacude (o se toca) y sale volando un papelito que se desdobla
import { S, esc, cabecera, numeroDe, gema, sinMovimiento } from "../js/comun.js";

const RUTA = "frasco";
const COLORES = ["#ffd1dc", "#d9f6e8", "#fff1c9", "#e8dcff", "#ffe0cc"];

const mezclar = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export default {
  montar(el, ctx) {
    const F = S.frasco;
    let bolsa = mezclar(F.razones);
    let leidas = 0;
    const total = F.razones.length;

    el.innerHTML = `
      ${cabecera(numeroDe(RUTA), F.titulo, F.intro)}
      <section class="frasco-escena">
        <button class="frasco" type="button" aria-label="Sacar una razón del frasco">
          <span class="frasco-tapa"><span class="frasco-tapa-tela"></span></span>
          <span class="frasco-cuello"></span>
          <span class="frasco-vidrio">
            <span class="frasco-papeles"></span>
            <span class="frasco-reflejo"></span>
            <span class="frasco-reflejo r2"></span>
          </span>
          <span class="frasco-cinta">
            <span class="frasco-etiqueta">razones<br><b>para sonreír</b></span>
            <span class="frasco-gema">${gema()}</span>
          </span>
        </button>
        <span class="frasco-sombra" aria-hidden="true"></span>
        <p class="frasco-pista"><span class="mano">👆</span> toca o sacude</p>
      </section>
      <section class="papel-zona" aria-live="polite">
        <div class="papel" hidden>
          <span class="papel-num"></span>
          <p class="papel-texto"></p>
          <span class="papel-cinta"></span>
        </div>
      </section>
      <p class="frasco-cuenta"><span class="leidas">0</span> de ${total} razones leídas</p>
      <section class="frasco-todas" hidden>
        <h2>Todas las que ya sacaste</h2>
        <ul class="frasco-lista"></ul>
      </section>`;

    const frasco = el.querySelector(".frasco");
    const papeles = el.querySelector(".frasco-papeles");
    const papel = el.querySelector(".papel");
    const lista = el.querySelector(".frasco-lista");

    // Papelitos doblados dentro del frasco
    const pintarPapeles = () => {
      const quedan = bolsa.length || 8;
      papeles.innerHTML = Array.from({ length: Math.min(quedan, 23) }, (_, k) => {
        const fila = Math.floor(k / 5), col = k % 5;
        return `<i style="left:${6 + col * 18 + (fila % 2) * 8}%; bottom:${4 + fila * 11}%; --r:${(k * 47) % 70 - 35}deg; background:${COLORES[k % COLORES.length]}"></i>`;
      }).join("");
    };
    pintarPapeles();

    let ocupado = false;
    function sacar() {
      if (ocupado) return;
      ocupado = true;
      ctx.vibrar && ctx.vibrar(25);
      let texto, numero;
      if (!bolsa.length) { texto = F.vacio; bolsa = mezclar(F.razones); numero = "♥"; }
      else { texto = bolsa.pop(); leidas++; numero = `#${leidas}`; }

      // 1. El frasco se sacude
      const sacudida = sinMovimiento ? null : frasco.animate([
        { transform: "rotate(0)" }, { transform: "rotate(-9deg)" }, { transform: "rotate(8deg)" },
        { transform: "rotate(-6deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(0)" },
      ], { duration: 650, easing: "ease-in-out" });
      papeles.querySelectorAll("i").forEach((p, k) => !sinMovimiento && p.animate([
        { transform: `rotate(var(--r)) translateY(0)` },
        { transform: `rotate(calc(var(--r) + ${k % 2 ? 40 : -40}deg)) translateY(-${10 + (k % 4) * 8}px)` },
        { transform: `rotate(var(--r)) translateY(0)` },
      ], { duration: 650, easing: "ease-in-out" }));

      const mostrar = () => {
        // 2. Un papelito sale volando por la boca del frasco
        const vuela = document.createElement("span");
        vuela.className = "papel-vuela";
        vuela.style.background = COLORES[leidas % COLORES.length];
        el.querySelector(".frasco-escena").appendChild(vuela);
        const destino = papel.parentElement.getBoundingClientRect();
        const origen = vuela.getBoundingClientRect();
        const dy = destino.top + 40 - origen.top;
        const anim = sinMovimiento ? null : vuela.animate([
          { transform: "translate(0,0) rotate(0) scale(1)", opacity: 1 },
          { transform: "translate(30px,-90px) rotate(200deg) scale(1.3)", opacity: 1, offset: 0.45 },
          { transform: `translate(0,${dy}px) rotate(380deg) scale(1.8)`, opacity: 0 },
        ], { duration: 900, easing: "cubic-bezier(.3,.7,.4,1)" });
        const fin = () => {
          vuela.remove();
          // 3. El papel se desdobla
          papel.hidden = false;
          papel.style.setProperty("--color", COLORES[leidas % COLORES.length]);
          papel.querySelector(".papel-num").textContent = numero;
          papel.querySelector(".papel-texto").textContent = texto;
          papel.style.setProperty("--g", `${(Math.random() * 6 - 3).toFixed(1)}deg`);
          if (!sinMovimiento) papel.animate([
            { transform: "rotate(var(--g)) scaleY(0.05) scaleX(0.3)", opacity: 0 },
            { transform: "rotate(var(--g)) scaleY(0.05) scaleX(1)", opacity: 1, offset: 0.35 },
            { transform: "rotate(var(--g)) scaleY(1.06) scaleX(1)", offset: 0.8 },
            { transform: "rotate(var(--g)) scaleY(1) scaleX(1)", opacity: 1 },
          ], { duration: 700, easing: "ease-out" });
          el.querySelector(".leidas").textContent = Math.min(leidas, total);
          if (numero !== "♥") {
            const li = document.createElement("li");
            li.textContent = texto;
            li.style.setProperty("--color", COLORES[leidas % COLORES.length]);
            lista.prepend(li);
            el.querySelector(".frasco-todas").hidden = false;
          }
          pintarPapeles();
          if (leidas === total && ctx.lluviaDeCorazones) {
            const r = papel.getBoundingClientRect();
            ctx.lluviaDeCorazones(r.left + r.width / 2, r.top + r.height / 2);
          }
          ocupado = false;
        };
        anim ? (anim.onfinish = fin) : fin();
      };
      sacudida ? (sacudida.onfinish = mostrar) : mostrar();
    }

    // Sacudir el celular (en iPhone hay que pedir permiso con un toque)
    let permiso = false, ultimo = 0;
    const alMover = (e) => {
      const a = e.accelerationIncludingGravity || e.acceleration;
      if (!a) return;
      const fuerza = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
      const t = performance.now();
      if (fuerza > 34 && t - ultimo > 1400) { ultimo = t; sacar(); }
    };
    const activarSacudir = async () => {
      if (permiso) return;
      permiso = true;
      try {
        if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission === "function") {
          if ((await DeviceMotionEvent.requestPermission()) !== "granted") return;
        }
        addEventListener("devicemotion", alMover);
      } catch { /* sin sensor */ }
    };
    if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission !== "function") activarSacudir();

    frasco.addEventListener("click", () => { activarSacudir(); sacar(); });

    return { desmontar: () => removeEventListener("devicemotion", alMover) };
  },
};
