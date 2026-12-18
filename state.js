import { EN_DATA } from './data/en.js';
import { RU_DATA } from './data/ru.js';
import { DE_DATA } from './data/de.js';
import { extendLanguageData } from './data/vocab-bank.js';
import { SKILL_EXTRA } from './data/skill-extra.js';

export const SKILL_META = {
  vocabulary: {
    color: '#7C3AED',
    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h10M7 14h6"/></svg>',
    miniSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h10M7 14h6"/></svg>',
  },
  grammar: {
    color: '#0284C7',
    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    miniSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0284C7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
  },
  reading: {
    color: '#059669',
    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    miniSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  },
  listening: {
    color: '#D97706',
    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    miniSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
  },
  speaking: {
    color: '#E11D48',
    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
    miniSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E11D48" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
  },
};

export const LANGUAGE_DATA = {
  en: EN_DATA,
  ru: RU_DATA,
  de: DE_DATA,
};

extendLanguageData(LANGUAGE_DATA);

/** Adds extra grammar/reading/listening/speaking questions to every language. */
function extendSkillQuestions(data) {
  Object.entries(SKILL_EXTRA).forEach(([lang, skills]) => {
    const language = data[lang];
    if (!language) return;

    Object.entries(skills).forEach(([skillId, questions]) => {
      const skill = language.skills.find((s) => s.id === skillId);
      if (!skill) return;
      const questionKey = (q) =>
        String(q.audioText || q.targetPhrase || q.passage || q.prompt || '')
          .trim()
          .toLowerCase();
      const seen = new Set(skill.questions.map(questionKey));

      questions.forEach((question) => {
        const key = questionKey(question);
        if (seen.has(key)) return;
        seen.add(key);
        skill.questions.push(question);
        if (skill.levels && Array.isArray(skill.levels[question.level])) {
          skill.levels[question.level].push(question);
        }
      });
    });
  });
}

extendSkillQuestions(LANGUAGE_DATA);

export const LANG_ORDER = ['en', 'ru', 'de'];

export const PROGRESS_STORAGE_KEY = 'tilvera_progress_v1';
export const WAITLIST_STORAGE_KEY = 'tilvera_waitlist_email';
export const SPLASH_SEEN_KEY = 'tilvera_splash_seen';
export const THEME_STORAGE_KEY = 'tilvera_theme';

// TODO: Haqiqiy backend ulanganda URL kiriting (hozircha qurilmada saqlanadi)
export const WAITLIST_ENDPOINT = null;

// TODO: Haqiqiy ijtimoiy tarmoq havolalari tayyor bo‘lganda to‘ldiring
export const SOCIAL_LINKS = {
  telegram: null,
  instagram: null,
  youtube: null,
};

export const DUEL_DURATION_SEC = 60;
export const DUEL_URGENT_THRESHOLD_SEC = 10;
export const DUEL_MAX_SCORE = 260;
export const DUEL_POINTS_PER_CORRECT = 20;
export const DUEL_STREAK_BONUS = 5;
export const DUEL_STREAK_HOT_THRESHOLD = 3;
export const DUEL_TRANSITION_MS = 450;
export const DUEL_BOT_TICK_MS = 5200;
export const DUEL_BOT_ACCURACY = 0.72;

export const SAMPLE_LEADERBOARD = [
  { name: 'Jasur R.', lang: 'EN', xp: 320 },
  { name: 'Madina K.', lang: 'DE', xp: 240 },
  { name: 'Sardor T.', lang: 'RU', xp: 150 },
  { name: 'Dilnoza A.', lang: 'EN', xp: 60 },
];

export function getLocalDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getYesterdayDateStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateStr(d);
}

export const state = {
  lang: 'en',
  completedSkills: {
    en: new Set(),
    ru: new Set(),
    de: new Set(),
  },
  skillLevels: {
    en: {},
    ru: {},
    de: {},
  },
  skillStats: {
    en: {},
    ru: {},
    de: {},
  },
  userXp: 0,
  dailyStreak: 0,
  lastActiveDate: null,
  dailyXp: 0,
  dailyDate: getLocalDateStr(),
  dailyGoal: 50,
  sessionsCompleted: 0,
  duelWins: 0,
  hasPerfectScore: false,
  totalWordsSolved: 0,
  lastRank: 5,
  duel: {
    active: false,
    locked: false,
    timeLeft: DUEL_DURATION_SEC,
    timerId: null,
    botTimerId: null,
    playerScore: 0,
    opponentScore: 0,
    streak: 0,
    questionIndex: 0,
    shuffledWords: [],
    lastResultText: '',
  },
};

export const $ = (sel) => document.querySelector(sel);
export const $$ = (sel) => document.querySelectorAll(sel);

export function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function syncDailyState() {
  const today = getLocalDateStr();
  const yesterday = getYesterdayDateStr();
  if (state.dailyDate !== today) {
    state.dailyXp = 0;
    state.dailyDate = today;
  }
  if (state.lastActiveDate && state.lastActiveDate !== today && state.lastActiveDate !== yesterday) {
    state.dailyStreak = 0;
  }
}

export function getUserLevel(xp = state.userXp) {
  return Math.floor(xp / 200) + 1;
}

