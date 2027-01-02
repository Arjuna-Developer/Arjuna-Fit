# ArjunaFit · Landing de fin de año (código organizado)

Landing de arjunafit.com: capta clientas para entrenar 1:1 con Arju. La conversión principal es **pedir su valoración personalizada, gratuita y sin compromiso de compra**. La App ArjunaFit se presenta en su propia sección, sin cambios (lanzamiento en enero de 2027; quien empieza hoy con Arju entra como Miembro Fundadora).
El diseño y la lógica están separados del contenido para que cada cosa se encuentre en un solo lugar.

**Versión:** V7.0 (noviembre de 2026), con la redacción ajustada en diciembre de 2026 (ver «Ajuste de redacción»): la página sigue siendo la misma (mismo diseño, animaciones, paleta y 10 secciones), pero ahora lleva a una sola acción: **la valoración gratuita con Arju**. Hay cuatro experiencias por objetivo (glúteos, bajar de peso, bienestar abdominal y aumento de peso y masa muscular), «Lo que anhelas» explica algo al tocar y se añadió una votación pequeña sobre futuros retos (ver «V7.0»). Viene de la v6 (noviembre de 2026: el hero pregunta «Mi objetivo es:» y se quitó la pantalla «Tu hora con Arju + la App ArjunaFit», la 2.1), de la auditoría final (octubre de 2026) y del arreglo para Android (28 de octubre de 2026; ver «Si en Android no se ven los efectos»). El informe de esa auditoría está al final de este archivo y es anterior a la v5, la v6 y la V7.0 (ver «Qué se comprobó en la V7.0» y «Qué se comprobó en la v6»).

**Qué se publica:** arjunafit.com publica la raíz del repositorio (`index.html` + `assets/`), desde GitHub a Vercel. Pero todo lo que está en el repositorio queda también accesible en su propia ruta: `www.arjunafit.com/dist/index.html` se abre (comprobado el 22 de diciembre de 2026). Por eso `dist/` (la misma página en un solo archivo) **tiene que ser siempre igual a la raíz**: se genera y se comprueba con `build.py`, nunca a mano (ver «Dist: regenerar y comprobar»). Esto corrige lo que decía este archivo antes («`dist/` obsoleta, no la regeneres»).

> **V8 en curso (diciembre de 2026).** La página se está cambiando por pasos y este documento se pone al día completo cuando termine la V8. Mientras tanto, lo siguiente manda sobre lo que diga el resto del texto:
>
> - **Paso 1 · Bienvenida (publicado el 24 de diciembre).** Quien llega sin `?m=` y sin una elección guardada ve primero solo el hero y elige su objetivo, o toca «Quiero mi valoración gratuita» (el camino directo). Con `?m=` o con una elección guardada, la página se abre completa, como antes.
> - **Paso 2 · Seis objetivos.** Además de los cuatro de siempre hay dos nuevos: **E · Mejorar la flacidez** (`?m=flacidez`) y **F · Mejorar la celulitis** (`?m=celulitis`), cada uno con sus textos, su FAQ y su opción en el formulario. Donde más abajo diga «los 4 objetivos» o «cuatro experiencias», léase «seis».
> - **Paso 2b · Tarjetas de flacidez y celulitis (bloque 2.3).** La franja «Ellas ya lo están haciendo» tiene dos tarjetas más, **ocultas hasta estar completas**: salen solas cuando su foto real reemplaza a la de reserva (`assets/img/recomendaciones/flacidez.png` y `celulitis.png`, hoy un punto transparente de 1 px) **y** su frase tiene texto. Mientras tanto, la página se ve exactamente igual que antes. Cómo completarlas: «Fotos de las alumnas (bloque 2.3)».
> - **Paso 4a · Anillo 3D de las alumnas (bloque 2.3).** Las tarjetas de «Ellas ya lo están haciendo» giran en círculo, como un carrusel en 3D sin fin: la de enfrente se ve completa, las de los lados se inclinan y las de atrás se desvanecen y vuelven a aparecer. Gira sola (una tarjeta cada ~4,8 s), se detiene si pasas el cursor, tocas, enfocas o pulsas pausa, y se maneja con flechas, puntos, teclado (← →) o arrastrando. Con «menos movimiento» del dispositivo, con menos de 3 tarjetas o sin JavaScript queda la franja de siempre. Más abajo: «El anillo 3D de las alumnas (paso 4a)».
> - **Paso 4b · Botones con relieve 3D sutil.** Los botones dorados (`.btn`; ciruela en modo claro), los seis objetivos de la bienvenida (`.ob`) y los de contorno (`.rl`, `.gr`) ganan luz arriba, un canto abajo y sombra suave; se hunden al tocar y, con ratón, suben un poco y les pasa un brillo. Mismo tamaño, color y texto. Más abajo: «Botones con relieve (paso 4b)».
> - **Paso 5 · Cristal (glassmorphism).** Botones, cards, formulario, teléfono de la app y anillo de alumnas pasan a vidrio esmerilado: cuerpo translúcido con desenfoque, canto de luz de 1 px (lavanda arriba, ámbar abajo), reflejo y sombra suave. Los colores son los de siempre (azul noche, ámbar y toque violeta). Se agregaron dos manchas de color suaves y fijas al fondo para que el cristal se note. Mismo tamaño, textos y estructura. Más abajo: «Cristal unificado (paso 5)».
> - **Dist.** Después de cambiar `index.html`, `styles.css` o `landing.js`, corre `python3 build.py` y luego `python3 build.py --check` (ver «Dist: regenerar y comprobar»).

---

## Qué hay en esta carpeta

```
index.html                       La página: solo textos y estructura
assets/css/styles.css            Todo el diseño, en 27 secciones numeradas (la 05b es el selector de objetivo, la 26b el respaldo sin JavaScript, la 26d lo nuevo de la V7.0, la 26e el anillo 3D de las alumnas, la 26f los botones con relieve y la 26g el cristal unificado; la 21 y la 22 ya no se usan)
assets/js/landing.js             Toda la lógica, en 20 secciones numeradas (la 07 es «Lo que anhelas», la 13b el botón «Pausar animaciones», la 17b es el anillo 3D de las alumnas, la 19 conecta el objetivo con el resto y la 19b es la votación)
assets/js/diag.js                Panel de diagnóstico: solo se carga con arjunafit.com/?diag
assets/img/logo-arjunafit.webp   Logo redondo (favicon, header y teléfono)
assets/img/og.jpg                Imagen que aparece al compartir el enlace (1200 x 630 px)
assets/img/apple-touch-icon.png  Ícono al guardar la página en el iPhone (180 x 180 px)
assets/img/recomendaciones/      Fotos de las alumnas (1.png a 4.png) y las dos de reserva de flacidez y celulitis (puntos de 1 px que se reemplazan por las fotos reales)
build.py                         Regenera y comprueba dist/ (`python3 build.py` la regenera; `python3 build.py --check` solo la comprueba)
dist/                            La misma página en un solo archivo + las imágenes que pide. Se genera con build.py, nunca a mano. arjunafit.com no la usa, pero queda accesible en /dist/
```

`styles.css` y `landing.js` empiezan con un índice. Cada sección tiene un título en mayúsculas; busca ese título para saltar a ella.

---

## Cómo subirla

> **Para subir la regeneración de `dist/` (22 de diciembre de 2026):** en el repositorio `Arjuna-Developer/Arjuna-Fit`, rama `main`, «Add file › Upload files». Del paquete (carpeta `subir`) arrastra lo que hay adentro, no esa carpeta en sí: `build.py`, `LEEME.md`, `README.md` y la carpeta `dist` (con todo lo que trae: `index.html`, `og.jpg`, `apple-touch-icon.png` y la carpeta `assets`). Reemplazan a los del mismo nombre y agregan los que faltaban. Confirma con «Commit changes». **No cambia nada de lo que ven las personas en arjunafit.com**: la página de la raíz (`index.html` y `assets/`) no se toca. Solo deja `dist/` igual a la página publicada y deja escrito cómo mantenerla así. Para comprobar que se subió bien: abre `arjunafit.com/dist/index.html`, elige «Ver código fuente» y la segunda línea debe decir `Origen: index.html 53844a9403ef · styles.css 0f299e0f7624 · landing.js a6fe4dda89e2`. Parte de la versión publicada el 21 de diciembre de 2026 (commit `72364a5`): si `main` cambió desde entonces, avísame antes de subirlo, porque subirlo tal cual pisaría ese cambio.

> Las dos notas que siguen son de subidas anteriores, ya publicadas: no las repitas.

> **Para subir el ajuste de redacción (diciembre de 2026):** en el repositorio `Arjuna-Developer/Arjuna-Fit`, rama `main`, «Add file › Upload files». Del paquete (carpeta `subir`) arrastra lo que hay adentro, no esa carpeta en sí: `index.html`, `LEEME.md` y la carpeta `assets` (trae solo `js/landing.js`). Son **3 archivos** y reemplazan a los del mismo nombre. Confirma con «Commit changes». **Súbelos los 3 a la vez**: el HTML y el JS llevan el mismo nombre de la oferta, y con solo uno el mensaje que te llega a WhatsApp diría «primera clase» mientras la página dice «valoración». **No hace falta subir** `styles.css`, las imágenes, `diag.js`, `links/`, `README.md`, `dist/` ni `build.py`: no cambiaron. Este ajuste parte de la versión publicada el 17 de diciembre de 2026 (commit `37e593d`): si `main` cambió desde entonces, avísame antes de subirlo, porque subirlo tal cual pisaría ese cambio.

> **Para subir la V7.0 (como siempre: GitHub y Vercel publica solo):** en el repositorio `Arjuna-Developer/Arjuna-Fit`, rama `main`, «Add file › Upload files». Del paquete (carpeta `subir`) arrastra lo que hay adentro, no esa carpeta en sí: `index.html`, `LEEME.md` y la carpeta `assets` (con `css/styles.css` y `js/landing.js`). Son **4 archivos** y reemplazan a los del mismo nombre. Confirma con «Commit changes». **Súbelos los 4 a la vez**: el HTML, el CSS y el JS de la V7.0 se necesitan entre sí, y con solo uno la página queda a medias. **No hace falta subir** `diag.js`, las imágenes, `links/`, `README.md`, `dist/` ni `build.py`: no cambiaron.

> **Cómo se publica (desde el 28 de octubre de 2026):** arjunafit.com sale de GitHub → Vercel con la raíz tal cual: `index.html` + `assets/`. Las «Opciones A y B» de versiones anteriores (arrastrar los tres archivos de `dist/`; copiar `og.jpg` y `apple-touch-icon.png` a la raíz del sitio) **ya no aplican**: esas dos imágenes ya están en `assets/img/` y la página las pide desde ahí (salvo una referencia antigua del logo en los datos estructurados; ver «Antes de publicar, confirma»). Las rutas son relativas: si subes `index.html` sin la carpeta `assets/`, la página se ve sin estilos. Los archivos que subas al repositorio reemplazan a los del mismo nombre.

---

## V7.0 · Entrenar 1:1 con Arju y valoración gratuita (noviembre de 2026)

> **Nota sobre el nombre (19 de diciembre de 2026):** cuando se hizo la V7.0, la oferta se llamaba «primera clase gratuita». Desde el ajuste de redacción se llama **«valoración gratuita»** en toda la página (pedido tuyo: «clase gratis» comprometía demasiado). Este apartado ya la nombra así.

**En una frase:** la página es la misma (mismo diseño, mismas animaciones, misma paleta y las mismas 10 secciones), pero ahora lleva a una sola acción: **pedir tu valoración personalizada con Arju, gratuita y sin compromiso de compra**. La App ArjunaFit sigue en su propia sección, sin cambios.

### Qué cambió

- **Mensaje y botones.** El hero, el header, el botón fijo, «Lo que anhelas», las preguntas frecuentes y el formulario hablan de entrenar con Arju y de la valoración (tabla «Botones por lugar»).
- **Cuatro experiencias por objetivo:** A glúteos, B bajar de peso, C bienestar abdominal y D aumento de peso y masa muscular. Cada una ajusta el hero, el ciclo, «Lo que anhelas», la línea de Arju («Con Arju aprendes…»), los beneficios 1 y 3, el tercer camino, las preguntas frecuentes, un consejo, el formulario, el resumen y la votación. Todos esos textos están en `SEG` (`index.html`, bloque 1.1b).
- **«Lo que anhelas»** (antes «¿Te suena familiar?»): al tocar una frase aparece una explicación corta, y la pista de abajo cambia según lo marcado.
- **Una votación pequeña** sobre futuros retos, al final de la sección de la app (es lo único que se añadió ahí).
- **Seis eventos nuevos** en el `dataLayer` (ver «Analítica»).
- **Testimonios:** solo ortografía, tildes y concordancia («adbomen» → «abdomen», «1 meses» → «1 mes»). Las frases, los nombres y las fotos son los mismos.
- **Buscadores y enlace compartido:** `<title>`, descripción, textos de Open Graph y datos estructurados hablan de entrenamiento 1:1 y valoración gratuita. El FAQ de los datos estructurados es exactamente el de las 5 preguntas fijas que se ven siempre.

### Qué NO cambió

