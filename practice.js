import {
  $,
  $$,
  LANGUAGE_DATA,
  SKILL_META,
  awardXp,
  getAchievements,
  getUserLevel,
  recordDailyActivity,
  saveProgress,
  shuffleArray,
  showToast,
  state,
  syncDailyState,
} from './state.js';
import { renderLeaderboard } from './duel.js';

const SESSION_SIZE = 10;
const PRACTICE_LEVELS = ['A1', 'A2', 'B1', 'Aralash'];
const XP_PER_FIRST_TRY = 15;
const SPEAK_PASS_THRESHOLD = 70;

const PRACTICE_LEVEL_META = [
  { id: 'A1', label: 'Boshlang‘ich' },
  { id: 'A2', label: 'O‘rta bosqich' },
  { id: 'B1', label: 'Yuqori bosqich' },
  { id: 'Aralash', label: 'Barcha darajalar' },
];

const PRACTICE_MODE_META = {
  vocabulary: {
    icon: '📚',
    bigIcon: '🔤',
    kicker: 'Lug‘at ustaxonasi',
    intro: 'So‘z boyligingizni tizimli va qiziqarli tarzda mustahkamlang.',
    tip: 'So‘zning ma’nosini eslab qolish uchun misol gapni ham o‘qib chiqing. Talaffuzni eshitish uchun so‘z kartochkasidagi tugmani bosing.',
    questionLabel: 'To‘g‘ri ma’noni tanlang',
  },
  grammar: {
    icon: '🧠',
    bigIcon: '🧩',
    kicker: 'Grammatika laboratoriyasi',
    intro: 'Qoidalarni amalda qo‘llab, gap tuzilishini mustahkamlang.',
    tip: 'Javobdan keyin qoida izohini albatta o‘qing — keyingi safar xato qilmaslik ancha osonlashadi.',
    questionLabel: 'To‘g‘ri variantni tanlang',
  },
  reading: {
    icon: '📖',
    bigIcon: '📖',
    kicker: 'O‘qish xonasi',
    intro: 'Matnni diqqat bilan o‘qib, asosiy ma’noni ilg‘ab oling.',
    tip: 'Avval savolni o‘qing, so‘ng matndan kalit so‘zlarni qidiring. Muhim joylarga alohida e’tibor bering.',
    questionLabel: 'Savolga javob bering',
  },
  listening: {
    icon: '🎧',
    bigIcon: '🎧',
    kicker: 'Tinglash studiyasi',
    intro: 'Audio nutqni eshitib, ma’noni tez ilg‘ashni o‘rganing.',
    tip: 'Eshitish tugmasini bir necha marta bosish mumkin. Tushunish qiyin bo‘lsa, “Sekin” rejimidan foydalaning.',
    questionLabel: 'Eshitib javob bering',
  },
  speaking: {
    icon: '🎙️',
    bigIcon: '🎙️',
    kicker: 'Talaffuz maydoni',
    intro: 'Iboralarni baland va aniq talaffuz qilib, gapirish qo‘rquvini yenging.',
    tip: 'Avval namunani eshitib oling, so‘ng mikrofonni bosib iborani tabiiy tempda ayting.',
    questionLabel: 'Iborani aniq talaffuz qiling',
  },
  writing: {
    icon: '✍️',
    bigIcon: '✍️',
    kicker: 'Yozish ustaxonasi',
    intro: 'Eshitgan gapni to‘g‘ri yozib, imlo va tinglab tushunishni birga mashq qiling.',
    tip: 'Har bir so‘zni diqqat bilan eshiting. Gapni eshitib bo‘lgach, imlosiga e’tibor berib yozing va Enter bilan tekshiring.',
    questionLabel: 'Eshitgan gapni yozing',
  },
};

function getPracticeMode() {
  if (practiceSession.displayTitle === 'Yozish') return 'writing';
  const known = ['vocabulary', 'grammar', 'reading', 'listening', 'speaking'];
  return known.includes(practiceSession.skillId) ? practiceSession.skillId : 'vocabulary';
}

function getPracticeModeMeta(mode) {
  return PRACTICE_MODE_META[mode] || PRACTICE_MODE_META.vocabulary;
}

function getPracticeDisplayTitle(skill) {
  return practiceSession.displayTitle || skill.title;
}

const LANG_BCP47 = {
  en: 'en-US',
  ru: 'ru-RU',
  de: 'de-DE',
};

let activeRecognition = null;
let practiceEmbedded = false;

function practiceBodyEl() {
  return practiceEmbedded ? $('#opsPracticeBody') : $('#practiceModalBody');
}

function getSpeechRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function stopMediaApis() {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch (_) {
    // Ignore
  }
  if (activeRecognition) {
    try {
      activeRecognition.abort();
    } catch (_) {
      // Ignore
    }
    activeRecognition = null;
  }
}

function pickBestVoice(langCode) {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const target = langCode.toLowerCase();
  const prefix = target.slice(0, 2);
  return (
    voices.find((v) => v.lang && v.lang.toLowerCase() === target) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
    null
  );
}

function speakText(text, langCode, rate = 1.0, onFallback = null) {
  if (!('speechSynthesis' in window)) {
    if (onFallback) onFallback();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode;
    utter.rate = rate;
    const voice = pickBestVoice(langCode);
    if (voice) utter.voice = voice;
    utter.onerror = () => {
      if (onFallback) onFallback();
    };
    window.speechSynthesis.speak(utter);
    return true;
  } catch (_) {
    if (onFallback) onFallback();
    return false;
  }
}

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[.,!?;:'"«»„“”()—-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function evaluateSpeechMatch(targetPhrase, transcript) {
  const targetWords = normalizeText(targetPhrase).split(' ').filter(Boolean);
  const spokenSet = new Set(normalizeText(transcript).split(' ').filter(Boolean));
  if (!targetWords.length) return { pct: 0, words: [] };

  let matched = 0;
  const words = targetWords.map((w) => {
    const ok = spokenSet.has(w);
    if (ok) matched += 1;
    return { word: w, ok };
  });

  return {
    pct: Math.round((matched / targetWords.length) * 100),
    words,
  };
}

let currentDisplayedPct = 0;
let progressAnimFrame = null;