export function awardXp(amount) {
  if (!amount || amount <= 0) return;
  syncDailyState();
  const oldLevel = getUserLevel(state.userXp);
  state.userXp += amount;
  state.dailyXp += amount;
  const newLevel = getUserLevel(state.userXp);
  saveProgress();
  if (newLevel > oldLevel) {
    showToast(`Tabriklaymiz! ${newLevel}-darajaga ko‘tarildingiz! 🎉`);
  }
}

export function recordDailyActivity() {
  syncDailyState();
  const today = getLocalDateStr();
  const yesterday = getYesterdayDateStr();
  if (state.lastActiveDate !== today) {
    state.dailyStreak = state.lastActiveDate === yesterday ? state.dailyStreak + 1 : 1;
    state.lastActiveDate = today;
  }
  saveProgress();
}

export function getAchievements() {
  const allFiveInAnyLang = LANG_ORDER.some((l) => state.completedSkills[l].size >= 5);
  return [
    {
      id: 'first_practice',
      title: 'Birinchi mashq',
      desc: 'Kamida 1 ta mashq sessiyasini yakunlang',
      unlocked: state.sessionsCompleted >= 1,
    },
    {
      id: 'streak_3',
      title: '3 kunlik seriya',
      desc: 'Ketma-ket 3 kun faol shug‘ullaning',
      unlocked: state.dailyStreak >= 3,
    },
    {
      id: 'duel_win',
      title: 'Duelda g‘alaba',
      desc: '60 soniyalik duelda g‘olib bo‘ling',
      unlocked: state.duelWins >= 1,
    },
    {
      id: 'all_skills',
      title: '5 ta ko‘nikma bajarildi',
      desc: 'Biror tilda barcha 5 ko‘nikmani yakunlang',
      unlocked: allFiveInAnyLang,
    },
    {
      id: 'perfect_score',
      title: '100% natija',
      desc: 'Mashq sessiyasida barcha savollarga ilk urinishda to‘g‘ri javob bering',
      unlocked: state.hasPerfectScore,
    },
    {
      id: 'words_50',
      title: '50 ta so‘z',
      desc: 'Jami 50 ta savol va so‘zni to‘g‘ri yeching',
      unlocked: state.totalWordsSolved >= 50,
    },
  ];
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      syncDailyState();
      return;
    }
    const parsed = JSON.parse(raw);
    if (typeof parsed.userXp === 'number' && parsed.userXp >= 0) {
      state.userXp = parsed.userXp;
    }
    if (typeof parsed.dailyStreak === 'number' && parsed.dailyStreak >= 0) {
      state.dailyStreak = parsed.dailyStreak;
    }
    if (typeof parsed.lastActiveDate === 'string') {
      state.lastActiveDate = parsed.lastActiveDate;
    }
    if (typeof parsed.dailyXp === 'number' && parsed.dailyXp >= 0) {
      state.dailyXp = parsed.dailyXp;
    }
    if (typeof parsed.dailyDate === 'string') {
      state.dailyDate = parsed.dailyDate;
    }
    if ([30, 50, 100].includes(parsed.dailyGoal)) {
      state.dailyGoal = parsed.dailyGoal;
    }
    if (typeof parsed.sessionsCompleted === 'number' && parsed.sessionsCompleted >= 0) {
      state.sessionsCompleted = parsed.sessionsCompleted;
    }
    if (typeof parsed.duelWins === 'number' && parsed.duelWins >= 0) {
      state.duelWins = parsed.duelWins;
    }
    if (typeof parsed.hasPerfectScore === 'boolean') {
      state.hasPerfectScore = parsed.hasPerfectScore;
    }
    if (typeof parsed.totalWordsSolved === 'number' && parsed.totalWordsSolved >= 0) {
      state.totalWordsSolved = parsed.totalWordsSolved;
    }
    if (parsed.completedSkills && typeof parsed.completedSkills === 'object') {
      LANG_ORDER.forEach((l) => {
        if (Array.isArray(parsed.completedSkills[l])) {
          state.completedSkills[l] = new Set(parsed.completedSkills[l]);
        }
      });
    }
    if (parsed.skillLevels && typeof parsed.skillLevels === 'object') {
      LANG_ORDER.forEach((l) => {
        if (parsed.skillLevels[l] && typeof parsed.skillLevels[l] === 'object') {
          state.skillLevels[l] = { ...parsed.skillLevels[l] };
        }
      });
    }
    if (parsed.skillStats && typeof parsed.skillStats === 'object') {
      LANG_ORDER.forEach((l) => {
        if (parsed.skillStats[l] && typeof parsed.skillStats[l] === 'object') {
          state.skillStats[l] = { ...parsed.skillStats[l] };
        }
      });
    }
  } catch (_) {
    // Ignore storage errors
  }
  syncDailyState();
}

export function saveProgress() {
  try {
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        userXp: state.userXp,
        dailyStreak: state.dailyStreak,
        lastActiveDate: state.lastActiveDate,
        dailyXp: state.dailyXp,
        dailyDate: state.dailyDate,
        dailyGoal: state.dailyGoal,
        sessionsCompleted: state.sessionsCompleted,
        duelWins: state.duelWins,
        hasPerfectScore: state.hasPerfectScore,
        totalWordsSolved: state.totalWordsSolved,
        completedSkills: {
          en: Array.from(state.completedSkills.en),
          ru: Array.from(state.completedSkills.ru),
          de: Array.from(state.completedSkills.de),
        },
        skillLevels: state.skillLevels,
        skillStats: state.skillStats,
      })
    );
  } catch (_) {
    // Ignore storage errors
  }
}
