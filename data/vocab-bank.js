import { EN_VOCAB } from './vocab/en.js';
import { RU_VOCAB } from './vocab/ru.js';
import { DE_VOCAB } from './vocab/de.js';
import { EN_A1 } from './vocab/en/a1.js';
import { EN_A2 } from './vocab/en/a2.js';
import { EN_B1 } from './vocab/en/b1.js';
import { RU_EXTRA } from './vocab/ru-extra.js';

const BASE_BANKS = {
  en: EN_VOCAB,
  ru: RU_VOCAB,
  de: DE_VOCAB,
};

const norm = (text) => String(text || '').trim().toLowerCase();

function hashString(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/** Builds 3 deterministic, distinct Uzbek distractors from the whole bank. */
function pickWrong(uz, pool, seed) {
  const candidates = pool.filter((text) => norm(text) !== norm(uz));
  const out = [];
  const start = candidates.length ? hashString(seed) % candidates.length : 0;

  for (let i = 0; out.length < 3 && i < candidates.length * 3; i += 1) {
    const candidate = candidates[(start + i * 13) % candidates.length];
    if (!out.some((item) => norm(item) === norm(candidate))) out.push(candidate);
  }
  while (out.length < 3) out.push(`Tarjima ${out.length + 1}`);
  return out;
}

/** Converts { A1: { topic: [[word, uz], ...] } } banks into row format. */
function tupleBankToRows(bank) {
  const rows = [];
  Object.entries(bank || {}).forEach(([level, topics]) => {
    Object.entries(topics || {}).forEach(([topic, pairs]) => {
      (pairs || []).forEach(([w, uz]) => {
        if (w && uz) rows.push({ w, uz, level, topic });
      });
    });
  });
  return rows;
}

const EXTRA_BANKS = {
  en: [
    ...EN_A1.map((row) => ({ ...row, level: 'A1' })),
    ...EN_A2.map((row) => ({ ...row, level: 'A2' })),
    ...EN_B1.map((row) => ({ ...row, level: 'B1' })),
  ],
  ru: tupleBankToRows(RU_EXTRA),
  de: [],
};

/** Full bank with deduplicated words and generated distractors. */
const VOCAB_BANKS = Object.fromEntries(
  Object.keys(BASE_BANKS).map((lang) => {
    const translations = [
      ...BASE_BANKS[lang].map((row) => row.uz),
      ...EXTRA_BANKS[lang].map((row) => row.uz),
    ];
    const seen = new Set();
    const rows = [...BASE_BANKS[lang], ...EXTRA_BANKS[lang]]
      .filter((row) => {
        const key = norm(row.w);
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .map((row) => {
        if (Array.isArray(row.wrong) && row.wrong.length === 3) return row;
        return { ...row, wrong: pickWrong(row.uz, translations, norm(row.w)) };
      });
    return [lang, rows];
  })
);

function buildExplanation(row) {
  if (row.ex && row.exUz) {
    return `${row.ex} — ${row.exUz}`;
  }
  if (row.ex) {
    return `${row.ex} — ${row.uz}`;
  }
  return `“${row.w}” — ${row.uz.toLowerCase()} degan ma’noni anglatadi.`;
}

function toLevelItem(row) {
  return {
    word: row.w,
    options: [row.uz, ...row.wrong],
    correct: 0,
    example: row.ex || '',
    exampleUz: row.exUz || '',
    level: row.level,
    topic: row.topic,
  };
}

function toPracticeQuestion(row) {
  return {
    word: row.w,
    prompt: `“${row.w}” so‘zining o‘zbekcha ma’nosi qaysi?`,
    options: [row.uz, ...row.wrong],
    correct: 0,
    explanation: buildExplanation(row),
    level: row.level,
    topic: row.topic,
  };
}

/**
 * Merges leveled vocabulary from data/vocab/*.js into LANGUAGE_DATA
 * without duplicating words (case-insensitive) across any source.
 */
export function extendLanguageData(LANGUAGE_DATA) {
  for (const [lang, rows] of Object.entries(VOCAB_BANKS)) {
    const data = LANGUAGE_DATA[lang];
    if (!data) continue;

    const vocab = data.skills.find((s) => s.id === 'vocabulary');
    const knownDuel = new Set(data.duelWords.map((w) => w.word.trim().toLowerCase()));
    const knownVocab = new Set(
      vocab
        ? [
            ...vocab.questions.map((q) => (q.word || q.prompt).trim().toLowerCase()),
            ...Object.values(vocab.levels || {})
              .flat()
              .map((w) => w.word.trim().toLowerCase()),
          ]
        : []
    );

    rows.forEach((row) => {
      const key = row.w.trim().toLowerCase();

      if (!knownDuel.has(key)) {
        knownDuel.add(key);
        data.duelWords.push({
          word: row.w,
          options: [row.uz, ...row.wrong],
          correct: 0,
          level: row.level,
        });
      }

      if (vocab && !knownVocab.has(key)) {
        knownVocab.add(key);
        vocab.questions.push(toPracticeQuestion(row));
        if (vocab.levels && Array.isArray(vocab.levels[row.level])) {
          vocab.levels[row.level].push(toLevelItem(row));
        }
      }
    });
  }
}

/**
 * Dev-only validator: checks 4 unique options, valid correct index,
 * no duplicate words, wrong[] length = 3, and no wrong option equal to uz.
 */
export function validateVocab(LANGUAGE_DATA) {
  const errors = [];

  for (const [lang, rows] of Object.entries(VOCAB_BANKS)) {
    const seenBank = new Set();
    rows.forEach((row, idx) => {
      const key = (row.w || '').trim().toLowerCase();
      if (!key) errors.push(`${lang} bank[${idx}]: missing w`);
      if (seenBank.has(key)) errors.push(`${lang} bank[${idx}]: duplicate "${row.w}"`);
      seenBank.add(key);

      if (!Array.isArray(row.wrong) || row.wrong.length !== 3) {
        errors.push(`${lang} bank[${idx}] (${row.w}): wrong[] must have length 3`);
      } else {
        const uzLow = (row.uz || '').trim().toLowerCase();
        if (row.wrong.some((w) => w.trim().toLowerCase() === uzLow)) {
          errors.push(`${lang} bank[${idx}] (${row.w}): wrong[] contains uz`);
        }
        const opts = [row.uz, ...row.wrong].map((o) => o.trim().toLowerCase());
        if (new Set(opts).size !== 4) {
          errors.push(`${lang} bank[${idx}] (${row.w}): options are not 4 unique values`);
        }
      }
    });
  }

  if (LANGUAGE_DATA) {
    for (const [lang, data] of Object.entries(LANGUAGE_DATA)) {
      const duelSeen = new Set();
      (data.duelWords || []).forEach((item, idx) => {
        const key = (item.word || '').trim().toLowerCase();
        if (duelSeen.has(key)) errors.push(`${lang} duelWords[${idx}]: duplicate "${item.word}"`);
        duelSeen.add(key);

        if (!Array.isArray(item.options) || new Set(item.options.map((o) => o.trim().toLowerCase())).size !== 4) {
          errors.push(`${lang} duelWords[${idx}] (${item.word}): must have 4 unique options`);
        }
        if (typeof item.correct !== 'number' || item.correct < 0 || item.correct > 3) {
          errors.push(`${lang} duelWords[${idx}] (${item.word}): invalid correct index`);
        }
      });

      const vocab = (data.skills || []).find((s) => s.id === 'vocabulary');
      if (vocab) {
        const qSeen = new Set();
        vocab.questions.forEach((q, idx) => {
          const key = (q.word || q.prompt).trim().toLowerCase();
          if (qSeen.has(key)) errors.push(`${lang} vocab.questions[${idx}]: duplicate "${key}"`);
          qSeen.add(key);
          if (!Array.isArray(q.options) || new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
            errors.push(`${lang} vocab.questions[${idx}]: must have 4 unique options`);
          }
          if (typeof q.correct !== 'number' || q.correct < 0 || q.correct > 3) {
            errors.push(`${lang} vocab.questions[${idx}]: invalid correct index`);
          }
        });
      }
    }
  }

  if (errors.length === 0) {
    console.log('validateVocab: 0 errors');
  } else {
    console.error(`validateVocab: ${errors.length} error(s)`, errors);
  }

  return { ok: errors.length === 0, errors };
}
