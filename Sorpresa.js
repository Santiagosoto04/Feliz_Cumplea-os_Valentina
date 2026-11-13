// Carta
const overlay_ = document.getElementById("overlay_");
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");
const albun = document.getElementById("album")
const portaretrato = document.querySelector(".portaretrato");
const contenidoAlbum = document.querySelector(".contenido-album");



portaretrato.addEventListener("click", () => {
  albun.classList.add("activo");
  document.querySelector(".pista-foto").classList.add("vista");
});


// Click fuera → cerrar álbum
overlay_.addEventListener("click", () => {
  album.classList.remove("activo");
  detenerAutoplay();
  overlay_.classList.remove("activo");
});

// Click dentro → NO cerrar
contenidoAlbum.addEventListener("click", (e) => {
  e.stopPropagation();
});



function abrirCarta() {
  modalCarta.classList.add("activo");
  document.querySelector(".pista-regalo").classList.add("vista");
}

regalo.addEventListener("click", abrirCarta);
regalos.addEventListener("click", abrirCarta);

modalCarta.addEventListener("click", () => {
  modalCarta.classList.remove("activo");
});

const fotos = [
  { src: "recursos/Valentina_1.jpg",  texto: "La mujer más hermosa del mundo 💖" },
  { src: "recursos/Valentina_37.jpg", texto: "Ese día comenzó nuestra historia ✨" },
  { src: "recursos/Valentina_3.jpg",  texto: "Los ojos más hermosos del mundo 💖" },
  { src: "recursos/Valentina_4.jpg",  texto: "Una fotico simple, pero que me alegró el día 💫" },
  { src: "recursos/Valentina_5.jpg",  texto: "Cuando entendí que eras especial 💕" },
  { src: "recursos/Valentina_6.jpg",  texto: "Una sonrisa que nunca voy a olvidar 😊" },

  { src: "recursos/Valentina_7.jpg",  texto: "Un recuerdo que siempre me acompaña 🌸" },
  { src: "recursos/Valentina_8.jpg",  texto: "Así te veo cuando pienso en felicidad ✨" },
  { src: "recursos/Valentina_9.jpg",  texto: "Tu forma de ser es lo más lindo de esta foto 💓" },
  { src: "recursos/Valentina_10.jpg", texto: "Un día normal que se volvió inolvidable 💫" },

  { src: "recursos/Valentina_11.jpg", texto: "Tu esencia en una sola imagen 💕" },
  { src: "recursos/Valentina_12.jpg", texto: "Simplemente tú ❤️" },
  { src: "recursos/Valentina_13.jpg", texto: "Así cualquiera se enamora 💖" },
  { src: "recursos/Valentina_14.jpg", texto: "Ese brillo que solo tú tienes ✨" },
  { src: "recursos/Valentina_15.jpg", texto: "Esa sonrisa que me enamora 💝" },
  { src: "recursos/Valentina_16.jpg", texto: "Siempre tú, siempre especial 💕" },

  { src: "recursos/Valentina_17.jpg", texto: "Así se ve alguien que me encanta 💓" },
  { src: "recursos/Valentina_18.jpg", texto: "Momentos que hablan sin palabras 💫" },
  { src: "recursos/Valentina_19.jpg", texto: "La primera vez que pude ver un ángel ✨" },
  { src: "recursos/Valentina_20.jpg", texto: "Aquí entendí por qué me encantas 💖" },

  { src: "recursos/Valentina_21.jpg", texto: "Tu sonrisa ilumina cualquier día 🌞" },
  { src: "recursos/Valentina_22.jpg", texto: "Cada vez me gustas más 😊" },
  { src: "recursos/Valentina_23.jpg", texto: "Cada foto tiene su magia 💫" },
  { src: "recursos/Valentina_24.jpg", texto: "Demasiado linda para pasar desapercibida 💕" },
  { src: "recursos/Valentina_25.jpg", texto: "Atenea y la mujer que se roba mi mirada 💖" },
  { src: "recursos/Valentina_26.jpg", texto: "Me encanta verte así 💖" },

  { src: "recursos/Valentina_27.jpg", texto: "Imposible no sonreír viendo esto ✨" },
  { src: "recursos/Valentina_28.jpg", texto: "Esa mirada que se robó mi atención 💖" },
  { src: "recursos/Valentina_29.jpg", texto: "La mujer que siempre está en mi pensamiento 💕" },
  { src: "recursos/Valentina_30.jpg", texto: "Mirarte siempre se siente bien 💫" },

  { src: "recursos/Valentina_31.jpg", texto: "Un viaje que me gustaría vivir contigo ✨" },
  { src: "recursos/Valentina_33.jpg", texto: "Mi reina hermosa 💕" },
  { src: "recursos/Valentina_34.jpg", texto: "Hay algo en ti que me encanta 💓" },
  { src: "recursos/Valentina_35.jpg", texto: "Tienes una forma sencilla de entrar en el corazón de los demás 💝" },
  { src: "recursos/Valentina_36.jpg", texto: "Qué suerte la mía de conocerte 💖✨" },
  { src: "recursos/Valentina_2.jpg",  texto: "Y muchos recuerdos más por crear juntos 💖✨" }
];




