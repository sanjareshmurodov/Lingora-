import {
  $,
  $$,
  LANG_ORDER,
  LANGUAGE_DATA,
  SOCIAL_LINKS,
  SPLASH_SEEN_KEY,
  THEME_STORAGE_KEY,
  WAITLIST_ENDPOINT,
  WAITLIST_STORAGE_KEY,
  showToast,
  state,
} from './state.js';
import { renderHeroMiniQuiz, renderLearningHub } from './practice.js';
import { renderLeaderboard } from './duel.js';
import { refreshGame } from './games.js';

/* ==========================================================================
   Cinematic Splash Split-Reveal Controller
   ========================================================================== */
let splashTimers = [];
let splashActive = false;

export function isSplashActive() {
  return splashActive;
}

function clearSplashTimers() {
  splashTimers.forEach((id) => clearTimeout(id));
  splashTimers = [];
}

function finishSplash() {
  const overlay = $('#splashOverlay');
  const siteShell = $('#siteShell');
  if (!overlay) return;

  clearSplashTimers();
  splashActive = false;

  overlay.classList.add('done');
  overlay.setAttribute('aria-hidden', 'true');
  if (siteShell) siteShell.setAttribute('aria-hidden', 'false');

  document.body.classList.remove('splash-locked');
  document.body.classList.add('site-revealed');

  try {
    localStorage.setItem(SPLASH_SEEN_KEY, '1');
  } catch (_) {
    // Ignore storage errors
  }
}

export function skipSplash() {
  if (!splashActive) return;
  const overlay = $('#splashOverlay');
  clearSplashTimers();
  overlay.classList.add('phase-split');
  document.body.classList.remove('splash-locked');
  document.body.classList.add('site-revealed');
  splashTimers.push(setTimeout(finishSplash, 300));
}

function startSplashTimeline(isFullReplay = false) {
  const overlay = $('#splashOverlay');
  const siteShell = $('#siteShell');
  if (!overlay) return;

  clearSplashTimers();
  splashActive = true;

  document.body.classList.add('splash-locked');
  document.body.classList.remove('site-revealed');

  overlay.classList.remove(
    'done',
    'phase-draw',
    'phase-text',
    'phase-merge',
    'phase-split',
    'phase-skip-visible'
  );
  overlay.setAttribute('aria-hidden', 'false');
  if (siteShell) siteShell.setAttribute('aria-hidden', 'true');

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    overlay.classList.add('phase-draw', 'phase-text');
    splashTimers.push(
      setTimeout(() => {
        overlay.classList.add('phase-split');
        document.body.classList.add('site-revealed');
      }, 100),
      setTimeout(finishSplash, 350)
    );
    return;
  }

  let seenBefore = false;
  try {
    seenBefore = !isFullReplay && localStorage.getItem(SPLASH_SEEN_KEY) === '1';
  } catch (_) {
    seenBefore = false;
  }

  // Skip instantly on repeat visits
  if (seenBefore) {
    finishSplash();
    return;
  }

  requestAnimationFrame(() => {
    overlay.classList.add('phase-draw');
  });

  splashTimers.push(
    setTimeout(() => overlay.classList.add('phase-text'), 500),
    setTimeout(() => overlay.classList.add('phase-skip-visible'), 1000),
    setTimeout(() => overlay.classList.add('phase-merge'), 1100),
    setTimeout(() => {
      overlay.classList.add('phase-split');
      document.body.classList.add('site-revealed');
    }, 1300),
    setTimeout(finishSplash, 1900)
  );
}

export function initSplash(isFullReplay = false) {
  const start = () => startSplashTimeline(isFullReplay);
  if (document.fonts && document.fonts.ready) {
    let started = false;
    const guard = setTimeout(() => {
      if (!started) {
        started = true;
        start();
      }
    }, 350);
    document.fonts.ready.then(() => {
      if (!started) {
        started = true;
        clearTimeout(guard);
        start();
      }
    });
  } else {
    start();
  }
}

