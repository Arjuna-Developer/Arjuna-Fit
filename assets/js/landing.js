/* ==========================================================================
   ARJUNAFIT · LANDING DE FIN DE AÑO
   Lógica de la página (sin librerías)

   ÍNDICE
   01 · Configuración (WhatsApp, video, tiempos, colores del amanecer, textos)
   02 · Utilidades (DOM, almacenamiento, analítica, WhatsApp, objetivo elegido)
   03 · Enlaces con data-wa y data-ev
   04 · Aparición al hacer scroll (.rv y .rvd)
   05 · Puntos del ciclo (#dots)
   06 · Motor del amanecer (fondo, progreso y modo claro)
   07 · «Lo que anhelas» (cuestionario): lo que se aprende al tocar y el mensaje a WhatsApp
   08 · Indicador "Paso X de 3"
   09 · Formulario -> WhatsApp (revisa los datos y responde al instante)
   10 · Video "Conoce a Arju" (marco "Próximamente" hasta que haya ID)
   11 · Teléfono animado y pilares
   12 · Inclinación de tarjetas
   13 · Partículas
   13b · Pausar animaciones (botón bajo el teléfono)
   14 · (libre: antes eran las claves escondidas)
   15 · Etapa de tu camino (header) y resumen sobre el formulario
   16 · Ciclo: volver a encender los días
   17 · Alumnas: fotos (si una no carga, queda la inicial) y carrusel con teclado
   17b · Alumnas: anillo 3D que gira solo (botones, puntos, arrastre y teclado)
   18 · Barra de acción del celular (#dock)
   19 · Mi objetivo (conecta el selector del hero con el formulario, el cuestionario y los eventos)
   19b · Votación sobre futuros retos (al final de la sección de la app)
   20 · Arranque

   Cada sección es una función init...() independiente: si una falla (por
   ejemplo, quitaste un bloque del HTML), las demás siguen funcionando.

   COMPATIBILIDAD: está escrito en JavaScript de 2017 (ES2017) a propósito.
   Si agregas código, NO uses "??", "?.", "catch {" sin variable, "...objeto"
   ni "replaceAll": un solo símbolo de esos y el archivo ENTERO deja de correr
   en los Android con WebView o navegador viejo (Chrome anterior a 80, Samsung
   Internet antiguo, navegadores de apps): la página queda sin efectos y sin
   formulario. Para comprobarlo antes de subir:
       npx acorn --ecma2017 --silent assets/js/landing.js
   (sin mensajes = bien).
   ========================================================================== */
