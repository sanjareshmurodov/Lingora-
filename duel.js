import {
  $,
  $$,
  DUEL_DURATION_SEC,
  DUEL_POINTS_PER_CORRECT,
  DUEL_STREAK_BONUS,
  DUEL_STREAK_HOT_THRESHOLD,
  DUEL_TRANSITION_MS,
  DUEL_URGENT_THRESHOLD_SEC,
  LANGUAGE_DATA,
  SAMPLE_LEADERBOARD,
  awardXp,
  recordDailyActivity,
  showToast,
  shuffleArray,
  state,
} from './state.js';
import { renderRetentionUI } from './practice.js';

const BOT_ACCURACY_BY_LEVEL = {
  A1: 0.8,
  A2: 0.7,
  B1: 0.6,
  Aralash: 0.7,
};

let soundEnabled = false;
let audioCtx = null;

function playBeep(freq = 520, duration = 0.08, type = 'sine') {
  if (!soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {
    // Ignore audio errors
  }
}

export function resetDuelTimers() {
  clearInterval(state.duel.timerId);
  clearTimeout(state.duel.botTimerId);
  clearTimeout(state.duel.countdownTimerId);
  clearTimeout(state.duel.transitionTimerId);
  clearTimeout(state.duel.scrollStartTimerId);
  state.duel.timerId = null;
  state.duel.botTimerId = null;
  state.duel.countdownTimerId = null;
  state.duel.transitionTimerId = null;
  state.duel.scrollStartTimerId = null;
}

/* ==========================================================================
   Jonli reyting — ishtirokchilar XPsi va ismlari avtomatik yangilanadi
   ========================================================================== */
const LEADERBOARD_TICK_MS = 10000;
const LEADERBOARD_RECENT_LIMIT = 8;
const LEADERBOARD_NAME_POOL = [
  'Aziz B.', 'Nodira S.', 'Bekzod M.', 'Zilola Q.', 'Shahzod U.', 'Kamola N.',
  'Temur H.', 'Malika J.', 'Otabek V.', 'Nilufar X.', 'Rustam D.', 'Sevara P.',
  'Islom G.', 'Gulnora E.', 'Farrux L.', 'Mohira Y.', 'Javohir O.', 'Oysha I.',
  'Doston F.', 'Zarina C.', 'Laziza R.', 'Anvar T.', 'Diyora K.', 'Suhrob A.',
  'Maftuna B.', 'Ulug‘bek S.', 'Shahnoza M.', 'Sherzod Q.', 'Nozima H.', 'Eldor J.',
];
const LEADERBOARD_LANGS = ['EN', 'EN', 'RU', 'RU', 'DE'];

let leaderboardBots = SAMPLE_LEADERBOARD.map((entry) => ({ ...entry }));
let leaderboardTimerId = null;
let leaderboardPulse = null;
const leaderboardRecentNames = [];

function pickLeaderboardName() {
  const taken = new Set([...leaderboardBots.map((b) => b.name), ...leaderboardRecentNames]);
  const fresh = LEADERBOARD_NAME_POOL.filter((name) => !taken.has(name));
  const pool = fresh.length > 0
    ? fresh
    : LEADERBOARD_NAME_POOL.filter((name) => !leaderboardBots.some((b) => b.name === name));
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function tickLeaderboard() {
  if (document.hidden || leaderboardBots.length === 0) return;

  const pulse = { deltas: new Map(), fresh: new Set() };

  // 1) Bir yoki ikkita ishtirokchi XP to‘playdi (+10 … +40)
  const activeCount = Math.random() < 0.45 ? 2 : 1;
  const activeBots = shuffleArray([...leaderboardBots]).slice(0, activeCount);
  activeBots.forEach((bot) => {
    const delta = 10 * (1 + Math.floor(Math.random() * 4));
    bot.xp += delta;
    pulse.deltas.set(bot, delta);
  });

  // 2) Vaqti-vaqti bilan bir ism o‘rniga reytingga yangi ishtirokchi kiradi
  if (Math.random() < 0.72) {
    const resting = leaderboardBots.filter((bot) => !pulse.deltas.has(bot));
    const candidates = resting.length > 0 ? resting : leaderboardBots;
    const outgoing = candidates[Math.floor(Math.random() * candidates.length)];
    const incomingName = pickLeaderboardName();
    if (incomingName) {
      const xps = leaderboardBots.map((b) => b.xp).sort((a, b) => a - b);
      const median = xps[Math.floor(xps.length / 2)];
      const maxXp = xps[xps.length - 1];
      const rawXp = Math.round((median + (Math.random() * 260 - 130)) / 10) * 10;
      const incoming = {
        name: incomingName,
        lang: LEADERBOARD_LANGS[Math.floor(Math.random() * LEADERBOARD_LANGS.length)],
        xp: Math.max(40, Math.min(maxXp + 80, rawXp)),
      };
      const idx = leaderboardBots.indexOf(outgoing);
      if (idx >= 0) leaderboardBots[idx] = incoming;
      leaderboardRecentNames.push(outgoing.name);
      while (leaderboardRecentNames.length > LEADERBOARD_RECENT_LIMIT) {
        leaderboardRecentNames.shift();
      }
      pulse.fresh.add(incoming);
    }
  }

  leaderboardPulse = pulse;
  renderLeaderboard();
}

function ensureLeaderboardLive() {
  if (leaderboardTimerId != null) return;
  leaderboardTimerId = window.setInterval(tickLeaderboard, LEADERBOARD_TICK_MS);
}

export function renderLeaderboard() {
  const list = $('#leaderboardList');
  if (!list) return;
  ensureLeaderboardLive();

  const pulse = leaderboardPulse;
  leaderboardPulse = null;

  const entries = [
    ...leaderboardBots,
    {
      name: 'Siz',
      lang: LANGUAGE_DATA[state.lang].code,
      xp: state.userXp,
      isYou: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  const youRank = entries.findIndex((e) => e.isYou) + 1;
  const movedUp = youRank < state.lastRank;
  state.lastRank = youRank;

  list.innerHTML = entries
    .map((entry, idx) => {
      const rank = idx + 1;
      const topClass = rank <= 3 ? `top-${rank}` : '';
      const youClass = entry.isYou ? `you-row ${movedUp ? 'rank-up' : ''}` : '';
      const delta = pulse ? pulse.deltas.get(entry) : 0;
      const fresh = pulse ? pulse.fresh.has(entry) : false;
      const flashClass = fresh ? 'lb-flash' : '';
      const deltaHtml = delta ? `<span class="lb-delta">+${delta}</span>` : '';
      return `
        <li class="lb-item ${topClass} ${youClass} ${flashClass}">
          <span class="lb-rank">${rank}</span>
          <span class="lb-name">${entry.name}</span>
          <span class="lb-lang">${entry.lang}</span>
          <strong class="lb-xp">${deltaHtml}${entry.xp.toLocaleString('en-US')} XP</strong>
        </li>
      `;
    })
    .join('');
}

function getDuelPool(level, customPool = null) {
  if (customPool && customPool.length > 0) {
    return shuffleArray(customPool);
  }
  const all = LANGUAGE_DATA[state.lang].duelWords.map((w) => ({
    ...w,
    level: w.level || 'A2',
  }));
  const filtered = level === 'Aralash' ? all : all.filter((w) => w.level === level);
  return shuffleArray(filtered.length > 0 ? filtered : all);
}

function prepareDuelItem(item) {
  const mapped = item.options.map((text, idx) => ({
    text,
    isCorrect: idx === item.correct,
  }));
  const shuffled = shuffleArray(mapped);
  return {
    ...item,
    options: shuffled.map((o) => o.text),
    correct: shuffled.findIndex((o) => o.isCorrect),
  };
}

function updateDuelBars() {
  const maxPossible = Math.max(
    100,
    (state.duel.questionIndex + 1) * (DUEL_POINTS_PER_CORRECT + DUEL_STREAK_BONUS),
    state.duel.playerScore,
    state.duel.opponentScore
  );
  $('#playerBar').style.width = `${Math.min(100, Math.round((state.duel.playerScore / maxPossible) * 100))}%`;
  $('#opponentBar').style.width = `${Math.min(100, Math.round((state.duel.opponentScore / maxPossible) * 100))}%`;
}

function scheduleBotTurn() {
  if (!state.duel.active) return;
  const delay = 2500 + Math.random() * 3500; // 2.5s - 6.0s jitter
  state.duel.botTimerId = setTimeout(() => {
    if (!state.duel.active) return;
    const acc = BOT_ACCURACY_BY_LEVEL[state.duel.level || 'Aralash'] || 0.7;
    if (Math.random() < acc) {
      state.duel.opponentScore += DUEL_POINTS_PER_CORRECT;
      $('#opponentScore').textContent = state.duel.opponentScore;
      updateDuelBars();
    }
    scheduleBotTurn();
  }, delay);
}

export function scrollToAndStartDuel() {
  window.dispatchEvent(new CustomEvent('lingora:open-ops', { detail: { tab: 'games' } }));
  if (!state.duel.active && !state.duel.countdownTimerId && !state.duel.scrollStartTimerId) {
    state.duel.scrollStartTimerId = setTimeout(() => {
      state.duel.scrollStartTimerId = null;
      startDuel();
    }, 380);
  }
}

export function startDuel(customPool = null) {
  const data = LANGUAGE_DATA[state.lang];
  resetDuelTimers();

  const level = state.duel.level || 'Aralash';
  const pool = getDuelPool(level, customPool);

  state.duel = {
    ...state.duel,
    active: false,
    locked: false,
    level,
    isReviewMode: Boolean(customPool),
    timeLeft: DUEL_DURATION_SEC,
    playerScore: 0,
    opponentScore: 0,
    streak: 0,
    questionIndex: 0,
    shuffledWords: pool,
    missedWords: [],
    lastResultText: '',
  };

  $('#duelLangBadge').textContent = `${data.label} • ${level}`;
  $('#opponentName').textContent = `${data.opponent} (Bot)`;
  $('#playerScore').textContent = '0';
  $('#opponentScore').textContent = '0';
  $('#playerBar').style.width = '0%';
  $('#opponentBar').style.width = '0%';
  $('#duelTimer').textContent = `${DUEL_DURATION_SEC}s`;
  $('.duel-timer-box').classList.remove('urgent');
  $('#duelStreak').textContent = '🔥 Seriya: 0';
  $('#duelStreak').classList.remove('hot');
  $('#duelLoadingHint').classList.add('hidden');

  $('#duelIdleView').classList.add('hidden');
  $('#duelResultView').classList.add('hidden');
  $('#duelActiveView').classList.add('hidden');
  $('#duelCountdownView').classList.remove('hidden');

  runCountdown(3);
}

function runCountdown(num) {
  const el = $('#duelCountdownNum');
  if (!el) return;
  el.textContent = String(num);
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
  playBeep(num === 1 ? 740 : 520, 0.09);

  state.duel.countdownTimerId = setTimeout(() => {
    if (num > 1) {
      runCountdown(num - 1);
    } else {
      state.duel.countdownTimerId = null;
      beginActiveDuel();
    }
  }, 700);
}

function beginActiveDuel() {
  state.duel.active = true;
  $('#duelCountdownView').classList.add('hidden');
  $('#duelActiveView').classList.remove('hidden');

  renderDuelQuestion();
  scheduleBotTurn();

  state.duel.timerId = setInterval(() => {
    state.duel.timeLeft -= 1;
    $('#duelTimer').textContent = `${state.duel.timeLeft}s`;
    if (state.duel.timeLeft <= DUEL_URGENT_THRESHOLD_SEC) {
      $('.duel-timer-box').classList.add('urgent');
      if (state.duel.timeLeft > 0) playBeep(440, 0.05);
    }
    if (state.duel.timeLeft <= 0) endDuel();
  }, 1000);
}

function renderDuelQuestion() {
  if (!state.duel.active) return;
  if (state.duel.questionIndex >= state.duel.shuffledWords.length) {
    endDuel();
    return;
  }

  state.duel.locked = false;
  $('#duelLoadingHint').classList.add('hidden');

  const rawItem = state.duel.shuffledWords[state.duel.questionIndex];
  const item = prepareDuelItem(rawItem);
  state.duel.currentRenderedItem = item;

  $('#duelQuestionNum').textContent = `${state.duel.questionIndex + 1}-savol`;
  $('#duelPromptWord').textContent = item.word;

  const optionsWrap = $('#duelOptions');
  optionsWrap.classList.remove('is-locked');
  optionsWrap.innerHTML = item.options
    .map(
      (opt, idx) =>
        `<button type="button" class="duel-option-btn" data-idx="${idx}"><span class="duel-key-hint">${idx + 1}</span><span>${opt}</span></button>`
    )
    .join('');

  optionsWrap.querySelectorAll('.duel-option-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleDuelAnswer(Number(btn.dataset.idx), btn));
  });
}

export function handleDuelAnswer(chosenIdx, btnEl) {
  if (!state.duel.active || state.duel.locked) return;
  state.duel.locked = true;

  const item = state.duel.currentRenderedItem;
  const optionsWrap = $('#duelOptions');
  const allBtns = optionsWrap.querySelectorAll('.duel-option-btn');
  allBtns.forEach((b) => (b.disabled = true));
  optionsWrap.classList.add('is-locked');
  $('#duelLoadingHint').classList.remove('hidden');

  if (chosenIdx === item.correct) {
    btnEl.classList.add('correct');
    state.duel.streak += 1;
    const bonus = state.duel.streak >= DUEL_STREAK_HOT_THRESHOLD ? DUEL_STREAK_BONUS : 0;
    state.duel.playerScore += DUEL_POINTS_PER_CORRECT + bonus;
    playBeep(660, 0.08);
  } else {
    btnEl.classList.add('wrong');
    allBtns[item.correct].classList.add('correct');
    state.duel.streak = 0;
    state.duel.missedWords.push(item);
    playBeep(240, 0.14, 'triangle');
  }

  $('#playerScore').textContent = state.duel.playerScore;
  const streakEl = $('#duelStreak');
  streakEl.textContent = `🔥 Seriya: ${state.duel.streak}`;
  streakEl.classList.toggle('hot', state.duel.streak >= DUEL_STREAK_HOT_THRESHOLD);
  updateDuelBars();

  state.duel.transitionTimerId = setTimeout(() => {
    state.duel.questionIndex += 1;
    renderDuelQuestion();
  }, DUEL_TRANSITION_MS);
}

export function endDuel() {
  state.duel.active = false;
  state.duel.locked = false;
  resetDuelTimers();
  $('.duel-timer-box').classList.remove('urgent');

  $('#duelActiveView').classList.add('hidden');
  $('#duelCountdownView').classList.add('hidden');
  $('#duelResultView').classList.remove('hidden');

  const p = state.duel.playerScore;
  const o = state.duel.opponentScore;
  const resultBox = $('#duelResultBox');
  const badge = $('#duelResultBadge');
  const title = $('#duelResultTitle');
  const summary = $('#duelResultSummary');
  const reviewBox = $('#duelReviewBox');
  const retryMissedBtn = $('#duelRetryMissedBtn');
  const data = LANGUAGE_DATA[state.lang];
  const langName = data.name;
  const botName = data.opponent;

  resultBox.classList.remove('result-win', 'result-draw', 'result-loss');

  if (p > o) {
    resultBox.classList.add('result-win');
    badge.textContent = 'G‘alaba!';
    title.textContent = 'Ajoyib natija!';
    summary.textContent = `Siz ${p} XP to‘pladingiz. ${botName} boti ${o} XP to‘pladi — siz g‘olibsiz!`;
    if (!state.duel.isReviewMode) state.duelWins += 1;
    playBeep(880, 0.15);
  } else if (p === o) {
    resultBox.classList.add('result-draw');
    badge.textContent = 'Durrang';
    title.textContent = 'Teng kuchli bellashuv!';
    summary.textContent = `Har ikkingiz ${p} XP to‘pladingiz. Yana bir bor sinab ko‘ring!`;
    playBeep(580, 0.12);
  } else {
    resultBox.classList.add('result-loss');
    badge.textContent = 'Yaxshi urinish';
    title.textContent = 'Keyingi safar albatta yutasiz!';
    summary.textContent = `Siz ${p} XP to‘pladingiz, ${botName} boti esa ${o} XP. Keyingi safar uddalaysiz!`;
    playBeep(320, 0.15, 'triangle');
  }

  // Post-duel missed words review
  const missed = state.duel.missedWords || [];
  if (missed.length > 0 && reviewBox && retryMissedBtn) {
    reviewBox.innerHTML = `
      <div class="duel-review-title">Xato qilingan so‘zlar (${missed.length}):</div>
      ${missed
        .map(
          (m) => `
        <div class="duel-review-item">
          <strong>${m.word}</strong>
          <span>${m.options[m.correct]}</span>
        </div>
      `
        )
        .join('')}
    `;
    reviewBox.classList.remove('hidden');
    retryMissedBtn.classList.remove('hidden');
  } else if (reviewBox && retryMissedBtn) {
    reviewBox.classList.add('hidden');
    retryMissedBtn.classList.add('hidden');
  }

  state.duel.lastResultText = `Lingora (${langName}, ${state.duel.level || 'Aralash'}) 60s duelda ${p} XP to‘pladim! Xuddi shu so‘zlar to‘plamida ${botName} (bot) bilan bellashuvni sinab ko‘r:`;

  state.totalWordsSolved += Math.floor(p / DUEL_POINTS_PER_CORRECT);
  awardXp(p);
  recordDailyActivity();
  renderRetentionUI();
  renderLeaderboard();
}

export function copyInviteLink() {
  const level = state.duel.level || 'Aralash';
  const langName = LANGUAGE_DATA[state.lang].name;
  const botName = LANGUAGE_DATA[state.lang].opponent;
  const inviteUrl = `${window.location.origin}${window.location.pathname}?duel=${state.lang}#bellashuv`;
  const text = `Lingora (${langName}, ${level}) — xuddi shu so‘zlar to‘plamida ${botName} (bot) bilan 60s bellashuvni sinab ko‘r: ${inviteUrl}`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast('Bellashuv havolasi va tavsifi nusxalandi!'),
      () => showToast('Havola tayyor: ' + inviteUrl)
    );
  } else {
    showToast('Havola tayyor: ' + inviteUrl);
  }
}

export function shareDuelResult() {
  const shareUrl = `${window.location.origin}${window.location.pathname}?duel=${state.lang}#bellashuv`;
  const text =
    state.duel.lastResultText ||
    'Lingora 60s so‘z bellashuvida bot raqibga qarshi o‘ynang!';

  if (navigator.share) {
    navigator
      .share({
        title: 'Lingora — So‘z bellashuvi natijasi',
        text,
        url: shareUrl,
      })
      .catch(() => {});
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(`${text} ${shareUrl}`).then(
      () => showToast('Natija matni va havola nusxalandi!'),
      () => showToast('Ulashish havolasi: ' + shareUrl)
    );
  } else {
    showToast('Ulashish havolasi: ' + shareUrl);
  }
}

export function initDuelControls() {
  $$('[data-duel-level]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.duel.level = chip.dataset.duelLevel;
      $$('[data-duel-level]').forEach((c) => c.classList.toggle('active', c === chip));
    });
  });

  const soundBtn = $('#duelSoundToggle');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      soundBtn.setAttribute('aria-pressed', String(soundEnabled));
      soundBtn.textContent = soundEnabled ? '🔊 Ovoz: Yoqilgan' : '🔇 Ovoz: O‘chiq';
      if (soundEnabled) playBeep(600, 0.06);
    });
  }

  const retryMissedBtn = $('#duelRetryMissedBtn');
  if (retryMissedBtn) {
    retryMissedBtn.addEventListener('click', () => {
      const missed = state.duel.missedWords || [];
      if (missed.length > 0) {
        startDuel([...missed]);
      }
    });
  }
}
