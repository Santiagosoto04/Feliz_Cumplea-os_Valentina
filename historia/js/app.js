// El cuento: router por hash, transiciones, índice, visor, frases y detalles globales.
import { S, sinMovimiento, esc, espera, GATITO, GATITO_CAMINA, HUELLITA, gema, urlFoto, PETALO, CORAZON } from "./comun.js";
import { transicion } from "./transiciones.js";
import { sonido } from "./sonido.js";
import { crearCompa } from "./gatito.js";
import { ST } from "./anim.js";

const CAPS = S.capitulos;
const rutas = CAPS.map((c) => c.ruta);
const $ = (id) => document.getElementById(id);

const escenario = $("escenario");
const capa = $("capaTransicion");
const musica = $("musica");
// Si todavía no está el mp3 de la canción, suena el de respaldo
musica.src = encodeURI(S.musica.archivo);
musica.addEventListener("error", () => {
  if (S.musica.respaldo && !musica.src.endsWith(S.musica.respaldo.replace("../", ""))) {
    const sonaba = musica.dataset.querer === "1";
    musica.src = encodeURI(S.musica.respaldo);
    if (sonaba) musica.play().catch(() => {});
  }
}, { capture: true });

let actual = null;          // { ruta, el, desmontar }
let ocupado = false;
let pendiente = null;
const visitados = new Set();
const frasesVistas = new Set();

// ---------- Contexto que recibe cada capítulo ----------
const ctx = {
  S,
  musica,
  siguiente: () => irA(rutas[rutas.indexOf(actual?.ruta) + 1]),
  irA: (ruta) => irA(ruta),
  abrirVisor: (...a) => abrirVisor(...a),
  vibrar: (p) => navigator.vibrate && navigator.vibrate(p),
  sinMovimiento,
};

// ---------- Router ----------
const rutaDelHash = () => {
  const r = location.hash.replace(/^#\/?/, "");
  return rutas.includes(r) ? r : "inicio";
};

function irA(ruta) {
  if (!ruta) return;
  const hash = `#/${ruta}`;
  if (location.hash !== hash) location.hash = hash;
  else navegar(ruta);
}

window.addEventListener("hashchange", () => navegar(rutaDelHash()));

const cssCargados = new Set();
function cargarCss(ruta) {
  if (cssCargados.has(ruta)) return Promise.resolve();
  cssCargados.add(ruta);
  return new Promise((ok) => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = `capitulos/${ruta}.css`;
    l.onload = l.onerror = ok;
    document.head.appendChild(l);
  });
}

async function crearPagina(ruta) {
  const [mod] = await Promise.all([import(`../capitulos/${ruta}.js`), cargarCss(ruta)]);
  const el = document.createElement("section");
  el.className = `pagina pagina-${ruta}`;
  el.setAttribute("aria-label", CAPS[rutas.indexOf(ruta)].titulo);
  el.style.visibility = "hidden";
  escenario.appendChild(el);
  const r = (await mod.default.montar(el, ctx)) || {};
  return { ruta, el, ...r };
}

async function navegar(ruta) {
  if (ocupado) { pendiente = ruta; return; }
  if (actual && actual.ruta === ruta) return;
  ocupado = true;

  const iNueva = rutas.indexOf(ruta);
  const iVieja = actual ? rutas.indexOf(actual.ruta) : -1;
  const adelante = iNueva > iVieja;

  // Frase de la carta al terminar un capítulo (una vez por visita)
  if (actual && adelante && iNueva === iVieja + 1) {
    const clave = CAPS[iVieja].fraseDespues;
    if (clave && !frasesVistas.has(clave)) {
      frasesVistas.add(clave);
      await mostrarFrase(S.frases[clave]);
    }
  }

  const nueva = await crearPagina(ruta);
  const tipo = (adelante ? CAPS[iNueva] : CAPS[iVieja] || CAPS[iNueva]).transicion;

  if (actual) {
    actual.alSalir && actual.alSalir();
    await transicion(sinMovimiento ? "fundido" : tipo, actual.el, nueva.el, capa, adelante);
    actual.desmontar && actual.desmontar();
    actual.el.remove();
  } else {
    nueva.el.style.visibility = "";
  }

  actual = nueva;
  visitados.add(ruta);
  nueva.el.scrollTop = 0;
  actualizarUI();
  nueva.alMostrar && nueva.alMostrar();
  if (ST) requestAnimationFrame(() => ST.refresh());
  compa.alCambiar(nueva.el, ruta, nueva);
  nueva.el.focus({ preventScroll: true });

  ocupado = false;
  if (pendiente && pendiente !== ruta) {
    const p = pendiente;
    pendiente = null;
    navegar(p);
  }
  pendiente = null;
}