- El diseño, la paleta, las animaciones, el orden y el número de secciones (10).
- La sección de la app (`#oferta`): su HTML es idéntico al de la v6, salvo el bloque de la votación, añadido al final (una prueba automática lo comprueba).
- Los 4 botones de objetivo («Aumentar de peso», «Bajar de peso», «Crecer glúteos» y «Desinflamar abdomen») y sus valores en el formulario: así no se rompen los anuncios que ya corren. El texto del hero de cada objetivo sí cambió (tabla en «Mi objetivo (selector del hero)»).
- El video «Conoce a Arju» (sigue en «Próximamente» hasta que pegues el ID), el atajo `?m=`, el Pixel de Meta (solo `PageView`) y el WhatsApp del negocio.
- **De la valoración gratuita no se escribió nada que no esté definido:** ni duración, ni formato, ni disponibilidad, ni condiciones (solo que el día, la hora y cómo se hará se coordinan por WhatsApp). Tampoco hay cupos, listas de espera, descuentos ni fechas límite.

### Ajuste de redacción (diciembre de 2026)

Se ajustó la redacción de toda la página con el método de las skills `comprension-lectora` y `redaccion-comunicacion` (Cassany, Minto, Heath), siguiendo una hoja de estilo con tu voz: tuteo, palabras llanas, frases cortas, sin presión. Parte de la versión publicada el 17 de diciembre de 2026 (commit `37e593d`, con el selector de país en el formulario). Cambian 3 archivos: `index.html`, `assets/js/landing.js` (solo 2 mensajes de WhatsApp y 3 comentarios) y este `LEEME.md`. No cambiaron `styles.css`, las imágenes ni los enlaces. El diseño, los 4 objetivos, los valores del formulario, el selector de país y los teléfonos son los mismos.

- **76 de los 401 textos de la página.** Los otros 325 ya se leían bien o son tuyos y no se tocan (marca, testimonios, atributos técnicos). De los 76, **32 son solo de forma** (frases de más de 30 palabras partidas, una referencia poco clara, mayúsculas) y **44 cambian el sentido**: 36 por el nombre de la oferta y 8 por otros motivos (tabla de abajo).
- **Nombre de la oferta (pedido tuyo, 19 de diciembre).** Se llama **«valoración gratuita»**, no «clase gratis»: «clase» comprometía demasiado. Todos los botones que la piden dicen **«Quiero mi valoración gratuita»**. Antes había tres nombres: «Quiero entrenar con Arju» (header, «Lo que anhelas» y final de las preguntas), «Quiero empezar con Arju» (sección de la app) y «Quiero mi primera clase gratuita» (hero, formulario y botón fijo). Se mantienen «gratuita» y «sin compromiso de compra»; se quita «primera», porque una valoración es una sola. «Enviar mis respuestas a Arju por WhatsApp» y «Escríbele a Arju por WhatsApp» siguen siendo distintos a propósito.
- **Qué incluye la valoración: no se escribió nada.** Ni duración, ni formato (presencial o videollamada), ni si se entrena o solo se conversa: no está definido (ver «Antes de publicar, confirma»).
- **Los 4 objetivos.** Se parten frases largas y se aclaran referencias (26 textos) sin cambiar qué afirman ni sus cautelas («suele», «puede», «una posible explicación», «como criterio de programación»). No se agregó ningún dato, cifra ni fuente.
- **Pilares de la app.** «Nutrición & Macros», «Rutinas Guiadas», «Control de Progreso» e «IA Coaching & Arju 1:1» pasan a minúscula y con «y»: «Nutrición y macros», «Rutinas guiadas», «Control de progreso» y «Coach IA y Arju 1:1» (como ya dice la maqueta del teléfono).
- **Preguntas frecuentes.** «¿Cómo es mi valoración con Arju?» y su respuesta se leen más fácil. «¿Dónde entreno?» ahora incluye «al aire libre», como el formulario. El dato estructurado (JSON-LD) de esas preguntas se actualizó igual.
- **Selector de país del formulario.** Sus 4 textos («País ▾», «Elige tu país», su `aria-label` y «Tu número») se revisaron: se entienden y no se tocaron.

**Los 44 cambios de sentido (el informe de cambios los trae uno por uno; aquí, agrupados):**

| Dónde | Antes | Ahora | Por qué |
|---|---|---|---|
| **El nombre de la oferta, en 36 textos:** botones, hero, «Los 3 caminos», preguntas frecuentes, formulario, «Qué pasa después», textos para buscadores y para compartir el enlace, y los 3 textos de cada objetivo que la nombran | «primera clase gratuita»; en 4 botones, «Quiero entrenar con Arju» o «Quiero empezar con Arju»; el título del formulario decía «Tu primera experiencia personalizada con Arju» | «valoración gratuita»; en todos los botones, «Quiero mi valoración gratuita»; el título dice «Tu valoración personalizada con Arju» | Pedido tuyo (19 de diciembre): «clase gratis» comprometía demasiado. Se quita «primera» porque una valoración es una sola. |
| Etiqueta (`aria-label`) del formulario (una de las 36) | «Reservar tu primera clase gratuita con Arju» | «Pedir tu valoración gratuita con Arju» | La página no agenda: la valoración se coordina por WhatsApp. |
| Mensajes y enlaces de WhatsApp (4, fuera de los 36) | «…mi primera clase gratuita» | «…mi valoración gratuita» | Lo que te llega a WhatsApp dice lo mismo que la página. |
| Votación de abdomen y de aumento de masa muscular | «…en un reto de…» | «…en un futuro reto de…» | El reto aún no existe; glúteos y bajar de peso ya decían «futuro». |
| «Conoce a Arju» (texto bajo el video) | «…por qué lo eliges…» | «…por qué lo elige…» | Mezclaba personas: no se sabía quién elige el ejercicio. Se asume que es Arju. |
| «Así es entrenar directamente con Arju», tarjeta 1 (título) | «Postura corregida» | «Técnica revisada» | El título prometía un resultado; el texto dice que Arju revisa la técnica y la explica. |
| Misma sección, tarjeta 2 (título) | «Motivación directa» | «Acompañamiento directo» | Tu marca dice «el problema no es la motivación». |
| Misma sección, tarjeta 2 (texto) | «…te empuja cuando no tienes ganas…» | «…te acompaña cuando no tienes ganas…» | «Empuja» suena a presión; tu marca dice «sin presión». |
| Votación (texto de arriba) | «…tu opinión nos ayuda a decidir qué experiencias desarrollar.» | «…queremos saber qué experiencias te gustaría ver.» | Hoy el voto no se guarda en ningún servidor: no se puede decir que ayuda a decidir. |
| Pregunta «¿Dónde entreno?» | «casa o gimnasio» | «en casa, en el gimnasio o al aire libre» | El formulario ya ofrece «Aire libre». |

**Pendientes de confirmar con Arju (no se inventó ningún dato):**

- **Qué incluye la valoración:** cuánto dura, si es presencial o por videollamada y si se entrena o solo se conversa y se mira tu punto de partida. Dos frases se escribieron pensando en una clase y quizá no apliquen: «Conoce cómo es entrenar directamente conmigo» y «te explico qué haces, por qué y cómo ajustarlo a ti» (en las preguntas frecuentes, en el formulario y en las versiones por objetivo).
- «Más del 80 % lista» (el dato interno es 80–85 %) y su etiqueta `aria-label` deben decir lo mismo.
- «Llegan en enero de 2027» es una fecha prometida: si es una meta, sería «se prevé que lleguen en enero de 2027».
- «Quien empieza hoy…» y Miembro Fundadora: ¿«hoy» es un plazo?, ¿qué incluye?, ¿«Lugar en el primer reto» es un cupo limitado?
- «¿Y si pago y no funciona?» no habla de devolución; no se inventó ninguna política.
- «Tus datos están seguros y solo se usan para contactarte»: la página tiene el Pixel de Meta (solo `PageView`). ¿Algo más recibe el nombre o el número?
- El voto: para que «queremos saber» sea cierto hay que conectarlo (`voteEndpoint`) o esconderlo (`voteShow = false`).
- «Por qué lo elige» (Conoce a Arju): se asumió que es Arju quien elige los ejercicios. Y «al aire libre»: ¿Arju también adapta las rutinas a ese lugar?
- «Diferenciar la hinchazón de la grasa» (abdomen): los libros no dan un criterio casero para distinguirlas (guía §2.7, hueco 2).
- Bajar de peso: «lo han mantenido» se aclaró como el peso que bajaron; ¿es lo que querías decir? Las cifras «al menos un 1 % y hasta un 2 %» y «cada 2 a 12 semanas» se dejaron tal cual: la página no cita de qué libro salen.
- Aumento de peso: «esa sensación se pasa» no lleva cautela. No se tocó.
- La descripción de la organización en los datos estructurados habla de inteligencia artificial y «reducir el abandono»; `areaServed` dice solo Colombia.
- Voz mezclada: el consejo final y el formulario hablan como Arju («Escríbeme»); el resto habla de Arju en tercera persona.
- Testimonio de Nancy («En un mes…»): menciona un plazo. No se tocó.
- `og.jpg` (la imagen que aparece al compartir el enlace) dice «Asesoría 1:1 con Arju + App ArjunaFit» y no nombra la valoración. No se tocó.
- `styles.css` tiene 3 comentarios que todavía citan el nombre anterior de la oferta o de un botón (hacia las líneas 377, 391 y 3886). Son solo comentarios: no se ven y ese archivo no se sube.


### Botones por lugar

| Lugar | Texto | Evento |
|---|---|---|
| Header (`#hcta`) | Quiero mi valoración gratuita | `top_cta` |
| Hero | Quiero mi valoración gratuita | `p1_hero_cta` |
| «Lo que anhelas» (`#qcta`) | Quiero mi valoración gratuita | `p1_quiz_cta` |
| «Lo que anhelas» (`#qsend`) | Enviar mis respuestas a Arju por WhatsApp | `p1_quiz_wa` |
| Sección de la app | Quiero mi valoración gratuita | `p2_cta` |
| Final de las preguntas frecuentes | Quiero mi valoración gratuita | `p2_end_cta` |
| Formulario (`#fsub`) | Quiero mi valoración gratuita | `form_submit` |
| Botón fijo (`#dock`) | Quiero mi valoración gratuita | `dock_cta` |

### Cómo llega una persona a la valoración gratuita

1. Llega con un anuncio (con `?m=` abre directo en su objetivo) o por el enlace general (la página le pregunta «Mi objetivo es:»).
2. Lee la página de su objetivo y puede tocar «Lo que anhelas».
3. Toca «Quiero mi valoración gratuita» (todos los botones que la piden se llaman así), que baja al formulario. Ahí pone su nombre y su WhatsApp; objetivo, lugar y horario son opcionales y ya vienen elegidos.
4. Se abre WhatsApp (573209497919) con el mensaje escrito: «Hola Arju 👋 Soy … Quiero mi valoración gratuita. Objetivo: … Lugar: … Horario: … Mi WhatsApp: …» (si marcó frases en «Lo que anhelas», se añade «Lo que anhelo (N de 4): …»).
5. **Arju responde y coordina por WhatsApp.** La página no agenda nada: hasta que Arju confirme no hay nada reservado. Por eso `booking_started` quiere decir «pidió la valoración», no «tiene valoración».

### «Lo que anhelas» (cómo funciona)

- Cuatro frases (`data-o="q1"` a `"q4"`). Las dos primeras hablan de claridad (grupo A) y las dos últimas de cambios y confianza (grupo B) (`data-g`).
- Al tocar una, debajo aparece lo que se aprende (`#ql`, textos `l1` a `l4` de `SEG`). Sin objetivo elegido salen cuatro textos generales (`COPY.quiz.lessons`, en `landing.js`).
- La línea de abajo (`#sm`) cambia según lo marcado: solo claridad (`mA`), solo cambios (`mB`) o ambas (`mAB`). Sin nada marcado vuelve la pista inicial.
- Con algo marcado aparecen «Quiero mi valoración gratuita» (baja al formulario) y «Enviar mis respuestas a Arju por WhatsApp».
- Lo marcado se recuerda solo durante la visita (`sessionStorage`) y viaja en el mensaje de WhatsApp («Marqué N de 4 cosas que anhelo: … Mi objetivo: … Quiero entrenar contigo y conocer mi valoración gratuita»). No se guarda en ningún servidor.

### Preguntas frecuentes y consejo

- **Orden:** primero «¿Cómo es mi valoración con Arju?», luego las del objetivo (`faq` en `SEG`, dentro de `#faq-box`: 5 para glúteos, bajar de peso y aumento de peso; 4 para bienestar abdominal) y después las fijas («¿Y si no tengo tiempo?», «¿Dónde entreno?», «¿Y si falto una semana?», «¿Y si pago y no funciona?»).
- **Datos estructurados:** el FAQ del `<head>` (JSON-LD) repite solo las 5 fijas, que se ven siempre. Las del objetivo se escriben al elegir, así que no están en el HTML que lee un buscador.
- **Consejo («Un consejo para ti», `#tip`):** al final de las preguntas frecuentes, un dato útil por objetivo (`tp`) y una invitación de Arju a la valoración (`tc`). Sin objetivo elegido se ve el consejo general del HTML.

### Votación sobre futuros retos

