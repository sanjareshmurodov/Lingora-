import { $, $$, state } from './state.js';
import { closePracticeModal, openPracticeModal } from './practice.js';
import { setLanguage } from './ui.js';

const PRACTICE_TABS = {
  vocabulary: { skillId: 'vocabulary', title: 'Lug‘at' },
  grammar: { skillId: 'grammar', title: 'Grammatika' },
  reading: { skillId: 'reading', title: 'O‘qish' },
  listening: { skillId: 'listening', title: 'Tinglash' },
  speaking: { skillId: 'speaking', title: 'Gapirish' },
  writing: {
    skillId: 'listening',
    title: 'Yozish',
    questionFilter: (question) => question.type === 'listen-dictation',
  },
};

let isOpen = false;
let currentTab = 'games';
let savedScroll = 0;

function opsView() {
  return $('#oyinlar');
}

function siteShell() {
  return $('#siteShell');
}

function syncOpsLanguage() {
  $$('.ops-lang-btn').forEach((btn) => {
    const active = btn.dataset.opsLang === state.lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function tabFromSkill(skillId) {
  return PRACTICE_TABS[skillId] ? skillId : 'vocabulary';
}

function setActiveTabButton(tab) {
  $$('.ops-tab').forEach((btn) => {
    const active = btn.dataset.opsTab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

export function selectOpsTab(tab) {
  const view = opsView();
  if (!view) return;

  const nextTab = tab === 'games' || PRACTICE_TABS[tab] ? tab : 'games';
  if (currentTab !== nextTab) closePracticeModal();
  currentTab = nextTab;

  setActiveTabButton(nextTab);

  const gamesPanel = $('#opsGamesPanel');
  const practicePanel = $('#opsPracticePanel');
  if (gamesPanel) gamesPanel.classList.toggle('hidden', nextTab !== 'games');
  if (practicePanel) practicePanel.classList.toggle('hidden', nextTab === 'games');

  if (nextTab === 'games') {
    closePracticeModal();
  } else {
    const config = PRACTICE_TABS[nextTab];
    openPracticeModal(config.skillId, null, {
      embedded: true,
      displayTitle: config.title,
      questionFilter: config.questionFilter,
    });
  }

  syncOpsLanguage();
}

export function openOps(tab = 'games') {
  const view = opsView();
  if (!view) return;

  if (!isOpen) {
    savedScroll = window.scrollY || 0;
    isOpen = true;
    siteShell()?.classList.add('hidden');
    view.classList.remove('hidden');
    document.body.classList.add('ops-open');
    if (window.location.hash !== '#oyinlar') {
      window.history.replaceState(null, '', '#oyinlar');
    }
  }

  selectOpsTab(tab);
  const scroller = $('#opsScroll');
  if (scroller) scroller.scrollTop = 0;
}

export function closeOps() {
  const view = opsView();
  if (!view || !isOpen) return;

  closePracticeModal();
  isOpen = false;
  currentTab = 'games';
  view.classList.add('hidden');
  siteShell()?.classList.remove('hidden');
  document.body.classList.remove('ops-open');
  if (window.location.hash === '#oyinlar') {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo(0, savedScroll);
}

export function initOps() {
  const view = opsView();
  if (!view) return;

  const closeBtn = $('#opsCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeOps);

  const homeLink = $('#opsHomeLink');
  if (homeLink) {
    homeLink.addEventListener('click', (event) => {
      event.preventDefault();
      closeOps();
    });
  }

  $$('.ops-tab').forEach((btn) => {
    btn.addEventListener('click', () => selectOpsTab(btn.dataset.opsTab));
  });

  $$('.ops-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.opsLang));
  });

  window.addEventListener('lingora:open-practice', (event) => {
    const skillId = event.detail && event.detail.skillId;
    openOps(tabFromSkill(skillId));
  });

  window.addEventListener('lingora:open-ops', (event) => {
    openOps((event.detail && event.detail.tab) || 'games');
  });

  window.addEventListener('lingora:language-changed', () => {
    syncOpsLanguage();
    if (isOpen && currentTab !== 'games') selectOpsTab(currentTab);
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#oyinlar' && !isOpen) openOps('games');
    else if (window.location.hash !== '#oyinlar' && isOpen) closeOps();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen && !document.body.classList.contains('splash-locked')) {
      event.preventDefault();
      closeOps();
    }
  });

  syncOpsLanguage();
  if (window.location.hash === '#oyinlar') openOps('games');
}