// ---------- Barra, anterior/siguiente e índice ----------
const anterior = $("anterior");
const siguiente = $("siguiente");

function actualizarUI() {
  const i = rutas.indexOf(actual.ruta);
  document.body.dataset.ruta = actual.ruta;
  $("barraTitulo").textContent = i === 0 ? "" : CAPS[i].titulo;
  $("pasarNumero").textContent = i === 0 ? "" : `${i} / ${rutas.length - 1}`;
  anterior.disabled = i <= 0;
  siguiente.disabled = i >= rutas.length - 1;
  document.title = i === 0 ? "Nuestra historia" : `${CAPS[i].titulo} · Nuestra historia`;
  pintarIndice();
}

anterior.addEventListener("click", () => irA(rutas[rutas.indexOf(actual.ruta) - 1]));
siguiente.addEventListener("click", () => ctx.siguiente());

const indice = $("indice");
const lista = $("indiceLista");

function pintarIndice() {
  lista.innerHTML = CAPS.map((c, i) => `
    <li class="${c.ruta === actual?.ruta ? "actual" : ""} ${visitados.has(c.ruta) ? "visto" : ""}">
      <a href="#/${c.ruta}" data-cerrar-indice>
        <span class="indice-num">${i === 0 ? "✦" : i}</span>
        <span class="indice-nombre">${esc(c.titulo)}</span>
        <span class="indice-puntos" aria-hidden="true"></span>
        <span class="indice-pag">${i * 7 + 1}</span>
      </a>
    </li>`).join("");
}

function abrirIndice(abrir) {
  indice.classList.toggle("abierto", abrir);
  indice.setAttribute("aria-hidden", String(!abrir));
  $("botonIndice").setAttribute("aria-expanded", String(abrir));
  if (abrir) indice.querySelector(".actual a, a")?.focus();
}

$("botonIndice").addEventListener("click", () => abrirIndice(true));
indice.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar-indice]")) abrirIndice(false); });

// ---------- Música ----------
const botonMusica = $("botonMusica");
function pintarMusica() {
  const suena = !musica.paused;
  botonMusica.classList.toggle("muda", !suena);
  botonMusica.setAttribute("aria-pressed", String(suena));
  botonMusica.setAttribute("aria-label", suena ? "Pausar música" : "Poner música");
}
botonMusica.addEventListener("click", () => (musica.paused ? musica.play().catch(() => {}) : musica.pause()));
musica.addEventListener("play", pintarMusica);
musica.addEventListener("pause", pintarMusica);
ctx.empezarMusica = () => {
  musica.dataset.querer = "1";
  musica.volume = 0;
  // salta el silencio del principio (solo la primera vez)
  if (S.musica.inicio && musica.currentTime < S.musica.inicio) {
    const saltar = () => { try { musica.currentTime = S.musica.inicio; } catch {} };
    musica.readyState >= 1 ? saltar() : musica.addEventListener("loadedmetadata", saltar, { once: true });
  }
  musica.play().catch(() => {});
  // entra suave hasta el volumen completo en ~2 s
  const t0 = performance.now();
  const subir = (t) => { const p = Math.min(1, (t - t0) / 2000); musica.volume = p * p; if (p < 1) requestAnimationFrame(subir); };
  requestAnimationFrame(subir);
};

// Sonido de lápiz
const botonLapiz = $("botonLapiz");
const pintarLapiz = () => {
  botonLapiz.classList.toggle("lapiz-off", !sonido.activo);
  botonLapiz.setAttribute("aria-pressed", String(sonido.activo));
  botonLapiz.setAttribute("aria-label", sonido.activo ? "Silenciar el sonido del lápiz" : "Activar el sonido del lápiz");
};
botonLapiz.addEventListener("click", () => { sonido.alternar(); pintarLapiz(); });
pintarLapiz();
addEventListener("pointerdown", () => sonido.desbloquear(), { once: true, capture: true });