let indice = 0;
let direccion = 1;
let autoplay = null;

const fotoActual = document.getElementById("fotoActual");
const textoFoto = document.getElementById("textoFoto");
const contador = document.getElementById("contador");
const albumPolaroid = document.getElementById("albumPolaroid");
const albumFondo = document.getElementById("albumFondo");
const progreso = document.getElementById("progreso");
const miniaturas = document.getElementById("miniaturas");
const botonAutoplay = document.getElementById("autoplay");

// Miniaturas
fotos.forEach((foto, i) => {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "miniatura";
  boton.innerHTML = `<img src="${foto.src}" alt="" loading="lazy" />`;
  boton.addEventListener("click", () => irAFoto(i));
  miniaturas.appendChild(boton);
});

function actualizarAlbum() {
  const actual = fotos[indice];
  const carga = new Image();
  carga.src = actual.src;
  carga.onload = carga.onerror = () => {
    fotoActual.src = actual.src;
    textoFoto.textContent = actual.texto;
    contador.textContent = `${indice + 1} / ${fotos.length}`;
    progreso.style.width = `${((indice + 1) / fotos.length) * 100}%`;
    albumFondo.style.backgroundImage = `url("${actual.src}")`;

    // Cada foto cae con una inclinación distinta, entrando desde el lado correcto
    albumPolaroid.style.setProperty("--giro", `${(Math.random() * 6 - 3).toFixed(1)}deg`);
    albumPolaroid.classList.remove("entra-derecha", "entra-izquierda");
    void albumPolaroid.offsetWidth; // reinicia la animación
    albumPolaroid.classList.add(direccion > 0 ? "entra-derecha" : "entra-izquierda");

    // Miniatura activa centrada
    miniaturas.querySelectorAll(".miniatura").forEach((m, i) => m.classList.toggle("activa", i === indice));
    const activa = miniaturas.children[indice];
    miniaturas.scrollTo({
      left: activa.offsetLeft - miniaturas.clientWidth / 2 + activa.clientWidth / 2,
      behavior: "smooth",
    });

    // Precargar la siguiente
    new Image().src = fotos[(indice + 1) % fotos.length].src;
  };
}

function irAFoto(i) {
  if (i === indice) return;
  direccion = i > indice ? 1 : -1;
  indice = i;
  actualizarAlbum();
}

function siguienteFoto() {
  direccion = 1;
  indice = (indice + 1) % fotos.length;
  actualizarAlbum();
}

function anteriorFoto() {
  direccion = -1;
  indice = (indice - 1 + fotos.length) % fotos.length;
  actualizarAlbum();
}

function detenerAutoplay() {
  clearInterval(autoplay);
  autoplay = null;
  botonAutoplay.textContent = "▶";
  botonAutoplay.setAttribute("aria-label", "Pasar solas");
}

botonAutoplay.addEventListener("click", () => {
  if (autoplay) {
    detenerAutoplay();
  } else {
    siguienteFoto();
    autoplay = setInterval(siguienteFoto, 3500);
    botonAutoplay.textContent = "❚❚";
    botonAutoplay.setAttribute("aria-label", "Pausar");
  }
});

actualizarAlbum();

document.getElementById("next").addEventListener("click", siguienteFoto);
document.getElementById("prev").addEventListener("click", anteriorFoto);

// Deslizar el dedo en el álbum (celular)
let toqueInicioX = null;
const albumEscenario = document.getElementById("albumEscenario");
albumEscenario.addEventListener("touchstart", (e) => {
  toqueInicioX = e.touches[0].clientX;
}, { passive: true });
albumEscenario.addEventListener("touchend", (e) => {
  if (toqueInicioX === null) return;
  const dx = e.changedTouches[0].clientX - toqueInicioX;
  if (dx < -40) siguienteFoto();
  if (dx > 40) anteriorFoto();
  toqueInicioX = null;
});

// Flechas del teclado en el álbum (computador)
document.addEventListener("keydown", (e) => {
  if (!albun.classList.contains("activo")) return;
  if (e.key === "ArrowRight") siguienteFoto();
  if (e.key === "ArrowLeft") anteriorFoto();
});

// Carta de cumpleaños: tocar dentro NO la cierra (para leer y deslizar tranquila)
document.getElementById("cartaCumple").addEventListener("click", (e) => {
  e.stopPropagation();
});

// Todo Oscuro + Soplido + Canción
const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");

llama.addEventListener("click", () => {
  soplido.currentTime = 0;
  soplido.play();

  llama.style.animation = "apagar 0.5s forwards"; // forwards -> Ultimo frame (to)

  setTimeout(() => {
    cancion.currentTime = 0;
    cancion.play();
    overlay.classList.add("hidden");
    botonMusica.classList.add("visible");
    document.getElementById("botonCosasFlotante").classList.add("visible");
  }, 1000);

  // El botón "Una cosa más" aparece unos segundos después de que se enciende todo
  setTimeout(() => {
    botonSobre.classList.add("visible");
  }, 6000);
});

