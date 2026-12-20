// GoblinD — Portafolio Pixel Art y Animación (ES / EN)

// INTERRUPTOR DE DISPONIBILIDAD: 'available' | 'limited' | 'unavailable'
const AVAILABILITY = 'limited';

const BIRTH_DATE = { year: 1994, month: 6, day: 28 };
const EMAIL = 'goblin.pxl@gmail.com';
const DISCORD = 'goblindl.';

function getCurrentAge() {
  const today = new Date();
  let age = today.getFullYear() - BIRTH_DATE.year;
  const monthDiff = today.getMonth() + 1 - BIRTH_DATE.month;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < BIRTH_DATE.day)) {
    age -= 1;
  }
  return age;
}

// Portafolio (27 piezas) agrupado en tres tiras, como un spritesheet.
// w/h = proporción real del GIF; bg = color de fondo de la pieza (para la carga y el visor).
const RUNS = [
  {
    key: 'characters',
    items: [
      { file: 'interpreter.gif', w: 1408, h: 1088, bg: '#7cad79', big: true },
      { file: 'celebration.gif', w: 640, h: 640, bg: '#cbb8d0' },
      { file: 'bunny.gif', w: 400, h: 400, bg: '#ff9757' },
      { file: 'guitar.gif', w: 135, h: 136, bg: '#282c38' },
      { file: 'risa-hd.gif', w: 800, h: 800, bg: '#8ea8bb' },
      { file: 'soccer-player.gif', w: 480, h: 480, bg: '#119955' },
      { file: 'gunslinger.gif', w: 800, h: 800, bg: '#000000' },
      { file: 'soldado.gif', w: 400, h: 320, bg: '#a0b0ad' },
      { file: 'mage.gif', w: 960, h: 960, bg: '#000000' },
      { file: 'robot.gif', w: 480, h: 480, bg: '#3b425d' },
      { file: 'ed2.gif', w: 1300, h: 1300, bg: '#301d1c' },
    ],
  },
  {
    key: 'creatures',
    items: [
      { file: 'ferox.gif', w: 800, h: 800, bg: '#004179', big: true },
      { file: 'primeape.gif', w: 1000, h: 1000, bg: '#92e8c0' },
      { file: 'lizardmen.gif', w: 640, h: 640, bg: '#e8ac5a' },
      { file: 'pulpo.gif', w: 640, h: 640, bg: '#3c9aab' },
      { file: 'preview.gif', w: 630, h: 630, bg: '#47578b' },
      { file: 'ghost.gif', w: 192, h: 192, bg: '#36adc7' },
      { file: 'gnome.gif', w: 480, h: 480, bg: '#456130' },
      { file: 'export2.gif', w: 400, h: 320, bg: '#9cbab0' },
      { file: 'rat-preview.gif', w: 700, h: 470, bg: '#cbdbfc' },
    ],
  },
  {
    key: 'ingame',
    items: [
      { file: 'screen-5.gif', w: 2560, h: 1440, bg: '#080808', big: true },
      { file: 'bunny-test.gif', w: 384, h: 384, bg: '#36adc7' },
      { file: 'plant.gif', w: 240, h: 320, bg: '#2fbfcd' },
      { file: 'tv-all.gif', w: 480, h: 640, bg: '#36adc7' },
      { file: 'coche.gif?v=2', w: 640, h: 640, bg: '#4876bb' },
      { file: 'fuentes-goal.gif', w: 320, h: 240, bg: '#0bafe6' },
      { file: 'walls-level-1.gif', w: 800, h: 390, bg: '#15131f' },
    ],
  },
];

const PIXEL_WORKS = RUNS.flatMap((run) => run.items);

// Piezas ligeras para la tira animada de Colaborar
const STRIP_FILES = ['bunny.gif', 'ghost.gif', 'gnome.gif', 'celebration.gif', 'pulpo.gif', 'soccer-player.gif',
  'guitar.gif', 'robot.gif', 'coche.gif?v=2', 'primeape.gif', 'tv-all.gif', 'plant.gif', 'risa-hd.gif'];