export function animateProgressCountUp(targetPct) {
  const pctEl = $('#heroProgressPct');
  const barEl = $('#heroProgressBar');
  if (!pctEl || !barEl) return;

  cancelAnimationFrame(progressAnimFrame);
  const startPct = currentDisplayedPct;
  const diff = targetPct - startPct;
  barEl.style.width = `${targetPct}%`;

  if (diff === 0) {
    pctEl.textContent = `${targetPct}%`;
    return;
  }

  const duration = 420;
  const startTime = performance.now();

  function step(now) {
    const elapsed = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - elapsed, 3);
    const val = Math.round(startPct + diff * eased);
    currentDisplayedPct = val;
    pctEl.textContent = `${val}%`;
    if (elapsed < 1) {
      progressAnimFrame = requestAnimationFrame(step);
    } else {
      currentDisplayedPct = targetPct;
    }
  }

  progressAnimFrame = requestAnimationFrame(step);
}

export function renderHeroMiniQuiz(langKey) {
  const qEl = $('#heroMiniQuestion');
  const optsEl = $('#heroMiniOptions');
  const fbEl = $('#heroMiniFeedback');
  const data = LANGUAGE_DATA[langKey];
  if (!qEl || !optsEl || !fbEl || !data) return;

  const vocab = data.skills.find((s) => s.id === 'vocabulary');
  const pool = (vocab && vocab.questions) || [];
  const sample = pool[0];
  if (!sample) return;

  const wordAttr = sample.word ? `<span lang="${langKey}">${sample.word}</span>` : '';
  qEl.innerHTML = wordAttr
    ? `${wordAttr} — o‘zbekcha ma’nosi qaysi?`
    : sample.prompt;

  fbEl.textContent = '';
  fbEl.className = 'hero-mini-feedback hidden';

  const mapped = sample.options.map((text, idx) => ({
    text,
    isCorrect: idx === sample.correct,
  }));
  const shuffled = shuffleArray(mapped);

  optsEl.innerHTML = shuffled
    .map(
      (opt, idx) =>
        `<button type="button" class="hero-mini-opt" data-correct="${opt.isCorrect}" data-idx="${idx}">${opt.text}</button>`
    )
    .join('');

  optsEl.querySelectorAll('.hero-mini-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ok = btn.dataset.correct === 'true';
      optsEl.querySelectorAll('.hero-mini-opt').forEach((b) => {
        b.disabled = true;
        if (b.dataset.correct === 'true') b.classList.add('correct');
      });
      if (!ok) btn.classList.add('wrong');
      fbEl.textContent = ok
        ? 'To‘g‘ri! Davom etishni bosing ✓'
        : 'Noto‘g‘ri — yashil variant to‘g‘ri.';
      fbEl.className = `hero-mini-feedback ${ok ? 'ok' : 'bad'}`;
    });
  });
}

function buildSkillCard(skill, index, animateStagger) {
  const isDone = state.completedSkills[state.lang].has(skill.id);
  const meta = SKILL_META[skill.id];
  const staggerClass = animateStagger ? 'stagger-in' : '';
  const questionCount = Math.min(SESSION_SIZE, skill.questions.length);

  return `
    <button type="button" class="skill-hub-card ${staggerClass}" style="--i:${index}" data-skill-id="${skill.id}" data-skill="${skill.id}">
      <div class="skill-hub-top">
        <span class="skill-hub-icon" aria-hidden="true">${meta.svg}</span>
        <span class="skill-hub-status ${isDone ? 'done' : ''}">
          ${isDone ? 'Bajarildi ✓' : `${questionCount} ta savol`}
        </span>
      </div>
      <h3>${skill.title}</h3>
      <p>${skill.subtitle}</p>
      <span class="skill-hub-action">Mashqni boshlash →</span>
    </button>
  `;
}

function renderHubRing(skills, completed) {
  const segGroup = $('#hubRingSegments');
  const countEl = $('#hubRingCount');
  if (!segGroup || !countEl) return;

  const r = 46;
  const circumference = 2 * Math.PI * r;
  const gap = 8;
  const segLen = circumference / 5 - gap;

  segGroup.innerHTML = skills
    .map((s, idx) => {
      const done = completed.has(s.id);
      const color = done ? SKILL_META[s.id].color : '#E5E0FA';
      const offset = -(idx * (circumference / 5));
      return `<circle
        class="hub-ring-seg"
        cx="60"
        cy="60"
        r="${r}"
        fill="none"
        stroke="${color}"
        stroke-width="9"
        stroke-linecap="round"
        stroke-dasharray="${segLen.toFixed(2)} ${(circumference - segLen).toFixed(2)}"
        stroke-dashoffset="${offset.toFixed(2)}"
      />`;
    })
    .join('');

  countEl.textContent = `${completed.size}/5`;
}

function triggerXpFloat(amount = XP_PER_FIRST_TRY) {
  const badge = $('#xpFloatBadge');
  if (!badge) return;
  badge.textContent = `+${amount} XP`;
  badge.classList.remove('animate');
  void badge.offsetWidth;
  badge.classList.add('animate');
}

export function renderRetentionUI() {
  syncDailyState();
  const streakText = `🔥 ${state.dailyStreak} kun`;
  const heroStreak = $('#heroStreakPill');
  const hubStreak = $('#hubStreakPill');
  if (heroStreak) heroStreak.textContent = streakText;
  if (hubStreak) hubStreak.textContent = streakText;

  const hubXp = $('#hubXpPill');
  if (hubXp) hubXp.textContent = `${state.userXp} XP`;

  const lvl = getUserLevel(state.userXp);
  const lvlXp = state.userXp % 200;
  const lvlPct = Math.round((lvlXp / 200) * 100);
  if ($('#hubLevelLabel')) $('#hubLevelLabel').textContent = `${lvl}-daraja`;
  if ($('#hubLevelXp')) $('#hubLevelXp').textContent = `${lvlXp} / 200 XP`;
  if ($('#hubLevelBar')) $('#hubLevelBar').style.width = `${lvlPct}%`;

  const goalPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));
  if ($('#hubDailyGoalText')) {
    $('#hubDailyGoalText').textContent = `${state.dailyXp} / ${state.dailyGoal} XP`;
  }
  if ($('#hubDailyGoalBar')) {
    $('#hubDailyGoalBar').style.width = `${goalPct}%`;
  }
  $$('.goal-chip').forEach((chip) => {
    chip.classList.toggle('active', Number(chip.dataset.goal) === state.dailyGoal);
  });

  const unlockedCount = getAchievements().filter((a) => a.unlocked).length;
  if ($('#hubAchCount')) $('#hubAchCount').textContent = String(unlockedCount);

  if ($('#mpTotalXp')) $('#mpTotalXp').textContent = `${state.userXp} XP`;
  if ($('#mpStreak')) $('#mpStreak').textContent = streakText;
  if ($('#mpCompleted')) {
    const doneCount = state.completedSkills[state.lang].size;
    $('#mpCompleted').textContent = `${doneCount} / 5`;
  }
}

