import {
  $,
  $$,
  LANGUAGE_DATA,
  awardXp,
  recordDailyActivity,
  showToast,
  shuffleArray,
  state,
} from './state.js';
import { renderRetentionUI } from './practice.js';

const ROUNDS = 5;
const XP_PER_CORRECT = 10;
const GAME_LANG_BCP47 = { en: 'en-US', ru: 'ru-RU', de: 'de-DE' };

const GAME_TEXT = {
  anagram: {
    title: 'Harflardan so‘z',
    desc: 'Aralashib ketgan harflardan so‘zni o‘zingiz tuzing. Variantlar yo‘q — faqat siz va harflar.',
  },
  sentence: {
    title: 'Gapni tuz',
    desc: 'So‘zlarni to‘g‘ri tartibga solib, ma’noli gap tuzing.',
  },
  listening: {
    title: 'Eshitib tanla',
    desc: 'So‘zni tinglang va uning o‘zbekcha ma’nosini tanlang.',
  },
  speaking: {
    title: 'Talaffuz sinovi',
    desc: 'Iboralarni baland ovozda o‘qing va talaffuzingizni tekshiring.',
  },
};

let activeGame = 'duel';
let gameLevel = 'Aralash';
let session = null;
let recognition = null;

function stopVoice() {
  try {
    if (recognition) {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.abort();
      recognition = null;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch (_) {
    // Ignore
  }
}

function getPool() {
  const data = LANGUAGE_DATA[state.lang];
  if (!data) return [];
  const skill = data.skills.find((s) => s.id === 'vocabulary');
  const items = [];
  const seen = new Set();

  const add = (item, fallbackLevel) => {
    const word = String(item.word || '').trim();
    const key = word.toLowerCase();
    if (!word || seen.has(key)) return;
    seen.add(key);
    items.push({
      word,
      options: item.options || [],
      correct: Number.isInteger(item.correct) ? item.correct : 0,
      example: item.example || '',
      exampleUz: item.exampleUz || '',
      explanation: item.explanation || '',
      level: item.level || fallbackLevel || 'A1',
      topic: item.topic || 'daily life',
    });
  };

  if (gameLevel === 'Aralash') {
    Object.entries(skill?.levels || {}).forEach(([lv, arr]) => {
      (arr || []).forEach((item) => add(item, lv));
    });
  } else {
    (skill?.levels?.[gameLevel] || []).forEach((item) => add(item, gameLevel));
  }

  (data.duelWords || []).forEach((item) => {
    if (gameLevel === 'Aralash' || item.level === gameLevel) add(item, item.level);
  });

  if (items.length < 8) {
    (skill?.questions || []).forEach((item) => add(item, item.level));
  }

  return items;
}

function pick(pool, predicate) {
  const suitable = pool.filter(predicate);
  const source = suitable.length ? suitable : pool;
  if (!source.length) return null;
  return source[Math.floor(Math.random() * source.length)];
}

function normalized(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[.,!?;:'"«»„“”()—-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function translationOf(item) {
  return item.options[item.correct] || '';
}

function choicesFor(pool, item) {
  const correct = translationOf(item);
  const wrong = shuffleArray(
    pool.filter((other) => other !== item && normalized(translationOf(other)) !== normalized(correct))
  )
    .map(translationOf)
    .filter((text, idx, all) => text && all.indexOf(text) === idx)
    .slice(0, 3);

  while (wrong.length < 3) wrong.push(`So‘z ${wrong.length + 1}`);

  const options = shuffleArray([correct, ...wrong]);
  return { options, correctIndex: options.indexOf(correct) };
}

function scramble(word) {
  const chars = shuffleArray(Array.from(word));
  return chars.join('').toUpperCase();
}

function panel() {
  return $('#gamePanel');
}

function shell(title, desc, body, extra = '') {
  const host = panel();
  if (!host) return;
  const pct = Math.round(((session?.index || 0) / ROUNDS) * 100);
  host.innerHTML = `
    <div class="game-card">
      <div class="game-card-head">
        <div class="game-card-title-row">
          <span class="game-eyebrow">${gameLevel} • ${LANGUAGE_DATA[state.lang]?.label || ''}</span>
          <span class="game-score">⭐ ${session?.score || 0} XP</span>
        </div>
        <h3>${title}</h3>
        <p>${desc}</p>
        <div class="game-progress-track"><div class="game-progress-fill" style="width:${pct}%"></div></div>
        <span class="game-round-label">${Math.min((session?.index || 0) + 1, ROUNDS)} / ${ROUNDS}-raund</span>
      </div>
      <div class="game-card-body">${body}</div>
      ${extra}
    </div>`;
}

function feedbackHtml(text, ok) {
  return `<div class="game-feedback ${ok ? 'correct' : 'wrong'}">
    <span>${text}</span>
    <button type="button" class="btn btn-primary btn-sm" data-action="next">Keyingi →</button>
  </div>`;
}

function answerButtons(options) {
  return `<div class="game-options">
    ${options.map((opt, i) => `<button type="button" class="game-option" data-answer="${i}">${opt}</button>`).join('')}
  </div>`;
}

function markAnswer(index, correctIndex) {
  $$('#gamePanel .game-option').forEach((btn) => {
    const i = Number(btn.dataset.answer);
    btn.disabled = true;
    if (i === correctIndex) btn.classList.add('correct');
    else if (i === index) btn.classList.add('wrong');
  });
}

function awardRound(isCorrect) {
  if (!isCorrect) return;
  awardXp(XP_PER_CORRECT);
  session.score += XP_PER_CORRECT;
  const scoreEl = $('#gamePanel .game-score');
  if (scoreEl) scoreEl.textContent = `⭐ ${session.score} XP`;
  const progressEl = $('#gamePanel .game-progress-fill');
  if (progressEl) progressEl.style.width = `${Math.round(((session.index + 1) / ROUNDS) * 100)}%`;
  renderRetentionUI();
}

function nextRound() {
  if (!session) return;
  session.index += 1;
  if (session.index >= ROUNDS) {
    finishSession();
    return;
  }
  session.answered = false;
  renderRound();
}

function finishSession() {
  stopVoice();
  const score = session.score;
  const max = ROUNDS * XP_PER_CORRECT;
  const pct = Math.round((score / max) * 100);
  recordDailyActivity();
  renderRetentionUI();
  shell(
    'Raund tugadi!',
    '',
    `<div class="game-result">
      <div class="game-result-score">${score} <span>XP</span></div>
      <p>${pct >= 80 ? 'Ajoyib natija! So‘z boyligingiz ancha mustahkamlandi.' : pct >= 50 ? 'Yaxshi ish! Bir necha raund yana o‘ynab ko‘ring.' : 'Har qalay, mashq foydali bo‘ldi. Qayta urinib ko‘ring!'}</p>
      <button type="button" class="btn btn-primary" data-action="replay">Qayta o‘ynash</button>
    </div>`
  );
}

function renderAnagram() {
  const pool = getPool();
  const item = pick(
    pool,
    (x) => /^[A-Za-zА-Яа-яЁёÄÖÜäöüß]{4,}$/.test(x.word) && !x.word.includes(' ')
  );
  if (!item) return renderEmpty();

  const letters = shuffleArray(Array.from(item.word));
  session.current = {
    kind: 'letters',
    item,
    letters,
    chosen: [],
    usedIdx: new Set(),
    target: normalized(item.word),
  };

  shell(
    GAME_TEXT.anagram.title,
    GAME_TEXT.anagram.desc,
    `<p class="game-translation">${item.exampleUz || translationOf(item)}</p>
     <p class="game-hint">Harflarni bosib so‘zni o‘zingiz tuzing</p>
     <div class="game-sentence-build" id="gameLetterBuild"><span class="game-build-placeholder">Harflarni bosing...</span></div>
     <div class="game-token-row game-letter-row">
       ${letters.map((letter, i) => `<button type="button" class="game-token game-letter" data-letter="${i}">${letter}</button>`).join('')}
     </div>
     <div class="game-actions">
       <button type="button" class="btn btn-outline" data-action="reset">Qaytadan</button>
       <button type="button" class="btn btn-primary" data-action="check">Tekshirish</button>
     </div>`
  );
}

function renderListening() {
  const pool = getPool();
  const item = pick(pool, (x) => x.options.length === 4);
  if (!item) return renderEmpty();
  const choices = choicesFor(pool, item);
  session.current = { kind: 'choice', item, ...choices };

  shell(
    GAME_TEXT.listening.title,
    GAME_TEXT.listening.desc,
    `<div class="game-listen-row">
      <button type="button" class="btn btn-outline btn-lg" data-action="speak">🔊 So‘zni eshitish</button>
      <span class="game-listen-hint">${item.level} • ${item.topic}</span>
    </div>
    ${answerButtons(choices.options)}`
  );

  window.setTimeout(() => speak(item.word), 250);
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = GAME_LANG_BCP47[state.lang] || 'en-US';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  } catch (_) {
    // Ignore
  }
}

function renderSentence() {
  const pool = getPool();
  const item = pick(pool, (x) => normalized(x.example).split(' ').length >= 4);
  if (!item) return renderEmpty();
  const tokens = shuffleArray(normalized(item.example).split(' '));
  session.current = { kind: 'sentence', item, tokens, chosen: [] };
  session.current.target = normalized(item.example);
  session.current.usedIdx = new Set();

  shell(
    GAME_TEXT.sentence.title,
    GAME_TEXT.sentence.desc,
    `<p class="game-translation">${item.exampleUz || translationOf(item)}</p>
     <div class="game-sentence-build" id="gameSentenceBuild"><span class="game-build-placeholder">So‘zlarni bosing...</span></div>
     <div class="game-token-row">
       ${tokens.map((t, i) => `<button type="button" class="game-token" data-token="${i}">${t}</button>`).join('')}
     </div>
     <div class="game-actions">
       <button type="button" class="btn btn-outline" data-action="reset">Qaytadan</button>
       <button type="button" class="btn btn-primary" data-action="check">Tekshirish</button>
     </div>`
  );
}

function renderSpeaking() {
  const pool = getPool();
  const item = pick(pool, (x) => (x.example || x.word || '').length > 3);
  if (!item) return renderEmpty();
  const phrase = normalized(item.example || item.word);
  session.current = { kind: 'speaking', item, phrase };

  const canRecognize = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  shell(
    GAME_TEXT.speaking.title,
    GAME_TEXT.speaking.desc,
    `<div class="game-speak-card">
      <span class="game-speak-label">O‘qing:</span>
      <strong>${item.example || item.word}</strong>
      <span class="game-speak-hint">${item.exampleUz || translationOf(item)}</span>
    </div>
    <div class="game-actions">
      <button type="button" class="btn btn-primary" data-action="recognize" ${canRecognize ? '' : 'disabled title="Brauzer nutqni tanib olmaydi"'}>🎙️ Gapirib tekshirish</button>
      <button type="button" class="btn btn-outline" data-action="speak">🔊 Namunani eshitish</button>
    </div>
    ${canRecognize ? '' : '<p class="game-hint">Bu brauzerda mikrofon orqali tekshirish yo‘q — namunani eshitib, o‘zingiz o‘qing.</p>'}
    <div class="game-self-check">
      <span>Talaffuzingiz qanday chiqdi?</span>
      <button type="button" class="btn btn-outline btn-sm" data-action="self-pass">Yaxshi chiqdi ✓</button>
      <button type="button" class="btn btn-outline btn-sm" data-action="next">Yana mashq qilish</button>
    </div>`
  );

  window.setTimeout(() => speak(item.example || item.word), 250);
}

function renderEmpty() {
  shell('Hozircha savol yo‘q', 'Boshqa darajani tanlab qayta urinib ko‘ring.', '<p class="game-hint">So‘z bazasi yuklanmadi.</p>');
}

function renderRound() {
  if (!session) return;
  if (session.game === 'anagram') renderAnagram();
  else if (session.game === 'sentence') renderSentence();
  else if (session.game === 'listening') renderListening();
  else if (session.game === 'speaking') renderSpeaking();
}

function startSession(game) {
  stopVoice();
  session = { game, index: 0, score: 0, answered: false, current: null };
  if (game === 'anagram') renderAnagram();
  else if (game === 'sentence') renderSentence();
  else if (game === 'listening') renderListening();
  else if (game === 'speaking') renderSpeaking();
}

function selectGame(game) {
  if (!GAME_TEXT[game] && game !== 'duel') return;
  stopVoice();
  activeGame = game;

  $$('.game-tab').forEach((tab) => {
    const active = tab.dataset.game === game;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const duelLayout = $('#duelLayout');
  const host = panel();
  if (duelLayout) duelLayout.classList.toggle('hidden', game !== 'duel');
  if (host) host.classList.toggle('hidden', game === 'duel');

  if (game !== 'duel') startSession(game);
}

function onPanelClick(e) {
  const btn = e.target.closest('button');
  if (!btn || !session) return;
  const host = panel();
  if (!host.contains(btn)) return;

  if (btn.dataset.action === 'replay') {
    startSession(session.game);
    return;
  }

  if (btn.dataset.action === 'next') {
    nextRound();
    return;
  }

  if (btn.dataset.action === 'speak') {
    const text = session.current?.item?.word || session.current?.item?.example || session.current?.phrase || '';
    speak(text);
    return;
  }

  if (btn.dataset.action === 'reset') {
    const cur = session.current;
    cur.chosen = [];
    if (cur.usedIdx) cur.usedIdx.clear();
    $$('#gamePanel .game-token').forEach((t) => {
      t.disabled = false;
      t.classList.remove('used');
    });
    updateCurrentBuild();
    return;
  }

  if (btn.dataset.action === 'check') {
    const cur = session.current;
    if (!cur || session.answered) return;
    const answer =
      cur.kind === 'letters'
        ? cur.chosen.map((c) => c.letter).join('')
        : cur.chosen.map((c) => c.word).join(' ');
    const ok = normalized(answer) === cur.target;
    session.answered = true;
    awardRound(ok);
    const correctText = cur.kind === 'letters' ? cur.item.word : cur.item.example || cur.item.word;
    const fb = feedbackHtml(
      ok ? `To‘g‘ri! ${cur.item.exampleUz || ''}` : `To‘g‘ri javob: ${correctText}`,
      ok
    );
    host.querySelector('.game-card-body').insertAdjacentHTML('beforeend', fb);
    return;
  }

  if (btn.dataset.action === 'self-pass') {
    if (session.answered) return;
    session.answered = true;
    awardRound(true);
    host.querySelector('.game-card-body').insertAdjacentHTML('beforeend', feedbackHtml('Yaxshi! Talaffuz mashqi bajarildi.', true));
    return;
  }

  if (btn.dataset.action === 'recognize') {
    if (session.answered) return;
    startRecognition();
    return;
  }

  if (btn.dataset.answer !== undefined) {
    if (session.answered) return;
    const idx = Number(btn.dataset.answer);
    const cur = session.current;
    const ok = idx === cur.correctIndex;
    session.answered = true;
    markAnswer(idx, cur.correctIndex);
    awardRound(ok);
    const meaning = `${cur.item.word} — ${translationOf(cur.item)}`;
    host.querySelector('.game-card-body').insertAdjacentHTML(
      'beforeend',
      feedbackHtml(`${ok ? 'To‘g‘ri! ' : 'Noto‘g‘ri. '}${meaning}`, ok)
    );
    return;
  }

  if (btn.dataset.token !== undefined) {
    const cur = session.current;
    if (!cur || session.answered) return;
    const idx = Number(btn.dataset.token);
    if (cur.usedIdx?.has(idx)) return;
    if (!cur.usedIdx) cur.usedIdx = new Set();
    cur.usedIdx.add(idx);
    btn.classList.add('used');
    btn.disabled = true;
    cur.chosen.push({ idx, word: cur.tokens[idx] });
    updateCurrentBuild();
    return;
  }

  if (btn.dataset.letter !== undefined) {
    const cur = session.current;
    if (!cur || session.answered) return;
    const idx = Number(btn.dataset.letter);
    if (cur.usedIdx?.has(idx)) return;
    if (!cur.usedIdx) cur.usedIdx = new Set();
    cur.usedIdx.add(idx);
    btn.classList.add('used');
    btn.disabled = true;
    cur.chosen.push({ idx, letter: cur.letters[idx] });
    updateCurrentBuild();
  }
}

function updateCurrentBuild() {
  if (session?.current?.kind === 'letters') updateLetterBuild();
  else updateSentenceBuild();
}

function updateLetterBuild() {
  const host = $('#gameLetterBuild');
  const cur = session?.current;
  if (!host || !cur) return;
  host.innerHTML = cur.chosen.length
    ? cur.chosen
        .map((c, i) => `<button type="button" class="game-token chosen" data-chosen="${i}">${c.letter}</button>`)
        .join('')
    : '<span class="game-build-placeholder">Harflarni bosing...</span>';
}

function updateSentenceBuild() {
  const host = $('#gameSentenceBuild');
  const cur = session?.current;
  if (!host || !cur) return;
  host.innerHTML = cur.chosen.length
    ? cur.chosen
        .map((c, i) => `<button type="button" class="game-token chosen" data-chosen="${i}">${c.word}</button>`)
        .join('')
    : '<span class="game-build-placeholder">So‘zlarni bosing...</span>';
}

function startRecognition() {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  const cur = session?.current;
  if (!Ctor || !cur) return;

  stopVoice();
  recognition = new Ctor();
  recognition.lang = GAME_LANG_BCP47[state.lang] || 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  const status = document.createElement('p');
  status.className = 'game-hint';
  status.textContent = 'Eshitayapmiz... gapiring 🎙️';
  panel().querySelector('.game-card-body').appendChild(status);

  recognition.onresult = (event) => {
    const spoken = event.results[0][0].transcript;
    const targetWords = cur.phrase.split(' ');
    const spokenSet = new Set(normalized(spoken).split(' '));
    const matched = targetWords.filter((w) => spokenSet.has(w)).length;
    const pct = Math.round((matched / targetWords.length) * 100);
    const ok = pct >= 70;
    status.textContent = `Eshitildi: “${spoken}” — moslik ${pct}%`;
    if (ok && !session.answered) {
      session.answered = true;
      awardRound(true);
      panel().querySelector('.game-card-body').insertAdjacentHTML(
        'beforeend',
        feedbackHtml('Ajoyib! Talaffuzingiz to‘g‘ri chiqdi.', true)
      );
    }
  };
  recognition.onerror = () => {
    status.textContent = 'Nutqni eshita olmadim. Mikrofonni tekshirib, qayta urinib ko‘ring.';
  };
  recognition.onend = () => {
    recognition = null;
  };

  try {
    recognition.start();
  } catch (_) {
    status.textContent = 'Nutqni boshlab bo‘lmadi.';
  }
}

export function initGames() {
  $$('.game-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectGame(tab.dataset.game));
  });

  $$('.game-level-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      gameLevel = chip.dataset.gameLevel || 'Aralash';
      state.duel.level = gameLevel;
      $$('.game-level-chip').forEach((c) => c.classList.toggle('active', c === chip));
      if (activeGame !== 'duel') startSession(activeGame);
      else showToast(`Bellashuv darajasi: ${gameLevel}`);
    });
  });

  const host = panel();
  if (host) host.addEventListener('click', onPanelClick);

  host?.addEventListener('click', (e) => {
    const chosen = e.target.closest('[data-chosen]');
    if (!chosen || !session?.current || session.answered) return;
    const idx = Number(chosen.dataset.chosen);
    const cur = session.current;
    const [removed] = cur.chosen.splice(idx, 1);
    if (!removed) return;
    cur.usedIdx?.delete(removed.idx);
    const tokenBtn = host.querySelector(
      `.game-token[data-token="${removed.idx}"], .game-token[data-letter="${removed.idx}"]`
    );
    if (tokenBtn) {
      tokenBtn.disabled = false;
      tokenBtn.classList.remove('used');
    }
    updateCurrentBuild();
  });

  window.addEventListener('pagehide', stopVoice);
}

export function refreshGame() {
  if (activeGame !== 'duel' && session) startSession(activeGame);
}