/* ==========================================================================
   Language Switcher & UI Initializers
   ========================================================================== */
export function setLanguage(langKey, options = { flip: true }) {
  if (!LANGUAGE_DATA[langKey]) return;
  if (state.duel.active || state.duel.countdownTimerId) {
    showToast('Duel vaqtida tilni o‘zgartirib bo‘lmaydi — avval bellashuvni yakunlang!');
    return;
  }

  const changed = state.lang !== langKey;
  state.lang = langKey;
  const data = LANGUAGE_DATA[langKey];
  const langIdx = LANG_ORDER.indexOf(langKey);

  $$('.lang-pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.lang === langKey));
  $$('.lang-pill-slider').forEach((slider) => {
    slider.style.transform = `translateX(${langIdx * 100}%)`;
  });

  $$('.ops-lang-btn').forEach((btn) => {
    const active = btn.dataset.opsLang === langKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  $$('.lang-tab').forEach((tab) => {
    const active = tab.dataset.lang === langKey;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.setAttribute('tabindex', active ? '0' : '-1');
  });

  const hubPanel = $('#learningHubPanel');
  if (hubPanel) {
    hubPanel.setAttribute('aria-labelledby', `tab-${langKey}`);
  }

  $('#heroPhoneLang').textContent = data.label;
  $('#hubLangPill').textContent = data.label;
  $('#hubXpPill').textContent = `${state.userXp} XP`;

  if (changed || !options.flip) {
    renderHeroMiniQuiz(langKey);
  }

  if (!state.duel.active && !state.duel.countdownTimerId) {
    $('#duelLangBadge').textContent = `${data.label} • ${state.duel.level || 'Aralash'}`;
    $('#opponentName').textContent = `${data.opponent} (Bot)`;
  }

  renderLearningHub();
  renderLeaderboard();
  refreshGame();
  window.dispatchEvent(new CustomEvent('lingora:language-changed', { detail: { lang: langKey } }));
}

export function initNavbarScroll() {
  const navbar = $('#navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 16);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function initScrollSpy() {
  const sections = ['asosiy-organish']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$('.nav-link[data-section]');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

export function initHeroParallax() {
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const hero = $('#hero');
  const bubbles = $$('.word-bubble');
  if (!hero || !bubbles.length) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    bubbles.forEach((b) => {
      const depth = Number(b.dataset.depth || 14);
      b.style.setProperty('--px', `${(nx * depth).toFixed(1)}px`);
      b.style.setProperty('--py', `${(ny * depth).toFixed(1)}px`);
    });
  });

  hero.addEventListener('mouseleave', () => {
    bubbles.forEach((b) => {
      b.style.setProperty('--px', '0px');
      b.style.setProperty('--py', '0px');
    });
  });
}

export function initTimelineScroll() {
  const timeline = $('#timeline');
  const fill = $('#timelineLineFill');
  const steps = $$('.timeline-step');
  if (!timeline || !fill || !steps.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.35 }
    );
    steps.forEach((step) => observer.observe(step));
  } else {
    steps.forEach((step) => step.classList.add('in-view'));
  }

  const updateLine = () => {
    const rect = timeline.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.65;
    const progress = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
    fill.style.transform = `scaleY(${progress.toFixed(3)})`;
  };

  updateLine();
  window.addEventListener('scroll', updateLine, { passive: true });
}

export function initWaitlist() {
  const form = $('#waitlistForm');
  const input = $('#waitlistEmail');
  const status = $('#waitlistStatus');
  if (!form || !input || !status) return;

  try {
    const saved = localStorage.getItem(WAITLIST_STORAGE_KEY);
    if (saved) {
      input.value = saved;
      status.textContent = `Sizning qurilmangizda saqlandi ✓ (${saved})`;
      status.classList.remove('hidden', 'error');
    }
  } catch (_) {
    // Ignore storage errors
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      status.textContent = 'Iltimos, to‘g‘ri elektron pochta manzilini kiriting.';
      status.classList.remove('hidden');
      status.classList.add('error');
      input.focus();
      return;
    }

    if (WAITLIST_ENDPOINT) {
      try {
        const res = await fetch(WAITLIST_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error('Request failed');
      } catch (_) {
        status.textContent = 'Serverga yuborib bo‘lmadi — keyinroq qayta urinib ko‘ring.';
        status.classList.remove('hidden');
        status.classList.add('error');
        return;
      }
    }

    try {
      localStorage.setItem(WAITLIST_STORAGE_KEY, email);
    } catch (_) {
      // Ignore storage errors
    }

    status.textContent = WAITLIST_ENDPOINT
      ? `Rahmat! ${email} navbat ro‘yxatiga yozildi ✓`
      : `${email} — qurilmangizda saqlandi ✓ (backend ulangach sinxronlanadi)`;
    status.classList.remove('hidden', 'error');
    showToast('Elektron pochta qurilmangizda saqlandi!');
  });
}