export function renderLearningHub(animateStagger = true) {
  const data = LANGUAGE_DATA[state.lang];
  const completed = state.completedSkills[state.lang];
  const pct = Math.round((completed.size / 5) * 100);

  animateProgressCountUp(pct);
  renderHubRing(data.skills, completed);
  renderRetentionUI();

  $('#hubLeftCol').innerHTML = data.skills
    .slice(0, 3)
    .map((s, i) => buildSkillCard(s, i, animateStagger))
    .join('');
  $('#hubRightCol').innerHTML = data.skills
    .slice(3, 5)
    .map((s, i) => buildSkillCard(s, i + 3, animateStagger))
    .join('');

  $('#hubProgressList').innerHTML = data.skills
    .map((s) => {
      const done = completed.has(s.id);
      const meta = SKILL_META[s.id];
      return `
        <div class="hub-progress-row">
          <span class="hub-progress-name">${meta.miniSvg} ${s.title}</span>
          <span class="hub-progress-state ${done ? 'done' : ''}">${done ? 'Bajarildi ✓' : 'Tayyor'}</span>
        </div>
      `;
    })
    .join('');

  const nextSkill = data.skills.find((s) => !completed.has(s.id)) || data.skills[0];
  $('#hubQuickBtn').dataset.skillId = nextSkill.id;
  $('#hubStatusText').textContent =
    completed.size > 0
      ? `${completed.size} / 5 ta ko‘nikma bajarildi.`
      : '5 ta ko‘nikmadan birini tanlab mashqni boshlang.';

  $$('.skill-hub-card').forEach((card) => {
    card.addEventListener('click', () => requestPractice(card.dataset.skillId, card));
  });
}

function requestPractice(skillId, triggerEl = null) {
  if ($('#oyinlar')) {
    window.dispatchEvent(new CustomEvent('lingora:open-practice', { detail: { skillId } }));
    return;
  }
  openPracticeModal(skillId, triggerEl);
}

/* ==========================================================================
   Practice Session Builder (No mutation, Deduped, Option Shuffling)
   ========================================================================== */
function normalizeVocabItem(item) {
  if (item.prompt) return item;
  return {
    word: item.word,
    prompt: `“${item.word}” so‘zining o‘zbekcha ma’nosi qaysi?`,
    options: item.options,
    correct: item.correct,
    explanation: item.example
      ? `${item.example} — ${item.exampleUz}`
      : `“${item.word}” — to‘g‘ri tarjima.`,
    level: item.level,
    topic: item.topic,
  };
}

function getPoolForLevel(skill, level, applyFilter = true) {
  let pool =
    level !== 'Aralash' && skill.levels && Array.isArray(skill.levels[level])
      ? skill.levels[level].map(normalizeVocabItem)
      : skill.questions.map(normalizeVocabItem);

  const filter = applyFilter ? practiceSession.questionFilter : null;
  if (typeof filter === 'function') {
    const filtered = pool.filter(filter);
    if (filtered.length) pool = filtered;
  }
  return pool;
}

function getLevelCountText(skill, level) {
  const pool = getPoolForLevel(skill, level);
  if (skill.id === 'reading') {
    const groups = new Set(pool.map((q) => q.passage || q.prompt));
    return groups.size ? `${groups.size} ta matn` : '0 ta matn';
  }
  return `${Math.min(SESSION_SIZE, new Set(pool.map(getQuestionDedupeKey)).size)} ta savol`;
}

function prepareQuestionWithShuffledOptions(q) {
  if (!Array.isArray(q.options) || q.options.length === 0) {
    return { ...q };
  }
  const mapped = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correct,
  }));
  const shuffled = shuffleArray(mapped);
  return {
    ...q,
    options: shuffled.map((o) => o.text),
    correct: shuffled.findIndex((o) => o.isCorrect),
  };
}

function getQuestionDedupeKey(q) {
  const type = q.type || 'choice';
  if (type === 'listen-dictation') {
    return `dict:${(q.expectedText || q.audioText || q.prompt || '').toLowerCase()}`;
  }
  if (type === 'listen-choice') {
    return `listen:${(q.audioText || q.prompt || '').toLowerCase()}`;
  }
  if (type === 'speak-phrase') {
    return `speak:${(q.targetPhrase || q.prompt || '').toLowerCase()}`;
  }
  if (q.word) return `word:${String(q.word).toLowerCase()}`;
  return `q:${(q.prompt || '').toLowerCase()}`;
}

function buildSessionQuestions(skill, level, customPool = null) {
  if (customPool) {
    return customPool.map(prepareQuestionWithShuffledOptions);
  }

  let rawPool = getPoolForLevel(skill, level);

  if (skill.id === 'reading') {
    const groups = new Map();
    rawPool.forEach((q) => {
      const key = q.passage || q.prompt;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(q);
    });
    const passages = Array.from(groups.values());
    const chosenGroup = shuffleArray(passages)[0] || [];
    return chosenGroup.map(prepareQuestionWithShuffledOptions);
  }

  const seen = new Set();
  const unique = [];
  for (const q of shuffleArray(rawPool)) {
    const key = getQuestionDedupeKey(q);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(prepareQuestionWithShuffledOptions(q));
    if (unique.length >= SESSION_SIZE) break;
  }
  return unique;
}

/* ==========================================================================
   Interactive Practice Modal (Levels, Focus Trap, Keyboard 1-4 & Enter)
   ========================================================================== */
let practiceSession = {
  skillId: null,
  level: 'Aralash',
  questions: [],
  qIndex: 0,
  firstTryCorrect: 0,
  xpEarned: 0,
  missedQuestions: [],
  hasAttemptedCurrent: false,
  isRetryMode: false,
  phase: 'start', // 'start' | 'question' | 'result'
  triggerEl: null,
  displayTitle: null,
  questionFilter: null,
};