(function () {
  'use strict';

  window.__af = 1; // avisa al <head> que este script arrancó (ver la marca "js" del <head>)
  // ms desde que empezó a cargar la página: lo lee el panel ?diag
  window.__afAt = window.performance && performance.now ? Math.round(performance.now()) : 0;


  /* ========================================================================
     01 · CONFIGURACIÓN
     Lo que normalmente se edita está aquí arriba.
     ======================================================================== */
  const CONFIG = {
    // WhatsApp del negocio (código de país + número, sin "+")
    whatsapp: '573209497919',

    // ID del video de YouTube de Arju (por ejemplo "dQw4w9WgXcQ").
    // Vacío = el marco del video muestra "Próximamente".
    youtubeId: 'cV_EG0BBTrI',

    // Luminancia del fondo (0 a 1) desde la que el texto pasa a tonos oscuros.
    // El texto casi blanco (#f8f8f8) cumple 4,5:1 hasta ≈ .17 y el casi negro
    // (#0e0716) desde ≈ .19: el mejor punto para cambiar está en medio.
    lightAt: .18,

    // Cada cuántos milisegundos cambia la pantalla del teléfono
    phoneIntervalMs: 3800,

    // Movimiento de fondo que sigue aunque el celular pida «menos movimiento»
    // (en Android: Ajustes › Accesibilidad › «Quitar animaciones»). Mucha gente
    // lo activa solo para que el celular vaya más rápido y se quedaría sin ver la
    // app en acción. Opciones:
    //   'phone'     el teléfono de la app cambia de pantalla solo
    //   'particles' las motas del fondo (con ese ajuste van más lentas y sin destello)
    // Siempre hay un botón «Pausar animaciones» bajo el teléfono. Con [] se apaga
    // todo para quien tenga ese ajuste, como lo pide su celular.
    motionWhenReduced: ['phone', 'particles'],

    // Puntos del ciclo: total y cuántos quedan siempre encendidos
    dots: { total: 30, fixed: 10 },

    // Cosas de «Lo que anhelas» (cuestionario)
    quizTotal: 4,

    // Votación sobre futuros retos (bajo la presentación de la app).
    // voteEndpoint = dirección que RECIBIRÍA cada voto (POST, JSON con solo el código del
    // objetivo y el número de la opción: nada personal). Vacío = HOY: el voto se queda en esta
    // visita (sessionStorage), se anota como evento challenge_vote_completed y NO se guarda en
    // ningún servidor. Para guardarlos de verdad hace falta crear antes un almacenamiento
    // adecuado (ver LEEME.md); mientras tanto no se afirma en la página que se hayan registrado.
    voteEndpoint: '',
    // true = la votación se muestra (con un objetivo elegido) · false = se esconde del todo
    voteShow: true,

    // Amanecer: [posición del scroll de 0 a 1, [R, G, B]]
    // De noche profunda (arriba) a amanecer dorado (abajo).
    sunrise: [
      [0,    [4, 5, 11]],
      [.16,  [11, 16, 48]],
      [.34,  [42, 27, 82]],
      [.5,   [90, 42, 120]],
      [.6,   [138, 58, 134]],
      [.62,  [232, 96, 122]],
      [.645, [245, 140, 76]],
      [.84,  [251, 189, 80]],
      [1,    [254, 224, 138]]
    ]
  };

  // Objetivo de la visita. Lo maneja el script "1.1b Mi objetivo" de index.html (corre antes que este
  // archivo): la persona lo elige en el hero, o la dirección ya lo trae (?m=subir | bajar | gluteos | abdomen | flacidez | celulitis),
  // o se recuerda mientras dure la visita. Puede cambiar en cualquier momento, por eso se lee cuando se
  // necesita. Sin objetivo todo queda como siempre. Con objetivo: el formulario lo deja elegido, el mensaje de
  // WhatsApp del cuestionario lo dice, las etiquetas de la página lo nombran y cada evento lleva "segmento".
  const objective = () => String(window.__afSeg || '');
  const objectiveGoal = () => String(window.__afSegGoal || '');
  const objectiveText = (id) => (window.__afObj && window.__afObj.text ? window.__afObj.text(id) : '');

  // Código del objetivo para los eventos NUEVOS de la V7.0 (A glúteos · B bajar de peso · C abdomen · D subir de peso · E flacidez · F celulitis):
  // así la analítica no lleva el nombre del objetivo, que puede ser un dato delicado. Los eventos que ya existían
  // siguen con "segmento" como siempre.
  const CODES = { gluteos: 'A', bajar: 'B', abdomen: 'C', subir: 'D', flacidez: 'E', celulitis: 'F' };
  const objectiveCode = () => CODES[objective()] || '';

  // Textos de «Lo que anhelas» (cuestionario). Cada cosa marcada enseña algo y el mensaje de abajo cambia según
  // lo que se marque. Con un objetivo elegido, estos textos salen del script "1.1b" de index.html (ids l1 a l4 y
  // mA, mB, mAB, uno por objetivo); los de aquí son los generales, para quien aún no lo ha elegido.
  // Grupo A (las dos primeras) = quiere claridad · Grupo B (las dos últimas) = quiere ver cambios y no hacerlo sola.
  const COPY = {
    quiz: { // mensaje bajo el cuestionario (#sm)
      none: 'Toca lo que más quieres: así Arju sabe hacia dónde vamos.',
      both: 'Quieres entender lo que haces y ver que vale la pena. Son dos caras de lo mismo, y no tienes que empezar sola.',
      a:    'Quieres claridad: saber qué hacer y por qué. Eso es lo primero que trabajamos juntas.',
      b:    'Quieres ver cambios reales. Se construyen de a poco, y no tienes que sostenerlos sola.',
      lessons: [ // lo que se aprende al tocar cada una (#ql), en el mismo orden que los botones
        'Cuando entiendes para qué sirve cada ejercicio, puedes ajustarlo con criterio cuando tu semana cambia. Eso es lo que Arju te explica.',
        'Un plan claro quita la pregunta de cada día: «¿qué toca hoy?». Con Arju lo armamos según tu objetivo y tu tiempo.',
        'Los cambios llevan tiempo y cada cuerpo tiene su ritmo. Por eso el plan se revisa y se ajusta contigo, sin compararte con nadie.',
        'Entrenar acompañada no es depender: es tener a alguien que te corrige, te explica y te ayuda a seguir cuando cuesta.'
      ]
    }
  };

  // Mensajes que se envían a WhatsApp
  const MESSAGES = {
    quiz: (items) =>
      `Hola Arju 👋 Marqué ${items.length} de ${CONFIG.quizTotal} cosas que anhelo: ${items.join(' | ')}.` +
      (objectiveGoal() ? ` Mi objetivo: ${objectiveGoal().toLowerCase()}.` : '') +
      ' Quiero entrenar contigo y conocer mi valoración gratuita.',
    form: (d) =>
      `Hola Arju 👋 Soy ${d.name}. Quiero mi valoración gratuita.` +
      ` Objetivo: ${d.goal}. Lugar: ${d.place}. Horario: ${d.schedule}.` +
      (d.items.length
        ? ` Lo que anhelo (${d.items.length} de ${CONFIG.quizTotal}): ${d.items.join(' | ')}.`
        : '') +
      ` Mi WhatsApp: ${d.phone}` // d.phone incluye el indicativo elegido por la persona
  };


  /* ========================================================================
     02 · UTILIDADES
     ======================================================================== */
  const root = document.documentElement;
  const body = document.body;
  const LIGHT_AT = CONFIG.lightAt;

  // Estado compartido entre módulos: amanecer (06) y partículas (13)
  const state = { progress: 0, light: false };

  const qsa = (selector) => Array.from(document.querySelectorAll(selector));
  const byId = (id) => document.getElementById(id);
  const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));

  // Quien pide menos movimiento (en Android: Ajustes > Accesibilidad > «Quitar
  // animaciones», a veces activado solo para que el celular vaya más rápido; en
  // iPhone: «Reducir movimiento») ve la página con MENOS movimiento, no sin vida:
  // siguen los fundidos, el cambio de color del amanecer y el apagado de los 30
  // días; se apagan la inclinación de tarjetas y los desplazamientos y giros.
  // El teléfono de la app y las partículas siguen, más suaves y con botón de
  // pausa, según CONFIG.motionWhenReduced (ver keeps() más abajo).
  const reducedMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);

  // Enlace de WhatsApp con mensaje prellenado
  function whatsappUrl(message) {
    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  // sessionStorage con respaldo en memoria (modo privado o almacenamiento bloqueado)
  const memory = {};
  const remembered = (key) => (memory[key] === undefined ? null : memory[key]);
  const store = {
    get(key) {
      try {
        const value = sessionStorage.getItem(key);
        return value === null ? remembered(key) : value;
      } catch (e) {
        return remembered(key);
      }
    },
    set(key, value) {
      memory[key] = value;
      try { sessionStorage.setItem(key, value); } catch (e) { /* sin almacenamiento */ }
    }
  };

  // Vibración corta al tocar (solo Android). Algunos navegadores internos la
  // bloquean o fallan: nunca debe frenar lo que sigue.
  function buzz(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* sin vibración */ }
  }

  // Movimiento de fondo (teléfono de la app y partículas): sigue aunque el celular
  // pida «menos movimiento» si está en CONFIG.motionWhenReduced, y cualquiera lo
  // puede pausar con el botón #pa (se recuerda mientras dure la visita). Estando
  // en pausa, <html> lleva la clase .mo-paused: el CSS (sección 26c) detiene también
  // los brillos y flechas que se repiten solos.
  const keeps = (what) => !reducedMotion || (CONFIG.motionWhenReduced || []).indexOf(what) > -1;
  const motion = { paused: store.get('mp') === '1', hooks: [] };
  if (motion.paused) root.classList.add('mo-paused');
  // Lo lee el panel ?diag
  window.__afMotion = { reduced: reducedMotion, phone: keeps('phone'), particles: keeps('particles'), paused: motion.paused };

  function setPaused(value) {
    motion.paused = value;
    window.__afMotion.paused = value;
    store.set('mp', value ? '1' : '0');
    if (value) root.classList.add('mo-paused');
    else root.classList.remove('mo-paused');
    motion.hooks.forEach((fn) => safe('pausa', fn));
  }

  // Analítica: empuja cada evento al dataLayer (lo leería Google Tag Manager o Analytics si algún día
  // se instalan). Hoy el Pixel de Meta del <head> solo manda PageView: estos eventos no le llegan.
  // Con un objetivo elegido (en el hero o con ?m=), cada evento lleva "segmento".
  function track(name) {
    const entry = { event: name };
    const segment = objective();
    if (segment) entry.segmento = segment;
    (window.dataLayer = window.dataLayer || []).push(entry);
  }

  // Eventos nuevos de la V7.0 (experience_start, interaction_completed, experience_completed,
  // challenge_vote_completed, booking_started, whatsapp_clicked). Llevan el código del objetivo (A a D)
  // y los datos sueltos que se indiquen, y nunca el nombre, el WhatsApp, lo escrito en el formulario, las
  // respuestas de «Lo que anhelas» ni el texto de la opción votada: solo números y palabras de control.
  // Siguen sin llegar a Meta ni a Google: hoy solo se anotan en el dataLayer (ver LEEME.md).
  function trackExp(name, data) {
    const entry = { event: name };
    const code = objectiveCode();
    if (code) entry.objetivo_codigo = code;
    if (data) Object.keys(data).forEach((key) => { entry[key] = data[key]; });
    (window.dataLayer = window.dataLayer || []).push(entry);
  }

  // true la primera vez que se pide una marca en esta visita (para anotar cada hito una sola vez)
  function once(key) {
    if (store.get('ev_' + key) === '1') return false;
    store.set('ev_' + key, '1');
    return true;
  }

  // Módulos que no arrancaron (los lee el panel ?diag)
  const failed = [];
  window.__afFail = failed;

  // Ejecuta un módulo sin que un error tumbe a los demás
  function safe(name, fn) {
    try {
      return fn();
    } catch (error) {
      failed.push(name + ': ' + (error && error.message ? error.message : error));
      if (window.console) console.warn('[ArjunaFit] módulo "' + name + '" no arrancó:', error);
      return null;
    }
  }

  // Avisos entre módulos: notify() dice que algo cambió (hoy, el objetivo) y
  // cada módulo que lo necesita se suscribe con onChange(fn)
  const listeners = [];
  const onChange = (fn) => listeners.push(fn);
  const notify = () => listeners.forEach((fn) => safe('aviso', fn));

  // Funciones que corren en cada cuadro de scroll (las llama el amanecer, 06)
  const frameHooks = [];

  // Reinicia una animación CSS quitando y volviendo a poner la clase
  function replay(el, className) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }


  /* ========================================================================
     03 · ENLACES CON data-wa Y data-ev
     data-wa="mensaje"  -> el enlace abre WhatsApp con ese mensaje
     data-ev="nombre"   -> al hacer clic se registra ese evento
     ======================================================================== */
  function initLinks() {
    qsa('[data-wa]').forEach((a) => {
      a.href = whatsappUrl(a.dataset.wa);
      a.target = '_blank';
      a.rel = 'noopener';
    });
    qsa('[data-ev]').forEach((a) => {
      a.addEventListener('click', () => track(a.dataset.ev));
    });

    // Todo clic en un enlace de WhatsApp queda anotado como whatsapp_clicked, venga de donde venga (también los
    // que arma el cuestionario y el de respaldo del formulario). Un clic NO es una reserva ni una venta: solo dice
    // que la persona abrió el chat. «origen» es el nombre del botón (data-ev) o su id.
    document.addEventListener('click', (e) => {
      const target = e.target;
      const link = target && target.closest ? target.closest('a[href^="https://wa.me/"]') : null;
      if (link) trackExp('whatsapp_clicked', { origen: link.dataset.ev || link.id || 'enlace' });
    });
  }


  /* ========================================================================
     04 · APARICIÓN AL HACER SCROLL
     Agrega .in a los elementos .rv y .rvd cuando se ven (20 % en pantalla).
     El movimiento lo define el CSS (sección 08).
     ======================================================================== */

  // Si el <head> ya había quitado la marca "js" (el script llegó tarde por una
  // red lenta), se vuelve a poner sin parpadeos: lo que ya se ve en pantalla
  // queda visible (.in, sin repetir la entrada) antes de reactivar los efectos
  // del resto de la página.
  function wakeEffects() {
    if (root.classList.contains('js')) return;
    qsa('.rv,.rvd').forEach((el) => {
      const box = el.getBoundingClientRect();
      if (box.bottom > 0 && box.top < innerHeight) {
        el.classList.add('in');
        if (el.classList.contains('rvd')) el.style.animation = 'none';
      }
    });
    root.classList.add('js');
  }

  function initReveal() {
    if (!('IntersectionObserver' in window)) { // navegadores muy viejos: todo se ve de una vez
      qsa('.rv,.rvd').forEach((el) => el.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .2 });
    qsa('.rv,.rvd').forEach((el) => observer.observe(el));
  }


  /* ========================================================================
     05 · PUNTOS DEL CICLO
     Dibuja los 30 puntos de #dots. Los de la semana 1 (10) quedan
     encendidos; el resto se apaga al avanzar (lo hace el amanecer, 06).
     ======================================================================== */
  function initDots() {
    byId('dots').innerHTML = '<i></i>'.repeat(CONFIG.dots.total);
  }


  /* ========================================================================
     06 · MOTOR DEL AMANECER
     El progreso del scroll (0 a 1) elige un color de CONFIG.sunrise y pinta
     #gl. Cuando el fondo ya es claro (luminancia > .18) agrega .lt al body
     y el texto pasa a tonos oscuros. También mueve la barra #pg y apaga
     los puntos del ciclo según avanza la sección #s2.
     El mismo color se guarda en --bg (fondo de html y body): casi no se ve
     (#gl lo tapa), pero es el color que ven los revisores de contraste
     (axe, Lighthouse) y el que aparece al "rebotar" el scroll en el celular.
     Devuelve { update } para poder pintar una vez al arrancar.
     ======================================================================== */
  function initSunrise() {
    const glow = byId('gl');
    const bar = byId('pg');
    const cycle = byId('s2');
    const dots = qsa('.dots i');
    let scheduled = 0;

    // Color [R, G, B] interpolado entre dos paradas del amanecer
    const colorAt = (t) => {
      t = clamp(t);
      const stops = CONFIG.sunrise;
      let i = stops.findIndex((stop) => stop[0] >= t);
      if (i < 1) i = 1;
      const a = stops[i - 1];
      const b = stops[i];
      const k = (t - a[0]) / (b[0] - a[0]);
      return a[1].map((c, j) => Math.round(c + (b[1][j] - c) * k));
    };

    // Luminancia relativa (WCAG) de un color [R, G, B]
    const luminance = (rgb) => {
      const f = (v) => {
        v /= 255;
        return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
      };
      return .2126 * f(rgb[0]) + .7152 * f(rgb[1]) + .0722 * f(rgb[2]);
    };

    // Apaga los puntos del ciclo (del 11 al 30) a medida que se avanza por #s2
    const fadeDots = (box) => {
      const k = clamp((innerHeight * .8 - box.top) / (box.height + innerHeight * .2));
      const { total, fixed } = CONFIG.dots;
      const lit = fixed + k * (total - fixed);
      dots.forEach((dot, i) => dot.classList.toggle('off', i >= fixed && i < lit));
    };

    const update = () => {
      scheduled = 0;

      // 1) Medir (lecturas de diseño) antes de escribir estilos: así el
      //    navegador no recalcula el diseño dos veces en cada cuadro.
      const max = root.scrollHeight - innerHeight;
      // En la bienvenida (.gt) la página es solo el hero: el amanecer no avanza hasta que se despliega el resto
      const p = max > 0 && !root.classList.contains('gt') ? clamp(scrollY / max) : 0;
      const box = cycle.getBoundingClientRect();
      frameHooks.forEach((fn) => safe('cuadro', fn));

      // 2) Pintar

      // Cerca de p = .625 el color pasa de morado a naranja: la ventana del
      // degradado se estrecha ahí para que el texto conserve contraste.
      const spread = .004 + .026 * clamp((Math.abs(p - .625) - .03) / .05);
      const now = colorAt(p);
      state.light = luminance(now) > LIGHT_AT;

      glow.style.background =
        'radial-gradient(130% 55% at 50% 108%,rgba(255,196,96,' + (state.light ? .35 : .1) + '),transparent 65%),' +
        'linear-gradient(180deg,rgb(' + colorAt(p - spread).join(',') + '),rgb(' + colorAt(p + spread).join(',') + '))';
      root.style.setProperty('--bg', 'rgb(' + now.join(',') + ')');
      body.classList.toggle('lt', state.light);

      state.progress = p;
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';

      if (box) fadeDots(box);
    };

    // Un solo cálculo por cuadro de animación mientras se hace scroll
    addEventListener('scroll', () => {
      if (!scheduled) scheduled = requestAnimationFrame(update);
    }, { passive: true });
    addEventListener('resize', update);

    return { update };
  }


  /* ========================================================================
     07 · «LO QUE ANHELAS» (CUESTIONARIO)
     4 cosas tocables (.sit, aria-pressed). Grupo A (las dos primeras) = quiere
     claridad · grupo B (las dos últimas) = quiere ver cambios y no hacerlo sola.
     Cada una que se marca enseña algo (#ql): el texto sale del objetivo elegido
     (ids l1 a l4 del script "1.1b" de index.html) o, sin objetivo, de
     COPY.quiz.lessons. El mensaje de abajo (#sm) también cambia según lo marcado
     (mA, mB, mAB del objetivo). Guarda la selección en sessionStorage (claves n,
     sel y lf = la última que marcó) y arma el enlace para enviar lo marcado por
     WhatsApp. No es una evaluación ni pregunta nada más. Si cambia el objetivo se
     conservan las marcadas (son las mismas cuatro, dichas con las palabras del
     nuevo objetivo) y cambian los textos.
     Eventos: situacion_tap (el de siempre); interaction_completed (la primera vez
     que marca una) y experience_completed (cuando, con objetivo elegido, marca
     una), cada uno una sola vez por objetivo. experience_completed tiene en la
     V7.0 esa definición provisional: la V7.1 la amplía con el desbloqueo.
     Devuelve { selected } para que el formulario (09) incluya lo marcado.
     ======================================================================== */
  function initQuiz() {
    const sits = qsa('.sit');
    const ring = byId('qa');
    const count = byId('qn');
    const msg = byId('sm');
    const cta = byId('qcta');
    const send = byId('qsend');
    const lesson = byId('ql');
    const lessonText = lesson ? lesson.querySelector('.ql-t') : null;
    let lastCount = -1;
    // Posición (0 a 3) de la última que marcó; se recuerda mientras dure la visita
    let focus = parseInt(store.get('lf'), 10);
    if (isNaN(focus)) focus = -1;

    const isOn = (btn) => btn.getAttribute('aria-pressed') === 'true';
    // Texto de la cosa marcada en una sola línea y sin el punto final. Se normalizan los espacios porque
    // el botón del HTML ocupa varias líneas: sin esto llegaban a WhatsApp saltos de línea y sangría.
    const labelOf = (btn) => btn.textContent.replace(/\s+/g, ' ').trim().replace(/\.$/, '');
    const selected = () => sits.filter(isOn).map(labelOf);

    // Onda que nace donde se toca (o en el centro si fue con teclado)
    const ripple = (btn, e) => {
      const box = btn.getBoundingClientRect();
      const dot = document.createElement('span');
      dot.className = 'rp';
      dot.style.left = (e.clientX ? e.clientX - box.left : box.width / 2) + 'px';
      dot.style.top = (e.clientY ? e.clientY - box.top : box.height / 2) + 'px';
      btn.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
    };

    // Anillo, número, mensaje, botón y enlace de WhatsApp para n marcadas
    const paint = (n) => {
      ring.style.strokeDasharray = (n * 100 / CONFIG.quizTotal) + ' 100';
      count.textContent = n;
      if (n !== lastCount) {
        replay(count, 'pop');
        replay(msg, 'chg');
      }
      msg.classList.toggle('on', n > 0);

      send.hidden = !n;
      send.href = whatsappUrl(MESSAGES.quiz(selected()));

      if (n > 0 && cta.hidden) {
        cta.hidden = false;
        cta.classList.add('show');
      } else if (n === 0) {
        cta.hidden = true;
        cta.classList.remove('show');
      }
      lastCount = n;
    };

    // Mensaje de abajo según lo marcado: el del objetivo si ya eligió uno; si no, el general
    const messageFor = (a, b) => {
      if (a && b) return objectiveText('mAB') || COPY.quiz.both;
      return a ? (objectiveText('mA') || COPY.quiz.a) : (objectiveText('mB') || COPY.quiz.b);
    };

    // Guarda la selección y actualiza textos y estado visual
    const render = () => {
      const on = sits.filter(isOn);
      const n = on.length;
      const a = on.filter((btn) => btn.dataset.g === 'A').length;
      const b = n - a;

      store.set('n', n);
      store.set('sel', sits.map((btn) => (isOn(btn) ? 1 : 0)).join(''));

      msg.textContent = !n
        ? COPY.quiz.none
        : 'Marcaste ' + n + ' de ' + CONFIG.quizTotal + '. ' + messageFor(a, b);

      paint(n);
    };

    // Lo que se aprende: lo de la última que marcó (si sigue marcada); si la quitó, lo de la marcada más
    // reciente de las que quedan; sin ninguna marcada, el recuadro se esconde. animate = fue un toque.
    const showLesson = (animate) => {
      if (!lesson || !lessonText) return;
      let i = sits[focus] && isOn(sits[focus]) ? focus : -1;
      if (i < 0) {
        for (let k = sits.length - 1; k >= 0; k--) {
          if (isOn(sits[k])) { i = k; break; }
        }
      }
      const text = i < 0 ? '' : (objectiveText('l' + (i + 1)) || COPY.quiz.lessons[i] || '');
      const wasHidden = lesson.hidden;
      lesson.hidden = !text;
      if (text && (wasHidden || lessonText.textContent !== text)) {
        lessonText.textContent = text;
        if (animate) replay(lesson, 'chg');
      }
    };

    // Hitos de la visita (cada uno una sola vez por objetivo; sin objetivo, solo el primero)
    const milestones = () => {
      const code = objectiveCode();
      if (once('ia_' + (code || '0'))) trackExp('interaction_completed', { tipo: 'anhelos' });
      if (code && once('ec_' + code)) trackExp('experience_completed');
    };

    const refresh = () => {
      render();
      showLesson(false);
    };

    sits.forEach((btn, i) => {
      btn.addEventListener('click', (e) => {
        btn.parentElement.classList.add('touched'); // deja de latir la invitación
        const turnedOn = !isOn(btn);
        btn.setAttribute('aria-pressed', turnedOn);
        if (!reducedMotion) ripple(btn, e);
        buzz(10);
        if (turnedOn) {
          focus = i;
          store.set('lf', String(i));
        }
        render();
        showLesson(true);
        track('situacion_tap');
        if (turnedOn) milestones();
      });
    });

    // El enlace de WhatsApp se arma otra vez justo al tocarlo: así siempre lleva lo marcado con los textos de ahora
    send.addEventListener('click', () => {
      send.href = whatsappUrl(MESSAGES.quiz(selected()));
    });

    // Si ya había marcado algo en esta sesión, se restaura
    const saved = store.get('sel');
    if (saved) sits.forEach((btn, i) => btn.setAttribute('aria-pressed', saved[i] === '1'));
    refresh();
    // El script "1.1b" de index.html pinta los textos del objetivo en DOMContentLoaded, que llega justo después
    // de este archivo (va con defer): se vuelve a leer entonces para que el mensaje lleve esos textos.
    if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', refresh);
    onChange(refresh); // si cambia el objetivo: textos, lo que se aprende y el enlace de WhatsApp

    return { selected };
  }


  /* ========================================================================
     08 · INDICADOR "PASO X DE 3"
     Cada bloque .part (data-n = 1, 2, 3) es un paso. El que cruza el centro
     de la pantalla actualiza el texto #stp y los puntos .dts, y registra
     el evento p1_view, p2_view o p3_view una sola vez.
     ======================================================================== */
  function initStepIndicator() {
    const label = byId('stp');
    const steps = qsa('.dts i');
    const parts = qsa('.part');
    const seen = {};

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const n = Number(entry.target.dataset.n);
        label.textContent = 'Paso ' + n + ' de ' + parts.length;
        steps.forEach((dot, i) => dot.classList.toggle('on', i < n));
        if (!seen[n]) {
          seen[n] = true;
          track('p' + n + '_view');
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });

    parts.forEach((part) => observer.observe(part));
  }


  /* ========================================================================
     09 · FORMULARIO -> WHATSAPP
     Antes de enviar revisa el nombre y el WhatsApp. La persona elige su país
     o escribe el número internacional con + o 00. El indicativo del anuncio
     (?pais=ES, por ejemplo) se puede cambiar. Si algo falla, el mensaje
     sale junto al campo (con ícono, no solo color), el foco va ahí y el error
     se quita apenas se corrige. Si todo está bien: el botón pasa a "Abriendo
     WhatsApp..." y se bloquea (evita el doble envío), aparece "¡Excelente,
     nombre!" y, 1,4 s después, se abre WhatsApp con el mensaje armado
     (incluye lo marcado en «Lo que anhelas»). Usa location.href y no
     window.open para que el navegador del celular no lo bloquee. Si la
     persona vuelve desde WhatsApp y el navegador restaura la página (pageshow),
     el formulario se reactiva.
     El formulario es el de la valoración gratuita: el mensaje que arma dice
     «Quiero mi valoración gratuita» (ver MESSAGES.form).
     Eventos: form_start, form_error, form_submit, whatsapp_open y, nuevo en la
     V7.0, booking_started (formulario válido enviado). booking_completed NO se
     anota: una reserva real solo la confirma Arju (ver LEEME.md).
     ======================================================================== */
  // País, indicativo, ejemplo nacional y formato básico. El destino siempre es CONFIG.whatsapp.
  const PHONE_COUNTRIES = {
    CO: ['Colombia', '57', '300 123 4567', /^3\d{9}$/],
    ES: ['España', '34', '612 345 678', /^[6-9]\d{8}$/],
    MX: ['México', '52', '55 1234 5678', /^[2-9]\d{9}$/],
    AR: ['Argentina', '54', '9 11 2345 6789', /^9\d{10}$/],
    BO: ['Bolivia', '591', '7123 4567', /^[1-9]\d{7}$/],
    BR: ['Brasil', '55', '11 96123 4567', /^[1-9]\d{9,10}$/],
    CA: ['Canadá', '1', '416 555 0123', /^[2-9]\d{9}$/],
    CL: ['Chile', '56', '9 1234 5678', /^[1-9]\d{8}$/],
    CR: ['Costa Rica', '506', '8312 3456', /^[1-9]\d{7}$/],
    EC: ['Ecuador', '593', '99 123 4567', /^9\d{8}$/],
    SV: ['El Salvador', '503', '7012 3456', /^[1-9]\d{7}$/],
    US: ['Estados Unidos', '1', '305 555 0123', /^[2-9]\d{9}$/],
    GT: ['Guatemala', '502', '5123 4567', /^[1-9]\d{7}$/],
    HN: ['Honduras', '504', '9123 4567', /^[1-9]\d{7}$/],
    NI: ['Nicaragua', '505', '8123 4567', /^[1-9]\d{7}$/],
    PA: ['Panamá', '507', '6123 4567', /^[1-9]\d{6,7}$/],
    PY: ['Paraguay', '595', '961 456 789', /^9\d{8}$/],
    PE: ['Perú', '51', '912 345 678', /^9\d{8}$/],
    PR: ['Puerto Rico', '1', '787 555 0123', /^[2-9]\d{9}$/],
    DO: ['República Dominicana', '1', '809 555 0123', /^[2-9]\d{9}$/],
    UY: ['Uruguay', '598', '94 231 234', /^[1-9]\d{7}$/],
    VE: ['Venezuela', '58', '412 123 4567', /^[1-9]\d{9}$/]
  };
  const countryCodes = Object.keys(PHONE_COUNTRIES);

  function localDigits(iso, digits) {
    // Algunos países usan un cero de marcación nacional. En Argentina el móvil lleva un 9.
    if (['EC', 'UY', 'VE', 'PY', 'BO', 'BR', 'AR'].includes(iso)) digits = digits.replace(/^0/, '');
    if (iso === 'AR' && /^\d{10}$/.test(digits)) digits = '9' + digits;
    return digits;
  }

  function parsePhone(raw, iso) {
    const value = raw.replace(/[\s().-]/g, '');
    if (!/^\+?\d+$/.test(value)) return null;
    const international = /^(\+|00)/.test(value);
    let digits = value.replace(/^(\+|00)/, '');

    if (international) {
      // El indicativo escrito tiene prioridad sobre el del anuncio.
      if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
      if (digits.startsWith('1')) {
        // Varios países comparten +1. Sin una selección, conserva el número completo.
        if (!/^1[2-9]\d{9}$/.test(digits)) return null;
        if (!PHONE_COUNTRIES[iso] || PHONE_COUNTRIES[iso][1] !== '1') iso = 'OT';
      } else {
        iso = countryCodes.find((id) => digits.startsWith(PHONE_COUNTRIES[id][1])) || 'OT';
      }
      if (iso === 'OT') return { iso, local: '+' + digits, full: '+' + digits };
      digits = digits.slice(PHONE_COUNTRIES[iso][1].length);
    } else if (!iso && /^573\d{9}$/.test(digits)) {
      iso = 'CO'; // Sigue aceptando el formato 57 300 123 4567 de la versión anterior.
    }

    if (!PHONE_COUNTRIES[iso]) return null;
    const [, dial, , valid] = PHONE_COUNTRIES[iso];
    let local = localDigits(iso, digits);
    // Si ya es un número nacional válido, conserva todos sus dígitos aunque coincidan con el indicativo.
    if (!international && !valid.test(local) && digits.startsWith(dial)) {
      local = localDigits(iso, digits.slice(dial.length));
    }
    return valid.test(local) ? { iso, local, full: '+' + dial + local } : null;
  }

  function initForm(quiz) {
    const form = byId('f');
    const confirmation = byId('ok');
    const submit = byId('fsub');
    const idleLabel = submit.textContent; // para devolver el botón a su estado normal
    const fields = {
      name:  { input: byId('fn'), error: byId('en') },
      phone: { input: byId('fw'), error: byId('ew') }
    };
    let sending = false;
    let started = false;
    let timer = 0;

    const savedName = store.get('nm');
    if (savedName) fields.name.input.value = savedName;

    // Si ya hay un objetivo (lo eligió en el hero o la dirección lo traía), esa opción llega elegida, y si
    // lo cambia arriba, el formulario lo sigue. Si no existe en el formulario, queda la que ya venía marcada.
    const preselect = () => {
      const goal = objectiveGoal();
      if (!goal) return;
      const wanted = qsa('input[name="o"]').filter((radio) => radio.value === goal)[0];
      if (wanted) wanted.checked = true;
    };
    preselect();
    onChange(preselect);

    const phone = fields.phone.input;
    const picker = byId('fw-country');
    const prefix = byId('fw-prefix');
    countryCodes.forEach((iso) => {
      const [name, dial] = PHONE_COUNTRIES[iso];
      picker.add(new Option(name + ' (+' + dial + ')', iso));
    });
    picker.add(new Option('Otro país (número con +)', 'OT'));

    const showCountry = () => {
      const country = PHONE_COUNTRIES[picker.value];
      const other = picker.value === 'OT';
      prefix.textContent = (country ? '+' + country[1] : other ? 'Otro' : 'País') + ' ▾';
      phone.placeholder = country ? country[2] : other ? '+código y número' : 'Tu número';
      phone.autocomplete = country ? 'tel-national' : 'tel';
    };
    if (typeof URLSearchParams !== 'undefined') {
      const fromAd = (new URLSearchParams(location.search).get('pais') || '').toUpperCase();
      if (countryCodes.includes(fromAd)) picker.value = fromAd;
    }
    showCountry();

    // Separa el indicativo al pegar, al terminar de escribir o al enviar con el teclado.
    const syncPhone = () => {
      const parsed = parsePhone(phone.value, picker.value);
      if (!parsed) return;
      if (picker.value !== parsed.iso) {
        picker.value = parsed.iso;
        showCountry();
      }
      if (phone.value.replace(/\D/g, '') !== parsed.local.replace(/\D/g, '')) {
        phone.value = parsed.local;
      }
    };

    const needsCountry = () => !picker.value && !!phone.value.trim() && !/^(\+|00)/.test(phone.value.trim());
    const rules = {
      name: (value) =>
        value.trim().length >= 2 ? '' : 'Escribe tu nombre para que Arju sepa cómo llamarte.',
      phone: (value) => {
        if (!value.trim()) return 'Escribe tu WhatsApp para que Arju te pueda escribir.';
        if (parsePhone(value, picker.value)) return '';
        if (needsCountry()) return 'Elige el país de tu WhatsApp o escribe el número completo con +.';
        const country = PHONE_COUNTRIES[picker.value];
        if (!country || /^(\+|00)/.test(value.trim())) {
          return 'Revisa el número completo con + y el indicativo de tu país.';
        }
        return 'Revisa tu número de ' + country[0] + '. Escríbelo sin el indicativo, por ejemplo ' + country[2] + '.';
      }
    };

    const setError = (key, message) => {
      const field = fields[key];
      field.error.textContent = message;
      field.error.hidden = !message;
      const missingCountry = key === 'phone' && message && needsCountry();
      if (key === 'phone') {
        if (missingCountry) picker.setAttribute('aria-invalid', 'true');
        else picker.removeAttribute('aria-invalid');
      }
      if (message && !missingCountry) field.input.setAttribute('aria-invalid', 'true');
      else field.input.removeAttribute('aria-invalid');
    };

    const check = (key) => {
      const message = rules[key](fields[key].input.value);
      setError(key, message);
      return !message;
    };

    phone.addEventListener('change', syncPhone);
    phone.addEventListener('input', (e) => {
      if (e.inputType === 'insertFromPaste' || e.inputType === 'insertReplacementText') syncPhone();
    });
    picker.addEventListener('change', () => {
      showCountry();
      if (!fields.phone.error.hidden) check('phone');
    });

    // Un campo con error se vuelve a revisar mientras se escribe: el aviso
    // desaparece en cuanto queda bien. No se revisa al salir del campo: el
    // mensaje correría el botón justo cuando la persona va a tocarlo.
    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener('input', () => {
        if (!fields[key].error.hidden) check(key);
      });
    });

    form.addEventListener('focusin', () => {
      if (started) return;
      started = true;
      track('form_start');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (sending) return;

      syncPhone();
      const nameOk = check('name');
      const phoneOk = check('phone');
      if (!nameOk || !phoneOk) {
        track('form_error');
        const first = !nameOk ? fields.name.input : needsCountry() ? picker : phone;
        first.focus({ preventScroll: true });
        first.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        return;
      }

      const data = new FormData(form);
      const person = fields.name.input.value.trim();

      sending = true;
      submit.disabled = true;
      submit.textContent = 'Abriendo WhatsApp…';
      store.set('nm', person);
      track('form_submit');
      trackExp('booking_started'); // la persona pidió su valoración: aún NO es una reserva (falta que Arju confirme por WhatsApp)

      const url = whatsappUrl(MESSAGES.form({
        name: person,
        goal: String(data.get('o')).toLowerCase(),
        place: String(data.get('l')).toLowerCase(),
        schedule: String(data.get('h')).toLowerCase(),
        items: quiz ? quiz.selected() : [],
        phone: parsePhone(phone.value, picker.value).full
      }));

      byId('nm').textContent = person;
      byId('wl').href = url; // enlace de respaldo si no se abre solo
      confirmation.hidden = false;
      confirmation.querySelector('h2').focus({ preventScroll: true }); // el botón se deshabilitó: el foco no puede quedarse ahí
      confirmation.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      track('whatsapp_open');

      timer = setTimeout(() => { window.location.href = url; }, 1400);
    });

    // Si vuelve desde WhatsApp y el navegador restaura la página tal cual
    // (bfcache), el botón no puede quedarse en "Abriendo WhatsApp..."
    addEventListener('pageshow', (e) => {
      if (!e.persisted) return;
      showCountry();
      if (!sending) return;
      clearTimeout(timer);
      sending = false;
      submit.disabled = false;
      submit.textContent = idleLabel;
      confirmation.hidden = true;
    });
  }


  /* ========================================================================
     10 · VIDEO "CONOCE A ARJU" (bloque 1.4, al final del paso 1)
     Sin ID en CONFIG.youtubeId el marco #vid queda en "Próximamente"
     (clase .soon, botón desactivado y sin señales de que se pueda tocar).
     Con ID, se quita .soon y el clic en el botón carga el video
     (youtube-nocookie) y lo reproduce.
     ======================================================================== */
  function initVideo() {
    const box = byId('vid');
    const button = byId('vbtn');
    const id = CONFIG.youtubeId;

    if (!id) {
      box.classList.add('soon');
      button.disabled = true;
      return;
    }

    box.classList.remove('soon');
    button.disabled = false;
    button.setAttribute('aria-label', 'Ver el video de Arju');
    button.addEventListener('click', () => {
      box.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1"' +
        ' title="Video de Arju" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      track('video_play');
    });
  }


  /* ========================================================================
     11 · TELÉFONO ANIMADO Y PILARES
     Cada 3,8 s el teléfono pasa a la siguiente pantalla (data-s = 0 a 3) y
     se marca el pilar que corresponde (.on). Solo corre mientras el
     teléfono se ve y no está en pausa (botón #pa). Con «menos movimiento»
     sigue girando si CONFIG.motionWhenReduced incluye 'phone'. Tocar un
     pilar salta a su pantalla y reinicia el reloj. Las animaciones de cada
     pantalla están en el CSS (sección 13).
     ======================================================================== */
  function initPhone() {
    const SCREENS = 4; // pantallas .s0 a .s3
    const phone = byId('phone');
    const pillars = qsa('.pil .card');
    let current = 0;
    let timer = 0;

    const show = (i) => {
      current = i;
      phone.dataset.s = i;
      pillars.forEach((card, j) => card.classList.toggle('on', j === i));
    };

    const run = () => {
      timer = setInterval(() => show((current + 1) % SCREENS), CONFIG.phoneIntervalMs);
    };

    // Rota solo mientras se ve, si el celular lo permite (CONFIG.motionWhenReduced)
    // y no está en pausa
    const moves = keeps('phone');
    let visible = false;
    const sync = () => {
      clearInterval(timer);
      if (moves && visible && !motion.paused) run();
    };
    // El CSS deja correr las animaciones de cada pantalla aunque haya «menos movimiento»
    if (moves) root.classList.add('mo-phone');

    const jump = (i) => {
      show(i);
      sync();
    };

    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      sync();
    }, { threshold: .3 }).observe(phone);
    motion.hooks.push(sync);

    show(0);

    pillars.forEach((card, i) => {
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.addEventListener('click', () => jump(i));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          jump(i);
        }
      });
    });
  }


  /* ========================================================================
     12 · INCLINACIÓN DE TARJETAS
     Solo en pantallas con mouse (hover) y sin movimiento reducido: la
     tarjeta se inclina hacia el cursor (--rx, --ry) y un brillo la sigue
     (--mx, --my). El CSS (secciones 09 y 14) usa esas variables.
     ======================================================================== */
  function initTilt() {
    if (reducedMotion || !matchMedia('(hover:hover)').matches) return;

    qsa('.card,.story,.vs>div').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        card.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--ry', ((x - .5) * 8).toFixed(2) + 'deg');
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }


  /* ========================================================================
     13 · PARTÍCULAS
     Motas suaves que suben por el fondo (canvas #pt). Pocas y lentas:
     lavanda de noche, doradas al amanecer, moradas en modo claro. Siguen
     el estado del amanecer (state.progress y state.light). Con movimiento
     reducido siguen, más suaves (menos, más lentas y sin destello) si
     CONFIG.motionWhenReduced incluye 'particles'; con el botón #pa quedan
     quietas (siguen a la vista).
     Se limitan a ~30 cuadros por segundo.
     ======================================================================== */
  function initParticles() {
    if (!keeps('particles')) return;
    const calm = reducedMotion; // con «menos movimiento»: menos motas, más lentas y sin destello

    const canvas = byId('pt');
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const particles = [];
    let W;
    let H;
    let last = 0;

    // Una mota nueva: en cualquier punto (al arrancar) o naciendo abajo
    const make = (anywhere) => ({
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: .6 + Math.random() * 1.2,   // radio
      a: .15 + Math.random() * .3,   // opacidad base
      v: (.08 + Math.random() * .22) * (calm ? .5 : 1), // velocidad de subida
      d: (Math.random() - .5) * .12, // deriva lateral
      t: Math.random() * 6.28,       // fase
      s: .4 + Math.random() * 1.2    // velocidad del destello
    });

    // Ajusta el canvas a la pantalla y la cantidad de motas (menos en equipos lentos).
    // En el celular, la barra del navegador sube y baja al hacer scroll y cambia
    // innerHeight unos 60-100 px: eso no justifica rehacer el canvas.
    const resize = () => {
      if (W && Math.abs(innerWidth - W) < 2 && Math.abs(innerHeight - H) < 160) return;
      W = innerWidth;
      H = innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(
        Math.min(70, Math.max(26, W * H / 20000)) * (navigator.hardwareConcurrency <= 4 ? .7 : 1) * (calm ? .6 : 1)
      );
      while (particles.length < target) particles.push(make(true));
      particles.length = target;
    };

    const frame = (ts) => {
      requestAnimationFrame(frame);
      // En pausa las motas se quedan quietas y solo se repintan unas 4 veces por
      // segundo, para seguir el color del amanecer sin gastar batería
      if (ts - last < (motion.paused ? 250 : 33)) return;
      last = ts;
      ctx.clearRect(0, 0, W, H);

      const k = clamp(state.progress * 1.4);
      const color = state.light
        ? '107,29,82'
        : Math.round(220 + 35 * k) + ',' + Math.round(210 + 4 * k) + ',' + Math.round(255 - 115 * k);

      for (const p of particles) {
        if (!motion.paused) {
          p.y -= p.v * (1 + state.progress * .8);
          p.x += (p.d + Math.sin(p.t + ts / 2500) * .08) * (calm ? .5 : 1);
          p.t += .01;
          if (p.y < -8) {
            Object.assign(p, make(false));
            p.x = Math.random() * W;
          }
        }
        const twinkle = calm || motion.paused ? .8 : .55 + .45 * Math.sin(ts / 900 * p.s + p.t);
        ctx.fillStyle = 'rgba(' + color + ',' + (p.a * twinkle * (state.light ? .5 : 1)).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
    };

    resize();
    addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }


  /* ========================================================================
     13b · PAUSAR ANIMACIONES
     Botón #pa bajo el teléfono: pausa o reanuda el movimiento de fondo (el
     teléfono que rota solo y las partículas). Se recuerda mientras dure la
     visita, así quien lo necesita detiene todo con un toque. Si CONFIG deja
     sin movimiento a quien pide «menos movimiento», el botón no sale.
     ======================================================================== */
  function initMotionToggle() {
    const button = byId('pa');
    if (!button || !(keeps('phone') || keeps('particles'))) return;

    const paint = () => {
      button.textContent = motion.paused ? 'Reanudar animaciones' : 'Pausar animaciones';
    };

    paint();
    button.hidden = false;
    button.addEventListener('click', () => {
      setPaused(!motion.paused);
      paint();
      track(motion.paused ? 'motion_pause' : 'motion_resume');
    });
  }


  /* ========================================================================
     15 · ETAPA DE TU CAMINO (HEADER) Y RESUMEN SOBRE EL FORMULARIO
     Cada sección con data-evo="Palabra" marca una etapa: Con dudas, Te
     reconoces, Conoces a Arju, Con claridad, Con confianza, Con decisión,
     Lista para empezar. #evo muestra la de la última sección que ya pasó el
     55 % de la pantalla. #rc es el resumen sobre el formulario: con un
     objetivo elegido lo nombra; si no, queda el texto del HTML.
     ======================================================================== */
  function initEvolution() {
    const label = byId('evo');
    const stages = qsa('[data-evo]');
    const recap = byId('rc');
    const recapDefault = recap ? recap.textContent : ''; // el del HTML
    let current = '';

    const update = () => {
      if (!stages.length) return;
      const line = innerHeight * .55;
      let stage = stages[0];
      stages.forEach((el) => {
        // las secciones escondidas por la bienvenida no cuentan (sin cajas de diseño)
        if (el.getClientRects().length && el.getBoundingClientRect().top <= line) stage = el;
      });
      const word = stage.dataset.evo;
      if (word !== current) {
        current = word;
        label.textContent = word;
        if (!reducedMotion) replay(label, 'chg');
      }
    };

    const summary = () => {
      if (recap) recap.textContent = objectiveText('rc') || recapDefault;
    };

    frameHooks.push(update);
    onChange(summary);
    summary();
    update();
  }


  /* ========================================================================
     16 · CICLO: VOLVER A ENCENDER LOS DÍAS
     El botón #rl enciende los 30 puntos de #dots en cascada (clase .relit;
     el retraso de cada punto es --k). Con movimiento reducido también
     funciona: los puntos solo cambian de opacidad, no de tamaño.
     ======================================================================== */
  function initRelight() {
    const button = byId('rl');
    const grid = byId('dots');
    if (!button || !grid) return;

    Array.from(grid.children).forEach((dot, i) => dot.style.setProperty('--k', i));

    button.addEventListener('click', () => {
      grid.classList.add('relit');
      button.disabled = true;
      button.textContent = button.dataset.after;
      buzz(12);
      track('ciclo_reencendido');
    });
  }


  /* ========================================================================
     17 · FOTOS DE LAS ALUMNAS (y carrusel con teclado)
     Cada .pho img se oculta si no carga: la tarjeta deja ver entonces la
     inicial sobre el degradado morado (ver .pho::before en el CSS), nunca
     un ícono de imagen rota. Se revisa de dos maneras porque el error puede
     haber ocurrido antes de que este script corriera:
       · la imagen ya falló  -> complete y sin ancho natural
       · aún está cargando   -> se escucha el evento error
     (El atributo onerror del HTML hace lo mismo; esto es el respaldo.)
     ======================================================================== */
  function initPhotos() {
    qsa('.pho img').forEach((img) => {
      const hide = () => {
        img.hidden = true;
        if (window.console) console.warn('[ArjunaFit] no cargó la foto:', img.getAttribute('src'));
      };
      if (img.complete && img.naturalWidth === 0) hide();
      else img.addEventListener('error', hide, { once: true });
    });

    // Tarjetas que nacen ocultas (flacidez y celulitis, index.html bloque 2.3): salen solas cuando su foto real
    // carga (la de reserva mide 1 px de ancho) y su frase tiene texto. Sin una de las dos cosas no se ve nada.
    qsa('.story[hidden] .pho img').forEach((img) => {
      const card = img.closest('.story');
      const quote = card && card.querySelector('blockquote');
      const show = () => {
        if (card && quote && img.naturalWidth > 8 && quote.textContent.trim() !== '') card.hidden = false;
      };
      if (img.complete) show();
      img.addEventListener('load', show);
    });
  }

  // En el celular las tarjetas de alumnas se deslizan de lado (.chs). Quien usa
  // teclado necesita poder enfocar esa franja para moverla con las flechas, pero
  // solo mientras de verdad se desliza: en pantallas anchas va en 4 columnas y
  // un foco ahí no serviría para nada.
  function initCarousel() {
    const strip = document.querySelector('.chs');
    if (!strip) return;
    const sync = () => {
      if (strip.classList.contains('ring')) return; // con el anillo 3D (17b) el foco lo maneja initRing
      if (strip.scrollWidth > strip.clientWidth + 1) strip.setAttribute('tabindex', '0');
      else strip.removeAttribute('tabindex');
    };
    sync();
    if ('ResizeObserver' in window) new ResizeObserver(sync).observe(strip);
    else addEventListener('resize', sync);
  }


  /* ========================================================================
     17b · ANILLO 3D DE ALUMNAS (.chs)
     Las tarjetas de «Ellas ya lo están haciendo» giran como un anillo, de la primera
     a la última y otra vez, sin fin: la de enfrente se lee de frente, las de los lados
     se ven inclinadas y las de atrás se desvanecen y reaparecen por el otro lado.
     · Gira sola: cada tarjeta se queda DWELL ms y el giro dura SPIN ms (abajo).
     · Se detiene al pasar el ratón, al tocar, al enfocar con teclado, con el botón de
       pausa del anillo, con «Pausar animaciones» (#pa) y cuando no está en pantalla.
     · Se mueve a mano: botones, puntos, arrastrar, tocar una tarjeta del lado o las
       flechas del teclado.
     · Con «menos movimiento» (o sin JavaScript) queda la franja de siempre (sección 15
       del CSS). Con menos de 3 tarjetas visibles tampoco hay anillo.
     · Las tarjetas con hidden (flacidez y celulitis, mientras no estén completas) no
       cuentan: al aparecer entran solas al anillo, sin mover la que está de frente.
     Los colores y el tamaño están en styles.css, sección 26e.
     ======================================================================== */
  function initRing() {
    const strip = document.querySelector('.chs');
    if (!strip || reducedMotion || !('transform' in document.documentElement.style)) return;

    const SPIN = 1000;   // milisegundos que dura cada giro
    const DWELL = 3800;  // milisegundos que se queda quieta cada tarjeta antes de girar sola
    const rad = Math.PI / 180;
    const wrap = (x, n) => ((x % n) + n) % n;
    const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    let cards = [];
    let pos = 0;         // lugar del anillo, en tarjetas: 0 = la primera de frente (con decimales mientras gira)
    let R = 260;         // radio del anillo (px)
    let STEP = 54;       // grados entre una tarjeta y la siguiente
    let FADE = 1.9;      // a cuántas tarjetas de distancia se apagan por completo
    let timer = 0;
    let raf = 0;
    let from = 0;
    let to = 0;
    let t0 = 0;
    let dur = SPIN;
    let inView = !('IntersectionObserver' in window);
    let hovering = false;
    let userPaused = false;
    let drag = null;
    let shield = false;

    // Controles: anterior, puntos, siguiente y pausa
    const ctl = document.createElement('div');
    ctl.className = 'rnav';
    ctl.hidden = true;
    ctl.innerHTML =
      '<button type="button" class="rnav-b rnav-prev" aria-label="Alumna anterior"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<div class="rnav-dots" role="group" aria-label="Elegir alumna"></div>' +
      '<button type="button" class="rnav-b rnav-next" aria-label="Alumna siguiente"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<button type="button" class="rnav-b rnav-pp" aria-label="Pausar el giro de las tarjetas" aria-pressed="false">' +
      '<svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 6v12M15 6v12"/></svg>' +
      '<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5l10 6.5-10 6.5z"/></svg></button>';
    strip.insertAdjacentElement('afterend', ctl);
    const dotsBox = ctl.querySelector('.rnav-dots');
    const pp = ctl.querySelector('.rnav-pp');

    const kbd = () => {
      try { return strip.matches(':focus-visible') || !!ctl.querySelector(':focus-visible'); } catch (e) { return false; }
    };

    // Mide la tarjeta y fija la geometría (celular: tarjetas casi juntas; pantalla ancha: más separadas)
    const measure = () => {
      const w = cards.length ? cards[0].offsetWidth : 0;
      if (!w) return;
      const wide = window.innerWidth >= 760;
      STEP = wide ? 40 : 54;
      FADE = wide ? 2.4 : 1.9;
      R = w * (wide ? 1.55 : 1.02);
    };

    // Coloca cada tarjeta en el círculo según pos
    const render = () => {
      const n = cards.length;
      if (!n) return;
      const fade = Math.min(FADE, n / 2);
      cards.forEach((card, i) => {
        let d = i - pos;
        d -= n * Math.round(d / n);                           // el camino corto hasta el frente: entre -n/2 y n/2
        const a = Math.abs(d);
        const phi = d * STEP;
        const o = Math.max(0, Math.min(1, fade - a));
        const lift = 14 * (1 - Math.cos(phi * rad));           // las de los lados suben un poco: se siente órbita
        const s = card.style;
        s.transform = 'translateZ(' + (-R).toFixed(1) + 'px) rotateY(' + phi.toFixed(2) + 'deg) translateZ(' + R.toFixed(1) + 'px) translateY(' + (-lift).toFixed(1) + 'px)';
        s.opacity = o.toFixed(3);
        s.visibility = o < .02 ? 'hidden' : 'visible';
        s.zIndex = String(100 - Math.round(a * 10));
        s.setProperty('--sh', Math.min(.55, a * .3).toFixed(3));
      });
    };

    const dots = () => {
      const n = cards.length;
      const cur = n ? Math.round(wrap(raf ? to : pos, n)) % n : 0;
      Array.prototype.forEach.call(dotsBox.children, (b, i) => {
        if (i === cur) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    };

    const canAuto = () => !userPaused && !motion.paused && inView && !document.hidden && !hovering && !drag && !kbd() && cards.length > 2;

    const schedule = (wait) => {
      clearTimeout(timer);
      timer = 0;
      if (raf || !canAuto()) return;
      timer = setTimeout(() => {
        timer = 0;
        if (!raf && canAuto()) go(Math.round(pos) + 1);
      }, wait || DWELL);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Gira hasta la tarjeta target (puede ser mayor que n o negativa: da la vuelta)
    const go = (target, ms) => {
      stop();
      clearTimeout(timer);
      timer = 0;
      measure();
      from = pos;
      to = target;
      t0 = performance.now();
      dur = ms || SPIN;
      dots();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        pos = from + (to - from) * ease(p);
        render();
        if (p < 1) {
          raf = requestAnimationFrame(tick);
          return;
        }
        raf = 0;
        pos = wrap(to, cards.length);
        render();
        dots();
        schedule();
      };
      raf = requestAnimationFrame(tick);
    };

    const base = () => (raf ? to : Math.round(pos));
    const step = (k) => go(base() + k);
    const shortest = (i) => {
      const n = cards.length;
      let d = i - wrap(base(), n);
      d -= n * Math.round(d / n);
      return d;
    };

    const buildDots = () => {
      dotsBox.textContent = '';
      cards.forEach((c, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'rnav-dot';
        b.setAttribute('aria-label', 'Ver alumna ' + (i + 1) + ' de ' + cards.length);
        b.addEventListener('click', () => { const d = shortest(i); if (d) go(base() + d); });
        dotsBox.appendChild(b);
      });
      dots();
    };

    // Vuelve a leer qué tarjetas cuentan (sin hidden) y en qué orden; se llama al inicio y cuando cambian
    // el orden (objetivo elegido) o las tarjetas visibles (una nueva se completa)
    const refresh = () => {
      const next = qsa('.chs > .story').filter((c) => !c.hidden);
      if (next.length === cards.length && next.every((c, i) => c === cards[i])) return;
      const n0 = cards.length;
      const front = n0 ? cards[Math.round(wrap(pos, n0)) % n0] : null;
      const common = cards.filter((c) => next.indexOf(c) > -1);
      const sameOrder = common.every((c, i) => next.filter((x) => common.indexOf(x) > -1)[i] === c);
      stop();
      clearTimeout(timer);
      timer = 0;
      cards.forEach((c) => { if (next.indexOf(c) < 0) { c.removeAttribute('style'); } });
      cards = next;
      pos = front && sameOrder && next.indexOf(front) > -1 ? next.indexOf(front) : 0;
      const active = cards.length >= 3;
      strip.classList.toggle('ring', active);
      ctl.hidden = !active;
      if (!active) {
        cards.forEach((c) => c.removeAttribute('style'));
        strip.removeAttribute('tabindex');
        return;
      }
      strip.setAttribute('tabindex', '0');
      measure();
      buildDots();
      render();
      schedule(1400);
    };

    // Botones
    ctl.querySelector('.rnav-prev').addEventListener('click', () => step(-1));
    ctl.querySelector('.rnav-next').addEventListener('click', () => step(1));
    const paintPause = () => {
      pp.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      pp.setAttribute('aria-label', userPaused ? 'Reanudar el giro de las tarjetas' : 'Pausar el giro de las tarjetas');
      pp.classList.toggle('is-paused', userPaused);
    };
    pp.addEventListener('click', () => {
      userPaused = !userPaused;
      paintPause();
      if (userPaused) { clearTimeout(timer); timer = 0; } else schedule(1200);
    });

    // Teclado
    strip.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });

    // Ratón: pausa mientras está encima
    strip.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      hovering = true;
      clearTimeout(timer);
      timer = 0;
    });
    strip.addEventListener('pointerleave', () => {
      if (!hovering) return;
      hovering = false;
      schedule(1500);
    });

    // Arrastrar (ratón o dedo): mueve el anillo y al soltar queda en la tarjeta más cercana
    strip.addEventListener('dragstart', (e) => e.preventDefault());
    strip.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, p0: base(), moved: false, lx: e.clientX, lt: e.timeStamp, v: 0 };
      clearTimeout(timer);
      timer = 0;
    });
    strip.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 8) return;
        drag.moved = true;
        stop();
        pos = drag.p0 + (raf ? 0 : 0);
        strip.classList.add('drag');
        try { strip.setPointerCapture(e.pointerId); } catch (err) { /* sin captura: sigue funcionando */ }
      }
      const dt = e.timeStamp - drag.lt;
      if (dt > 0) drag.v = (e.clientX - drag.lx) / dt;
      drag.lx = e.clientX;
      drag.lt = e.timeStamp;
      pos = drag.p0 - dx / ((cards.length ? cards[0].offsetWidth : 260) * .7);
      render();
    });
    const endDrag = (e) => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const d = drag;
      drag = null;
      strip.classList.remove('drag');
      if (d.moved) {
        shield = true;
        setTimeout(() => { shield = false; }, 0);
        const push = Math.abs(d.v) > .45 ? (d.v < 0 ? .5 : -.5) : 0; // un empujón rápido cuenta como una tarjeta más
        go(Math.round(pos + push), 520);
      } else schedule(DWELL + 1500);
    };
    strip.addEventListener('pointerup', endDrag);
    strip.addEventListener('pointercancel', endDrag);

    // Tocar una tarjeta de los lados la trae al frente
    strip.addEventListener('click', (e) => {
      if (shield) return;
      const card = e.target.closest ? e.target.closest('.story') : null;
      const i = cards.indexOf(card);
      if (i < 0) return;
      const d = shortest(i);
      if (d) go(base() + d);
    });

    // Condiciones de la rotación automática
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { clearTimeout(timer); timer = 0; } else schedule(1200);
    });
    strip.addEventListener('focusin', () => { clearTimeout(timer); timer = 0; });
    strip.addEventListener('focusout', () => schedule(DWELL));
    ctl.addEventListener('focusin', () => { clearTimeout(timer); timer = 0; });
    ctl.addEventListener('focusout', () => schedule(DWELL));
    motion.hooks.push(() => {
      if (motion.paused) { clearTimeout(timer); timer = 0; } else schedule(1200);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          inView = en.isIntersecting;
          if (inView) {
            strip.classList.add('on');
            measure();
            render();
            schedule(1400);
          } else { clearTimeout(timer); timer = 0; }
        });
      }, { threshold: .3 }).observe(strip);
    } else strip.classList.add('on');

    // Cambios de tamaño (girar el celular, abrir la página tras la bienvenida) y de tarjetas (orden o ocultas)
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); render(); }).observe(strip);
    else addEventListener('resize', () => { measure(); render(); });
    if ('MutationObserver' in window) {
      let mt = 0;
      new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(refresh, 30); })
        .observe(strip, { childList: true, attributes: true, attributeFilter: ['hidden'], subtree: true });
    }

    paintPause();
    refresh();

    // Solo para las pruebas automáticas: la página real no expone nada (se activa con window.__AF_TEST = true antes de cargar)
    if (window.__AF_TEST) {
      window.__afRing = {
        set(p) { stop(); clearTimeout(timer); timer = 0; pos = p; render(); dots(); },
        go(i) { go(i); },
        get pos() { return pos; },
        get n() { return cards.length; },
        get front() { return cards.length ? cards[Math.round(wrap(pos, cards.length)) % cards.length] : null; }
      };
    }
  }


  /* ========================================================================
     18 · BARRA DE ACCIÓN DEL CELULAR (#dock)
     Botón fijo abajo que lleva al formulario: el siguiente paso siempre al
     alcance del pulgar (Fitts). Solo existe en pantallas angostas (lo decide
     el CSS, sección 24). Se abre cuando se cumplen las tres cosas:
       · la persona ya llegó a la oferta (paso 2)
       · no hay otro botón dorado a la vista (un solo botón lleno por pantalla)
       · el formulario todavía no está en pantalla
     Con esa misma condición se pone body.dk: desde 760 px de ancho y en celular
     horizontal (donde no hay barra), muestra el botón "Quiero mi valoración gratuita"
     del header (#hcta).
     Si el navegador no tiene IntersectionObserver, no sale ninguno de los dos.
     ======================================================================== */
  function initDock() {
    const dock = byId('dock');
    const offer = byId('asesoria');
    const form = byId('valoracion');
    if (!dock || !offer || !form) return;

    const visible = new Set(); // botones de la página que se ven ahora
    let inOffer = false;
    let formShown = false;

    const paint = () => {
      const on = inOffer && !formShown && visible.size === 0;
      dock.classList.toggle('on', on);
      body.classList.toggle('dk', on);
    };

    // Botones dorados de la página (el de la barra está fuera de <main>)
    const buttons = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      paint();
    });
    qsa('main .btn').forEach((button) => buttons.observe(button));

    // Ya llegó a la oferta: el paso 2 ocupa la mitad alta de la pantalla
    new IntersectionObserver((entries) => {
      inOffer = entries[0].isIntersecting;
      paint();
    }, { rootMargin: '0px 0px -50% 0px' }).observe(offer);

    // El formulario ya se ve: ahí está su propio botón
    new IntersectionObserver((entries) => {
      formShown = entries[0].isIntersecting;
      paint();
    }).observe(form);
  }


  /* ========================================================================
     19 · MI OBJETIVO
     El hero pregunta «Mi objetivo es:» y el script "1.1b" de index.html (corre
     antes que este archivo) ajusta los textos de toda la página y deja el
     estado en window.__afObj. Aquí se conecta lo que depende de este archivo:
       · formulario: deja elegido el objetivo (initForm)
       · «Lo que anhelas»: textos, lo que se aprende y el mensaje de WhatsApp (initQuiz)
       · resumen sobre el formulario #rc (initEvolution)
       · votación de futuros retos (initVote)
       · cada evento lleva "segmento" (track) y los nuevos, el código A a D (trackExp)
     Cuando la persona cambia de objetivo, __afObj avisa y notify() vuelve a
     pintar esas piezas. Si el script 1.1b no corrió (no existe __afObj), no
     pasa nada: la página queda general, como siempre.
     Eventos: hero_segmento (la visita llegó con ?m=) y objetivo_elegido (lo
     eligió en el hero). Nuevos de la V7.0, una sola vez por objetivo y visita:
     experience_start (la primera vez que hay objetivo, por el selector o por el
     enlace; no cuando solo se recuerda) e interaction_completed con tipo
     "objetivo" (lo eligió en el hero).
     ======================================================================== */
  function initObjective() {
    const obj = window.__afObj;
    if (!obj || !obj.subscribe) return;

    const started = (how) => {
      const code = objectiveCode();
      if (code && once('es_' + code)) trackExp('experience_start', { via: how });
    };

    obj.subscribe((key, via) => {
      if (via === 'selector') {
        track('objetivo_elegido');
        started('selector');
        const code = objectiveCode();
        if (code && once('io_' + code)) trackExp('interaction_completed', { tipo: 'objetivo' });
      }
      notify();
    });
    if (obj.via === 'enlace') {
      track('hero_segmento');
      started('enlace');
    }
  }


  /* ========================================================================
     19b · VOTACIÓN SOBRE FUTUROS RETOS
     Bloque #vote, al final de la sección de la app (lo único que se añadió
     ahí). Solo se ve con un objetivo elegido (el CSS lo esconde sin
     <html data-m>) y con JavaScript: la pregunta y las tres opciones salen del
     objetivo (ids vq y vo1 a vo3 del script "1.1b"). Un toque = un voto: queda
     marcada la opción, las demás se desactivan, aparece el agradecimiento
     (#vok) y el foco pasa a él. Se recuerda por objetivo mientras dure la
     visita (sessionStorage, clave "vt_" + código). No pide ningún dato
     personal, no bloquea nada de la página y no dice que el voto se haya
     "registrado".
     Qué se hace con el voto: HOY solo se anota el evento
     challenge_vote_completed (código del objetivo + número de opción 1 a 3,
     nunca el texto de la opción) y, si CONFIG.voteEndpoint tiene una dirección,
     se envía allí { objetivo, opcion } sin esperar respuesta. Con la dirección
     vacía (como está hoy) el voto NO se guarda en ningún servidor.
     CONFIG.voteShow = false esconde la votación del todo.
     ======================================================================== */
  function initVote() {
    const box = byId('vote');
    const thanks = byId('vok');
    if (!box || !thanks) return;
    if (!CONFIG.voteShow) {
      box.hidden = true;
      return;
    }
    const options = qsa('#vote .vopt');
    if (!options.length) return;

    // Voto de esta visita para el objetivo actual: 0 = todavía no ha votado
    const stored = () => {
      const code = objectiveCode();
      return code ? parseInt(store.get('vt_' + code), 10) || 0 : 0;
    };

    const paint = () => {
      const choice = stored();
      options.forEach((btn, i) => {
        btn.setAttribute('aria-pressed', choice === i + 1 ? 'true' : 'false');
        btn.disabled = choice > 0;
      });
      thanks.hidden = !choice;
    };

    // Envío opcional (solo si hay dirección): sin esperar respuesta y sin mostrar errores
    const postVote = (code, n) => {
      if (!CONFIG.voteEndpoint || !window.fetch) return;
      try {
        fetch(CONFIG.voteEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ objetivo: code, opcion: n }),
          keepalive: true
        }).catch(() => { /* sin respuesta: la página sigue igual */ });
      } catch (e) { /* sin envío */ }
    };

    options.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const code = objectiveCode();
        if (!code || stored()) return; // sin objetivo no hay votación, y es un voto por objetivo
        store.set('vt_' + code, String(i + 1));
        paint();
        replay(thanks, 'chg');
        thanks.setAttribute('tabindex', '-1'); // la opción se desactivó: el foco pasa al agradecimiento
        thanks.focus({ preventScroll: true });
        trackExp('challenge_vote_completed', { opcion: i + 1 });
        if (once('iv_' + code)) trackExp('interaction_completed', { tipo: 'voto' });
        postVote(code, i + 1);
      });
    });

    paint();
    onChange(paint); // si cambia el objetivo: se muestra su votación (con su voto, si ya votó)
  }


  /* ========================================================================
     20 · ARRANQUE
     Cada módulo corre aislado con safe(): si uno falla, los demás siguen.
     El amanecer se pinta al final, cuando todo lo demás ya existe.
     ======================================================================== */
  function boot() {
    safe('efectos', wakeEffects);
    safe('enlaces', initLinks);
    safe('aparición', initReveal);
    safe('fotos', initPhotos);
    safe('carrusel', initCarousel);
    safe('anillo', initRing);
    safe('puntos', initDots);
    const quiz = safe('cuestionario', initQuiz);
    safe('pasos', initStepIndicator);
    const sunrise = safe('amanecer', initSunrise);
    safe('ciclo', initRelight);
    safe('etapa', initEvolution);
    safe('formulario', () => initForm(quiz));
    safe('barra', initDock);
    safe('video', initVideo);
    safe('teléfono', initPhone);
    safe('tarjetas', initTilt);
    safe('partículas', initParticles);
    safe('pausa', initMotionToggle);
    safe('objetivo', initObjective);
    safe('votación', initVote);
    if (sunrise) sunrise.update();
  }

  boot();
})();