// Gatito compañero
const compa = crearCompa(siguiente);

// ---------- Frases de la carta (palabra por palabra) ----------
const interludio = $("interludio");
const txt = interludio.querySelector(".interludio-texto");
interludio.querySelector(".interludio-gato").innerHTML = GATITO;
interludio.querySelector(".interludio-sello").innerHTML = `${HUELLITA}<span class="interludio-destello">${gema()}</span>`;

function mostrarFrase(frase) {
  return new Promise((listo) => {
    const palabras = frase.split(" ");
    txt.innerHTML = palabras.map((p) => `<span class="palabra">${esc(p)}</span>`).join(" ");
    interludio.querySelector(".interludio-frase").setAttribute("aria-label", frase);
    interludio.classList.remove("escrita");
    interludio.classList.add("activo");
    const spans = [...txt.children];
    let n = 0, timer, terminada = false;

    const terminar = () => {
      clearTimeout(timer);
      spans.forEach((s) => s.classList.add("vista"));
      terminada = true;
      interludio.classList.add("escrita");
    };
    const escribir = () => {
      if (n >= spans.length) return terminar();
      spans[n].classList.add("vista");
      const p = palabras[n++];
      sonido.lapiz(p.length);
      timer = setTimeout(escribir, /[,;:]$/.test(p) ? 420 : /[.…]$/.test(p) ? 600 : 170 + p.length * 18);
    };
    sinMovimiento ? terminar() : (timer = setTimeout(escribir, 500));

    const avanzar = (e) => {
      if (e.type === "keydown" && !["Enter", " ", "Escape", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      if (!terminada) return terminar();
      interludio.removeEventListener("click", avanzar);
      document.removeEventListener("keydown", avanzar, true);
      interludio.classList.remove("activo");
      setTimeout(listo, 350);
    };
    interludio.addEventListener("click", avanzar);
    document.addEventListener("keydown", avanzar, true);
  });
}

// ---------- Visor a pantalla completa ----------
const visor = $("visor");
const pista = $("visorPista");
let galeria = [], vi = 0;

function abrirVisor(lista, i = 0) {
  galeria = lista;
  vi = i;
  pista.innerHTML = lista.map((f) => `
    <div class="visor-slide">
      <img data-src="${urlFoto(f.src, 1600)}" data-srcset="${urlFoto(f.src, 960)} 960w, ${urlFoto(f.src, 1600)} 1600w" sizes="100vw" alt="" data-foto-visor />
    </div>`).join("");
  visor.classList.add("abierto");
  visor.setAttribute("aria-hidden", "false");
  pintarVisor(false);
  visor.querySelector(".visor-cerrar").focus();
}

function cargarSlide(k) {
  const img = pista.children[k]?.querySelector("img");
  if (img && !img.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; }
}

function pintarVisor(animar = true) {
  [vi - 1, vi, vi + 1].forEach(cargarSlide);
  pista.style.transition = animar && !sinMovimiento ? "transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)" : "none";
  pista.style.transform = `translateX(${-vi * 100}%)`;
  const f = galeria[vi];
  $("visorPie").textContent = f.pie || "";
  $("visorContador").textContent = `${vi + 1} / ${galeria.length}`;
}

function moverVisor(d) {
  vi = Math.min(galeria.length - 1, Math.max(0, vi + d));
  pintarVisor();
}

function cerrarVisor() {
  visor.classList.remove("abierto");
  visor.setAttribute("aria-hidden", "true");
}

visor.addEventListener("click", (e) => {
  const a = e.target.closest("[data-visor]")?.dataset.visor;
  if (a === "cerrar") cerrarVisor();
  if (a === "prev") moverVisor(-1);
  if (a === "next") moverVisor(1);
  if (e.target === visor || e.target.classList.contains("visor-slide")) cerrarVisor();
});

let tx = null, ty = null;
visor.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
visor.addEventListener("touchend", (e) => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  tx = null;
  if (Math.abs(dy) > 90 && Math.abs(dy) > Math.abs(dx)) return cerrarVisor();
  if (Math.abs(dx) > 50) moverVisor(dx < 0 ? 1 : -1);
});

// Tocar cualquier foto la abre en el visor
document.addEventListener("click", (e) => {
  const img = e.target.closest("[data-foto]");
  if (!img || img.closest(".sin-visor")) return;
  const nombre = img.dataset.galeria;
  const lista = S.fotos.filter((f) => f.capitulo === nombre);
  const i = Math.max(0, lista.findIndex((f) => f.src === img.dataset.foto));
  abrirVisor(lista, i);
});

// ---------- Teclado ----------
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (nota.classList.contains("abierta")) return cerrarNota();
    if (visor.classList.contains("abierto")) return cerrarVisor();
    if (indice.classList.contains("abierto")) return abrirIndice(false);
  }
  if (visor.classList.contains("abierto")) {
    if (e.key === "ArrowRight") moverVisor(1);
    if (e.key === "ArrowLeft") moverVisor(-1);
  }
});