- **Dónde y cuándo se ve:** al final de la sección de la app, solo con un objetivo elegido y con JavaScript. Sin objetivo (o sin JavaScript) no se ve.
- **Textos:** una pregunta general («¿Y si nuestro próximo reto estuviera inspirado en lo que tú necesitas?»), una pregunta y tres opciones por objetivo (`vq`, `vo1` a `vo3` en `SEG`) y, al votar, «Gracias por tu opinión. Queremos que ArjunaFit crezca escuchando a personas como tú.»
- **Cómo funciona:** un voto por objetivo y visita; la opción elegida queda marcada y las otras se desactivan. No pide ningún dato personal y no bloquea nada.
- **Lo que NO hace todavía:** el voto no se guarda en ningún servidor. Hoy queda solo en esa visita (`sessionStorage`) y en el `dataLayer` (`challenge_vote_completed`), que ninguna herramienta lee. Por eso la página no dice que el voto se registre. Para guardarlo de verdad hay que decidir dónde (ver «Antes de publicar, confirma»).
- **Dos ajustes** en `landing.js`, 01 · CONFIGURACIÓN: `voteEndpoint` (dirección que recibiría `{ objetivo, opcion }` por POST; vacío = no se envía nada) y `voteShow` (`false` esconde la votación entera).

### Las 8 correcciones del brief: dónde quedaron

| # | Corrección | Dónde quedó |
|---|---|---|
| 1 | No toda la hinchazón es ciclo | Abdomen: consejo y primera pregunta. El ciclo es «una posible explicación»; también influyen la sal, el estrés y la fibra |
| 2 | «Sin crunch» es criterio de programación, no un peligro para todas | Abdomen: preguntas 2 y 4 («Como criterio de programación, Arju no incluye…») |
| 3 | Sentir un músculo no mide cuánto crece | Glúteos: «Lo que anhelas» (primera frase) y primera pregunta |
| 4 | Nada de sol para la celulitis | Glúteos: pregunta de la celulitis (no se menciona) |
| 5 | Sin promesas de eliminar celulitis, hinchazón ni grasa localizada | Glúteos (celulitis): «No prometemos que desaparezca». Abdomen: «Quitar grasa de una sola zona es muy difícil, si no imposible» y, sobre tés, fajas y detox, «No prometemos…» |
| 6 | Los ejemplos no son diagnósticos | El ciclo de los 4 objetivos empieza con «Una situación posible:» (no describe a la persona), y el consejo de abdomen dice «una posible explicación» |
| 7 | Sin resultados físicos por fechas | Toda la página: una prueba automática busca «en 30 días», «en 7 días», «resultados en»… y no aparecen |
| 8 | Avisos breves de salud | Abdomen: hinchazón persistente o dolorosa, y cesárea o diástasis → profesional de la salud. Aumento de peso: si se va el período → profesional de la salud |

### Procedencia de los textos por objetivo