// Carta 2: sobre + carta con fotos
const botonSobre = document.getElementById("botonSobre");
const modalAmor = document.getElementById("modalAmor");
const sobre = document.getElementById("sobre");
const cartaAmor = document.getElementById("cartaAmor");
const corazones = document.getElementById("corazones");
let intervaloCorazones = null;

function lanzarCorazon() {
  const c = document.createElement("span");
  c.className = "corazon";
  c.textContent = ["❤", "💖", "💕", "💗"][Math.floor(Math.random() * 4)];
  c.style.left = Math.random() * 100 + "%";
  c.style.fontSize = 14 + Math.random() * 22 + "px";
  c.style.animationDuration = 5 + Math.random() * 5 + "s";
  c.addEventListener("animationend", () => c.remove());
  corazones.appendChild(c);
}

botonSobre.addEventListener("click", () => {
  modalAmor.classList.remove("leyendo");
  sobre.classList.remove("abierto");
  modalAmor.classList.add("activo");
  if (!intervaloCorazones) intervaloCorazones = setInterval(lanzarCorazon, 450);
});

// Tocar el sobre → se abre y aparece la carta
sobre.addEventListener("click", (e) => {
  e.stopPropagation();
  sobre.classList.add("abierto");
  setTimeout(() => {
    modalAmor.classList.add("leyendo");
    cartaAmor.scrollTop = 0;
  }, 1100);
});

// Click fuera → cerrar
modalAmor.addEventListener("click", () => {
  modalAmor.classList.remove("activo");
  clearInterval(intervaloCorazones);
  intervaloCorazones = null;
});

// Click dentro de la carta → NO cerrar (para leer y deslizar tranquila)
cartaAmor.addEventListener("click", (e) => {
  e.stopPropagation();
});

// Botones × para cerrar (hacen lo mismo que tocar afuera)
document.querySelectorAll(".cerrar").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.stopPropagation();
    boton.closest(".modal-carta, .modal-album, .modal-amor, .modal-cosas").click();
  });
});

// Tecla Escape → cerrar lo que esté abierto
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".modal-carta.activo, .modal-album.activo, .modal-amor.activo, .modal-cosas.activo")
    .forEach((modal) => modal.click());
});

// Botón de música
const botonMusica = document.getElementById("botonMusica");
botonMusica.addEventListener("click", () => {
  if (cancion.paused) {
    cancion.play();
    botonMusica.textContent = "🎵";
    botonMusica.classList.remove("pausada");
    botonMusica.setAttribute("aria-label", "Pausar música");
  } else {
    cancion.pause();
    botonMusica.textContent = "🔇";
    botonMusica.classList.add("pausada");
    botonMusica.setAttribute("aria-label", "Reproducir música");
  }
});

// ============ Cosas que me encantan de ti ============
// ✏️ Para cambiar una tarjeta, edita el emoji y el texto aquí
const cosas = [
  { emoji: "👀", texto: "Tus ojos, que tanto me encantan" },
  { emoji: "😊", texto: "Tu sonrisa, que ilumina cualquier día" },
  { emoji: "🌸", texto: "Lo auténtica que eres, siempre tú misma" },
  { emoji: "🍯", texto: "Esa dulzura tuya con la que tratas a todos" },
  { emoji: "😂", texto: "Cómo nos reíamos molestándonos el uno al otro" },
  { emoji: "✨", texto: "Cómo conviertes un día normal en algo especial" },
  { emoji: "💝", texto: "Tu forma sencilla de entrar en el corazón de los demás" },
  { emoji: "🌎", texto: "Que contigo el mundo se volvió más colorido" },
];

const modalCosas = document.getElementById("modalCosas");
const cosasGrid = document.getElementById("cosasGrid");
const cosasFinal = document.getElementById("cosasFinal");

cosas.forEach((cosa, i) => {
  const tarjeta = document.createElement("button");
  tarjeta.type = "button";
  tarjeta.className = "tarjeta";
  tarjeta.style.setProperty("--i", i);
  tarjeta.innerHTML = `
    <div class="tarjeta-interior">
      <div class="tarjeta-frente"><span class="tarjeta-corazon">❤</span><span class="tarjeta-numero">${i + 1}</span></div>
      <div class="tarjeta-reverso"><span class="tarjeta-emoji">${cosa.emoji}</span><span>${cosa.texto}</span></div>
    </div>`;
  tarjeta.addEventListener("click", () => {
    tarjeta.classList.add("volteada");
    if (cosasGrid.querySelectorAll(".tarjeta:not(.volteada)").length === 0) {
      cosasFinal.classList.add("visible");
    }
  });
  cosasGrid.appendChild(tarjeta);
});

document.getElementById("botonCosas").addEventListener("click", (e) => {
  e.stopPropagation();
  modalCarta.classList.remove("activo");
  modalCosas.classList.add("activo");
});

// Click fuera → cerrar
modalCosas.addEventListener("click", () => {
  modalCosas.classList.remove("activo");
});

// Click dentro → NO cerrar
document.getElementById("contenidoCosas").addEventListener("click", (e) => {
  e.stopPropagation();
});

document.getElementById("botonCosasFlotante").addEventListener("click", () => {
  modalCosas.classList.add("activo");
});