export function openPracticeModal(skillId, triggerEl = null, options = {}) {
  const data = LANGUAGE_DATA[state.lang];
  const skill = data.skills.find((s) => s.id === skillId) || data.skills[0];
  const savedLevel =
    (state.skillLevels[state.lang] && state.skillLevels[state.lang][skill.id]) || 'Aralash';

  practiceEmbedded = Boolean(options.embedded);
  practiceSession = {
    skillId: skill.id,
    level: PRACTICE_LEVELS.includes(savedLevel) ? savedLevel : 'Aralash',
    questions: [],
    qIndex: 0,
    firstTryCorrect: 0,
    xpEarned: 0,
    missedQuestions: [],
    hasAttemptedCurrent: false,
    isRetryMode: false,
    phase: 'start',
    triggerEl: triggerEl || document.activeElement,
    displayTitle: options.displayTitle || null,
    questionFilter: typeof options.questionFilter === 'function' ? options.questionFilter : null,
  };

  const displayTitle = practiceSession.displayTitle || skill.title;
  const langLabel = `${data.label} • ${displayTitle}`;
  const title = `${displayTitle} — amaliy mashq`;

  if (practiceEmbedded) {
    const embeddedModal = $('#practiceModal');
    if (embeddedModal) embeddedModal.classList.add('hidden');
    const embeddedLangLabel = $('#opsPracticeLangLabel');
    const embeddedTitle = $('#opsPracticeTitle');
    if (embeddedLangLabel) embeddedLangLabel.textContent = langLabel;
    if (embeddedTitle) embeddedTitle.textContent = title;
  } else {
    const modalLangLabel = $('#practiceModalLangLabel');
    const modalTitle = $('#practiceModalTitle');
    if (modalLangLabel) modalLangLabel.textContent = langLabel;
    if (modalTitle) modalTitle.textContent = title;
    $('#practiceModal').classList.remove('hidden');
  }

  renderPracticeStartScreen();

  requestAnimationFrame(() => {
    const startBtn = $('#startPracticeSessionBtn');
    if (startBtn) startBtn.focus();
  });
}

function renderPracticeStartScreen() {
  practiceSession.phase = 'start';
  const data = LANGUAGE_DATA[state.lang];
  const skill = data.skills.find((s) => s.id === practiceSession.skillId) || data.skills[0];
  const mode = getPracticeMode();
  const modeMeta = getPracticeModeMeta(mode);
  const displayTitle = getPracticeDisplayTitle(skill);
  const stat = state.skillStats[state.lang] && state.skillStats[state.lang][skill.id];
  const pool = getPoolForLevel(skill, practiceSession.level);

  let countLabel;
  if (skill.id === 'reading') {
    const groups = new Map();
    pool.forEach((q) => {
      const key = q.passage || q.prompt;
      if (!groups.has(key)) groups.set(key, 0);
      groups.set(key, groups.get(key) + 1);
    });
    const sizes = Array.from(groups.values());
    const minQ = sizes.length ? Math.min(...sizes) : 1;
    const maxQ = sizes.length ? Math.max(...sizes) : 1;
    countLabel =
      minQ === maxQ ? `1 ta matn (${minQ} ta savol)` : `1 ta matn (${minQ}–${maxQ} ta savol)`;
  } else {
    countLabel = `${Math.min(SESSION_SIZE, new Set(pool.map(getQuestionDedupeKey)).size)} ta savol`;
  }

  const chipsHtml = PRACTICE_LEVEL_META.map(({ id, label }) => {
    const active = practiceSession.level === id;
    return `
      <button
        type="button"
        class="level-chip practice-level-card ${active ? 'active' : ''}"
        data-level="${id}"
        aria-pressed="${active}"
      >
        <span class="practice-level-code">${id}</span>
        <span class="practice-level-label">${label}</span>
        <span class="practice-level-count">${getLevelCountText(skill, id)}</span>
      </button>
    `;
  }).join('');

  const statsHtml = `
    <div class="practice-stats-row">
      <div class="practice-stat">
        <span>Eng yaxshi natija</span>
        <strong>${stat ? `${stat.bestScore}/${stat.total}` : 'Hali yo‘q'}</strong>
      </div>
      <div class="practice-stat">
        <span>Oxirgi mashq</span>
        <strong>${stat ? stat.lastPlayed : '—'}</strong>
      </div>
    </div>
  `;

  const body = practiceBodyEl();
  if (!body) return;
  body.innerHTML = `
    <div class="practice-studio practice-studio--${mode}">
      <div class="practice-start-hero">
        <div class="practice-start-copy">
          <span class="practice-mode-badge">${modeMeta.icon} ${modeMeta.kicker}</span>
          <h3>${displayTitle} mashqini boshlang</h3>
          <p>${skill.subtitle}. ${modeMeta.intro}</p>
        </div>
        <div class="practice-start-icon" aria-hidden="true">${modeMeta.bigIcon}</div>
      </div>

      <div class="practice-start-grid">
        <section class="practice-box">
          <div class="practice-box-head">
            <h4>Darajani tanlang</h4>
            <span>${data.label}</span>
          </div>
          <div class="practice-level-grid" role="group" aria-label="Daraja tanlash">
            ${chipsHtml}
          </div>
          ${statsHtml}
        </section>

        <aside class="practice-box practice-tip-box">
          <span class="practice-tip-label">Maslahat</span>
          <p>${modeMeta.tip}</p>
          <div class="practice-session-info">
            Ushbu mashqda: <strong>${countLabel}</strong><br />
            Har bir to‘g‘ri javob uchun: <strong>+${XP_PER_FIRST_TRY} XP</strong>
          </div>
          <button type="button" class="btn btn-primary practice-start-btn" id="startPracticeSessionBtn">
            Mashqni boshlash <span aria-hidden="true">→</span>
          </button>
        </aside>
      </div>
    </div>
  `;

  body.querySelectorAll('.level-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      practiceSession.level = chip.dataset.level;
      if (!state.skillLevels[state.lang]) state.skillLevels[state.lang] = {};
      state.skillLevels[state.lang][skill.id] = practiceSession.level;
      saveProgress();
      renderPracticeStartScreen();
    });
  });

  const startBtn = body.querySelector('#startPracticeSessionBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      startPracticeSession();
    });
  }
}

function startPracticeSession(customPool = null, isRetry = false) {
  const data = LANGUAGE_DATA[state.lang];
  const skill = data.skills.find((s) => s.id === practiceSession.skillId) || data.skills[0];

  practiceSession.questions = buildSessionQuestions(skill, practiceSession.level, customPool);
  practiceSession.qIndex = 0;
  practiceSession.firstTryCorrect = 0;
  practiceSession.xpEarned = 0;
  practiceSession.missedQuestions = [];
  practiceSession.hasAttemptedCurrent = false;
  practiceSession.isRetryMode = isRetry;
  practiceSession.phase = 'question';

  renderPracticeQuestion();
}

function buildPracticeOptionsHtml(options) {
  return `
    <div class="modal-options practice-options">
      ${options
        .map(
          (opt, idx) => `
            <button type="button" class="modal-option practice-option" data-idx="${idx}">
              <span class="practice-option-key">${idx + 1}</span>
              <span class="practice-option-text">${opt}</span>
            </button>
          `
        )
        .join('')}
    </div>
  `;
}