Cada texto sale de la guía v4 (`guia-pagina-por-objetivo.md`, en el Project; §1 glúteos, §2 abdomen, §3 bajar de peso, §4 aumento de peso) y, a su vez, de estos libros: Contreras (*The Glute Lab*; *Strong Curves*, muestra), Schoenfeld (*Science and Development of Muscle Hypertrophy*), McDonald (*The Women's Book*, Vol. 1), Sims (*ROAR*), Bowman (*Diastasis Recti*), Norton y Baker (*Fat Loss Forever*) y Pontzer (*Burn*). Capítulos y páginas, como en la guía. **Donde los libros no coinciden, la página no toma partido**, y lo que es criterio de programación de Arju se dice como criterio, no como evidencia para todas. Los mismos comentarios están dentro de `SEG`, junto a cada texto.

**A · Crecer glúteos** (Contreras, Schoenfeld, McDonald, Sims, Bowman)

| Texto | Fuente |
|---|---|
| Ciclo | Guía §1.1, reescrito como situación posible |
| «Sentir mis glúteos trabajar de verdad cuando entreno.» | Guía §1.2. Contreras, *The Glute Lab*: «Not feeling your glutes activate». Corrección 3 |
| «Dejar de preguntarme si lo estoy haciendo bien.» | Contreras, *The Glute Lab*: tabla «Evidence-based training guidelines for hypertrophy» y «Be patient with your progress…» |
| «Ver mis glúteos ganar forma y fuerza, a mi ritmo.» | Contreras, *The Glute Lab*: «Physique training solutions» («a nice booty is a strong booty»). Sin plazos (corrección 7) |
| «Entrenar tranquila, sin pena y acompañada.» | Contreras, *The Glute Lab*: «Embarrassed performing hip thrusts and other exercises» y el apartado sobre divertirse al entrenar |
| Consejo | Guía §1.4 (el espejo y tu ciclo). Contreras, «Why do my glutes look great one day and not the next?»; McDonald, Cap. 2 (tabla del ciclo, p. 19) y Cap. 6 (pp. 58-59); Sims, «Keep a journal» |
| ¿Cómo sé que lo estoy haciendo bien? | Guía §1.3 P1; Contreras, *The Glute Lab*. Sin mención al video de la app (todavía no existe) |
| ¿Y si hago todo bien y no crecen? | Guía §1.3 P2; Contreras («progress happens in waves», «Overcoming plateaus»); Schoenfeld, Cap. 7 (pp. 168-169); McDonald, Cap. 2 y 6 |
| ¿Cómo hago para que se vean más firmes? | Guía §1.3 P3; Contreras («My glutes are saggy and weak…», «What about yoga, spin, and Pilates?»). «Tonificar» solo para desmentirlo |
| ¿Y la celulitis? | Guía §1.3 P4; Contreras («How do I get rid of cellulite on my glutes?»); McDonald, Cap. 2. Correcciones 4 y 5 |
| ¿Y si me crecen las piernas o la cintura? | Guía §1.3 P5; Contreras («How do I grow my glutes without growing my waist?») |

**B · Bajar de peso** (Norton y Baker, McDonald, Sims, Pontzer)

| Texto | Fuente |
|---|---|
| Ciclo | Guía §3.1, reescrito como situación posible. Sin «siempre» ni «casi siempre» |
| «Entender por qué mi peso sube y baja de un día a otro.» | Guía §3.2. Norton y Baker, Cap. 4 («Self-Monitoring», pp. 79-80) y Cap. 6 (pp. 119-120); Sims, *ROAR*, Cap. 5. **Los libros no coinciden** en pesarse a diario (Norton) o bajarse de la báscula un mes (Sims): la página ni lo manda ni lo prohíbe |
| «Tener un plan que pueda sostener, sin empezar de cero cada lunes.» | Norton y Baker, Cap. 4 (pp. 73-75 y 86); McDonald, Cap. 15 (pp. 153-154) |
| «Bajar de peso a mi ritmo, de una forma que se quede.» | Norton y Baker, Prólogo (p. 3), Cap. 4 (pp. 80-81) y Cap. 6 (p. 128). Sin kilos ni plazos (corrección 7) |
| «Entrenar tranquila, sin pena y acompañada.» | Norton y Baker, Cap. 4, «Regular Exercise» (pp. 80-82). Pontzer y Norton coinciden en mantener, no en «quemar» |
| Consejo | Guía §3.4 (la báscula y tu ciclo). Norton y Baker, Cap. 4 y 6; McDonald, Cap. 2 |
| ¿Por qué la báscula sube un día…? | Guía §3.3 P1; Norton y Baker, Cap. 4 (pp. 79-80) y Cap. 6 (pp. 119-120); Sims, Cap. 5. Neutral entre Norton y Sims |
| Me salí un día del plan: ¿lo arruiné? | Guía §3.3 P2; McDonald, Cap. 15 (pp. 153-154); Norton y Baker, Cap. 4 (pp. 86 y 95). Sin la palabra «atracón» |
| ¿Por qué me da más hambre antes del período? | Guía §3.3 P4; McDonald, Cap. 2 (pp. 16-18); Sims, Cap. 2. Sin cifras de calorías ni porcentajes |
| Dejé de bajar: ¿qué hago? | Guía §3.3 P5; Norton y Baker, Cap. 10 («Plateaus», pp. 222-224). Sin «adaptación metabólica» |
| ¿Dietas extremas o mucho cardio? | Guía §3.3 P6; Norton y Baker, Cap. 4 (pp. 80-82) y Cap. 6 (p. 128); McDonald, Cap. 15; Pontzer, Cap. 5 y 7. Se quitaron «30 minutos, 3 días» y «desastre» |

**C · Bienestar abdominal** (Bowman, Sims, McDonald, Norton y Baker, Pontzer, Contreras)

| Texto | Fuente |
|---|---|
| Ciclo | Guía §2.1, reescrito como situación posible |
| «Entender lo que me pasa a lo largo del mes.» | Guía §2.2. Sims, *ROAR*, Cap. 2; McDonald, Cap. 2 (tabla, p. 19) y Cap. 5 (p. 48); Norton y Baker (fibra). Correcciones 1 y 8: el ciclo es una posible explicación, no la única |
| «Dejar de probar cosas al azar y seguir un plan.» | Sims, «Keep a journal»; Contreras, *The Glute Lab*, Cap. 18 |
| «Sentirme cómoda y ligera en mi cuerpo, a mi ritmo.» | McDonald, Cap. 5, «Water/Glycogen/Food Residue» (p. 48) |
| «Entrenar tranquila, sin pena y acompañada.» | Contreras, *The Glute Lab*: el apartado sobre divertirse al entrenar |
| Consejo | Guía §2.4 (hinchazón y ciclo), con la corrección 1 |
| ¿Por qué me hincho, sobre todo antes del período? | Guía §2.3 P1; Sims, Cap. 2; McDonald, Cap. 2, 5 y 6; Norton y Baker (fibra). Correcciones 1 y 8 |
| ¿Los abdominales quitan la barriga? | Guía §2.3 P2; Contreras, *The Glute Lab*, Cap. 18 y 14. Correcciones 2 y 5 (Bowman respalda «sin crunch» solo para la separación abdominal; en esta página es criterio de programación) |
| ¿Sirve un té, una faja o un detox? | Guía §2.3 P3; Pontzer, *Burn* (riñones y «detox water»); Norton y Baker, Cap. 14; Contreras, *Strong Curves* (muestra), Cap. 3. Los libros no tratan las fajas |
| Tuve hijos o cesárea: ¿puedo entrenar el abdomen? | Guía §2.3 P4; Bowman, *Diastasis Recti*, Cap. 4 y 7. No se diagnostica: se deriva a una profesional de la salud |

**D · Aumento de peso y masa muscular** (McDonald, Schoenfeld, Contreras, Sims, Norton y Baker, Pontzer)

| Texto | Fuente |
|---|---|
| Ciclo | Guía §4.1, reescrito como situación posible |
| «Entender por qué como y no subo de peso.» | Guía §4.2. McDonald, Cap. 17 (p. 163), Cap. 26 (pp. 304 y 310) y Cap. 27 (p. 320). No se dice en qué dirección se equivoca la gente al calcular lo que come (los libros no coinciden) ni se acusa a la persona |
| «Saber cuánto comer y cómo entrenar, sin adivinar.» | McDonald, Cap. 17 (p. 164) y Cap. 27 (p. 320); Schoenfeld, Cap. 9; Contreras, «You don't need to bulk up». **McDonald y Schoenfeld no coinciden** en el tamaño del excedente: sin cifras ni estrategia única |
| «Subir de peso con fuerza y forma, a mi ritmo.» | McDonald, Cap. 26 (pp. 309-310). **Contreras** (casi lineal) **y McDonald** (arranques y paradas) **no coinciden**: la página solo dice «toma tiempo», sin plazos |
| «Entrenar tranquila, sin pena y acompañada.» | McDonald, Cap. 4 (p. 38), Cap. 5 (p. 48) y Cap. 14 (p. 146); Contreras y Davis, *Strong Curves* (muestra), Cap. 4; Contreras, *The Glute Lab*, apartado sobre la pena |
| Consejo | Guía §4.4 (la fuerza también cuenta); McDonald, Cap. 26 (pp. 309-310) y Cap. 27 (p. 320) |
| ¿Por qué no subo de peso aunque coma más y entrene? | Guía §4.3 P1; McDonald, Cap. 17 (pp. 163-165), Cap. 26 (p. 304) y Cap. 27 (p. 320); Schoenfeld, Cap. 7 (pp. 168-169); Sims, Cap. 2. La última frase es de seguridad (corrección 8) |
| ¿Y si lo que subo es solo grasa? | Guía §4.3 P2; Norton y Baker, Cap. 6 (p. 113); McDonald, Cap. 17 (p. 164) y Cap. 27 (p. 320); Schoenfeld, Cap. 9 (p. 212); Contreras. Sin «bulk» ni «inflarse» |
| ¿Me voy a ver demasiado musculosa o voluminosa? | Guía §4.3 P3; McDonald, Cap. 4 (p. 38), Cap. 5 (p. 48) y Cap. 14 (p. 146); Contreras y Davis, *Strong Curves*, Cap. 4; Sims, Cap. 1. Dice «la mayoría», no «todas»: McDonald nombra excepciones clínicas (como el SOP) que la página no resuelve |
| ¿Tengo que comer hasta sentirme llena? | Guía §4.3 P4; McDonald, Cap. 17 (p. 164), Cap. 26 (pp. 304 y 310) y Cap. 27 (p. 320). Sin cifras de excedente ni de calorías |
| ¿Cuánto tarda en notarse? | Guía §4.3 P5; McDonald, Cap. 7 (p. 64), Cap. 17 (p. 164) y Cap. 26 (pp. 309-310); Sims, Cap. 5. Sin plazos ni «en línea recta» |

**Si la persona cuenta algo que la página no resuelve** (por ejemplo, perder el control con la comida con frecuencia o dejar de tener el período), la respuesta correcta es derivarla a una profesional de la salud, no ajustar el plan. Es una regla de operación para Arju; la página no lo diagnostica.

### Después de subir (5 minutos)

1. Abre arjunafit.com en una ventana de incógnito y en tu celular: debe verse «Entrena con un plan pensado para ti, directamente con Arju» y el botón «Quiero mi valoración gratuita».
2. Prueba `arjunafit.com/?m=gluteos`, `?m=bajar`, `?m=abdomen` y `?m=subir`: cada uno abre directo en su objetivo.
3. Toca una frase de «Lo que anhelas»: debe aparecer su explicación debajo.
4. Baja a la sección de la app: se ve como siempre, y debajo de ella la votación (solo con un objetivo elegido).
5. Llena el formulario con tu número: WhatsApp debe abrirse con el mensaje «Quiero mi valoración gratuita».
6. Comparte el enlace por WhatsApp o Instagram: la imagen de la vista previa todavía es la de la oferta anterior (ver «Antes de publicar, confirma»).

---

## Cómo se vive la página (para que sepas qué hace cada cosa)

- **Un solo scroll, tres pasos.** Historia (paso 1), oferta con Arju y la app (paso 2) y valoración (paso 3).
- **Fondo de amanecer.** Al bajar, el fondo pasa de noche profunda (arriba) a amanecer dorado (abajo), con colores reales y sin ningún elemento «sol». Cuando el fondo se aclara, el texto cambia solo a tonos oscuros para que siga leyéndose.
- **El video «Conoce a Arju» cierra el paso 1** (bloque 1.4), justo después del cuestionario y antes de la oferta. Dice «Próximamente» y se ve quieto (sin botón de play que engañe) hasta que pegues el ID de YouTube.
- **Ya no existe «Reescribe tus excusas».** Se quitó la sección, su código y su estilo, y también el conteo de excusas en el resumen y en el mensaje de WhatsApp.
- **«Mi objetivo es:» (hero).** Es lo primero que se le pregunta a la persona. Elige Aumentar de peso, Bajar de peso, Crecer glúteos o Desinflamar abdomen y el hero, el ciclo, «Lo que anhelas», la línea de Arju, los beneficios, «Los 3 caminos», las tarjetas, las preguntas frecuentes, un consejo, la votación y el formulario se ajustan a ese objetivo. Todo el detalle está en «Mi objetivo (selector del hero)» y en «V7.0».
- **Ya no está la pantalla «Tu hora con Arju + la App ArjunaFit» (2.1).** Se quitó entera: la etiqueta «Para ti, que quieres…», el título, el texto y su botón. El paso 2 empieza ahora directo con «Entrenar directamente con Arju lo cambia todo» (2.2), que heredó la etapa «Con claridad» del header; desde ahí el botón fijo acompaña. La numeración de los bloques se conserva (no hay 2.1).
- **«Lo que anhelas» (cuestionario).** Cuatro frases para tocar. Al tocar una aparece debajo una explicación corta de lo que se aprende, y la pista de abajo se ajusta a lo marcado. Con algo marcado aparecen «Quiero mi valoración gratuita» y «Enviar mis respuestas a Arju por WhatsApp». Lo marcado viaja en el mensaje de WhatsApp. Detalle en «V7.0».
- **Ya no hay claves escondidas ni «guía del éxito».** Se quitaron los 5 ✦, el contador del header, el aviso y la sección 2.7. Las preguntas frecuentes terminan con el botón «Quiero mi valoración gratuita» (desde el ajuste de redacción de diciembre de 2026; antes decía «Quiero entrenar con Arju» y, antes de la V7.0, «Quiero empezar con Arju»).
- **Etapa de tu camino (header).** Debajo de «Paso X de 3» cambia una frase al avanzar: Con dudas, Te reconoces, Conoces a Arju, Con claridad, Con confianza, Con decisión, Lista para empezar. Cada frase sale de `data-evo` en la sección que corresponde.
- **Ciclo que se rompe.** Un botón vuelve a encender los 30 días que se apagan al bajar.
- **Resumen antes del formulario (`#rc`).** Cierra el recorrido: «Tu valoración, pensada para ti.» Con un objetivo elegido, la frase lo nombra (clave `rc` de `SEG`; por ejemplo «Tu objetivo: crecer tus glúteos.»).
- **Botón fijo «Quiero mi valoración gratuita».** Solo aparece ya dentro de la oferta (paso 2), cuando no hay otro botón dorado a la vista y el formulario aún no se ve. En el celular es una barra abajo, al alcance del pulgar (`#dock`); en pantallas anchas (desde 760 px) y en celulares acostados el botón está dentro del header (`#hcta`, «Quiero mi valoración gratuita»).
- **Formulario.** Es la forma de pedir la valoración gratuita («Tu valoración personalizada con Arju»; botón «Quiero mi valoración gratuita»). Pide solo lo necesario arriba (nombre y WhatsApp); objetivo, lugar y horario son opcionales y vienen con una opción ya elegida. Revisa los datos antes de enviar, explica cada error junto al campo y, al enviar, cambia el botón a «Abriendo WhatsApp…» y abre el chat con el mensaje escrito. En WhatsApp se elige el país del número y se escribe el número nacional. También se puede pegar el número internacional con `+` o `00`. Para países que no aparecen en la lista, elige «Otro país» y escribe el número completo con `+`. El destino sigue siendo el WhatsApp de ArjunaFit.
- **Indicativo en los anuncios.** Agrega `?pais=ES` para España, `?pais=MX` para México o `?pais=CO` para Colombia. Si el enlace ya tiene un objetivo, usa `&` como en `https://www.arjunafit.com/?m=gluteos&pais=ES`. Funciona con los 22 códigos del menú. La persona puede cambiar la selección. Si falta el parámetro o el código se desconoce, el selector muestra «País». El formulario revisa el formato y no comprueba si la cuenta de WhatsApp existe.
- **Cristal (glassmorphism).** Las tarjetas, el marco del video, la barra de avance de la app y las fotos usan el mismo cristal. Los valores están en 01 · TOKENS (`--gl-*`) y las reglas en 20 · CRISTAL. Con «reducir transparencia» activado en el dispositivo, se vuelven sólidas.

---

## Mi objetivo (selector del hero)

El hero empieza preguntando **«Mi objetivo es:»**, con cuatro botones. Al elegir uno, toda la página se ajusta a ese objetivo. Se mantienen el teléfono de la app, el video «Conoce a Arju», las tarjetas de las alumnas, las preguntas frecuentes y el resto. Se quitó la mecánica de las claves (✦).

| Botón | Código | Frase de arriba | Título del hero |
|---|---|---|---|
| Aumentar de peso | D | Para aumentar de peso y masa muscular | Aumentar de peso con fuerza y forma, no solo comiendo más |
| Bajar de peso | B | Para bajar de peso | Una estrategia para bajar de peso que sí puedas sostener |
| Crecer glúteos | A | Para crecer tus glúteos | Crecer tus glúteos, entendiendo qué haces y por qué |
| Desinflamar abdomen | C | Para tu bienestar abdominal | Entender tu abdomen y entrenarlo con criterio |

El código (A a D) es el que llevan los eventos nuevos de la V7.0; la bajada que va debajo del título (`hl`) también cambia por objetivo. El botón «Desinflamar abdomen» conserva su nombre para no romper los anuncios (ver «Antes de publicar, confirma»).

Sin elegir nada (o con JavaScript apagado) se ve la página general: «Entrena con un plan pensado para ti, directamente con Arju».

- **Qué se ajusta.** Hero: frase de arriba, título y bajada. Ciclo (1.2). «Lo que anhelas»: las 4 frases, lo que se aprende al tocar cada una y el mensaje de abajo. Línea de Arju (`ar`, en «Conoce a Arju»). Beneficios (2.2): el 1 y el 3. Votación (al final de la sección de la app). «Los 3 caminos» (2.5): el tercero. Preguntas frecuentes (2.6): las del objetivo y el consejo. Formulario: la bajada y el resumen `#rc`; además el objetivo llega elegido en el formulario y el mensaje de WhatsApp del cuestionario dice «Mi objetivo: …». En `index.html` cada elemento lleva `data-o="nombre"` y los textos están en `SEG`.
- **Tarjetas de alumnas (2.3).** En «Crecer glúteos» pasa primero la de Dayana G. y en «Desinflamar abdomen» la de Nancy R. (`order` en `SEG`). Para aumentar y bajar de peso todavía no hay testimonio propio: se ve el orden de siempre.
- **Antes y después de elegir.** Antes de elegir, lo primero a la vista es la pregunta con sus 4 botones; el botón «Quiero mi valoración gratuita» queda debajo (en varios celulares, apenas pasado el borde de la pantalla; igual o más arriba que en la v6). Al elegir, el hero muestra solo el botón elegido (con ✓) y «Cambiar», y el botón principal vuelve a quedar a la vista.
- **Se recuerda** mientras dure la visita (`sessionStorage`, clave `obj`): al recargar o volver arriba, la página sigue en su objetivo. «Cambiar» reabre los 4 botones.
- **Atajo `?m=` para anuncios.** `arjunafit.com/?m=subir`, `?m=bajar`, `?m=gluteos` y `?m=abdomen` abren la página ya en ese objetivo, sin preguntar. Manda `?m=` sobre lo recordado, y lo recordado sobre la pregunta. Una palabra que no esté en la lista se ignora y no borra lo recordado.
- **Sin parpadeo.** El `<head>` esconde el hero un instante (clase `mw` en `<html>`) hasta que el bloque 1.1b lo ajusta; si algo fallara, se muestra solo a los 1,5 s.
- **Si algo falla.** Sin JavaScript no se ve el selector (no serían más que botones muertos) y queda la página general. Si `landing.js` se cae o tarda, el selector sigue funcionando porque vive en el propio HTML (bloque 1.1b).
- **Eventos del `dataLayer`.** `objetivo_elegido` (tocó un botón), `hero_segmento` (llegó con `?m=`) y `segmento` en los eventos que vienen después; desde la V7.0, además, los eventos nuevos llevan `objetivo_codigo` (A a D). Nada de esto va al Pixel (ver «Analítica»).
- **Dónde se editan los textos.** `index.html`, bloque «1.1b Mi objetivo» (justo debajo del hero), dentro de `SEG`. Ese bloque está en JavaScript antiguo (ES5): no uses `const`, `let`, flechas ni comillas invertidas. El resumen `rc` lo pone `landing.js`, leyendo el mismo `SEG`. Cada objetivo trae 29 textos (`ht`, `h-hero`, `hl`, `cy`, `cyb`, `cyl`, `q1`–`q4`, `l1`–`l4`, `mA`, `mB`, `mAB`, `ar`, `e1`, `e3`, `cm3`, `tp`, `tc`, `fl`, `rc`, `vq`, `vo1`–`vo3`) y su lista de preguntas `faq`; el que falte se queda con el texto general del HTML.
- **Otro objetivo.** Un bloque nuevo en `SEG` (con su `code`), sus palabras en `ALIAS`, un botón `.ob` con `data-g` en el hero, una opción en el formulario cuyo `value` sea igual a su `goal` y su letra en `CODES` (`landing.js`, 02 · Utilidades); sin esa letra sus eventos saldrían sin `objetivo_codigo` y la votación no registraría el voto.
- **Palabras que acepta `?m=`** (con o sin tildes, mayúsculas o minúsculas): subir, aumentar, masa, musculo, subirdepeso, aumentardepeso → subir; bajar, perder, grasa, bajardepeso, perderpeso → bajar; gluteos, gluteo, glute, glutes → gluteos; abdomen, abdominal, abdominales, pancita, panza, barriga, vientre, desinflamar → abdomen.
- **Diagnóstico.** `arjunafit.com/?diag` (o `?m=gluteos&diag`): el panel dice qué objetivo leyó, de dónde (selector, enlace o memoria) y si el selector está activo.
- **Opciones del formulario.** Bajar de peso, Aumentar de peso, Crecer glúteos, Desinflamar abdomen y Salud y energía (antes: Perder grasa, Ganar músculo y Salud y energía).
- **Mensaje de WhatsApp del cuestionario.** Sale en una línea y sin punto doble: «Hola Arju 👋 Marqué N de 4 cosas que anhelo: … | … Mi objetivo: …. Quiero entrenar contigo y conocer mi valoración gratuita.» (`MESSAGES.quiz` en `landing.js`).

---

## Principios de diseño aplicados (Krug · Norman · Laws of UX)

| Principio | Qué se hizo |
|---|---|
| **Krug · no me hagas pensar / se escanea, no se lee** | Se recortó texto en el ciclo, la oferta y la app (≈ 10 % menos palabras visibles en total). Los 3 beneficios de Miembro Fundadora son una lista con ✓, no un párrafo. El video tiene su propio título corto («Conoce a Arju»). |
| **Krug · quitar ruido** | Se eliminó la sección de excusas, la mecánica de las claves (✦, contador, aviso y guía) y el brillo y parpadeo del marco del video. Un solo botón dorado lleno por pantalla: el botón fijo se esconde cuando hay otro a la vista. |
| **Norman · señales claras** | Los botones se ven como botones (altura mínima 56 px, se hunden al tocarlos). El video «Próximamente» no parece tocable. Las preguntas frecuentes tienen «+» que pasa a «×». Las opciones del formulario se ven todas, con ✓ en la elegida. |
| **Norman · respuesta inmediata** | Cada toque cambia algo al instante: el hero que se ajusta al elegir objetivo, chulo en el cuestionario, botón «Abriendo WhatsApp…», errores que desaparecen apenas el campo queda bien. |
| **Norman · prevenir y perdonar errores** | El objetivo, el lugar y el horario vienen elegidos. El teléfono admite espacios, guiones e indicativos internacionales. El mensaje de error explica cómo corregir el campo. El botón se bloquea tras enviar (sin doble envío) y se reactiva si la persona vuelve de WhatsApp. |
| **Hick · menos opciones** | La oferta tiene una sola acción (empezar con Arju). En el formulario, lo obligatorio va primero y las opciones, ya elegidas, van separadas y después. |
| **Hick · una pregunta, cuatro respuestas** | El hero hace una sola pregunta («Mi objetivo es:») con las cuatro respuestas que ya dicen los anuncios. Al elegir, quedan solo el botón elegido y «Cambiar», para que el botón principal siga a la vista. |
| **Fitts · objetivos grandes y a mano** | Botones principales de ancho completo en el celular; zonas táctiles de 44 px o más; botón fijo abajo; con el objetivo elegido, el botón del hero se ve sin hacer scroll en los celulares emulados (de 320 × 568 a 412 × 915), aunque en la V7.0 con poco margen (ver «Antes de publicar, confirma»); antes de elegir, lo primero a la vista son los 4 botones del objetivo. |
| **Posición serial** | El botón fijo acompaña desde que empieza el paso 2; además hay botón al final del bloque «La app» (2.4) y al final de las preguntas frecuentes. El formulario va con lo esencial primero y el botón al final. |
| **Von Restorff** | Solo lo que importa tiene el dorado lleno: el botón principal y la opción elegida. |
| **Doherty · respuesta en menos de 0,4 s** | Todas las respuestas visuales son inmediatas; la redirección a WhatsApp espera 1,4 s a propósito, para que se lea la confirmación. |

---

## Dónde cambiar lo que más vas a tocar

| Qué quieres cambiar | Archivo | Dónde |
|---|---|---|
| Número de WhatsApp | `landing.js` | 01 · CONFIGURACIÓN → `whatsapp` |
| Video de Arju (ID de YouTube) | `landing.js` | 01 · CONFIGURACIÓN → `youtubeId` (vacío = el marco dice «Próximamente») |
| Cada cuánto cambia la pantalla del teléfono | `landing.js` | 01 · CONFIGURACIÓN → `phoneIntervalMs` |
| Colores del amanecer | `landing.js` | 01 · CONFIGURACIÓN → `sunrise` (si los cambias, revisa `lightAt`: es el punto donde el texto pasa a oscuro) |
| Frases que cambian según el cuestionario | `landing.js` | `COPY` |
| Países, indicativos, ejemplos y formatos | `landing.js` | 09 · FORMULARIO → `PHONE_COUNTRIES` y `parsePhone` |
| Mensajes de error del formulario | `landing.js` | 09 · FORMULARIO → `rules` |
| Texto del botón fijo | `index.html` | `<aside class="dock" id="dock">`, al final de `<main>` (el del header está en `<header class="top">`) |
| Textos de la página para cada objetivo (hero, ciclo, «Lo que anhelas», línea de Arju, beneficios, tercer camino, preguntas frecuentes, consejo, formulario, resumen y votación) | `index.html` | 1.1b Mi objetivo → `SEG` |
| Frases generales de «Lo que anhelas» (sin objetivo elegido) | `landing.js` | `COPY` → `quiz` |
| Mensajes que llegan a tu WhatsApp (valoración y «Lo que anhelas») | `landing.js` | `MESSAGES` → `form` y `quiz` |
| Esconder la votación o guardar los votos | `landing.js` | 01 · CONFIGURACIÓN → `voteShow` y `voteEndpoint` |
| Qué tarjeta de alumna sale primero en cada objetivo | `index.html` | 1.1b Mi objetivo → `SEG` → `order` |
| Título y subtítulo del video | `index.html` | 1.4 Conoce a Arju |
| Los 3 beneficios de Miembro Fundadora | `index.html` | 2.4, la lista `class="perks"` |
| Frases de la etapa en el header | `index.html` | atributo `data-evo` de cada sección |
| Título, descripción y texto al compartir el enlace | `index.html` | `<head>` (`<title>`, `description`, `og:*`) |
| Imagen al compartir el enlace | `assets/img/og.jpg` | 1200 x 630 px; basta con reemplazar el archivo |
| Colores, tipografía y cristal | `styles.css` | 01 · TOKENS |
| Velocidad del anillo de alumnas | `landing.js` | 17b · ANILLO 3D → `SPIN` y `DWELL` |
| Acabado (relieve) de los botones | `styles.css` | 26f · BOTONES CON RELIEVE → tokens `--bt-*` y `--ob-*` |
| Cristal (desenfoque, canto de luz, brillos y manchas de fondo) | `styles.css` | 26g · CRISTAL UNIFICADO → tokens `--gx-*`, `--gl-*` y `--bt-a-*` |
| Textos, títulos, preguntas | `index.html` | Cada bloque tiene un comentario con su número (1.1, 2.3, 3.1…) |

---

## Fotos de las alumnas (bloque 2.3)

Cada alumna tiene una foto y una sola frase corta (la primera frase de su testimonio original).
Las fotos se piden a `https://arjunafit.com/assets/img/recomendaciones/1.png` hasta `4.png`, las mismas de la página anterior.

- **Si una foto no carga**, la tarjeta muestra la inicial de la alumna sobre un fondo morado: nunca queda un hueco roto.
- **Para usar fotos de cambios (antes y después):** guarda las imágenes (vertical, 4:5, mejor en `.webp` o `.jpg` y de menos de 150 KB), súbelas junto a la página y cambia el `src` de cada `<img>`.
- Antes de publicar fotos de cambios, confirma que cada alumna dio su permiso.

### Las dos tarjetas de flacidez y celulitis (paso 2b)

Están en `index.html`, bloque 2.3, después de la de Nancy R. Nacen **ocultas** (atributo `hidden`) y no se ven hasta tener las dos cosas: una foto real **y** una frase. Así la página nunca muestra una tarjeta a medias. `landing.js` (sección 17) decide: la foto debe medir más de 8 px de ancho (la de reserva mide 1 px) y el `<blockquote>` debe tener texto.

Para completar cada una:

1. **Foto.** Con el mismo nombre (`flacidez.png` o `celulitis.png`), vertical 4:5 (por ejemplo 800 × 1000 px, de menos de 150 KB), súbela a `assets/img/recomendaciones/` y reemplaza la de reserva. Si prefieres otro formato (`.jpg`, `.webp`), cambia también el `src` de esa tarjeta y avísale a Claude: `build.py` trata como opcionales solo esos dos nombres `.png`.
2. **Datos.** En `index.html`, dentro de la tarjeta: el nombre en `<b>…</b>` (hoy «Alumna de ArjunaFit»), la edad y la ciudad en `<small>…</small>` (hoy vacío) y, si quieres, el tiempo en `<span class="mo">…</span>` (vacío, no se ve).
3. **Frase.** Sus palabras reales, con su permiso, dentro de `<blockquote>…</blockquote>` (hoy vacío). Sin prometer que la celulitis o la flacidez desaparecen y sin plazos.

Cómo se comporta: con solo la foto o solo la frase, la tarjeta no sale. Con `?m=flacidez` o `?m=celulitis` pasa primero la de ese objetivo. En pantallas anchas quedan 4 arriba y 2 abajo (centradas; con una sola, 4 y 1); en celular van en la misma franja que se desliza. Ese es el diseño de respaldo (sin anillo); cuando el anillo está activo (paso 4a), todas las tarjetas completas giran juntas en círculo.

### El anillo 3D de las alumnas (paso 4a)

Es el carrusel de «Ellas ya lo están haciendo»: las tarjetas giran en círculo, en 3D y sin fin. La de enfrente se ve completa, las de los lados se inclinan y las de atrás se desvanecen y vuelven a aparecer. Está en `landing.js`, sección 17b (`initRing`), y en `styles.css`, sección 26e. `index.html` no cambió: son las mismas tarjetas (`.chs > .story`).

- **Cuándo se activa.** Con 3 o más tarjetas visibles, con JavaScript y sin «menos movimiento» (`prefers-reduced-motion`). En cualquier otro caso queda la franja de siempre (celular: se desliza; escritorio: tarjetas una junto a otra). Las tarjetas de flacidez y celulitis se suman solas cuando se completan (paso 2b): el anillo se reacomoda y la de enfrente no cambia.
- **Qué hace solo.** Pasa a la siguiente cada ~4,8 s (1 s de giro y 3,8 s de pausa). No gira si no está a la vista, si la pestaña está oculta, si el cursor está encima, si hay un elemento del anillo con foco de teclado, si se pulsó la pausa del anillo o el «Pausar animaciones» de la página.
- **Cómo se maneja.** Botones anterior y siguiente, un punto por alumna, botón de pausa o reanudar (todos con nombre accesible), teclado (← → con la franja enfocada), tocar una tarjeta de los lados o arrastrar con el dedo o el ratón (el scroll vertical de la página sigue funcionando).
- **Cambiar la velocidad.** En `landing.js`, sección 17b: `SPIN` (duración del giro, en ms) y `DWELL` (pausa entre tarjetas, en ms). El ángulo entre tarjetas y el radio se calculan según el ancho de la pantalla.
- **Quitarlo sin tocar nada más.** Borra la línea `safe('anillo', initRing);` de `boot()` en `landing.js`: vuelve la franja de siempre.
- **Para las pruebas.** El anillo solo expone `window.__afRing` si antes de cargar la página existe `window.__AF_TEST = true`; en la página real no se expone nada.

### Botones con relieve (paso 4b)

Está todo en `styles.css`, sección 26f. Mismo tamaño, color y texto de siempre; solo cambia el acabado: luz arriba, un «canto» sólido abajo (da el relieve) y una sombra suave. Al tocar, el botón se hunde. Con ratón, sube un poco, gana canto y le pasa un brillo una vez (el brillo no sale con «menos movimiento»). Con colores forzados del sistema se apaga todo y queda el borde de la sección 26.

- **Colores.** Salen de los tokens `--bt-*` (botón principal) y `--ob-*` (objetivos y botones de contorno). Por defecto son dorados; en `body.lt` (fondo claro) el botón es ciruela. El header (`.top`), el formulario (`.fcard`) y la barra de abajo (`.dock`) son siempre oscuros y su botón es siempre dorado, igual que ya lo hacían con `--btn`.
- **Si cambias `--btn`** en un lugar nuevo, agrega ese lugar al primer bloque de la sección 26f (`:root, .top, .fcard, .dock`) o el relieve saldrá con los colores del modo claro.
- **El botón de contorno de la bienvenida** (`.js.gt .t .btn`) no lleva relieve a propósito (en el paso 5 pasó a vidrio transparente).

### Cristal unificado (paso 5)

Está todo en `styles.css`, sección 26g (que afina la 20 y la 26f). Una sola receta de vidrio esmerilado para toda la página: cuerpo translúcido con desenfoque, un canto de luz de 1 px (lavanda arriba y a la izquierda, violeta a la derecha, ámbar abajo), un reflejo diagonal arriba, un eco cálido abajo y una sombra suave con resplandor violeta. Los colores son los de la página; no se usan azules ni rosas nuevos.

- **Segunda pasada (vidrio marcado).** El final de la 26g sube la transparencia, el canto (1,5 px), el reflejo en franja y el grosor interior. Los tintes (`--gl-tint`) deben ser colores, no degradados. Sin JavaScript queda un amanecer fijo, pero el formulario y el anillo siguen necesitando JavaScript: los visores de archivos del celular no lo ejecutan.
- **Qué lleva desenfoque real.** Las cards, tarjetas, el video, la leyenda, el formulario y los botones sueltos (objetivos, botón principal, «Revelar»). Lo que va dentro de otra superficie con desenfoque (campos, opciones, tarjetas del teléfono) se emula con degradados y filos: desenfocar algo ya desenfocado no se ve y gasta batería. El anillo 3D de alumnas tampoco lleva desenfoque (26e): se emula, y ahora es siempre vidrio oscuro con letra clara (también en modo claro).
- **Formulario.** Vidrio oscuro casi cerrado (violeta al 84 %) a propósito: con un tinte más abierto, sobre el amanecer dorado se vuelve marrón y los campos se leen peor. Los bordes de los campos no cambiaron (siguen cumpliendo 3:1).
- **Botones.** Siguen hundiéndose al tocar y subiendo con el ratón (paso 4b), pero el canto duro es ahora un canto de vidrio translúcido, con un filo de luz arriba. Dorado en modo oscuro y ciruela en modo claro (tokens `--bt-a-*`).
- **Manchas de fondo.** Dos resplandores suaves y fijos (violeta arriba a la derecha, lavanda abajo a la izquierda) sobre `#gl`, para que el cristal tenga algo que desenfocar. Si no te gustan, borra el bloque «Resplandores de fondo» de la 26g.
- **Ajustar.** Intensidad del canto: `--gx-t`, `--gx-r`, `--gx-b`, `--gx-l`. Desenfoque: `--gl-blur` (cards) y `--gx-bb` (botones). Tinte del cristal: `--gl-tint`. Radio de las cards: `--gx-r1`.
- **Respaldos.** Sin `backdrop-filter`, con «reducir transparencia» del sistema o con colores forzados, el cristal se vuelve casi opaco o se apaga y quedan los bordes de siempre.
- **En celulares.** El desenfoque baja (12 px en cards, 6 px en botones) para cuidar la batería.

---

## Después de editar

- Antes de subir: `python3 build.py` (regenera `dist/`) y luego `python3 build.py --check`: tiene que decir «DIST OK». Si dice «DIST DIFERENTE», no subas todavía (ver «Dist: regenerar y comprobar»).
- Subes al repositorio lo que cambió en la raíz **y `dist/`**, todo a la vez, y Vercel publica solo.
- Después de subir, pídele a Claude que verifique: el repositorio contra la entrega, `--check` sobre el repositorio y que producción en Vercel corre el commit nuevo. Esta carpeta no puede ver nada de eso.

---

## Dist: regenerar y comprobar

**Por qué importa (22 de diciembre de 2026).** arjunafit.com publica la raíz del repositorio (`index.html` + `assets/`), pero todo lo que está en el repositorio queda accesible en su propia ruta. Se comprobó que `www.arjunafit.com/dist/index.html` se abría y mostraba una versión muy antigua de la página (sin «valoración gratuita», sin el selector «Mi objetivo es:», sin el selector de país del formulario). Y `build.py` no podía regenerarla: fallaba con el `index.html` actual («No encontré en index.html: `<link rel="stylesheet"…`»). Es decir, quien abriera `/dist/` veía una página distinta de la publicada. Por eso `dist/` pasa de «obsoleta, no la regeneres» (lo que decía este archivo) a **«siempre igual a la raíz»**.

**Qué es `dist/` ahora.** La misma página en un solo archivo (`dist/index.html` trae el CSS, el JS y el logo adentro) más lo que la página pide aparte: las 4 fotos de alumnas y las imágenes de `assets/img/`, `assets/js/diag.js` y dos copias que ya estaban en su raíz (`og.jpg` y `apple-touch-icon.png`). Al inicio del archivo hay un comentario que dice de qué versión de `index.html`, `styles.css` y `landing.js` salió (se ve con «Ver código fuente»). arjunafit.com no usa `dist/`.

**Cómo se regenera y se comprueba** (solo hace falta Python 3; se corre dentro de la carpeta del repositorio):

- `python3 build.py` regenera `dist/` entera desde `index.html` + `assets/`, la compara byte a byte con lo esperado y muestra la huella (sha256) de cada archivo. Termina con «DIST OK».
- `python3 build.py --check` solo comprueba: no escribe nada. Si algo no coincide termina con error y dice «DIST DIFERENTE», con la lista: `DISTINTO` (el archivo no es el esperado), `FALTA` o `SOBRA`.
- Se detiene con `ERROR` (sin dejar nada a medias) si la página pide un archivo de `assets/` que no existe, si falta el CSS, el JS o el logo, si el CSS o el JS traen `</style` o `</script` (no se podrían meter dentro del HTML), o si `index.html` ya no tiene exactamente un `<link>` al CSS y un `<script>` al JS.
- Excepción (paso 2b): `flacidez.png` y `celulitis.png` son opcionales (`OPCIONALES` en `build.py`). No hace falta que existan para armar `dist/` y no se copian a `dist/` (la página las pide a arjunafit.com), así que subir las fotos reales no desajusta `dist/`.
- Es repetible: dos corridas dan los mismos bytes; no escribe fechas ni depende de la carpeta desde la que se corre.
- Al regenerar, borra de `dist/` lo que no salga del procedimiento: no se acumulan archivos viejos.

**Regla en cada versión.** Después de cambiar `index.html`, `assets/css/styles.css`, `assets/js/landing.js`, `assets/img/logo-arjunafit.webp` o cualquier archivo de `assets/` que la página use: `python3 build.py`, luego `python3 build.py --check` (debe decir «DIST OK»), y se sube `dist/` junto con el cambio. Cada entrega de Claude ya trae `dist/` regenerada y lo dice. Si editas algo directamente en GitHub, `dist/` queda distinta de la raíz hasta que se regenere: avísame.

**La entrega del 22 de diciembre de 2026** (base: commit `72364a5`, el publicado el 21 de diciembre; la página de la raíz no cambió):

<!-- DIST-TABLA-INICIO -->
| Archivo de origen (sin cambios) | sha256 |
|---|---|
| `index.html` | `53844a9403efb25cee7fb8a49062bb7d864b1ef87e6512b7e569c2ce8641e8db` |
| `assets/css/styles.css` | `0f299e0f7624dc13db0e148b22d0aa33992df00b8ea794feb3b607625c466c27` |
| `assets/js/landing.js` | `a6fe4dda89e2883709773d049efafa1a980439f15ef18a6cc541b42251c7299a` |

| Archivo generado | Bytes | sha256 |
|---|---:|---|
| `dist/apple-touch-icon.png` | 36493 | `9851ae3caffc3cefbf20f41a2f888dd74577f36be1b78707ce6772c000e4172e` |
| `dist/assets/img/apple-touch-icon.png` | 36493 | `9851ae3caffc3cefbf20f41a2f888dd74577f36be1b78707ce6772c000e4172e` |
| `dist/assets/img/og.jpg` | 87483 | `d83838251b493a58a2853309a5ebc820bf6b88866a71c4eb04794a02e331f920` |
| `dist/assets/img/recomendaciones/1.png` | 191429 | `2a08796c766ba8d241c2605e97aca04dd9de896c4b630d586f700e4fe61e9806` |
| `dist/assets/img/recomendaciones/2.png` | 183757 | `09bcf64b883f89f96a9999448491b4d59c102d0f4b1ae51c828e864a9ca8532a` |
| `dist/assets/img/recomendaciones/3.png` | 140347 | `c0dff9c45cbd5c5db01f568842351cd78a3704ea72243cbca6f3905de8c95bc0` |
| `dist/assets/img/recomendaciones/4.png` | 130255 | `15b2c3da4b74152a97dab97a43797a9f36627c216e92d1e3b55c974cedfb44fd` |
| `dist/assets/js/diag.js` | 11582 | `90ae9cabe1b28ca0525606e6514903eac79ea24cfff1f24558f993863cbc45fb` |
| `dist/index.html` | 306601 | `02168629eaa998d0222873ee5b1a51db31969317c9464572d77b9404b3874e18` |
| `dist/og.jpg` | 87483 | `d83838251b493a58a2853309a5ebc820bf6b88866a71c4eb04794a02e331f920` |
<!-- DIST-TABLA-FIN -->

**Qué se comprobó (22 de diciembre de 2026).**

- `build.py`: 37 pruebas propias, todas bien. Regenerar desde cero da siempre los mismos bytes (también corrido desde otra carpeta o con otro nombre de carpeta); `--check` no modifica nada; detecta un `dist/index.html` editado a mano, `index.html`, CSS, JS o logo cambiados sin regenerar, una imagen de `assets/` cambiada, una imagen que falta en `dist/`, un archivo que sobra, un `og.jpg` alterado y una `dist/` borrada; y se detiene con `ERROR` en los casos de arriba. Con las etiquetas `<link>` y `<script>` reformateadas en varias líneas (lo que rompió al `build.py` anterior) sigue funcionando.
- Raíz contra `dist/` (servidas por separado y abiertas con el mismo Chromium): 96 comprobaciones, todas bien. Vistas completas en 360, 390, 412, 768, 1280 y 1440 px de ancho (general, y los 4 objetivos en 390, 768 y 1280; sin JavaScript en 390 y 1280): 20 vistas, 9.987 elementos en total, cada uno con su posición, su tamaño y 28 estilos, más el HTML del cuerpo y los datos del `<head>`; sin errores ni avisos en la consola. El mismo guion en celular (390) y PC (1280), 22 pasos cada uno: elegir cada objetivo y «Cambiar», tocar «Lo que anhelas», botón del hero y barra o botón del header, formulario vacío, número sin país, envío válido (el enlace de WhatsApp lleva el número del negocio, el nombre y lo marcado), voto y «Pausar / Reanudar animaciones». También `?pais=pe`, `?pais=mx`, `?diag`, un `?m=` que no existe, `?m=gluteos` con UTM, movimiento normal y los archivos que cada una pide a la red (`dist/` no pide nada que no tenga y todo responde 200).
- Control negativo: se rompió `dist/` a propósito (un texto, un color, el número de WhatsApp, una foto) y la prueba falló en cada caso, es decir, sí detecta diferencias.

**Qué NO cubre.**

- Lo que realmente hay en GitHub y en Vercel: la comprobación mira esta carpeta, no el repositorio ni lo publicado. Después de subir, pídele a Claude que verifique: compara el repositorio con la entrega, corre `--check` sobre el repositorio y confirma en Vercel que producción corre el commit nuevo.
- Celulares reales (Android, iPhone, navegador de Instagram): las pruebas fueron con Chromium en tamaños de celular, tablet y PC.
- Una diferencia conocida, probada forzando un error: si el JS falla al arrancar, en la raíz el encabezado quita la marca `js` al instante y la página queda en su versión sin JavaScript; en `dist/` eso pasa a los 4 segundos, porque el error ya no lleva el nombre `landing.js`. Como arjunafit.com no usa `dist/`, hoy no afecta a nadie.

**Decisión pendiente (tuya).** Mantener dos copias obliga a regenerar `dist/` en cada versión. Lo más seguro para que nunca se publique algo distinto es **borrar `dist/` y `build.py` del repositorio** (desde GitHub). Si prefieres conservarlas, este procedimiento las mantiene al día. Dime cuál y dejo escrito aquí lo que corresponda.

---

## Si en Android no se ven los efectos

1. Abre `arjunafit.com/?diag` en ese celular. A los 2 segundos aparece el panel «Diagnóstico ArjunaFit»; la primera línea dice si `landing.js` no corrió (navegador viejo o bloqueado), si algún módulo falló, si el celular pide menos movimiento y si las animaciones están en pausa.
2. Saca una captura del panel o toca «Copiar» y pega el texto.
3. Causas más comunes: **a)** Ajustes › Accesibilidad › «Quitar animaciones» (en Samsung: Accesibilidad › Mejoras de visibilidad; en algunos modelos también lo activa el ahorro de energía) = «movimiento reducido». Con eso, la página quita el movimiento grande pero **mantiene el teléfono de la app y las partículas suaves** (ver regla 3 y `motionWhenReduced`); **b)** navegador o WebView anterior a 2020 que no entiende JavaScript moderno (`landing.js` usa sintaxis de 2017, ES2017; se revisa con `npx acorn --ecma2017 --silent assets/js/landing.js`); **c)** red lenta: las fuentes de Google ya no bloquean la carga.
4. La inclinación de las tarjetas solo existe con mouse (`hover: hover`): en un celular nunca se ve, es normal.
5. Bajo el teléfono de la app hay un botón «Pausar animaciones» (para todos): detiene el teléfono que cambia solo, las partículas y los brillos y flechas que se repiten, y se recuerda mientras dure la visita. Registra los eventos `motion_pause` y `motion_resume` en el `dataLayer`.
6. `diag.js` solo se descarga con `?diag`: los visitantes normales no lo cargan.