const I18N = {
  es: {
    'nav.skip': 'Ir al trabajo',
    'nav.work': 'Trabajo',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.lang': 'English',
    'nav.langAria': 'Switch to English',
    'hero.title': 'Paul Durán anima pixel art para videojuegos.',
    'hero.who': 'GoblinD es Paul Durán, pixel artist freelance en México. A tiempo completo desde 2021.',
    'avail.available': 'Disponible para proyectos nuevos.',
    'avail.limited': 'Disponibilidad limitada: tomo pocos proyectos a la vez.',
    'avail.unavailable': 'Sin espacio por ahora. Escríbeme para más adelante.',
    services: ['Animación de personajes', 'Diseño de personajes', 'Criaturas y enemigos', 'Tilesets y props', 'Subpixeling y detalle'],
    'hero.format': 'De 16 a 64 px, sobre todo 16 px. Hecho en Aseprite; entrego spritesheets y GIFs.',
    'hero.cta': 'Empezar un proyecto',
    'work.title': 'Trabajo',
    'work.note': '27 animaciones y piezas. Abre cualquiera para verla a tamaño completo.',
    runs: { characters: 'Personajes', creatures: 'Criaturas', ingame: 'En juego' },
    'run.count': (n) => `${n} piezas`,
    'about.title': 'Sobre Paul',
    'about.bio': (age) =>
      `Tengo ${age} años y vivo en México. Fui docente y desde 2021 hago pixel art y animación para videojuegos como freelancer, hoy a tiempo completo. Lo mío es la animación, y busco colaboraciones largas.`,
    'about.games': 'Fuera del trabajo juego un montón de videojuegos, toco música y leo fantasía.',
    'about.basedLabel': 'Vive en',
    'about.basedVal': 'México (UTC-6)',
    'about.sinceLabel': 'Freelance desde',
    'about.ageLabel': 'Edad',
    'about.recordWord': 'El oficio',
    'about.makesTitle': 'Lo que hago',
    assets: ['Animación (mi fuerte)', 'Diseño de personajes', 'Subpixeling', 'Detalle mejorado', 'Tilesets', 'Props', 'Pantallas y niveles'],
    'about.formatTitle': 'Cómo lo hago',
    'about.resLabel': 'Resolución',
    'about.resVal': '16 a 64 px, sobre todo 16 px',
    'about.perspLabel': 'Perspectiva',
    'about.perspVal': 'Sidescroller; top-down, isométrico',
    'about.toolLabel': 'Herramienta',
    'about.deliverLabel': 'Entrega',
    'about.deliverVal': 'Spritesheets y GIFs',
    'about.langLabel': 'Idiomas',
    'about.langVal': 'Español nativo, inglés escrito fluido',
    'contact.title': '¿Haces un juego? Hablemos.',
    'contact.desc': 'Pixel art o animación 2D para tu videojuego: escríbeme por correo, Discord o X, en español o inglés.',
    'contact.emailLabel': 'Correo',
    'contact.copy': 'Copiar correo',
    'contact.copyUser': 'Copiar usuario',
    'contact.copied': 'Copiado',
    'contact.open': 'Abrir perfil',
    'contact.note': 'Comunicación por texto en español e inglés. Busco colaboraciones largas en videojuegos.',
    'footer.statement': 'Sprites, tiles y animación para videojuegos, dibujados en México.',
    'footer.top': 'Volver arriba',
    'footer.timeLabel': 'En México son las',
    'footer.invite': 'Empezar un proyecto',
    'mail.subject': 'Proyecto de pixel art',
    'mail.body': 'Hola Paul,\n\nTrabajo en un juego y necesito:\n\n- Tipo de assets / animaciones:\n- Resolución y perspectiva:\n- Fechas:\n\nGracias.',
    'toast.emailCopied': `Correo copiado: ${EMAIL}`,
    'toast.discordCopied': `Discord copiado: ${DISCORD}`,
    'toast.blocked': 'Las imágenes están protegidas.',
    'lightbox.prev': 'Anterior',
    'lightbox.next': 'Siguiente',
    'lightbox.close': 'Cerrar',
    'lightbox.count': (i, n) => `${i} de ${n}`,
    'tile.label': (i) => `Ver pieza ${i} en grande`,
  },
  en: {
    'nav.skip': 'Skip to the work',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.lang': 'Español',
    'nav.langAria': 'Cambiar a español',
    'hero.title': 'Paul Durán animates pixel art for games.',
    'hero.who': 'GoblinD is Paul Durán, a freelance pixel artist in Mexico. Full-time since 2021.',
    'avail.available': 'Open for new projects.',
    'avail.limited': 'Limited availability: I take a few projects at a time.',
    'avail.unavailable': 'Booked for now. Write to me for later dates.',
    services: ['Character animation', 'Character design', 'Creatures and enemies', 'Tilesets and props', 'Subpixel detail'],
    'hero.format': '16 to 64 px, mostly 16 px. Made in Aseprite, delivered as spritesheets and GIFs.',
    'hero.cta': 'Start a project',
    'work.title': 'Work',
    'work.note': '27 animations and pieces. Open any frame to see it full size.',
    runs: { characters: 'Characters', creatures: 'Creatures', ingame: 'In game' },
    'run.count': (n) => `${n} pieces`,
    'about.title': 'About Paul',
    'about.bio': (age) =>
      `I'm ${age} and live in Mexico. I used to teach, and since 2021 I have made pixel art and animation for games as a freelancer, now full-time. Animation is where I'm strongest, and I'm looking for long collaborations.`,
    'about.games': 'Outside of work I play a lot of video games, play music and read fantasy.',
    'about.basedLabel': 'Based in',
    'about.basedVal': 'Mexico (UTC-6)',
    'about.sinceLabel': 'Freelancing since',
    'about.ageLabel': 'Age',
    'about.recordWord': 'The craft',
    'about.makesTitle': 'What I make',
    assets: ['Animation (my strength)', 'Character design', 'Subpixeling', 'Enhanced detail', 'Tilesets', 'Props', 'Screens and levels'],
    'about.formatTitle': "How it's made",
    'about.resLabel': 'Resolution',
    'about.resVal': '16 to 64 px, mostly 16 px',
    'about.perspLabel': 'Perspective',
    'about.perspVal': 'Sidescroller; top-down, isometric',
    'about.toolLabel': 'Tool',
    'about.deliverLabel': 'Delivered as',
    'about.deliverVal': 'Spritesheets and GIFs',
    'about.langLabel': 'Languages',
    'about.langVal': 'Spanish (native), English (fluent in writing)',
    'contact.title': "Making a game? Let's talk.",
    'contact.desc': 'Pixel art or 2D animation for your game: write by email, Discord or X, in Spanish or English.',
    'contact.emailLabel': 'Email',
    'contact.copy': 'Copy address',
    'contact.copyUser': 'Copy handle',
    'contact.copied': 'Copied',
    'contact.open': 'Open profile',
    'contact.note': 'Text only, in Spanish or English. Looking for long-term game collaborations.',
    'footer.statement': 'Sprites, tiles and animation for games, drawn in Mexico.',
    'footer.top': 'Back to top',
    'footer.timeLabel': 'In Mexico it is',
    'footer.invite': 'Start a project',
    'mail.subject': 'Pixel art project',
    'mail.body': "Hi Paul,\n\nI'm working on a game and need:\n\n- Assets / animations:\n- Resolution and perspective:\n- Dates:\n\nThanks.",
    'toast.emailCopied': `Email copied: ${EMAIL}`,
    'toast.discordCopied': `Discord copied: ${DISCORD}`,
    'toast.blocked': 'Images are protected.',
    'lightbox.prev': 'Previous',
    'lightbox.next': 'Next',
    'lightbox.close': 'Close',
    'lightbox.count': (i, n) => `${i} of ${n}`,
    'tile.label': (i) => `View piece ${i} full size`,
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const age = getCurrentAge();

  const ageEl = document.getElementById('dynamicAge');
  if (ageEl) ageEl.textContent = String(age);

  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  // Idioma: inglés por defecto; solo se guarda si el usuario cambia manualmente
  const savedLang = localStorage.getItem('goblind_lang_pref');
  let currentLang = savedLang === 'es' || savedLang === 'en' ? savedLang : 'en';

  // 1. Hoja de sprites
  const galleryEl = document.getElementById('pixelGallery');
  if (galleryEl) {
    let idx = 0;
    galleryEl.innerHTML = RUNS.map((run) => {
      const tiles = run.items.map((item) => {
        const i = idx++;
        return `
          <button type="button" class="frame-tile protected-media${item.big ? ' size-big' : ''}"
            data-index="${i}" style="--ar:${item.w} / ${item.h}; --tile-bg:${item.bg}">
            <img src="assets/pixel/${item.file}" alt="" width="${item.w}" height="${item.h}"
              loading="${i < 6 ? 'eager' : 'lazy'}" decoding="async" draggable="false" />
          </button>`;
      });
      // la pieza grande a la izquierda; el resto fluye en filas a su lado
      const [lead, ...rest] = tiles;
      return `
        <div class="run" data-run="${run.key}">
          <h3 class="run-title"><span class="run-name"></span><span class="run-count"></span></h3>
          <div class="run-frames">${lead}<div class="run-rest">${rest.join('')}</div></div>
        </div>`;
    }).join('');
  }

  // 2. Tira animada (duplicada para el bucle sin costura)
  const stripTrack = document.getElementById('stripTrack');
  if (stripTrack) {
    const imgs = STRIP_FILES.map((f) => `<img src="assets/pixel/${f}" alt="" loading="lazy" draggable="false" />`).join('');
    stripTrack.innerHTML = imgs + imgs;
  }

  // 3. Aplicar idioma
  function mailtoHref() {
    const d = I18N[currentLang];
    return `mailto:${EMAIL}?subject=${encodeURIComponent(d['mail.subject'])}&body=${encodeURIComponent(d['mail.body'])}`;
  }

  function applyLanguage(lang, persist = false) {
    currentLang = lang;
    if (persist) localStorage.setItem('goblind_lang_pref', lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (typeof value === 'string') el.textContent = value;
    });

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.lang = lang === 'en' ? 'es' : 'en';
      langToggle.setAttribute('aria-label', dict['nav.langAria']);
    }

    const bioEl = document.getElementById('aboutBioText');
    if (bioEl) bioEl.textContent = dict['about.bio'](age);

    const fill = (id, items) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = items.map((t) => `<li>${t}</li>`).join('');
    };
    fill('serviceList', dict.services);
    fill('assetList', dict.assets);

    const availText = document.getElementById('availText');
    const availMark = document.getElementById('availMark');
    if (availText) availText.textContent = dict[`avail.${AVAILABILITY}`] || dict['avail.available'];
    if (availMark) {
      availMark.classList.toggle('is-available', AVAILABILITY === 'available');
      availMark.classList.toggle('is-unavailable', AVAILABILITY === 'unavailable');
    }

    document.querySelectorAll('.run').forEach((runEl) => {
      const run = RUNS.find((r) => r.key === runEl.dataset.run);
      runEl.querySelector('.run-name').textContent = dict.runs[run.key];
      runEl.querySelector('.run-count').textContent = dict['run.count'](run.items.length);
    });

    document.querySelectorAll('.frame-tile').forEach((tile) => {
      tile.setAttribute('aria-label', dict['tile.label'](Number(tile.dataset.index) + 1));
    });

    ['heroCta', 'footerCta'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = mailtoHref();
    });

    if (lightbox?.classList.contains('open')) updateLightboxCount();
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'es' ? 'en' : 'es', true);
  });

  // 4. Toast + protección de imágenes
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.protected-media, .strip, .tile-mark') || e.target.tagName === 'IMG') {
      e.preventDefault();
      showToast(I18N[currentLang]['toast.blocked']);
    }
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.closest('.protected-media') || e.target.tagName === 'IMG') e.preventDefault();
  });

  // 5. Visor: la pieza a pantalla completa, sobre su propio color
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxIndex = document.getElementById('lightboxIndex');
  let currentIdx = 0;
  let lastFocus = null;

  function updateLightboxCount() {
    lightboxIndex.textContent = I18N[currentLang]['lightbox.count'](currentIdx + 1, PIXEL_WORKS.length);
  }

  function showPiece(idx) {
    currentIdx = (idx + PIXEL_WORKS.length) % PIXEL_WORKS.length;
    const item = PIXEL_WORKS[currentIdx];
    lightboxImg.src = `assets/pixel/${item.file}`;
    lightboxImg.width = item.w;
    lightboxImg.height = item.h;
    lightbox.style.setProperty('--viewer-bg', item.bg);
    updateLightboxCount();
  }

  function openLightbox(idx) {
    lastFocus = document.activeElement;
    showPiece(idx);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('lightboxNext')?.focus({ preventScroll: true });
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus({ preventScroll: true });
  }

  if (galleryEl && lightbox) {
    galleryEl.addEventListener('click', (e) => {
      const tile = e.target.closest('.frame-tile');
      if (tile) openLightbox(Number(tile.dataset.index));
    });

    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target === el || el.tagName === 'BUTTON') closeLightbox();
      });
    });

    document.getElementById('lightboxPrev')?.addEventListener('click', () => showPiece(currentIdx - 1));
    document.getElementById('lightboxNext')?.addEventListener('click', () => showPiece(currentIdx + 1));

    // Gestos táctiles en el visor
    const stage = document.getElementById('lightboxStage');
    if (stage) {
      let sx = 0;
      let sy = 0;
      stage.addEventListener('touchstart', (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });

      stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        const ax = Math.abs(dx);
        const ay = Math.abs(dy);
        if (Math.max(ax, ay) < 40) return;
        if (ax >= ay) showPiece(dx < 0 ? currentIdx + 1 : currentIdx - 1);
        else showPiece(dy < 0 ? currentIdx + 1 : currentIdx - 1);
      }, { passive: true });

      // Rueda del ratón (PC)
      let wheelLock = false;
      stage.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (wheelLock) return;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (Math.abs(delta) < 12) return;
        wheelLock = true;
        showPiece(delta > 0 ? currentIdx + 1 : currentIdx - 1);
        setTimeout(() => { wheelLock = false; }, 220);
      }, { passive: false });
    }
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); showPiece(currentIdx - 1); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); showPiece(currentIdx + 1); }
    if (e.key === 'Tab') {
      // mantener el foco dentro del visor
      const focusables = [...lightbox.querySelectorAll('button')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // 6. Copiar correo y Discord
  async function copyText(text, btn, defaultKey, toastKey) {
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        btn.textContent = I18N[currentLang]['contact.copied'];
        setTimeout(() => { btn.textContent = I18N[currentLang][defaultKey]; }, 1800);
      }
      showToast(I18N[currentLang][toastKey]);
    } catch {
      showToast(text);
    }
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyDiscordBtn = document.getElementById('copyDiscordBtn');
  copyEmailBtn?.addEventListener('click', () => copyText(EMAIL, copyEmailBtn, 'contact.copy', 'toast.emailCopied'));
  copyDiscordBtn?.addEventListener('click', () => copyText(DISCORD, copyDiscordBtn, 'contact.copyUser', 'toast.discordCopied'));

  // 7. Hora local en México (UTC-6)
  const clock = document.getElementById('localClock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Mexico_City' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }

  // 8. Entradas escalonadas al hacer scroll (el contenido es visible sin JS)
  document.querySelectorAll('section, footer').forEach((section) => {
    section.querySelectorAll('[data-reveal]').forEach((el, i) => el.style.setProperty('--i', String(i)));
  });
  document.querySelectorAll('.run-frames').forEach((row) => {
    row.querySelectorAll('.frame-tile').forEach((el, i) => el.style.setProperty('--i', String(Math.min(i, 10))));
  });

  const revealables = document.querySelectorAll('[data-reveal], .frame-tile');
  const settle = (el) => {
    el.classList.add('is-in');
    if (el.classList.contains('frame-tile')) {
      setTimeout(() => el.classList.add('is-settled'), 1600);
    }
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(settle);
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        settle(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealables.forEach((el) => io.observe(el));
  }

  applyLanguage(currentLang);
});
