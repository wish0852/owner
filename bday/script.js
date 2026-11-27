/* ============================================================
   Sumaiya's Birthday — interaction & configuration
   ✦ EDIT EVERYTHING YOU WANT IN THE CONFIG BLOCK BELOW ✦
   ============================================================ */
'use strict';

const CONFIG = {
  /* ---- Names ---- */
  herName: 'Sumaiya Shabir',
  herFirstName: 'Sumaiya',
  hisName: 'Musaib Shakeel',
  hisFirstName: 'Musaib',

  /* ---- Birthday date (month is 1–12) ---- */
  birthday: { month: 12, day: 10 },

  /* ---- Words ---- */
  subtitle: 'Today is all about you, my beautiful girl.',
  surpriseText: 'This little world was built with one thought in mind — to make you smile. Every page is a piece of my heart.',
  cakeMessages: {
    initial: 'Close your eyes. Think of everything that makes you smile. ✨',
    wishing: 'Make your wish, Sumaiya… the stars are listening. ✨',
    blown: 'Your wish is on its way. Now let’s celebrate! 🎉',
    cut: 'Happy Birthday, Sumaiya! May every slice be sweeter than the last. ❤️'
  },
  finaleMessage: 'Sumaiya, you deserve all the happiness, love and beautiful moments in this world. Happy Birthday, My Love! ❤️',
  finalCard: {
    title: 'You are my favourite everything.',
    body: 'If life is a story, then you are the chapter I never want to end. Thank you for being you, for being mine, and for making my world softer and brighter. I would choose you in every lifetime. ❤️',
    sign: 'Forever with love, Musaib ❤️'
  },
  secretMessage: 'You are the best thing that ever happened to me. Never forget it. ♥',

  /* ---- The letter (edit freely) ---- */
  letter: {
    salutation: 'My dearest Sumaiya,',
    paragraphs: [
      'Today, the world pauses for a moment just to celebrate you. I keep thinking about how lucky I am — that your smile found its way into my days, that your laugh became my favourite sound, and that your name feels like the most beautiful thing I have ever known.',
      'If I could give you anything today, it would be a little pocket of happiness you could carry everywhere: mornings that feel soft, nights that feel safe, and the quiet certainty that someone is always cheering for you. That someone is me. Always.',
      'You deserve flowers for no reason, candles every time you close your eyes, and a love that never makes you doubt your worth. You deserve the kind of beautiful that needs no filter, and someone who sees it even on your most ordinary days.',
      'So here’s to you, Sumaiya — my favourite thought, my softest landing place, my most beautiful wish come true. May this year be gentle with you, and may every good thing find its way back to you, doubled.',
      'Happy birthday, my love.'
    ],
    signature: 'With lots of love,<br><strong>Musaib ❤️</strong>'
  },

  /* ---- Gallery — replace `src` with your own photos in assets/images ---- */
  gallery: [
    { src: 'assets/images/01-rose-bouquet.jpg', caption: 'A beautiful memory', alt: 'Aesthetic photograph of a bouquet of pink roses' },
    { src: 'assets/images/02-blush-rose.jpg', caption: 'Soft as your smile', alt: 'Aesthetic close-up of a blush pink rose' },
    { src: 'assets/images/03-pink-bouquet.jpg', caption: 'Special moments', alt: 'Aesthetic arrangement of pink flowers and eucalyptus' },
    { src: 'assets/images/04-rose-petals.jpg', caption: 'Every little petal', alt: 'Aesthetic photograph of soft pink rose petals' },
    { src: 'assets/images/05-petal-dew.jpg', caption: 'Morning light', alt: 'Aesthetic photograph of pink petals with tiny drops of water' },
    { src: 'assets/images/06-flowers-fabric.jpg', caption: 'Forever special', alt: 'Aesthetic still life of pink flowers on pink fabric' },
    { src: 'assets/images/07-golden-couple.jpg', caption: 'Golden hour', alt: 'Aesthetic photograph of a couple embracing in warm evening light' },
    { src: 'assets/images/08-sunset-couple.jpg', caption: 'Two hearts, one sky', alt: 'Aesthetic photograph of a couple at sunset by the sea' },
    { src: 'assets/images/09-pink-sunset.jpg', caption: 'The sky blushes', alt: 'Aesthetic photograph of a pink and purple sunset over the sea' },
    { src: 'assets/images/10-celebration-cake.jpg', caption: 'Candles & dreams', alt: 'Aesthetic photograph of a pink birthday cake with flowers and candles' },
    { src: 'assets/images/11-heart-cake.jpg', caption: 'Sweetest wish', alt: 'Aesthetic photograph of a heart-shaped pink cake with candles' },
    { src: 'assets/images/12-purple-stars.jpg', caption: 'Under a thousand stars', alt: 'Aesthetic photograph of a starry purple night sky' }
  ],

  /* ---- Music ---- */
  music: { src: 'assets/music/a-little-dream.wav', volume: 0.38 }
};

