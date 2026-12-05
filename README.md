# Feliz cumpleaños, Valentina 💚

Dos páginas, cada una en su carpeta:

| Carpeta | Qué es | Enlace |
|---|---|---|
| `cumpleanos/` | La página del cumpleaños (torta, velas, álbum, carta) | https://santiagosoto04.github.io/Feliz_Cumplea-os_Valentina/cumpleanos/ |
| `historia/` | "Nuestra historia", el cuento que continúa la carta del collar | https://santiagosoto04.github.io/Feliz_Cumplea-os_Valentina/historia/ |

Los archivos `index.html` e `historia.html` de la raíz solo redirigen, para que los enlaces viejos sigan funcionando.

## `cumpleanos/`
- `index.html`, `styles.css`, `mobile.css`, `Sorpresa.js`, `Confeti.js`, `Confeti2.js`
- `recursos/`: fotos del álbum, canción de piano, sonidos de soplar, imágenes

## `historia/`
- `story.js`: **todos los textos, fotos y fechas del cuento** (es el único archivo que hace falta editar)
- `index.html`: la página (un solo archivo con router; la música no se corta entre capítulos)
- `capitulos/`: un `.js` y un `.css` por capítulo
- `js/`: router, transiciones, animaciones, gatito, juego, carta del grado
- `css/base.css`: estilos generales y modo noche
- `fotos/`: las fotos en WebP (480, 960 y 1600 px)
- `audio/`: la canción (*Patience*) y las notas de voz del cassette
- `originales/` y `para-imprimir/`: solo en el computador, no se publican

## Probar en el computador
```
python3 -m http.server 8765
```
y abrir http://127.0.0.1:8765/historia/ (los módulos de JavaScript no funcionan abriendo el archivo directo).