const THEME_CYCLE = ['system', 'light', 'dark'];
const THEME_META = {
  system: { icon: '🌓', label: 'Mavzu: Tizim' },
  light: { icon: '☀️', label: 'Mavzu: Yorug‘' },
  dark: { icon: '🌙', label: 'Mavzu: Qorong‘i' },
};

function prefersDark() {
  return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function syncThemeColor(effectiveTheme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', effectiveTheme === 'dark' ? '#0D1020' : '#F7F6FD');
  }
}

function syncThemeButtons(mode) {
  $$('.theme-option').forEach((btn) => {
    const active = btn.dataset.themeMode === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function applyTheme(mode) {
  const validMode = THEME_CYCLE.includes(mode) ? mode : 'system';
  const effective = validMode === 'system' ? (prefersDark() ? 'dark' : 'light') : validMode;

  document.documentElement.setAttribute('data-theme', effective);
  document.documentElement.dataset.themePreference = validMode;
  syncThemeColor(effective);
  syncThemeButtons(validMode);
}

export function initTheme() {
  let current = 'system';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (THEME_CYCLE.includes(saved)) current = saved;
  } catch (_) {
    // Ignore
  }
  applyTheme(current);

  $$('.theme-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.themeMode;
      if (!THEME_CYCLE.includes(mode)) return;
      current = mode;
      applyTheme(current);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, current);
      } catch (_) {
        // Ignore
      }
      showToast(THEME_META[current].label);
    });
  });

  // "Tizim" rejimida OS mavzusi o‘zgarsa, sahifa ham shunga ergashadi.
  const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  if (mq) {
    const onChange = () => {
      if ((document.documentElement.dataset.themePreference || 'system') === 'system') {
        applyTheme('system');
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
}

export function initSocialButtons() {
  $$('[data-social]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.social;
      const url = SOCIAL_LINKS[key];
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        showToast('Ijtimoiy tarmoq sahifalari tez kunda ochiladi.');
      }
    });
  });
}

export function initBannerParallax() {
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const card = $('#appBannerCard');
  const phones = $$('#appBannerCard .mini-phone');
  if (!card || !phones.length) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    phones.forEach((p) => {
      const depth = Number(p.dataset.depth || 12);
      p.style.setProperty('--mx', `${(nx * depth).toFixed(1)}px`);
      p.style.setProperty('--my', `${(ny * depth).toFixed(1)}px`);
    });
  });

  card.addEventListener('mouseleave', () => {
    phones.forEach((p) => {
      p.style.setProperty('--mx', '0px');
      p.style.setProperty('--my', '0px');
    });
  });
}

export function initBackToTop() {
  const btn = $('#backToTopBtn');
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

export function initMobileMenu() {
  const btn = $('#mobileMenuBtn');
  const drawer = $('#mobileDrawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  $$('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}