---

## Reglas para no romper nada

1. **El orden del CSS importa.** Dos reglas con el mismo peso se resuelven por orden de aparición. Cambia valores, pero no muevas bloques de lugar sin probar. La sección 20 (cristal) va después de las secciones 09 a 19 a propósito.
2. **Los `id` y las clases del HTML los usa `landing.js`.** Si cambias uno (`#f`, `#fn`, `#fw`, `#fsub`, `#ok`, `#sm`, `#gd`, `#dock`, `#hcta`, `#evo`, `#rc`, `.chs`, `.sit`, `.rv`, `.rvd`, `.part`…; y, para el selector, `.ob`, `#oc`, `#ol`, `#h-hero`, `data-g` y `data-o`), cámbialo también en el JS.
3. **El bloque `@media (prefers-reduced-motion)` va al final del CSS.** Quita el movimiento grande (desplazamientos al aparecer, flotado del teléfono, tarjetas que se inclinan) para quien lo pide, pero deja los fundidos, el amanecer y los 30 días que se atenúan: la página sigue viva. Por decisión de diseño, el teléfono de la app (cambia de pantalla solo) y las partículas suaves **siguen** aunque el celular pida menos movimiento, porque en Android «Quitar animaciones» lo activa mucha gente solo para que el celular vaya más rápido y se quedaba sin ver la app en acción. Siempre hay un botón «Pausar animaciones» bajo el teléfono (secciones 26c del CSS y 13b del JS). Para respetar ese ajuste al 100 %, en `landing.js` (sección 01) pon `motionWhenReduced: []`. Sin JavaScript, la página se lee completa (en su versión general, sin el selector de objetivo) y el botón fijo no aparece.
4. **Cada módulo del JS corre aislado.** Si uno falla, los demás siguen funcionando y el error aparece como aviso en la consola.
5. **Los colores del texto están calculados contra el amanecer.** Si cambias `sunrise` o los colores de texto, vuelve a comprobar el contraste al bajar toda la página (ver el informe al final).
6. **`dist/` siempre igual a la raíz.** Si cambias `index.html`, `styles.css`, `landing.js`, el logo o cualquier archivo de `assets/` que la página use, regenera `dist/` (`python3 build.py`) y súbela junto con el cambio; `python3 build.py --check` dice si coinciden (ver «Dist: regenerar y comprobar»).

