// GoblinD — Portafolio Pixel Art y Animación (ES / EN)

// INTERRUPTOR DE DISPONIBILIDAD: 'available' | 'limited' | 'unavailable'
const AVAILABILITY = 'limited';

const BIRTH_DATE = { year: 1994, month: 6, day: 28 };
const PAGE_HASHES = ['inicio', 'portafolio', 'perfil', 'colaborar'];

function getCurrentAge() {
  const today = new Date();
  let age = today.getFullYear() - BIRTH_DATE.year;
  const monthDiff = today.getMonth() + 1 - BIRTH_DATE.month;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < BIRTH_DATE.day)) {
    age -= 1;
  }
  return age;
}

// Portafolio autorizado (27 piezas) distribuido en filas exactas de 4 columnas
const PIXEL_WORKS = [
  { file: 'interpreter.gif', size: 'size-hero' },     // 1408x1088
  { file: 'plant.gif', size: 'size-tall' },           // 240x320
  { file: 'ghost.gif', size: 'size-std' },            // 192x192
  { file: 'guitar.gif', size: 'size-std' },           // 135x136

  { file: 'screen-5.gif', size: 'size-hero' },        // 2560x1440
  { file: 'bunny-test.gif', size: 'size-hero' },      // 384x384

  { file: 'ferox.gif', size: 'size-hero' },           // 800x800
  { file: 'tv-all.gif', size: 'size-tall' },          // 480x640
  { file: 'soldado.gif', size: 'size-std' },          // 400x320
  { file: 'gnome.gif', size: 'size-std' },            // 480x480

  { file: 'walls-level-1.gif', size: 'size-wide' },   // 800x390
  { file: 'coche.gif?v=2', size: 'size-std' },        // 640x640 (Coche - copia)
  { file: 'soccer-player.gif', size: 'size-std' },    // 480x480

  { file: 'gunslinger.gif', size: 'size-hero' },      // 800x800
  { file: 'primeape.gif', size: 'size-hero' },        // 1000x1000

  { file: 'risa-hd.gif', size: 'size-hero' },         // 800x800 (grande, sin recorte)
  { file: 'ed2.gif', size: 'size-hero' },             // 1300x1300

  { file: 'rat-preview.gif', size: 'size-wide' },     // 700x470
  { file: 'pulpo.gif', size: 'size-std' },            // 640x640
  { file: 'lizardmen.gif', size: 'size-std' },        // 640x640

  { file: 'mage.gif', size: 'size-hero' },            // 960x960
  { file: 'celebration.gif', size: 'size-std' },      // 640x640
  { file: 'robot.gif', size: 'size-std' },            // 480x480
  { file: 'bunny.gif', size: 'size-std' },            // 400x400
  { file: 'preview.gif', size: 'size-std' },          // 630x630

  { file: 'fuentes-goal.gif', size: 'size-wide' },    // 320x240
  { file: 'export2.gif', size: 'size-wide' },         // 400x320
];