// ---------- Sorpresas escondidas ----------
// Tocar 3 veces una foto → nota secreta
const nota = $("notaSecreta");
$("notaTexto").textContent = S.notaSecreta;
let toques = 0, ultimoToque = 0;
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("[data-foto], [data-foto-visor]")) return;
  const ahora = performance.now();
  toques = ahora - ultimoToque < 650 ? toques + 1 : 1;
  ultimoToque = ahora;
  if (toques >= 3) {
    toques = 0;
    nota.classList.add("abierta");
    ctx.vibrar(30);
  }
});
const cerrarNota = () => nota.classList.remove("abierta");
nota.addEventListener("click", (e) => { if (e.target === nota || e.target.closest(".nota-cerrar")) cerrarNota(); });

// Tocar el gatito → corazones
document.addEventListener("click", (e) => {
  const g = e.target.closest(".gatito, .gatito-camina");
  if (!g) return;
  const r = g.getBoundingClientRect();
  lluviaDeCorazones(r.left + r.width / 2, r.top + r.height / 3);
});

function lluviaDeCorazones(x, y) {
  const n = sinMovimiento ? 3 : 10;
  for (let k = 0; k < n; k++) {
    const c = document.createElement("span");
    c.className = "corazon-suelto";
    c.innerHTML = CORAZON(["#ff5c7a", "#ff8fab", "#ffb3c4", "#14a26c"][k % 4]);
    c.style.left = `${x}px`;
    c.style.top = `${y}px`;
    document.body.appendChild(c);
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
    const dist = 70 + Math.random() * 90;
    c.animate([
      { transform: "translate(-50%, -50%) scale(0.3)", opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(${0.7 + Math.random() * 0.6}) rotate(${(Math.random() - 0.5) * 60}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }).onfinish = () => c.remove();
  }
}
ctx.lluviaDeCorazones = lluviaDeCorazones;

// Destello esmeralda al tocar (y siguiendo el cursor en computador)
function destello(x, y, n = 5, lejos = 26) {
  if (sinMovimiento) return;
  for (let k = 0; k < n; k++) {
    const d = document.createElement("span");
    d.className = "destello";
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    document.body.appendChild(d);
    const ang = (Math.PI * 2 * k) / n + Math.random();
    d.animate([
      { transform: "translate(-50%, -50%) rotate(45deg) scale(1)", opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(ang) * lejos}px), calc(-50% + ${Math.sin(ang) * lejos}px)) rotate(45deg) scale(0)`, opacity: 0 },
    ], { duration: 600, easing: "ease-out" }).onfinish = () => d.remove();
  }
}
document.addEventListener("pointerdown", (e) => destello(e.clientX, e.clientY));
let ultimoRastro = 0;
document.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const t = performance.now();
  if (t - ultimoRastro < 70) return;
  ultimoRastro = t;
  destello(e.clientX, e.clientY, 1, 10);
});

// Avisito flotante
function aviso(texto) {
  const a = document.createElement("p");
  a.className = "aviso";
  a.textContent = texto;
  document.body.appendChild(a);
  setTimeout(() => a.classList.add("fuera"), 2600);
  setTimeout(() => a.remove(), 3200);
}
ctx.aviso = aviso;

// Mantener el dedo sobre una esmeralda → brilla
let timerGema = null;
document.addEventListener("pointerdown", (e) => {
  const g = e.target.closest(".gema");
  if (!g) return;
  clearTimeout(timerGema);
  timerGema = setTimeout(() => {
    g.classList.add("gema-brilla");
    const r = g.getBoundingClientRect();
    for (let k = 0; k < 3; k++) setTimeout(() => destello(r.left + r.width / 2, r.top + r.height / 2, 10, 50 + k * 22), k * 160);
    ctx.vibrar([20, 40, 20, 40, 60]);
    aviso("Esta esmeralda es como tú: brilla sola 💚");
    setTimeout(() => g.classList.remove("gema-brilla"), 2600);
  }, 650);
});
["pointerup", "pointercancel", "pointerleave"].forEach((t) => document.addEventListener(t, () => clearTimeout(timerGema), true));
document.addEventListener("contextmenu", (e) => { if (e.target.closest(".gema, .compa")) e.preventDefault(); });

// Acariciar el gatito (deslizar el dedo encima) → ronronea
let caricia = null;
document.addEventListener("pointerdown", (e) => {
  const g = e.target.closest(".compa");
  caricia = g ? { g, x: e.clientX, recorrido: 0, ultimo: 0 } : null;
});
document.addEventListener("pointermove", (e) => {
  if (!caricia) return;
  caricia.recorrido += Math.abs(e.clientX - caricia.x);
  caricia.x = e.clientX;
  const t = performance.now();
  if (caricia.recorrido > 60 && t - caricia.ultimo > 1200) {
    caricia.ultimo = t;
    caricia.recorrido = 0;
    caricia.g.classList.add("ronronea");
    ctx.vibrar([12, 28, 12, 28, 12, 28, 12, 28, 12, 28, 12]);
    const r = caricia.g.getBoundingClientRect();
    const p = document.createElement("span");
    p.className = "prrr";
    p.textContent = "prrr ♥";
    p.style.left = `${r.left + r.width / 2}px`;
    p.style.top = `${r.top}px`;
    document.body.appendChild(p);
    p.animate([{ transform: "translate(-50%, 0) scale(.6)", opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: "translate(-50%, -50px) scale(1.1)", opacity: 0 }], { duration: 1400, easing: "ease-out" }).onfinish = () => p.remove();
    lluviaDeCorazones(r.left + r.width / 2, r.top + 10);
    setTimeout(() => caricia?.g.classList.remove("ronronea"), 1300);
  }
});
document.addEventListener("pointerup", () => { if (caricia) caricia.g.classList.remove("ronronea"); caricia = null; });

// ---------- Modo noche ----------
const botonNoche = $("botonNoche");
function esDeNoche() {
  const pref = localStorage.getItem("noche");
  if (pref === "si") return true;
  if (pref === "no") return false;
  const h = new Date().getHours();
  return h >= S.noche.desde || h < S.noche.hasta;
}
function pintarNoche() {
  const n = esDeNoche();
  document.body.classList.toggle("noche", n);
  document.querySelector('meta[name="theme-color"]').content = n ? "#150f26" : "#fff6ea";
  botonNoche.innerHTML = n ? "☀️ Modo día" : "🌙 Modo noche";
  botonNoche.setAttribute("aria-pressed", String(n));
}
botonNoche.addEventListener("click", () => {
  localStorage.setItem("noche", esDeNoche() ? "no" : "si");
  pintarNoche();
  if (ST) requestAnimationFrame(() => ST.refresh());
});
pintarNoche();

// ---------- Arranque ----------
const carga = $("carga");
carga.querySelector(".carga-texto").textContent = S.carga;
carga.querySelector(".carga-gema").innerHTML = gema();
carga.querySelector(".carga-gato").innerHTML = GATITO_CAMINA;

(async () => {
  const minimo = espera(sinMovimiento ? 300 : 2200);
  const fuentes = document.fonts ? document.fonts.ready : Promise.resolve();
  await Promise.all([minimo, fuentes, navegar(rutaDelHash())]);
  carga.classList.add("lista");
  setTimeout(() => carga.remove(), 900);
})();