---

## Analítica

La página registra sus eventos en `window.dataLayer`. El `<head>` trae el Pixel de Meta, que **solo envía `PageView`**: ninguno de los eventos de abajo sale hacia Meta ni hacia Google (no hay más llamadas a `fbq` y tampoco hay Google Tag Manager ni Analytics instalados). Hoy los eventos quedan anotados en la página y **ninguna herramienta los lee**; para verlos hay que conectar una (ver «Antes de publicar, confirma»).

**Eventos de siempre** (siguen igual):

- Pasos: `p1_view`, `p2_view`, `p3_view`
- Botones: `top_cta` (header), `p1_hero_cta`, `p1_quiz_cta`, `p1_quiz_wa`, `p2_cta`, `p2_end_cta`, `dock_cta`, `p3_duda`
- Participación: `objetivo_elegido` (tocó un botón de «Mi objetivo es:»), `hero_segmento` (llegó con `?m=`), `situacion_tap` (tocó una frase de «Lo que anhelas»), `ciclo_reencendido`, `video_play`
- Formulario: `form_start` (primer campo tocado), `form_error` (intento con datos por corregir), `form_submit`, `whatsapp_open`

Con `form_start`, `form_error` y `form_submit` puedes medir cuántas personas empiezan el formulario, cuántas se atascan y cuántas terminan. Los eventos que vienen después de elegir objetivo llevan `segmento` (`subir`, `bajar`, `gluteos` o `abdomen`); `p1_view` sale antes de que la persona elija, por eso no lo lleva.