/* ============================================================
   Helpers
   ============================================================ */
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = reduceQuery.matches;
reduceQuery.addEventListener?.('change', e => { reducedMotion = e.matches; });

const escapeHTML = str => String(str).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/* ============================================================
   Ambient particles (hearts, stars, sparkles)
   ============================================================ */
function drawHeart(ctx, x, y, size, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.32);
  ctx.bezierCurveTo(-size * 1.2, -size * 0.45, -size * 0.42, -size * 1.1, 0, -size * 0.42);
  ctx.bezierCurveTo(size * 0.42, -size * 1.1, size * 1.2, -size * 0.45, 0, size * 0.32);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparkle(ctx, x, y, size, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
  ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
  ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
  ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

class AmbientField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.items = [];
    this.running = true;
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.running = false;
      else if (!this.running) { this.running = true; requestAnimationFrame(() => this.loop()); }
    });
    requestAnimationFrame(() => this.loop());
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = reducedMotion ? 8 : Math.max(14, Math.min(44, Math.floor(this.w * this.h / 36000)));
    this.items = Array.from({ length: count }, () => this.makeItem(true));
  }

  makeItem(anywhere = false) {
    const types = ['heart', 'star', 'sparkle'];
    return {
      type: types[Math.floor(Math.random() * types.length)],
      x: Math.random() * this.w,
      y: anywhere ? Math.random() * this.h : this.h + 20,
      size: 3 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(0.12 + Math.random() * 0.32),
      alpha: 0.12 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.006 + Math.random() * 0.012,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.004
    };
  }

  loop() {
    if (!this.running) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    const t = performance.now();
    for (const p of this.items) {
      if (!reducedMotion) {
        p.x += p.vx + Math.sin(t * p.speed + p.phase) * 0.14;
        p.y += p.vy;
        p.rotation += p.spin;
        if (p.y < -30 || p.x < -40 || p.x > this.w + 40) Object.assign(p, this.makeItem(false));
      }
      const pulse = reducedMotion ? 1 : 0.72 + Math.sin(t * 0.0016 + p.phase) * 0.28;
      ctx.globalAlpha = Math.max(0, p.alpha * pulse);
      ctx.fillStyle = p.type === 'heart' ? '#cf8898' : p.type === 'star' ? '#e4c39c' : '#ffffff';
      if (p.type === 'heart') drawHeart(ctx, p.x, p.y, p.size, p.rotation);
      else drawSparkle(ctx, p.x, p.y, p.size, p.rotation);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.loop());
  }
}

/* ============================================================
   Celebration FX (confetti, fireworks, hearts, sparkles)
   ============================================================ */
class CelebrationFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.active = false;
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  burst(x, y, type = 'confetti', count = 48) {
    if (reducedMotion) count = Math.min(count, 12);
    const colors = ['#b76e79', '#e7a8b7', '#f7d3dc', '#f0dcc0', '#ffffff', '#d9b98d', '#8d4c5c'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = type === 'firework' ? 2 + Math.random() * 5 : 1.4 + Math.random() * 4.6;
      this.particles.push({
        type,
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === 'confetti' ? 1.6 : 0.2),
        gravity: type === 'confetti' ? 0.075 : type === 'heart' ? -0.012 : 0.045,
        size: type === 'confetti' ? 4 + Math.random() * 7 : 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: type === 'heart' ? 0.008 : 0.012 + Math.random() * 0.008,
        shape: type === 'confetti' && Math.random() > 0.5 ? 'rect' : 'round'
      });
    }
    if (!this.active) { this.active = true; requestAnimationFrame(() => this.loop()); }
  }

  celebrate() {
    const spots = [
      [this.w * 0.18, this.h * 0.32], [this.w * 0.5, this.h * 0.22], [this.w * 0.82, this.h * 0.36],
      [this.w * 0.32, this.h * 0.58], [this.w * 0.7, this.h * 0.6]
    ];
    spots.forEach(([x, y], i) => setTimeout(() => this.burst(x, y, i % 2 ? 'confetti' : 'firework', reducedMotion ? 10 : 56), i * 170));
    setTimeout(() => this.burst(this.w / 2, this.h * 0.48, 'hearts', reducedMotion ? 8 : 30), 420);
  }

  loop() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    this.particles = this.particles.filter(p => p.life > 0 && p.y < this.h + 60);
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.992;
      p.rotation += p.spin;
      p.life -= p.decay;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      if (p.type === 'heart') drawHeart(ctx, p.x, p.y, p.size, p.rotation);
      else if (p.type === 'sparkle') drawSparkle(ctx, p.x, p.y, p.size, p.rotation);
      else if (p.shape === 'rect') {
        ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if (this.particles.length) requestAnimationFrame(() => this.loop());
    else { this.active = false; ctx.clearRect(0, 0, this.w, this.h); }
  }
}

