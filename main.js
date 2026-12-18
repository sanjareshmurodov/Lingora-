import { $, $$, LANGUAGE_DATA, loadProgress, saveProgress, state } from './state.js';
import {
  closeAchievementsModal,
  closePracticeModal,
  handlePracticeModalKeydown,
  openAchievementsModal,
  renderRetentionUI,
} from './practice.js';
import {
  copyInviteLink,
  handleDuelAnswer,
  initDuelControls,
  resetDuelTimers,
  scrollToAndStartDuel,
  shareDuelResult,
  startDuel,
} from './duel.js';
import { initGames } from './games.js';
import { initOps, openOps } from './ops.js';
import {
  initBackToTop,
  initBannerParallax,
  initHeroParallax,
  initMobileMenu,
  initNavbarScroll,
  initScrollSpy,
  initSocialButtons,
  initSplash,
  initTheme,
  initTimelineScroll,
  initWaitlist,
  isSplashActive,
  setLanguage,
  skipSplash,
} from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  initTheme();
  initSplash(false);
  initNavbarScroll();
  initScrollSpy();
  initHeroParallax();
  initTimelineScroll();
  initWaitlist();
  initBannerParallax();
  initBackToTop();
  initSocialButtons();

  const heroContinueBtn = $('#heroContinueBtn');
  if (heroContinueBtn) {
    heroContinueBtn.addEventListener('click', () => {
      openOps('vocabulary');
    });
  }

  // "O'yinlar" havolalari alohida sahifaga o'tmasdan, shu sayt ichidagi
  // "O'yinlar va mashqlar" ko'rinishini ochadi.
  $$('a[href="#oyinlar"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openOps('games');
    });
  });

  const overlay = $('#splashOverlay');
  const skipBtn = $('#splashSkipBtn');
  if (overlay) {
    overlay.addEventListener('click', skipSplash);
  }
  if (skipBtn) {
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      skipSplash();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (isSplashActive() && (e.key === 'Escape' || e.key === 'Enter')) {
      e.preventDefault();
      skipSplash();
    }
  });

  const replayBtn = $('#replaySplashBtn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      initSplash(true);
    });
  }

  $$('.lang-pill, .lang-tab').forEach((el) => {
    el.addEventListener('click', () => setLanguage(el.dataset.lang));
  });

  // ARIA arrow-key navigation for language tabs
  const tabs = Array.from($$('.lang-tab'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        const targetTab = tabs[nextIdx];
        setLanguage(targetTab.dataset.lang);
        targetTab.focus();
      }
    });
  });

  $$('[data-footer-lang]').forEach((el) => {
    el.addEventListener('click', () => setLanguage(el.dataset.footerLang));
  });

  $('#hubQuickBtn').addEventListener('click', (e) => {
    openOps(e.currentTarget.dataset.skillId || 'vocabulary');
  });

  $$('.goal-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.dailyGoal = Number(chip.dataset.goal) || 50;
      saveProgress();
      renderRetentionUI();
    });
  });

  const achBtn = $('#hubAchievementsBtn');
  if (achBtn) {
    achBtn.addEventListener('click', (e) => openAchievementsModal(e.currentTarget));
  }
  const closeAchBtn = $('#closeAchievementsModal');
  if (closeAchBtn) {
    closeAchBtn.addEventListener('click', closeAchievementsModal);
  }
  const achModal = $('#achievementsModal');
  if (achModal) {
    achModal.addEventListener('click', (e) => {
      if (e.target === achModal) closeAchievementsModal();
    });
  }

  $('#closePracticeModal').addEventListener('click', closePracticeModal);
  $('#practiceModal').addEventListener('click', (e) => {
    if (e.target === $('#practiceModal')) closePracticeModal();
  });
  document.addEventListener('keydown', handlePracticeModalKeydown);

  $('#heroDuelBtn').addEventListener('click', scrollToAndStartDuel);
  $('#startDuelBtn').addEventListener('click', () => startDuel());
  $('#rematchDuelBtn').addEventListener('click', () => startDuel());
  $('#inviteFriendBtn').addEventListener('click', copyInviteLink);
  $('#copyResultInviteBtn').addEventListener('click', copyInviteLink);
  $('#shareResultBtn').addEventListener('click', shareDuelResult);
  initDuelControls();
  initGames();
  initOps();

  // Keyboard 1-4 shortcuts during active duel
  document.addEventListener('keydown', (e) => {
    if (!state.duel.active || state.duel.locked) return;
    if (e.key >= '1' && e.key <= '4') {
      const idx = Number(e.key) - 1;
      const btn = $('#duelOptions').querySelector(`.duel-option-btn[data-idx="${idx}"]`);
      if (btn && !btn.disabled) {
        handleDuelAnswer(idx, btn);
      }
    }
  });

  initMobileMenu();

  // Read ?duel=en|ru|de URL parameter on load
  const urlParams = new URLSearchParams(window.location.search);
  const duelParam = urlParams.get('duel');
  const initialLang = duelParam && LANGUAGE_DATA[duelParam] ? duelParam : 'en';
  setLanguage(initialLang, { flip: false });

  if (duelParam && LANGUAGE_DATA[duelParam]) {
    setTimeout(() => {
      openOps('games');
    }, 650);
  }

  window.addEventListener('pagehide', () => {
    resetDuelTimers();
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (_) {
      // Ignore
    }
  });
});
