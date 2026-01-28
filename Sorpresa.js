// Carta
const overlay_ = document.getElementById("overlay_");
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");
const albun = document.getElementById("album")
const portaretrato = document.querySelector(".portaretrato");
const contenidoAlbum = document.querySelector(".contenido-album");



portaretrato.addEventListener("click", () => {
  albun.classList.add("activo"); // reinicia
});


// Click fuera → cerrar álbum
overlay_.addEventListener("click", () => {
  album.classList.remove("activo");
  overlay_.classList.remove("activo");
});

// Click dentro → NO cerrar
contenidoAlbum.addEventListener("click", (e) => {
  e.stopPropagation();
});



regalo.addEventListener("click", () => {
  modalCarta.classList.add("activo");
});

regalos.addEventListener("click", () => {
  modalCarta.classList.add("activo");
});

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
  { src: "recursos/Valentina_32.jpg", texto: "Tan bella como auténtica 💓" },
  { src: "recursos/Valentina_33.jpg", texto: "Mi reina hermosa 💕" },
  { src: "recursos/Valentina_34.jpg", texto: "Hay algo en ti que me encanta 💓" },
  { src: "recursos/Valentina_35.jpg", texto: "Tienes una forma sencilla de entrar en el corazón de los demás 💝" },
  { src: "recursos/Valentina_36.jpg", texto: "Qué suerte la mía de conocerte 💖✨" },
  { src: "recursos/Valentina_2.jpg",  texto: "Y muchos recuerdos más por crear juntos 💖✨" }
];




let indice = 0;

const fotoActual = document.getElementById("fotoActual");
const textoFoto = document.getElementById("textoFoto");
const contador = document.getElementById("contador");

function actualizarAlbum() {
  fotoActual.src = fotos[indice].src;
  textoFoto.textContent = fotos[indice].texto;
  contador.textContent = `${indice + 1} / ${fotos.length}`;
}

// 👉 ESTO ES LO QUE HACE QUE LA PRIMERA FOTO SEA LA DEL JS
actualizarAlbum();

document.getElementById("next").addEventListener("click", () => {
  indice = (indice + 1) % fotos.length;
  actualizarAlbum();
});

document.getElementById("prev").addEventListener("click", () => {
  indice = (indice - 1 + fotos.length) % fotos.length;
  actualizarAlbum();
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
  }, 1000);
});