const I18N = {
  es: {
    'nav.home': 'Inicio',
    'nav.portfolio': 'Portafolio',
    'nav.profile': 'Sobre mí',
    'nav.collab': 'Colaborar',
    'header.status': 'DISPONIBLE',
    'header.statusLimited': 'DISP. LIMITADA',
    'header.statusUnavailable': 'NO DISPONIBLE',
    'hero.eyebrow': 'PIXEL ART Y ANIMACIÓN 2D',
    'hero.desc': 'Diseño y animación de sprites, personajes y assets en pixel art para videojuegos.',
    'hero.ctaPortfolio': 'Ver portafolio',
    'hero.ctaContact': 'Colaborar',
    'hero.metaRoleLabel': 'ESPECIALIDAD',
    'hero.metaRoleValue': 'Animación / Sidescroller',
    'hero.metaRangeLabel': 'RANGO',
    'hero.metaRangeValue': '16 px - 64 px (esp. 16 px)',
    'hero.metaToolLabel': 'HERRAMIENTA',
    'card.active': 'ACTIVO',
    'card.sinceLabel': 'DESDE',
    'card.ageLabel': 'EDAD',
    'card.langLabel': 'IDIOMAS',
    'portfolio.title': 'Portafolio',
    'portfolio.sub': 'Haz clic en cualquier pieza para verla ampliada.',
    'profile.index': 'PERFIL',
    'profile.title': 'Sobre mí y especialidad',
    'about.tag': 'SOBRE MÍ',
    'about.bio': (age) =>
      `Soy Paul Durán (GoblinD), tengo ${age} años y vivo en México. Anteriormente trabajé como docente y desde 2021 trabajo como freelancer en pixel art y animación para videojuegos, actualmente a tiempo completo. Mi fortaleza principal es la animación y busco colaboraciones a largo plazo.`,
    'about.games': 'Fuera del trabajo juego un montón de videojuegos, toco música y leo fantasía.',
    'about.factLoc': 'UBICACIÓN',
    'about.factLocVal': 'México (UTC-6)',
    'about.factLang': 'IDIOMAS',
    'about.factLangVal': 'Español nativo. Inglés: lectura, escritura y escucha fluidos; hablado conversacional.',
    'specs.title': 'ESPECIALIDAD Y FORMATO',
    'specs.resLabel': 'RESOLUCIÓN',
    'specs.resVal': '16 px a 64 px (especializado en 16 px)',
    'specs.perspLabel': 'PERSPECTIVA',
    'specs.perspVal': 'Sidescroller (principal) · Top-down · Isométrico',
    'specs.toolLabel': 'HERRAMIENTA Y ENTREGA',
    'specs.groupAssets': 'ASSETS Y ANIMACIONES',
    'contact.index': 'COLABORAR',
    'contact.title': '¿Colaboramos en tu proyecto?',
    'contact.desc': 'Si necesitas pixel art o animación 2D para tu videojuego, puedes escribirme por correo, Discord o X.',
    'contact.emailLabel': 'CORREO',
    'contact.copy': 'Copiar',
    'contact.copyUser': 'Copiar usuario',
    'contact.copied': '✓ Copiado',
    'contact.send': 'Escribir ↗',
    'contact.open': 'Abrir perfil ↗',
    'contact.note': 'Comunicación por texto en español e inglés · Buscando colaboraciones a largo plazo en videojuegos.',
    'toast.emailCopied': 'Correo copiado: goblin.pxl@gmail.com',
    'toast.discordCopied': 'Discord copiado: goblindl.',
    'toast.blocked': 'Las imágenes están protegidas.',
    'lightbox.prev': '← Anterior',
    'lightbox.next': 'Siguiente →',
    pageNames: ['Inicio', 'Portafolio', 'Sobre mí', 'Colaborar'],
    assetPills: ['Animación (fortaleza)', 'Diseño de personajes', 'Subpixeling', 'Detalles mejorados', 'Tilesets', 'Props', 'Sidescroller', 'Top-down', 'Isométrico'],
  },
  en: {
    'nav.home': 'Home',
    'nav.portfolio': 'Portfolio',
    'nav.profile': 'About me',
    'nav.collab': 'Collaborate',
    'header.status': 'AVAILABLE',
    'header.statusLimited': 'LIMITED AVAILABILITY',
    'header.statusUnavailable': 'UNAVAILABLE',
    'hero.eyebrow': 'PIXEL ART & 2D ANIMATION',
    'hero.desc': 'Sprite design, character animation, and pixel art assets for video games.',
    'hero.ctaPortfolio': 'View portfolio',
    'hero.ctaContact': 'Collaborate',
    'hero.metaRoleLabel': 'SPECIALTY',
    'hero.metaRoleValue': 'Animation / Sidescroller',
    'hero.metaRangeLabel': 'RESOLUTION',
    'hero.metaRangeValue': '16 px - 64 px (spec. 16 px)',
    'hero.metaToolLabel': 'TOOL',
    'card.active': 'ACTIVE',
    'card.sinceLabel': 'SINCE',
    'card.ageLabel': 'AGE',
    'card.langLabel': 'LANGUAGES',
    'portfolio.title': 'Portfolio',
    'portfolio.sub': 'Click any piece to view it larger.',
    'profile.index': 'PROFILE',
    'profile.title': 'About me & specialty',
    'about.tag': 'ABOUT ME',
    'about.bio': (age) =>
      `I'm Paul Durán (GoblinD), ${age}, based in Mexico. I previously worked as a teacher and have been working as a freelance pixel artist and game animator since 2021, now full-time. Animation is my core strength, and I am looking for long-term collaborations.`,
    'about.games': 'Outside of work, I play a lot of video games, play music, and read fantasy.',
    'about.factLoc': 'LOCATION',
    'about.factLocVal': 'Mexico (UTC-6)',
    'about.factLang': 'LANGUAGES',
    'about.factLangVal': 'Spanish (native). English: fluent reading, writing, and listening; conversational speaking.',
    'specs.title': 'SPECIALTY & FORMAT',
    'specs.resLabel': 'RESOLUTION',
    'specs.resVal': '16 px to 64 px (specialized in 16 px)',
    'specs.perspLabel': 'PERSPECTIVE',
    'specs.perspVal': 'Sidescroller (primary) · Top-down · Isometric',
    'specs.toolLabel': 'TOOL & DELIVERABLES',
    'specs.groupAssets': 'ASSETS & ANIMATIONS',
    'contact.index': 'COLLABORATE',
    'contact.title': 'Want to collaborate on your game?',
    'contact.desc': 'If you need pixel art or 2D animation for your game, feel free to reach out via email, Discord, or X.',
    'contact.emailLabel': 'EMAIL',
    'contact.copy': 'Copy',
    'contact.copyUser': 'Copy handle',
    'contact.copied': '✓ Copied',
    'contact.send': 'Send email ↗',
    'contact.open': 'Open profile ↗',
    'contact.note': 'Text communication in Spanish and English · Looking for long-term game collaborations.',
    'toast.emailCopied': 'Email copied: goblin.pxl@gmail.com',
    'toast.discordCopied': 'Discord copied: goblindl.',
    'toast.blocked': 'Images are protected.',
    'lightbox.prev': '← Previous',
    'lightbox.next': 'Next →',
    pageNames: ['Home', 'Portfolio', 'About me', 'Collaborate'],
    assetPills: ['Animation (core strength)', 'Character design', 'Subpixeling', 'Enhanced details', 'Tilesets', 'Props', 'Sidescroller', 'Top-down', 'Isometric'],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Edad automática y año
  const age = getCurrentAge();
  const ageCardEl = document.getElementById('dynamicAgeCard');
  if (ageCardEl) ageCardEl.textContent = String(age);

  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  // 2. Estado de idioma (inglés por defecto; solo se guarda si el usuario cambia manualmente)
  const savedLang = localStorage.getItem('goblind_lang_pref');
  let currentLang = savedLang === 'es' || savedLang === 'en' ? savedLang : 'en';

  const pagesTrack = document.getElementById('pagesTrack');
  const pagesViewport = document.getElementById('pagesViewport');
  const pagePrev = document.getElementById('pagePrev');
  const pageNext = document.getElementById('pageNext');
  const prevLabel = document.getElementById('prevLabel');
  const nextLabel = document.getElementById('nextLabel');
  const navLinks = document.querySelectorAll('.main-nav [data-go-page]');
  const railDots = document.querySelectorAll('.rail-dot');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const totalPages = PAGE_HASHES.length;

  let activePage = 0;

  function updateRailLabels() {
    const names = I18N[currentLang].pageNames;
    if (pagePrev) pagePrev.disabled = activePage === 0;
    if (pageNext) pageNext.disabled = activePage === totalPages - 1;
    if (prevLabel) prevLabel.textContent = activePage > 0 ? names[activePage - 1] : names[0];
    if (nextLabel) nextLabel.textContent = activePage < totalPages - 1 ? names[activePage + 1] : names[totalPages - 1];
  }

  function goToPage(index, updateHash = true) {
    activePage = Math.max(0, Math.min(totalPages - 1, index));
    if (pagesTrack) {
      pagesTrack.style.transform = `translateX(-${activePage * 100}%)`;
    }

    navLinks.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.goPage) === activePage);
    });
    railDots.forEach((dot) => {
      dot.classList.toggle('active', Number(dot.dataset.goPage) === activePage);
    });

    if (updateHash) {
      history.replaceState(null, '', `#${PAGE_HASHES[activePage]}`);
    }
    updateRailLabels();
  }

  document.querySelectorAll('[data-go-page]').forEach((el) => {
    el.addEventListener('click', () => {
      goToPage(Number(el.dataset.goPage));
      mainNav?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  pagePrev?.addEventListener('click', () => goToPage(activePage - 1));
  pageNext?.addEventListener('click', () => goToPage(activePage + 1));

  // Swipe horizontal táctil sin interferir con el scroll vertical
  if (pagesViewport) {
    let startX = 0;
    let startY = 0;
    pagesViewport.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    pagesViewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goToPage(dx < 0 ? activePage + 1 : activePage - 1);
      }
    }, { passive: true });
  }

  // 3. Idioma (inglés por defecto + botón EN / ES)
  function applyLanguage(lang, persist = false) {
    currentLang = lang;
    if (persist) {
      localStorage.setItem('goblind_lang_pref', lang);
    }
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    const bioEl = document.getElementById('aboutBioText');
    if (bioEl) bioEl.textContent = dict['about.bio'](age);

    const assetPills = document.getElementById('assetPills');
    if (assetPills) {
      assetPills.innerHTML = dict.assetPills.map((t) => `<span>${t}</span>`).join('');
    }

    const statusPill = document.getElementById('statusPill');
    const statusLabel = document.getElementById('statusLabel');
    if (statusPill && statusLabel) {
      statusPill.classList.toggle('is-limited', AVAILABILITY === 'limited');
      statusPill.classList.toggle('is-unavailable', AVAILABILITY === 'unavailable');
      if (AVAILABILITY === 'limited') {
        statusLabel.textContent = dict['header.statusLimited'];
      } else if (AVAILABILITY === 'unavailable') {
        statusLabel.textContent = dict['header.statusUnavailable'];
      } else {
        statusLabel.textContent = dict['header.status'];
      }
    }

    document.querySelectorAll('[data-lang-label]').forEach((el) => {
      el.classList.toggle('active', el.dataset.langLabel === lang);
    });

    updateRailLabels();
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'es' ? 'en' : 'es', true);
  });

  // 4. Galería dinámica (sin tags ni nombres)
  const galleryEl = document.getElementById('pixelGallery');
  if (galleryEl) {
    galleryEl.innerHTML = PIXEL_WORKS.map(
      (item, idx) => `
        <button
          type="button"
          class="pixel-tile protected-media ${item.size}"
          data-index="${idx}"
          aria-label="Pixel art ${idx + 1}"
        >
          <img src="assets/pixel/${item.file}" alt="GoblinD Pixel Art" loading="lazy" draggable="false" />
          <div class="img-shield" aria-hidden="true"></div>
          <span class="pixel-zoom-hint mono">↗</span>
        </button>
      `
    ).join('');
  }

  // 5. Toast + protección de imágenes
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
    if (e.target.closest('.protected-media') || e.target.tagName === 'IMG') {
      e.preventDefault();
      showToast(I18N[currentLang]['toast.blocked']);
    }
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.closest('.protected-media') || e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });

  // 6. Menú móvil
  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // 7. Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxIndex = document.getElementById('lightboxIndex');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIdx = 0;

  function openLightbox(idx) {
    currentIdx = (idx + PIXEL_WORKS.length) % PIXEL_WORKS.length;
    const item = PIXEL_WORKS[currentIdx];
    lightboxImg.src = `assets/pixel/${item.file}`;
    lightboxIndex.textContent = `${String(currentIdx + 1).padStart(2, '0')} / ${String(PIXEL_WORKS.length).padStart(2, '0')}`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (galleryEl && lightbox) {
    galleryEl.addEventListener('click', (e) => {
      const tile = e.target.closest('.pixel-tile');
      if (!tile) return;
      openLightbox(Number(tile.dataset.index));
    });

    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    lightboxPrev?.addEventListener('click', () => openLightbox(currentIdx - 1));
    lightboxNext?.addEventListener('click', () => openLightbox(currentIdx + 1));

    // Gestos táctiles (izquierda/derecha y arriba/abajo) en el visor
    const lightboxStage = document.getElementById('lightboxStage');
    if (lightboxStage) {
      let lbStartX = 0;
      let lbStartY = 0;

      lightboxStage.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        lbStartX = e.touches[0].clientX;
        lbStartY = e.touches[0].clientY;
      }, { passive: true });

      lightboxStage.addEventListener('touchend', (e) => {
        e.stopPropagation();
        const dx = e.changedTouches[0].clientX - lbStartX;
        const dy = e.changedTouches[0].clientY - lbStartY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        const threshold = 40;

        if (Math.max(absX, absY) < threshold) return;

        if (absX >= absY) {
          // Izquierda -> siguiente, Derecha -> anterior
          openLightbox(dx < 0 ? currentIdx + 1 : currentIdx - 1);
        } else {
          // Arriba -> siguiente, Abajo -> anterior
          openLightbox(dy < 0 ? currentIdx + 1 : currentIdx - 1);
        }
      }, { passive: true });

      // Rueda del ratón en el visor (PC)
      let wheelLock = false;
      lightboxStage.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (wheelLock) return;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (Math.abs(delta) < 12) return;
        wheelLock = true;
        openLightbox(delta > 0 ? currentIdx + 1 : currentIdx - 1);
        setTimeout(() => { wheelLock = false; }, 220);
      }, { passive: false });
    }
  }

  // Navegación por teclado
  document.addEventListener('keydown', (e) => {
    if (lightbox?.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        openLightbox(currentIdx - 1);
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        openLightbox(currentIdx + 1);
      }
      return;
    }

    if (e.key === 'ArrowLeft') goToPage(activePage - 1);
    if (e.key === 'ArrowRight') goToPage(activePage + 1);
  });

  // 9. Copiar correo y Discord
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyDiscordBtn = document.getElementById('copyDiscordBtn');

  async function copyText(text, btn, defaultKey, toastKey) {
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        btn.textContent = I18N[currentLang]['contact.copied'];
        setTimeout(() => {
          btn.textContent = I18N[currentLang][defaultKey];
        }, 1800);
      }
      showToast(I18N[currentLang][toastKey]);
    } catch {
      showToast(text);
    }
  }

  copyEmailBtn?.addEventListener('click', () =>
    copyText('goblin.pxl@gmail.com', copyEmailBtn, 'contact.copy', 'toast.emailCopied')
  );

  copyDiscordBtn?.addEventListener('click', () =>
    copyText('goblindl.', copyDiscordBtn, 'contact.copyUser', 'toast.discordCopied')
  );

  // 10. Spotlight sutil
  document.querySelectorAll('[data-spotlight]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Inicializar idioma y sección por hash
  applyLanguage(currentLang);
  const initialHash = window.location.hash.replace('#', '');
  const hashIdx = PAGE_HASHES.indexOf(initialHash);
  goToPage(hashIdx >= 0 ? hashIdx : 0, false);
});