**Eventos nuevos de la V7.0** (llevan `objetivo_codigo`: A glúteos, B bajar de peso, C bienestar abdominal, D aumento de peso y masa muscular):

| Evento | Cuándo sale | Datos extra |
|---|---|---|
| `experience_start` | La primera vez que hay objetivo en la visita: elegido en el hero o llegando con `?m=` (no cuando solo se recuerda al recargar). Una vez por objetivo y visita | `via`: `selector` o `enlace` |
| `interaction_completed` | Cuando la persona hace algo con la experiencia. Una vez por tipo y objetivo en la visita | `tipo`: `objetivo` (lo eligió en el hero), `anhelos` (tocó una frase de «Lo que anhelas») o `voto` (votó) |
| `experience_completed` | Definición provisional de la V7.0: tiene objetivo elegido y tocó al menos una frase de «Lo que anhelas». Una vez por objetivo y visita | — |
| `challenge_vote_completed` | Votó en la votación de futuros retos | `opcion`: 1, 2 o 3 (el lugar de la opción, no su texto) |
| `booking_started` | Envió el formulario con datos válidos (pidió la valoración). **No es una reserva**: falta que Arju confirme por WhatsApp | — |
| `whatsapp_clicked` | Tocó un enlace a WhatsApp de la página | `origen`: el botón (por ejemplo `p1_quiz_wa`) |

**Todavía no se emiten** `reward_unlocked` y `booking_completed`: son de las etapas V7.1 y V7.3. Un clic a WhatsApp no es una reserva ni una venta.

**Privacidad:** los eventos nuevos solo llevan palabras de control y números (`objetivo_codigo`, `via`, `tipo`, `opcion`, `origen`). Nunca el nombre, el WhatsApp, lo escrito en el formulario, las frases marcadas en «Lo que anhelas» ni el texto de la opción votada. Las pruebas de la V7.0 lo comprueban.

**Al conectar una herramienta** (GA4, Meta u otra), conviene enviarle `objetivo_codigo` y no `segmento`: los códigos A a D no dicen nada por sí solos, mientras que `segmento` lleva el nombre del objetivo.

---

## Antes de publicar, confirma

**Decisiones tuyas (la página funciona sin ellas, pero conviene tomarlas):**

- **Dónde guardar la votación.** Hoy el voto no se guarda en ningún servidor (ver «Votación sobre futuros retos»). Hay dos caminos: una función de Vercel (`/api/vote`) con algún almacenamiento, o una tabla en Supabase que solo acepte inserciones. Los dos necesitan tu aprobación, y si guardas algo conviene revisar la página de privacidad. Cuando exista la dirección, se pega en `voteEndpoint`; la página enviará `{ objetivo, opcion }` y nada más. Mientras tanto, la página no dice que el voto se registre.
- **Conectar la analítica.** Hoy ningún evento llega a una herramienta. Si quieres medir «pidió la valoración» (`booking_started`) o la votación, hay que conectar GA4, Meta u otra, y decidir qué se envía. Si prefieres no medir, tampoco se rompe nada.
- **La valoración gratuita: defínela y dime qué escribir.** La página no dice nada de su duración, formato (presencial o videollamada), qué incluye (si se entrena o solo se conversa), disponibilidad ni condiciones, porque no están definidos; solo dice que el día, la hora y cómo se hará se coordinan por WhatsApp. Dos frases se escribieron pensando en una clase y conviene revisarlas cuando lo definas: «Conoce cómo es entrenar directamente conmigo» y «te explico qué haces, por qué y cómo ajustarlo a ti». Si quieres decirlo en la página, escríbelo tú y yo lo coloco.
- **El nombre del botón «Desinflamar abdomen».** Se dejó igual para que los anuncios sigan funcionando, pero el objetivo C se explica como «bienestar abdominal». La etiqueta aparece en el botón del hero, en la opción del formulario y en el mensaje de WhatsApp («Objetivo: desinflamar abdomen»). Si prefieres «Bienestar abdominal», son pocas líneas (el botón del hero, la opción del formulario y el `goal` de `SEG`; estos dos últimos tienen que ser iguales entre sí). Pídemelo y lo hago junto con sus pruebas.
- **Imagen al compartir el enlace.** `assets/img/og.jpg` todavía dice «Asesoría 1:1 con Arju + App ArjunaFit». Si quieres que hable de la valoración gratuita, hace falta una imagen nueva de 1200 × 630 px; se reemplaza el archivo. WhatsApp e Instagram pueden tardar en refrescar lo que ya tenían guardado.

**Testimonios (no los toqué más que la ortografía):**

- **Permisos y fotos:** confirma que cada alumna dio su permiso para mostrar su nombre, edad, ciudad, frase y foto. Yo no tengo forma de verificarlo.
- **La primera tarjeta** es la de «Entrenador», de 28 años, de Medellín (entiendo que es Arju), pero el encabezado dice «Alumnas reales, con sus propias palabras» y la nota final «Testimonios reales de alumnas de ArjunaFit». Decide si cambias el encabezado o esa tarjeta.
- **Nancy R.** dice «En un mes me ayudó a desinflamar mi abdomen». Es su palabra y se dejó tal cual, pero choca con la regla de no prometer resultados por fechas. La página ya aclara «Los resultados varían según cada persona».
- **Aumento y bajar de peso:** no hay testimonio propio; esas visitas ven las tarjetas en el orden de siempre. Cuando tengas uno de cada uno se agrega la tarjeta y su `order` en `SEG`.

**Revisiones antes de publicar:**

- **Anuncios:** no hace falta cambiar los que ya corren: sin `?m=` la página pregunta el objetivo. Si les agregas `?m=` (así se salta la pregunta), cambiar el enlace de un anuncio activo puede mandarlo otra vez a revisión de Meta; si prefieres, duplica el anuncio con el enlace nuevo.
- **Prueba en celular real:** abre arjunafit.com en tu celular (y, si puedes, desde un enlace dentro de Instagram): elige cada objetivo, toca «Lo que anhelas», vota, mira que «Quiero mi valoración gratuita» siga a la vista y llena el formulario con tu número. Yo solo pude probar con Chromium emulando celulares, no con un Android, un iPhone ni el navegador de Instagram reales.
- **Botón del hero en celulares pequeños.** Con un objetivo elegido (por ejemplo, al llegar desde un anuncio con `?m=`), el botón «Quiero mi valoración gratuita» queda a la vista en los 5 celulares emulados (de 320 × 568 a 412 × 915) y con los 4 objetivos, pero en los más bajos con poco margen: el caso más justo es 375 × 667 con glúteos (a 7 px del borde de abajo) y en 360 × 740 queda a 13 a 20 px, según el objetivo (en la versión publicada el 17 de diciembre quedaba a 1 a 8 px: el botón medía 68 px, dos líneas, y ahora mide 56 px, una línea). En un celular real, con la barra del navegador, puede quedar apenas debajo del borde. Si quieres ganar más margen sin tocar el diseño, se acorta un poco el espaciado del hero en pantallas angostas; pídemelo.
- **Video:** pega el ID de YouTube en `youtubeId`. Mientras esté vacío, el marco dice «Próximamente».
- **Sección de la app:** no se tocó. Revisa por tu cuenta que «Más del 80 % lista» y «Técnica en video» siguen siendo ciertos, como antes.
- **Precio y garantía:** la página no los menciona a propósito (no hay cifras inventadas). Se hablan por WhatsApp.
- **Páginas legales:** la página enlaza `https://arjunafit.com/privacidad.html` y `https://arjunafit.com/terminos.html` (pie de página y «política de privacidad» del formulario). **No están en este repositorio ni en su historial** (revisado el 22 de diciembre de 2026): si el sitio no las sirve desde otro lugar, esos enlaces dan error 404. No pude abrir esas direcciones desde aquí: ábrelas tú y dime.
- **Logo en los datos estructurados.** El bloque JSON-LD de `index.html` dice `"logo": "https://arjunafit.com/apple-touch-icon.png"`, pero en el repositorio ese archivo está en `assets/img/apple-touch-icon.png` y no hay copia en la raíz: esa dirección debería dar 404 (no se comprobó en vivo). Se corrige en la próxima versión de `index.html`; ahora no se tocó para no cambiar la página publicada.
- **Fotos de las alumnas:** revisa en el sitio real que las 4 fotos carguen.
- **Tipografías:** Fraunces e Inter Tight vienen de Google Fonts; revísalas en un celular real.
- **Si alguien te cuenta algo que la página no resuelve** (perder el control con la comida con frecuencia, dejar de tener el período, dolor persistente), deriva a una profesional de la salud en vez de ajustar el plan.

---

## Accesibilidad (lo que la página cumple)

- Contraste de texto de 4,5:1 o más a lo largo de todo el amanecer (con la excepción puntual que se explica en «Límites conocidos»).
- Foco visible con teclado en todo lo que se puede tocar, enlace «Saltar al contenido», orden de Tab lógico y zonas táctiles de 44 px o más.
- Texto agrandado hasta 200 % sin que el diseño se rompa ni aparezca scroll horizontal.
- Se adapta a «reducir movimiento», «reducir transparencia», contraste alto y colores forzados de Windows.
- Sin JavaScript todo el contenido se lee. Si `landing.js` falla o no se puede descargar, el `<head>` lo detecta al instante (si solo va lento, a los 4 segundos), muestra la página completa, esconde el formulario y deja un botón de WhatsApp. Si el script llega tarde, la página se «despierta» sola.
- Formulario con etiquetas, teclado numérico para el teléfono, autocompletado de nombre y teléfono, errores junto a cada campo (con aviso a lectores de pantalla) y el foco va al primer campo por corregir.
- Selector «Mi objetivo es:»: grupo con nombre, botones con `aria-pressed` y de 44 px o más, que se manejan con Tab, Enter y Espacio; al elegir, el foco pasa al título y un aviso `aria-live` anuncia el cambio. Sin JavaScript no se muestra (queda la página general).
- «Lo que anhelas» (V7.0): las frases son botones con `aria-pressed`, se marcan con Enter y Espacio, y lo que se aprende aparece en un recuadro con `aria-live="polite"`.
- Votación (V7.0): grupo con nombre, opciones con `aria-pressed` y de 44 px o más; al votar, el foco pasa al agradecimiento (`role="status"`). Sin JavaScript no se ve.
- Los textos nuevos de la V7.0 miden entre 7,7:1 y 19:1 de contraste (medido sobre los píxeles reales, con el fondo ya estable). Con «reducir movimiento» no hay animación en el recuadro de lo aprendido, en el agradecimiento ni en las opciones de la votación.

---

## Qué se comprobó en el ajuste de redacción (diciembre de 2026)

Se repitieron las pruebas de la V7.0 sobre los archivos nuevos (`index.html` y `landing.js` cambiados; `styles.css` igual), a partir de la versión publicada el 17 de diciembre (commit `37e593d`). Se sirvieron desde una copia local y se usó Chromium emulando celulares, tabletas y PC. Solo se adaptaron las pruebas que citaban un nombre anterior (los botones y la oferta, los títulos de los pilares de la app), la que compara `#oferta` con la base (el archivo publicado ahora tiene otro formato de espacios) y las del formulario (ahora hay que elegir el país antes de escribir el número). Cada adaptación está declarada en la tabla de abajo.