function buildPracticeReaderHtml(passage) {
  if (!passage) return '';
  const words = passage.trim().split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(20, Math.round(words * 0.45));
  return `
    <div class="practice-reader">
      <div class="practice-reader-head">
        <span class="practice-reader-tag">📖 O‘qish matni</span>
        <span class="practice-reader-meta">${words} so‘z • ~${seconds} soniya</span>
      </div>
      <p class="practice-reader-text">${passage}</p>
    </div>
  `;
}

function buildPracticeAudioHtml() {
  return `
    <div class="practice-audio-card" id="practiceAudioCard">
      <button type="button" class="practice-audio-btn" id="listenPlayBtn" aria-label="Audio eshitish">
        <span class="practice-audio-play-icon" aria-hidden="true">▶</span>
      </button>
      <div class="practice-audio-info">
        <strong>Audio yozuv</strong>
        <div class="practice-wave" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <button type="button" class="practice-audio-slow" id="listenSlowBtn">🐢 Sekin</button>
      <span class="practice-audio-hint">Space — qayta eshitish</span>
    </div>
  `;
}

function renderPracticeQuestion() {
  stopMediaApis();
  practiceSession.phase = 'question';
  practiceSession.hasAttemptedCurrent = false;

  const data = LANGUAGE_DATA[state.lang];
  const skill = data.skills.find((s) => s.id === practiceSession.skillId) || data.skills[0];
  const mode = getPracticeMode();
  const modeMeta = getPracticeModeMeta(mode);
  const displayTitle = getPracticeDisplayTitle(skill);
  const questions = practiceSession.questions;
  const total = questions.length;
  const current = questions[practiceSession.qIndex];
  const audioLang = current.audioLang || LANG_BCP47[state.lang] || 'en-US';
  const progressPct = Math.round(((practiceSession.qIndex + 1) / total) * 100);
  const isAudioQuestion = current.type === 'listen-choice' || current.type === 'listen-dictation';
  const canRecognize = !!getSpeechRecognitionCtor();

  const passageHtml = buildPracticeReaderHtml(current.passage);
  const audioHtml = isAudioQuestion ? buildPracticeAudioHtml() : '';
  const wordCardHtml = current.word
    ? `
      <div class="practice-word-card">
        <span class="practice-word-lang">${data.name}</span>
        <strong class="practice-word">${current.word}</strong>
        <button type="button" class="practice-say-btn" id="practiceSayWordBtn">🔊 Talaffuzni eshitish</button>
      </div>
    `
    : '';

  const questionText =
    mode === 'vocabulary' && current.word
      ? 'Bu so‘zning o‘zbekcha ma’nosi qaysi?'
      : current.prompt;

  let questionLabel = modeMeta.questionLabel;
  if (mode === 'speaking' && current.type !== 'speak-phrase') {
    questionLabel = 'To‘g‘ri iborani tanlang';
  } else if (mode === 'listening' && !isAudioQuestion) {
    questionLabel = 'To‘g‘ri javobni tanlang';
  }

  let interactionHtml = '';

  if (current.type === 'listen-choice') {
    interactionHtml = buildPracticeOptionsHtml(current.options);
  } else if (current.type === 'listen-dictation') {
    interactionHtml = `
      <div class="practice-dictation-wrap">
        <form class="dictation-form practice-dictation-form" id="dictationForm" novalidate>
          <label class="sr-only" for="dictationInput">Eshitgan matningizni yozing</label>
          <input
            type="text"
            id="dictationInput"
            class="dictation-input practice-dictation-input"
            placeholder="Eshitgan gapni shu yerga yozing..."
            autocomplete="off"
          />
          <div class="practice-input-meta">
            <span id="dictationHint">Eshitganingizni yozing va Enter bosing</span>
            <span id="dictationWordCount">0 so‘z</span>
          </div>
          <button type="button" class="btn btn-primary practice-check-btn" id="dictationSubmitBtn">
            Tekshirish <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    `;
  } else if (current.type === 'speak-phrase') {
    interactionHtml = `
      <div class="speak-target-card practice-speak-card">
        <span class="practice-speak-kicker">Talaffuz qiling</span>
        <strong class="speak-target-phrase">${current.targetPhrase}</strong>
        <span class="speak-target-hint">${current.hintUz || ''}</span>
      </div>
      <div class="speak-controls practice-speak-controls">
        ${
          canRecognize
            ? `<button type="button" class="btn btn-primary btn-lg practice-mic-btn" id="speakRecordBtn">🎙️ Gapirish</button>`
            : ''
        }
        <button type="button" class="btn btn-outline btn-lg" id="speakListenSampleBtn">🔊 Namunani eshitish</button>
      </div>
      ${
        canRecognize
          ? '<p class="practice-speak-tip">Mikrofonni bosing, so‘ng iborani aniq va tushunarli qilib ayting.</p>'
          : `<div class="practice-notice">Brauzeringiz ovozni tanishni qo‘llab-quvvatlamaydi. Namunani eshitib, iborani o‘zingiz o‘qing va tayyor bo‘lsangiz davom eting.</div>
             <button type="button" class="btn btn-primary practice-self-check-btn" id="speakSelfCheckBtn">✅ O‘qib chiqdim — davom etish</button>`
      }
      <div class="speak-transcript hidden" id="speakTranscriptBox"></div>
    `;
  } else {
    interactionHtml = buildPracticeOptionsHtml(current.options || []);
  }

  const body = practiceBodyEl();
  if (!body) return;
  body.innerHTML = `
    <div class="practice-studio practice-studio--${mode}">
      <div class="practice-session-top">
        <div class="practice-session-meta">
          <span class="practice-mode-chip">${modeMeta.icon} ${displayTitle}</span>
          <span class="practice-level-tag">${practiceSession.level}</span>
          ${practiceSession.isRetryMode ? '<span class="practice-retry-tag">Xatolar ustida ishlash</span>' : ''}
        </div>
        <div class="practice-session-stats">
          <span class="practice-score-pill">⭐ ${practiceSession.firstTryCorrect}/${total}</span>
          <span class="practice-counter">Savol ${practiceSession.qIndex + 1} / ${total}</span>
        </div>
      </div>

      <div class="practice-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPct}" aria-label="Mashq jarayoni">
        <div class="practice-progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <div class="practice-card practice-card--${mode}">
        ${passageHtml}
        ${audioHtml}
        ${wordCardHtml}

        <div class="practice-question-block">
          <span class="practice-q-kicker">${questionLabel}</span>
          <div class="modal-question practice-question">${questionText}</div>
        </div>

        ${interactionHtml}
        <p class="modal-notice practice-notice hidden" id="ttsFallbackNote"></p>
        <div id="practiceFeedback" class="practice-feedback hidden" aria-live="polite"></div>
        <div id="practiceActions" class="practice-actions hidden"></div>
      </div>
    </div>
  `;

  if (current.word) {
    const sayBtn = body.querySelector('#practiceSayWordBtn');
    if (sayBtn) {
      sayBtn.addEventListener('click', () => {
        speakText(current.word, audioLang, 0.9);
      });
    }
  }

  if (isAudioQuestion) {
    const showTtsFallback = () => {
      const note = body.querySelector('#ttsFallbackNote');
      if (note) {
        note.textContent = `Ovozli ijro mavjud emas. Matn: “${current.audioText}”`;
        note.classList.remove('hidden');
      }
    };

    const audioCard = body.querySelector('#practiceAudioCard');
    let audioPulseTimer = null;
    const pulseAudioCard = () => {
      if (!audioCard) return;
      audioCard.classList.remove('playing');
      void audioCard.offsetWidth;
      audioCard.classList.add('playing');
      window.clearTimeout(audioPulseTimer);
      audioPulseTimer = window.setTimeout(() => audioCard.classList.remove('playing'), 2200);
    };

    const playBtn = body.querySelector('#listenPlayBtn');
    const slowBtn = body.querySelector('#listenSlowBtn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        pulseAudioCard();
        speakText(current.audioText, audioLang, 1.0, showTtsFallback);
      });
    }
    if (slowBtn) {
      slowBtn.addEventListener('click', () => {
        pulseAudioCard();
        speakText(current.audioText, audioLang, 0.7, showTtsFallback);
      });
    }

    if (!('speechSynthesis' in window)) {
      showTtsFallback();
    } else {
      pulseAudioCard();
      speakText(current.audioText, audioLang, 1.0, showTtsFallback);
    }
  }

  if (current.type === 'listen-dictation') {
    const dictForm = body.querySelector('#dictationForm');
    const dictInput = body.querySelector('#dictationInput');
    const dictSubmit = body.querySelector('#dictationSubmitBtn');
    const wordCountEl = body.querySelector('#dictationWordCount');
    if (dictForm) {
      dictForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleDictationSubmit();
      });
    }
    if (dictSubmit) {
      dictSubmit.addEventListener('click', () => {
        handleDictationSubmit();
      });
    }
    if (dictInput) {
      if (wordCountEl) {
        dictInput.addEventListener('input', () => {
          const words = dictInput.value.trim().split(/\s+/).filter(Boolean);
          wordCountEl.textContent = `${words.length} so‘z`;
        });
      }
      dictInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleDictationSubmit();
        }
      });
      dictInput.focus();
    }
  } else if (current.type === 'speak-phrase') {
    const sampleBtn = body.querySelector('#speakListenSampleBtn');
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        speakText(current.targetPhrase, audioLang, 0.9);
      });
    }
    const recordBtn = body.querySelector('#speakRecordBtn');
    if (recordBtn) {
      recordBtn.addEventListener('click', () => {
        handleSpeakRecord(current, audioLang);
      });
    }
    const selfCheckBtn = body.querySelector('#speakSelfCheckBtn');
    if (selfCheckBtn) {
      selfCheckBtn.addEventListener('click', () => {
        if (practiceSession.hasAttemptedCurrent) return;
        selfCheckBtn.disabled = true;
        const isFirstAttempt = recordPracticeAttempt(true);
        showPracticeOutcome(true, isFirstAttempt, current.explanation);
      });
    }
  } else if (current.type === 'listen-choice') {
    body.querySelectorAll('.modal-option').forEach((btn) => {
      btn.addEventListener('click', () => handlePracticeOptionSelect(Number(btn.dataset.idx), btn));
    });
  } else {
    body.querySelectorAll('.modal-option').forEach((btn) => {
      btn.addEventListener('click', () => handlePracticeOptionSelect(Number(btn.dataset.idx), btn));
    });
  }
}