/* ============================================================
   Sound: gentle interface chimes (created after interaction)
   ============================================================ */
let audioContext = null;
function chime(notes = [784, 988, 1175]) {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const now = audioContext.currentTime;
    notes.forEach((freq, i) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.65);
      osc.connect(gain).connect(audioContext.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.7);
    });
  } catch (_) { /* audio is a bonus — never break the experience */ }
}

/* ============================================================
   App
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const ambient = new AmbientField(qs('#ambient-canvas'));
  const fx = new CelebrationFX(qs('#fx-canvas'));
  const body = document.body;

  /* ---------- Config-driven content ---------- */
  function applyConfig() {
    document.title = `Happy Birthday ${CONFIG.herFirstName} ❤️`;
    qsa('[data-bind]').forEach(el => {
      const key = el.dataset.bind;
      if (CONFIG[key] != null) el.textContent = CONFIG[key];
    });

    qs('#home-subtitle').textContent = '';
    qs('#surprise-text').textContent = CONFIG.surpriseText;
    qs('#finale-message').textContent = CONFIG.finaleMessage;
    qs('#final-card-title').textContent = CONFIG.finalCard.title;
    qs('#final-card-body').textContent = CONFIG.finalCard.body;
    qs('#final-card-sign').textContent = CONFIG.finalCard.sign;
    qs('#secret-toast-text').textContent = CONFIG.secretMessage;
    qs('#letter-salutation').textContent = CONFIG.letter.salutation;
    qs('#letter-sign').innerHTML = CONFIG.letter.signature;
    qs('#letter-body').innerHTML = '';

    const gallery = qs('#gallery');
    gallery.innerHTML = '';
    CONFIG.gallery.forEach((photo, i) => {
      const tilts = [-2.2, 1.6, -1.2, 2.1, -1.8, 1.2, -2.4, 1.9, -1.4, 2.2, -1.9, 1.5];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'photo-card reveal';
      card.style.setProperty('--tilt', `${tilts[i % tilts.length]}deg`);
      card.style.transitionDelay = `${(i % 3) * 90}ms`;
      card.setAttribute('aria-label', `Open photo ${i + 1}: ${photo.caption}`);
      card.innerHTML = `
        <span class="photo-card__index">${String(i + 1).padStart(2, '0')}</span>
        <span class="photo-card__heart">♥</span>
        <span class="photo-card__media"><img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async" /></span>
        <span class="photo-card__caption">${escapeHTML(photo.caption)}</span>`;
      const img = qs('img', card);
      img.addEventListener('load', () => card.classList.add('is-loaded'));
      img.addEventListener('error', () => {
        card.classList.add('is-loaded');
        const media = qs('.photo-card__media', card);
        media.innerHTML = '<span class="photo-fallback">♥</span>';
      });
      gallery.appendChild(card);
    });
  }
  applyConfig();

  /* ---------- Reveal animations ---------- */
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    : null;

  function observeReveals() {
    qsa('.reveal').forEach(el => {
      if (el.classList.contains('is-visible')) return;
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-visible');
    });
  }
  observeReveals();

  /* ---------- Loader ---------- */
  function preload(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = img.onerror = resolve;
      img.src = src;
    });
  }

  (async function startLoader() {
    const bar = qs('#loader-bar');
    const percent = qs('#loader-percent');
    const started = performance.now();
    let progress = 0;
    const ticker = setInterval(() => {
      progress = Math.min(88, progress + 7 + Math.random() * 11);
      bar.style.width = `${progress}%`;
      percent.textContent = `${Math.floor(progress)}%`;
    }, 110);

    await Promise.race([
      Promise.all(CONFIG.gallery.slice(0, 4).map(p => preload(p.src))),
      wait(4200)
    ]);
    clearInterval(ticker);
    const remaining = Math.max(0, 1150 - (performance.now() - started));
    if (remaining) await wait(remaining);
    bar.style.width = '100%';
    percent.textContent = '100%';
    await wait(reducedMotion ? 60 : 480);
    body.classList.remove('is-loading');
    body.classList.add('is-loaded');
    qsa('#home .reveal').forEach(el => el.classList.add('is-visible'));
    typeText(qs('#home-subtitle'), CONFIG.subtitle, 34);
  })().catch(err => {
    console.warn('Loader fallback:', err);
    body.classList.remove('is-loading');
    body.classList.add('is-loaded');
    qsa('#home .reveal').forEach(el => el.classList.add('is-visible'));
  });

  /* ---------- Typewriter ---------- */
  function typeText(el, text, speed = 30) {
    if (!el) return Promise.resolve();
    const token = Symbol('type');
    el._typeToken = token;
    el.classList.remove('is-typed');
    if (reducedMotion || !text) {
      el.textContent = text;
      el.classList.add('is-typed');
      return Promise.resolve();
    }
    return new Promise(resolve => {
      let i = 0;
      const step = () => {
        if (el._typeToken !== token) return resolve();
        el.textContent = text.slice(0, ++i);
        if (i < text.length) setTimeout(step, speed + (Math.random() * 16 - 8));
        else { el.classList.add('is-typed'); resolve(); }
      };
      setTimeout(step, 120);
    });
  }

  /* ---------- Countdown ---------- */
  const cd = {
    root: qs('#countdown'), label: qs('#countdown-date'),
    days: qs('#cd-days'), hours: qs('#cd-hours'), minutes: qs('#cd-minutes'), seconds: qs('#cd-seconds')
  };
  const monthLabel = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  function updateCountdown() {
    const now = new Date();
    const { month, day } = CONFIG.birthday;
    const thisYear = new Date(now.getFullYear(), month - 1, day, 0, 0, 0, 0);
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (todayStart.getTime() === thisYear.getTime()) {
      cd.root.classList.add('is-birthday');
      qs('#letter-year').textContent = String(now.getFullYear());
      return;
    }
    cd.root.classList.remove('is-birthday');
    const target = now < thisYear ? thisYear : new Date(now.getFullYear() + 1, month - 1, day);
    cd.label.textContent = monthLabel.format(target);
    qs('#letter-year').textContent = String(target.getFullYear());

    let diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000); diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000); diff -= minutes * 60000;
    const seconds = Math.floor(diff / 1000);
    cd.days.textContent = String(days).padStart(2, '0');
    cd.hours.textContent = String(hours).padStart(2, '0');
    cd.minutes.textContent = String(minutes).padStart(2, '0');
    cd.seconds.textContent = String(seconds).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- Navigation & scroll ---------- */
  const nav = qs('#nav');
  const navLinks = qsa('.nav__link', nav);
  const indicator = qs('#nav-indicator');
  const header = qs('#site-header');
  const progressBar = qs('#scroll-progress');
  let activeId = 'home';
  let scrollQueued = false;

  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    navLinks.forEach(link => link.classList.toggle('is-active', link.dataset.target === id));
    const active = navLinks.find(l => l.dataset.target === id);
    if (active && window.innerWidth > 720) {
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.transform = `translateX(${active.offsetLeft - 5}px)`;
    }
  }

  function positionIndicator() {
    const active = navLinks.find(l => l.dataset.target === activeId);
    if (!active || window.innerWidth <= 720) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft - 5}px)`;
  }
  window.addEventListener('resize', positionIndicator, { passive: true });
  positionIndicator();

  function goTo(id) {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    setActive(id);
  }
  navLinks.forEach(link => link.addEventListener('click', () => goTo(link.dataset.target)));
  qsa('[data-target]:not(.nav__link)').forEach(el => el.addEventListener('click', () => goTo(el.dataset.target)));

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      header.classList.toggle('is-scrolled', y > 30);
      const marker = window.innerHeight * 0.42;
      const sections = qsa('.section');
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) { setActive(section.id); break; }
      }
      scrollQueued = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Overlay helpers ---------- */
  function openOverlay(el, focusSel) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    body.classList.add('is-locked');
    const target = focusSel ? qs(focusSel, el) : null;
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 120);
  }
  function closeOverlay(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!qsa('.overlay.is-open').length) body.classList.remove('is-locked');
  }

  /* ---------- Surprise gate ---------- */
  const gate = qs('#surprise-gate');
  qs('#open-surprise').addEventListener('click', () => {
    openOverlay(gate, '#surprise-continue');
    fx.burst(window.innerWidth / 2, window.innerHeight * 0.4, 'hearts', 28);
    chime([659, 880]);
  });
  qs('#surprise-continue').addEventListener('click', () => {
    closeOverlay(gate);
    fx.burst(window.innerWidth / 2, window.innerHeight * 0.35, 'sparkles', 42);
    chime([784, 988, 1319]);
    goTo('memories');
  });

  /* ---------- Gallery lightbox ---------- */
  const lightbox = qs('#lightbox');
  const lightboxImg = qs('#lightbox-image');
  let currentPhoto = 0;
  let lastFocused = null;

  function showPhoto(index) {
    currentPhoto = (index + CONFIG.gallery.length) % CONFIG.gallery.length;
    const photo = CONFIG.gallery[currentPhoto];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
    qs('#lightbox-caption').textContent = photo.caption;
    qs('#lightbox-counter').textContent = `${currentPhoto + 1} / ${CONFIG.gallery.length}`;
    [1, -1].forEach(offset => {
      const next = CONFIG.gallery[(currentPhoto + offset + CONFIG.gallery.length) % CONFIG.gallery.length];
      const img = new Image(); img.src = next.src;
    });
  }

  function openLightbox(index) {
    lastFocused = document.activeElement;
    showPhoto(index);
    openOverlay(lightbox, '#lightbox-close');
  }
  function closeLightbox() {
    closeOverlay(lightbox);
    if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
  }

  qsa('.photo-card').forEach((card, i) => card.addEventListener('click', () => openLightbox(i)));
  qs('#lightbox-close').addEventListener('click', closeLightbox);
  qs('#lightbox-prev').addEventListener('click', () => showPhoto(currentPhoto - 1));
  qs('#lightbox-next').addEventListener('click', () => showPhoto(currentPhoto + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  let touchX = null;
  lightbox.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) showPhoto(currentPhoto + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      const openOverlayEl = qsa('.overlay.is-open').pop();
      if (openOverlayEl) {
        const focusables = qsa('button, a[href], [tabindex]:not([tabindex="-1"])', openOverlayEl)
          .filter(el => !el.disabled && el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    }
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('is-open')) closeLightbox();
      else if (gate.classList.contains('is-open')) closeOverlay(gate);
    }
    if (lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
      if (e.key === 'ArrowRight') showPhoto(currentPhoto + 1);
    }
  });

  /* ---------- Envelope & letter ---------- */
  const letterStage = qs('.letter-stage');
  const envelope = qs('#envelope');
  const letterPaper = qs('#letter-paper');
  const letterReset = qs('#letter-reset');
  const letterBody = qs('#letter-body');
  let letterOpened = false;

  async function typeLetter() {
    envelope.setAttribute('aria-expanded', 'true');
    letterBody.innerHTML = '';
    letterPaper.scrollTop = 0;
    await typeText(qs('#letter-salutation'), CONFIG.letter.salutation, 18);
    for (const paragraph of CONFIG.letter.paragraphs) {
      const p = document.createElement('p');
      letterBody.appendChild(p);
      await typeText(p, paragraph, 7);
      if (!letterStage.classList.contains('is-open')) return;
    }
    letterStage.classList.add('is-typed');
  }

  envelope.addEventListener('click', () => {
    if (letterOpened) return;
    letterOpened = true;
    letterStage.classList.add('is-open');
    letterPaper.setAttribute('aria-hidden', 'false');
    letterReset.hidden = false;
    const rect = envelope.getBoundingClientRect();
    fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'hearts', 22);
    chime([523, 659, 784]);
    setTimeout(typeLetter, reducedMotion ? 0 : 780);
  });

  letterReset.addEventListener('click', () => {
    letterStage.classList.remove('is-open', 'is-typed');
    letterPaper.setAttribute('aria-hidden', 'true');
    envelope.setAttribute('aria-expanded', 'false');
    letterReset.hidden = true;
    letterBody.innerHTML = '';
    qs('#letter-salutation').textContent = CONFIG.letter.salutation;
    letterOpened = false;
  });

  /* ---------- Cake ---------- */
  const cake = qs('#cake');
  const wishBtn = qs('#wish-btn');
  const cutBtn = qs('#cut-btn');
  const cakeReset = qs('#cake-reset');
  const cakeMessage = qs('#cake-message');
  let cakeTimers = [];

  function cakeCenter() {
    const rect = qs('#cake-stage').getBoundingClientRect();
    return [rect.left + rect.width / 2, rect.top + rect.height * 0.42];
  }

  wishBtn.addEventListener('click', () => {
    if (cake.classList.contains('is-wished')) return;
    cake.classList.remove('is-blown', 'is-cut');
    cake.classList.add('is-wished');
    wishBtn.disabled = true;
    cakeMessage.textContent = CONFIG.cakeMessages.wishing;
    const [x, y] = cakeCenter();
    fx.burst(x, y, 'sparkles', 56);
    chime([659, 880, 1047]);
    cakeTimers.push(setTimeout(() => {
      cake.classList.add('is-blown');
      cakeMessage.textContent = CONFIG.cakeMessages.blown;
      cutBtn.disabled = false;
      fx.burst(x, y, 'hearts', 22);
    }, reducedMotion ? 300 : 2400));
  });

  cutBtn.addEventListener('click', () => {
    if (cutBtn.disabled) return;
    cake.classList.add('is-cut');
    cutBtn.disabled = true;
    cakeReset.hidden = false;
    cakeMessage.textContent = CONFIG.cakeMessages.cut;
    fx.celebrate();
    chime([523, 659, 784, 1047]);
  });

  cakeReset.addEventListener('click', () => {
    cakeTimers.forEach(clearTimeout);
    cakeTimers = [];
    cake.classList.remove('is-wished', 'is-blown', 'is-cut');
    wishBtn.disabled = false;
    cutBtn.disabled = true;
    cakeReset.hidden = true;
    cakeMessage.textContent = CONFIG.cakeMessages.initial;
  });

  /* ---------- Finale ---------- */
  const finalCard = qs('#final-card');
  const finalBtn = qs('#final-surprise');
  finalBtn.addEventListener('click', () => {
    finalCard.classList.add('is-revealed');
    finalCard.setAttribute('aria-hidden', 'false');
    fx.celebrate();
    chime([659, 784, 988, 1319]);
    qs('span:first-child', finalBtn).textContent = 'Revealed with love';
  });

  /* ---------- Hidden heart ---------- */
  const secretToast = qs('#secret-toast');
  const secretBtn = qs('#secret-heart');
  let secretTimer;
  secretBtn.addEventListener('click', () => {
    secretToast.classList.add('is-open');
    secretToast.setAttribute('aria-hidden', 'false');
    const rect = secretBtn.getBoundingClientRect();
    fx.burst(rect.left + rect.width / 2, rect.bottom, 'hearts', 18);
    chime([880, 1175]);
    clearTimeout(secretTimer);
    secretTimer = setTimeout(() => {
      secretToast.classList.remove('is-open');
      secretToast.setAttribute('aria-hidden', 'true');
    }, 6500);
  });

  /* ---------- Background music ---------- */
  const soundBtn = qs('#sound-toggle');
  const soundLabel = qs('#sound-label');
  const audio = new Audio(CONFIG.music.src);
  audio.loop = true;
  audio.preload = 'none';
  audio.volume = CONFIG.music.volume;

  function setSoundState(on) {
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? 'Turn background music off' : 'Turn background music on');
    soundLabel.textContent = on ? 'Sound on' : 'Sound off';
  }
  soundBtn.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      setSoundState(false);
      return;
    }
    try {
      audio.volume = 0;
      await audio.play();
      const target = CONFIG.music.volume;
      const started = performance.now();
      const fade = () => {
        const t = Math.min(1, (performance.now() - started) / 1200);
        audio.volume = target * t;
        if (t < 1) requestAnimationFrame(fade);
      };
      fade();
      setSoundState(true);
    } catch (err) {
      setSoundState(false);
      console.warn('Music could not start:', err);
    }
  });

  /* ---------- Custom cursor (desktop only) ---------- */
  if (window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    body.classList.add('has-custom-cursor');
    const ring = qs('#cursor-ring');
    const dot = qs('#cursor-dot');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a, button, .photo-card')) body.classList.add('is-hovering');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a, button, .photo-card')) body.classList.remove('is-hovering');
    });
    (function cursorLoop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      requestAnimationFrame(cursorLoop);
    })();
  }
});
