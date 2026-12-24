# ArjunaFit · arjunafit.com

Landing de arjunafit.com: capta clientas para entrenar 1:1 con Arju; la acción principal es pedir la valoración gratuita. Es una página estática (sin servidor ni paso de compilación). Se publica desde GitHub (rama `main`) en Vercel.

## Qué se publica

La raíz del repositorio: `index.html` + `assets/` (CSS, JS e imágenes).

## `dist/` y `build.py`

`dist/` es la misma página en un solo archivo (el CSS, el JS y el logo van adentro) más las imágenes que pide. arjunafit.com no la usa, pero todo lo que está en el repositorio queda accesible en su ruta (`/dist/`), así que **tiene que ser siempre igual a la raíz**. Nunca se edita a mano.

- `python3 build.py` regenera `dist/` y la comprueba.
- `python3 build.py --check` solo comprueba (no escribe nada): dice «DIST OK» o «DIST DIFERENTE» y qué archivo es distinto, falta o sobra.

## Más información

- `LEEME.md`: la guía completa: qué hay en cada archivo, cómo subir cambios, qué se comprobó y los límites conocidos.
- `links/`: página de enlaces. Este procedimiento no la toca.