function recordPracticeAttempt(isCorrect) {
  const current = practiceSession.questions[practiceSession.qIndex];
  const isFirstAttempt = !practiceSession.hasAttemptedCurrent;

  if (isFirstAttempt) {
    if (isCorrect) {
      practiceSession.firstTryCorrect += 1;
      state.totalWordsSolved += 1;
      if (!practiceSession.isRetryMode) {
        practiceSession.xpEarned += XP_PER_FIRST_TRY;
        awardXp(XP_PER_FIRST_TRY);
        triggerXpFloat(XP_PER_FIRST_TRY);
        renderRetentionUI();
        renderLeaderboard();
      } else {
        saveProgress();
      }
    } else {
      const key = current.word || current.targetPhrase || current.prompt;
      const alreadyMissed = practiceSession.missedQuestions.some(
        (m) => (m.word || m.targetPhrase || m.prompt) === key
      );
      if (!alreadyMissed) {
        practiceSession.missedQuestions.push(current);
      }
    }
  }

  practiceSession.hasAttemptedCurrent = true;
  return isFirstAttempt;
}

function showPracticeOutcome(isCorrect, isFirstAttempt, explanationHtml) {
  const total = practiceSession.questions.length;
  const current = practiceSession.questions[practiceSession.qIndex];
  const fb = $('#practiceFeedback');
  const actions = $('#practiceActions');
  fb.classList.remove('hidden');
  actions.classList.remove('hidden');

  if (isCorrect) {
    const xpNote =
      isFirstAttempt && !practiceSession.isRetryMode
        ? `<span class="practice-xp-gain">+${XP_PER_FIRST_TRY} XP</span>`
        : '';
    fb.className = 'practice-feedback is-correct';
    fb.innerHTML = `
      <span class="practice-feedback-icon" aria-hidden="true">✓</span>
      <div class="practice-feedback-body">
        <strong>To‘g‘ri! ${xpNote}</strong>
        <p>${explanationHtml}</p>
      </div>
    `;

    const isLast = practiceSession.qIndex + 1 >= total;
    actions.innerHTML = `<button type="button" class="btn btn-primary practice-next-btn" id="nextPracticeBtn">${
      isLast ? 'Natijani ko‘rish ✓' : 'Keyingi savol →'
    }</button>`;

    $('#nextPracticeBtn').addEventListener('click', () => {
      if (isLast) {
        renderPracticeResults();
      } else {
        practiceSession.qIndex += 1;
        renderPracticeQuestion();
      }
    });
    $('#nextPracticeBtn').focus();
  } else {
    const cleanExplanation = String(explanationHtml || '').replace(/^Noto‘g‘ri(\.| javob\.)\s*/i, '');
    fb.className = 'practice-feedback is-wrong';
    fb.innerHTML = `
      <span class="practice-feedback-icon" aria-hidden="true">✕</span>
      <div class="practice-feedback-body">
        <strong>Xato javob — yana urinib ko‘ring</strong>
        <p>${cleanExplanation}</p>
      </div>
    `;
    actions.innerHTML = `<button type="button" class="btn btn-outline practice-retry-btn" id="retryPracticeBtn">↻ Qayta urinib ko‘ring</button>`;

    $('#retryPracticeBtn').addEventListener('click', () => {
      practiceSession.questions[practiceSession.qIndex] = prepareQuestionWithShuffledOptions(current);
      renderPracticeQuestion();
      practiceSession.hasAttemptedCurrent = true;
    });
    $('#retryPracticeBtn').focus();
  }
}