| Área | Cómo se comprobó | Resultado |
|---|---|---|
| Código y contenido | Las 148 de la V7.0 (adaptadas donde citaban el nombre anterior de un botón o de un pilar de la app, y para el formato del archivo publicado: cada cambio declarado debe aparecer una sola vez y el nombre anterior ya no debe aparecer) y las nuevas de este ajuste: la página ya no dice «primera clase», «clase gratuita» ni «clase gratis»; sí dice «valoración gratuita»; los mensajes de WhatsApp dicen lo mismo que la página; y lo que dice este LEEME | 167 de 167 |
| Sintaxis | Los 3 scripts en línea de `index.html`, en JavaScript antiguo (ES5), y `landing.js` en ES2017 | Sin errores (3 scripts en línea en ES5; `landing.js` en ES2017) |
| Funcionamiento en navegador | Las 378 de la V7.0, adaptadas al nombre nuevo de los botones y del mensaje de WhatsApp, y al selector de país (las pruebas del formulario eligen Colombia antes de escribir el número) | 378 de 378 |
| Diseño | Las 448 de la V7.0, sin ninguna adaptación, en los mismos 10 tamaños de pantalla | 448 de 448 |
| Botón del hero | Posición con cada objetivo elegido, en 5 tamaños de celular | A la vista en los 20 casos |
| Revisión visual | 26 capturas con Chromium: celular de 390, 360 y 320 px de ancho (el hero, el botón de «Lo que anhelas», el botón de la app, la pregunta «¿Cómo es mi valoración con Arju?», el final de las preguntas frecuentes, el formulario arriba y el botón del formulario), la barra fija del celular y el encabezado en celular acostado, tableta y PC. Con código se midió cada botón de la oferta (ancho, alto, recortes y desborde horizontal) y a ojo se miraron 14 de las 26 | Sin desborde horizontal ni recortes en ninguna. El botón cabe en una línea desde 390 px; en 360 px solo el del formulario pasa a dos líneas y en 320 px lo hacen todos (de 56 a 68 px de alto: la zona táctil no se pierde). En el encabezado, el botón y el indicador «Paso X de 3» ya se tocaban en la versión publicada y siguen igual |
| Revisión de la redacción | Autorrevisión: leí los 76 textos cambiados con el informe de cambios, repasé la lista de control de redacción y corrí una comprobación automática sobre esos textos (que en los cambios de forma no cambien cifras ni cautelas, que no entre ninguna palabra de presión o de promesa nueva y que ninguna frase pase de 30 palabras). La prueba de código, además, busca en los archivos finales el nombre anterior de la oferta, también en los enlaces de WhatsApp | La comprobación automática marcó 3 alertas y las 3 resultaron falsas al leerlas; no encontré cambios de sentido sin declarar. Es una autorrevisión, no una revisión independiente (ver abajo) |

**Lo que NO se hizo:** una revisión independiente de otra persona o de otro agente. Se intentó pedirla a otro agente dos veces y no se pudo completar (el servicio respondió que se había alcanzado el límite de uso); esta revisión la hice yo con la lista de control. Tampoco se probó en un Android, un iPhone ni el navegador interno de Instagram reales, ni con un lector de pantalla real, Lighthouse o axe-core (igual que en la V7.0). Y no se comprobó qué incluye la valoración (duración, formato, si se entrena): la página no lo dice y no lo inventé.

## Qué se comprobó en la V7.0 (noviembre de 2026)

Todo sobre los archivos finales (`index.html`, `styles.css` y `landing.js`), servidos desde una copia local y con Chromium emulando celulares, tabletas y PC. Las pruebas son nuevas, escritas para la V7.0.

| Área | Cómo se comprobó | Resultado |
|---|---|---|
| Código y contenido | Sintaxis (el script en línea, en JavaScript antiguo ES5; `landing.js`, en ES2017). Cada objetivo trae sus 29 textos y sus preguntas, y cada `data-o` tiene texto. El FAQ de los datos estructurados es igual a las preguntas fijas que se ven. `#oferta` es idéntica a la de la v6 salvo la votación. No aparecen cupos, listas de espera, descuentos, urgencia, promesas, plazos de resultados ni lenguaje de vergüenza. Los botones dicen lo acordado, no hay ids repetidos, el CSS tiene las llaves balanceadas y este LEEME dice lo que debe | 148 de 148 |
| Funcionamiento en navegador | Sin objetivo y con cada uno de los 4: textos, preguntas, consejo y votación. Llegar con `?m=` y recargar. «Lo que anhelas»: textos, mensajes y botones de WhatsApp. Los 6 eventos nuevos (una sola vez y sin datos personales). La votación (un voto por objetivo, foco, aviso para lectores de pantalla). El formulario y el mensaje de WhatsApp. Movimiento reducido, sin JavaScript, teclado y accesibilidad básica | 378 de 378 |
| Diseño | 10 tamaños de pantalla (de 320 × 568 a 1440 × 900, y celular acostado), sin objetivo y con cada uno: sin desborde horizontal, sin botones ni opciones recortados, zonas táctiles de 44 px o más, votación en 3 columnas desde 760 px y apilada debajo, contraste del texto nuevo (de 7,7:1 a 19:1), botón del hero, sin objetivo elegido, igual o más arriba que en la v6 (con objetivo elegido queda a la vista pero con menos margen: se midió aparte, ver «Antes de publicar, confirma»), sin errores de consola, ningún archivo propio responde 404 (las fotos de las alumnas quedan fuera: ver abajo) | 448 de 448 |
| Revisión visual | Capturas de los 4 objetivos en 5 vistas, en celular (390 × 844) y en escritorio (1280 × 800) | Revisadas a ojo: el hero, «Lo que anhelas», la votación y el consejo se ven bien y se conservan el amanecer y el reloj |
| Meta | Búsqueda en el código: las únicas llamadas a `fbq` son `init` y `PageView` | Sin eventos nuevos hacia Meta |

**Lo que NO se probó:** en un Android, un iPhone ni el navegador interno de Instagram reales (solo Chromium emulándolos); con un lector de pantalla real; con Lighthouse ni axe-core; ni con la revisión de otra persona. Las fotos de las alumnas se piden a arjunafit.com con la dirección completa, y mis pruebas bloquean a propósito todo lo que sale a otros sitios: por eso ahí se vio la inicial de cada alumna y no la foto (los 4 archivos sí están en `assets/img/recomendaciones/`). Tampoco se comprobó que correspondan a quien dice cada tarjeta ni que haya permiso para mostrarlas. El envío real del voto a un servidor no se probó con uno de verdad (no existe): solo que, con una dirección de prueba, la página envía `{ objetivo, opcion }` y nada más, y que si ese envío falla la persona igual ve su agradecimiento.

**Una aclaración:** las pruebas de la v6 (275 y 346 comprobaciones, más abajo) se perdieron cuando mi entorno se reinició, así que no se pudieron repetir tal cual. Las de la V7.0 son otras, escritas desde cero, y no se comparan con esas cifras. Las pruebas de la V7.0 se te entregan aparte, en un paquete; no se suben al sitio.

---

## Qué se comprobó en la v6 (noviembre de 2026)

Todo sobre los archivos finales de la v6, con Chromium emulando celulares, tabletas y PC (cifras de aquella versión: las pruebas con las que se obtuvieron no se conservaron, así que no se pueden repetir tal cual):

| Área | Cómo se comprobó | Resultado |
|---|---|---|
| Sintaxis | Los bloques en línea de `index.html` en JavaScript antiguo (ES5); `landing.js` y `diag.js` en ES2017 (acorn); ESLint sobre los dos `.js` | Sin errores ni avisos |
| Funcionamiento | 275 comprobaciones: lo que entiende `?m=`; elegir cada objetivo (textos, orden de las tarjetas, formulario y mensajes de WhatsApp); que se recuerde la elección; que no quede nada de las claves ni de la pantalla quitada (2.1), y que la etapa «Con claridad» del header y el botón fijo sigan bien; `landing.js` lento, caído o sin JavaScript; teclado; «menos movimiento»; panel `?diag` | 275 bien, 0 fallas |
| Diseño | 346 comprobaciones en 14 tamaños (de 320 × 568 a 1440 × 900, y celulares acostados), sin objetivo y con cada uno: sin desborde horizontal, botones de 44 px o más, los 4 botones a la vista sin hacer scroll, «Cambiar» en la misma línea y el botón principal a la vista con el objetivo elegido | 346 bien, 0 fallas |
| Meta | Búsqueda en el código: las únicas llamadas a `fbq` son `init` y `PageView` | Sin eventos nuevos hacia Meta |

**Lo que no se repitió en la v5 ni en la v6:** axe-core, el barrido de contraste, Lighthouse ni el recorrido completo con Tab de toda la página; tampoco hubo una revisión independiente de otra persona. **Y no se probó en un Android, un iPhone ni el navegador interno de Instagram reales**, solo en Chromium emulándolos.

---

## Informe de la auditoría final (octubre de 2026)

> Es anterior al selector de objetivo: habla de las claves, de la guía y de la pantalla 2.1, que la v5 y la v6 ya no tienen. Tampoco conoce la V7.0: en esa fecha el botón único era «Quiero empezar con Arju».

Qué se revisó, cómo y con qué resultado (todo sobre el archivo final `dist/index.html`; en octubre de 2026 ese era el archivo final: desde el 28 de octubre se publica la raíz, y `dist/` se regenera con `build.py`):

| Área | Cómo se comprobó | Resultado |
|---|---|---|
| Código | html-validate, ESLint y Stylelint | 0 errores. Stylelint marca 3 avisos por `env(..., 0px)`: son falsos positivos (ese `0px` es obligatorio). |
| Accesibilidad automática | axe-core en 320 × 568, 390 × 844, 667 × 375 (celular acostado), 768 × 1024, 1280 × 720, 1440 × 900 y 1920 × 1080, con el cuestionario marcado, una clave y la FAQ abierta, el formulario con errores y la confirmación; además colores forzados y movimiento reducido | 0 violaciones |
| Comportamiento | 91 pruebas automáticas: formulario y validación del teléfono, apertura de WhatsApp con el mensaje correcto (y una sola vez con tres toques rápidos), cuestionario, claves, botón fijo, fotos que fallan, sin JS, movimiento reducido, SEO y estructura | 91 bien, 0 fallas |
| Teclado | Recorrido completo con Tab en celular y escritorio | Orden lógico, foco siempre visible, sin trampas |
| Contraste | Barrido de 88 posiciones de scroll en 5 tamaños (1.300 a 2.400 textos medidos en cada posición, sobre píxeles reales) | 0 fallas en 390 y 768 px; el resto, solo el punto del cambio oscuro → claro (ver abajo) |
| Texto grande | 100 %, 150 % y 200 % en 320, 390, 768 y 1440 px | Sin desbordes (salvo el caso de abajo) |
| Desbordes | Todos los anchos de 320 a 2560 px | Ninguno |
| Visual | 28 estados (cuestionario, claves, pantallas del teléfono, FAQ, formulario vacío / con errores / lleno / confirmación) en celular, tableta y PC | En orden |
| Marca y copy | Sin frases de culpa, vergüenza, urgencia falsa ni garantías no confirmadas; sin emojis en títulos; CTA único «Quiero empezar con Arju»; solo el WhatsApp del negocio; sin rastreadores | En orden |
| Modo de alto contraste de Windows | Revisión de cada indicador | Corregidos los puntitos de progreso del header, el anillo del cuestionario y la barra de avance; header, botón fijo y avisos van opacos en ese modo |

### Límites conocidos (dicho con franqueza)

1. **Solo pude probar con Chromium emulando celulares, tabletas y PC.** No pude probar en un iPhone/Safari ni en Firefox reales, ni en un Android real, ni con un lector de pantalla real (VoiceOver, TalkBack, NVDA). Tampoco pude comprobar el enlace real a WhatsApp desde un teléfono: se verifica que la página lo abra con el número y el mensaje correctos.
2. **Las fotos de las alumnas** no las pude cargar desde mi entorno; se probaron con imágenes de prueba y con el caso «no cargan» (queda la inicial).
3. **Lighthouse no se corrió.** Medí a mano los saltos de diseño y la carga en Chromium (sin saltos relevantes).
4. **Contraste en el cambio de fondo.** Cuando el fondo pasa de oscuro a claro (un tramo de scroll muy corto, a mitad de la página) ningún color de texto llega a 4,5:1 sobre ese tono intermedio: en 1 o 2 textos puede quedar entre 4,4 y 4,5:1 un instante (y hasta ≈ 3,5:1 mientras el color del texto cambia en 0,2 s). Se aceptó porque no se puede evitar sin cambiar la idea del amanecer.
5. **320 px con texto al 200 %:** un titular («Mientras tú entrenas… trabajando ✦») se sale un poco por la derecha. Es un caso extremo (pantalla muy angosta + texto al doble).
6. Los enlaces dentro de párrafos miden menos de 44 px de alto (es lo normal en texto corrido); los botones y enlaces sueltos sí cumplen.