function handleDictationSubmit() {
  const input = $('#dictationInput');
  const submitBtn = $('#dictationSubmitBtn');
  const current = practiceSession.questions[practiceSession.qIndex];
  if (!input || input.disabled) return;

  const userVal = normalizeText(input.value);
  if (!userVal) {
    input.focus();
    return;
  }

  const isCorrect = userVal === normalizeText(current.expectedText);
  input.disabled = true;
  if (submitBtn) submitBtn.disabled = true;
  input.classList.add(isCorrect ? 'correct' : 'wrong');

  const isFirstAttempt = recordPracticeAttempt(isCorrect);
  showPracticeOutcome(
    isCorrect,
    isFirstAttempt,
    isCorrect ? current.explanation : `Noto‘g‘ri. ${current.explanation}`
  );
}

function handleSpeakRecord(current, audioLang) {
  const SpeechRec = getSpeechRecognitionCtor();
  const body = practiceBodyEl();
  const btn = body && body.querySelector('#speakRecordBtn');
  const box = body && body.querySelector('#speakTranscriptBox');
  if (!SpeechRec || !btn || !box) return;

  if (activeRecognition) {
    stopMediaApis();
    btn.classList.remove('is-listening');
    btn.textContent = '🎙️ Gapirish';
    return;
  }

  try {
    const rec = new SpeechRec();
    activeRecognition = rec;
    rec.lang = audioLang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    btn.textContent = '⏹ Tinglanmoqda...';
    btn.classList.add('is-listening');
    box.classList.remove('hidden');
    box.innerHTML = '<span class="practice-live-hint"><span class="practice-live-dot"></span> Gapiring, mikrofon faol...</span>';

    rec.onresult = (event) => {
      activeRecognition = null;
      btn.classList.remove('is-listening');
      btn.textContent = '🎙️ Gapirish';
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      const result = evaluateSpeechMatch(current.targetPhrase, transcript);
      const isCorrect = result.pct >= SPEAK_PASS_THRESHOLD;

      const diffHtml = result.words
        .map((w) => `<span class="speak-word ${w.ok ? 'ok' : 'miss'}">${w.word}</span>`)
        .join(' ');

      box.innerHTML = `
        <div class="speak-match-head">
          <span>Eshitildi: <em>“${transcript}”</em></span>
          <strong>Moslik: ${result.pct}%</strong>
        </div>
        <div class="speak-words-row">${diffHtml}</div>
      `;

      btn.disabled = true;
      const isFirstAttempt = recordPracticeAttempt(isCorrect);
      showPracticeOutcome(
        isCorrect,
        isFirstAttempt,
        isCorrect
          ? current.explanation
          : `Moslik ${result.pct}% (kamida ${SPEAK_PASS_THRESHOLD}% kerak). Qizil so‘zlarni aniqroq ayting.`
      );
    };

    rec.onerror = (event) => {
      activeRecognition = null;
      btn.classList.remove('is-listening');
      btn.textContent = '🎙️ Gapirish';
      const denied = event.error === 'not-allowed' || event.error === 'service-not-allowed';
      const msg = denied
        ? 'Mikrofonga ruxsat berilmadi. Brauzer sozlamalaridan ruxsat bering.'
        : 'Ovoz aniqlanmadi. Tinchroq joyda qayta urinib ko‘ring.';
      box.innerHTML = `<span class="practice-error-text">${msg}</span>`;
    };

    rec.onend = () => {
      if (activeRecognition === rec) {
        activeRecognition = null;
        btn.classList.remove('is-listening');
        btn.textContent = '🎙️ Gapirish';
      }
    };

    rec.start();
  } catch (_) {
    activeRecognition = null;
    btn.classList.remove('is-listening');
    btn.textContent = '🎙️ Gapirish';
    box.classList.remove('hidden');
    box.innerHTML = '<span class="practice-error-text">Mikrofonni ishga tushirib bo‘lmadi.</span>';
  }
}

function handlePracticeOptionSelect(chosen, btn) {
  const body = practiceBodyEl();
  const current = practiceSession.questions[practiceSession.qIndex];
  const isCorrect = chosen === current.correct;

  body.querySelectorAll('.modal-option').forEach((b) => (b.disabled = true));
  btn.classList.add(isCorrect ? 'correct' : 'wrong');

  if (!isCorrect) {
    body.querySelectorAll('.modal-option')[current.correct].classList.add('correct');
  }

  const isFirstAttempt = recordPracticeAttempt(isCorrect);
  showPracticeOutcome(
    isCorrect,
    isFirstAttempt,
    isCorrect ? current.explanation : `Noto‘g‘ri javob. ${current.explanation}`
  );
}

function renderPracticeResults() {
  practiceSession.phase = 'result';
  const data = LANGUAGE_DATA[state.lang];
  const skill = data.skills.find((s) => s.id === practiceSession.skillId) || data.skills[0];
  const total = practiceSession.questions.length;
  const score = practiceSession.firstTryCorrect;

  if (!practiceSession.isRetryMode) {
    state.completedSkills[state.lang].add(skill.id);
    state.sessionsCompleted += 1;
    if (total > 0 && score === total) {
      state.hasPerfectScore = true;
    }
    if (!state.skillStats[state.lang]) state.skillStats[state.lang] = {};
    const prev = state.skillStats[state.lang][skill.id];
    const bestScore = prev ? Math.max(prev.bestScore, score) : score;
    const bestTotal = prev && prev.bestScore > score ? prev.total : total;

    state.skillStats[state.lang][skill.id] = {
      bestScore,
      total: bestTotal,
      lastPlayed: new Date().toISOString().slice(0, 10),
    };
    recordDailyActivity();
    renderLearningHub(false);
  }

  const stat = state.skillStats[state.lang] && state.skillStats[state.lang][skill.id];
  const bestText = stat ? `${stat.bestScore} / ${stat.total}` : `${score} / ${total}`;
  const missedCount = practiceSession.missedQuestions.length;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const mode = getPracticeMode();
  const modeMeta = getPracticeModeMeta(mode);
  const displayTitle = getPracticeDisplayTitle(skill);
  const headline =
    pct >= 90
      ? 'Ajoyib natija! 🏆'
      : pct >= 70
        ? 'Yaxshi ishladingiz! 🎉'
        : pct >= 50
          ? 'Yaxshilanish sezilyapti! 💪'
          : 'Yana bir bor urinib ko‘ring! 🌱';

  const retryMissedBtn =
    missedCount > 0
      ? `<button type="button" class="btn btn-outline" id="retryMissedBtn">Xatolarni qayta ishlash (${missedCount})</button>`
      : '';

  const body = practiceBodyEl();
  if (!body) return;
  body.innerHTML = `
    <div class="practice-studio practice-studio--${mode}">
      <div class="practice-result-card">
        <div class="practice-result-ring" style="--result-pct: ${pct}" aria-hidden="true">
          <div class="practice-result-ring-inner">
            <strong>${score}/${total}</strong>
            <span>${pct}%</span>
          </div>
        </div>
        <div class="practice-result-copy">
          <span class="practice-mode-badge">${modeMeta.icon} ${displayTitle} yakunlandi</span>
          <h3>${headline}</h3>
          <p>
            ${pct >= 70 ? 'Zo‘r ketyapsiz — shu tempda davom eting.' : 'Har bir urinish sizni maqsadga yaqinlashtiradi.'}
          </p>
          <div class="practice-result-stats">
            <div><span>To‘plangan XP</span><strong>+${practiceSession.xpEarned} XP</strong></div>
            <div><span>Birinchi urinishda</span><strong>${score} / ${total}</strong></div>
            <div><span>Eng yaxshi natija</span><strong>${bestText}</strong></div>
            <div><span>Xatolar</span><strong>${missedCount} ta</strong></div>
          </div>
          <div class="practice-result-actions">
            ${retryMissedBtn}
            <button type="button" class="btn btn-primary" id="practiceAgainBtn">Yana mashq</button>
            <button type="button" class="btn btn-outline" id="changePracticeLevelBtn">Darajani almashtirish</button>
          </div>
        </div>
      </div>
    </div>
  `;

  if (missedCount > 0) {
    $('#retryMissedBtn').addEventListener('click', () => {
      startPracticeSession([...practiceSession.missedQuestions], true);
    });
  }

  $('#practiceAgainBtn').addEventListener('click', () => {
    startPracticeSession(null, false);
  });

  const changeLevelBtn = $('#changePracticeLevelBtn');
  if (changeLevelBtn) {
    changeLevelBtn.addEventListener('click', () => {
      renderPracticeStartScreen();
    });
  }

  const focusTarget = $('#retryMissedBtn') || $('#practiceAgainBtn');
  if (focusTarget) focusTarget.focus();

  showToast(`${displayTitle} mashqi yakunlandi!`);
}

export function closePracticeModal() {
  stopMediaApis();
  if (practiceEmbedded) return;
  const modal = $('#practiceModal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  if (practiceSession.triggerEl && typeof practiceSession.triggerEl.focus === 'function') {
    practiceSession.triggerEl.focus();
  }
}

let achTriggerEl = null;

export function openAchievementsModal(triggerEl = null) {
  const modal = $('#achievementsModal');
  const list = $('#achievementsList');
  const title = $('#achievementsModalTitle');
  if (!modal || !list) return;

  achTriggerEl = triggerEl || document.activeElement;
  const items = getAchievements();
  const unlocked = items.filter((a) => a.unlocked).length;
  if (title) title.textContent = `Yutuqlar (${unlocked}/6)`;

  list.innerHTML = items
    .map(
      (a) => `
      <div class="ach-item ${a.unlocked ? 'unlocked' : ''}">
        <div class="ach-item-title">
          <span>${a.unlocked ? '🏆' : '🔒'} ${a.title}</span>
        </div>
        <p>${a.desc}</p>
      </div>
    `
    )
    .join('');

  modal.classList.remove('hidden');
  requestAnimationFrame(() => {
    const closeBtn = $('#closeAchievementsModal');
    if (closeBtn) closeBtn.focus();
  });
}

export function closeAchievementsModal() {
  const modal = $('#achievementsModal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  if (achTriggerEl && typeof achTriggerEl.focus === 'function') {
    achTriggerEl.focus();
  }
}

export function handlePracticeModalKeydown(e) {
  const achModal = $('#achievementsModal');
  if (achModal && !achModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAchievementsModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = Array.from(achModal.querySelectorAll('button:not([disabled])'));
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }
  }

  const modal = $('#practiceModal');
  const modalOpen = modal && !modal.classList.contains('hidden');

  if (modalOpen && e.key === 'Escape') {
    e.preventDefault();
    closePracticeModal();
    return;
  }

  if (modalOpen && e.key === 'Tab') {
    const focusables = Array.from(
      modal.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
    return;
  }

  if (practiceSession.phase !== 'question') return;

  const body = practiceBodyEl();
  if (!body) return;
  const rect = body.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const active = document.activeElement;
  const tag = active && active.tagName;
  const isEditable =
    tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (active && active.isContentEditable);
  const isButton = tag === 'BUTTON' || tag === 'A';

  if (e.code === 'Space' && !isEditable && !isButton) {
    const playBtn = body.querySelector('#listenPlayBtn');
    if (playBtn) {
      e.preventDefault();
      playBtn.click();
      return;
    }
  }

  if (!isEditable && e.key >= '1' && e.key <= '4') {
    const idx = Number(e.key) - 1;
    const btn = body.querySelector(`.modal-option[data-idx="${idx}"]`);
    if (btn && !btn.disabled) {
      e.preventDefault();
      handlePracticeOptionSelect(idx, btn);
    }
    return;
  }

  if (e.key === 'Enter' && !isEditable && !isButton) {
    const nextBtn = body.querySelector('#nextPracticeBtn');
    const retryBtn = body.querySelector('#retryPracticeBtn');
    const targetBtn = nextBtn || retryBtn;
    if (targetBtn && document.activeElement !== targetBtn) {
      e.preventDefault();
      targetBtn.click();
    }
  }
}
