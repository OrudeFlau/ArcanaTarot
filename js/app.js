/* ==========================================================================
   Arcana Tarot — Complete Interactive Learning & Reading Table Engine
   Supports both Modular PWA (GitHub Pages) and Standalone Single-File HTML
   ========================================================================== */

'use strict';

/****************************************************************************
 * 1. ASSET RESOLUTION (Works identically in PWA and Standalone Drive HTML)
 ****************************************************************************/
function getCardImageSrc(card) {
  if (window.EMBEDDED_CARD_IMAGES && window.EMBEDDED_CARD_IMAGES[card.image]) {
    return window.EMBEDDED_CARD_IMAGES[card.image];
  }
  return `./assets/cards/${card.image}`;
}

function getCardBackSrc() {
  if (window.EMBEDDED_CARD_BACK) return window.EMBEDDED_CARD_BACK;
  return './assets/card-back.webp';
}

function getBrandIconSrc() {
  if (window.EMBEDDED_BRAND_ICON) return window.EMBEDDED_BRAND_ICON;
  return './assets/icons/icon-192.png';
}

/****************************************************************************
 * 2. AUDIO SYNTHESIS & TOAST NOTIFICATIONS
 ****************************************************************************/
let soundEnabled = true;
let audioCtx = null;

function playTone(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(590, now + 0.11);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'pick') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.36);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(215, now);
      osc.frequency.linearRampToValueAtTime(155, now + 0.22);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) {}
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  renderSoundIcon();
  if (soundEnabled) playTone('flip');
}

function renderSoundIcon() {
  const el = document.getElementById('sound-icon');
  if (el) el.innerHTML = icon(soundEnabled ? 'volumeOn' : 'volumeOff');
}

let toastTimer = null;
function showToast(message, isSuccess = true) {
  const banner = document.getElementById('toast-banner');
  const ico = document.getElementById('toast-icon');
  const text = document.getElementById('toast-text');
  if (!banner) return;
  text.textContent = message;
  ico.innerHTML = icon(isSuccess ? 'checkCircle' : 'info', 'ico ico-lg');
  ico.style.color = isSuccess ? 'var(--upright-fg)' : 'var(--gold-300)';
  banner.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => banner.classList.add('hidden'), 4200);
}

/****************************************************************************
 * 3. USER PROGRESS STATE (WITH MIGRATION FROM V1)
 ****************************************************************************/
let userState = {
  xp: 0,
  streak: 0,
  quizCorrect: 0,
  quizTotal: 0,
  mastery: {}, // { [cardId]: { up: bool, rev: bool } }
  journal: []
};

function isCardFullyMastered(cardId) {
  const m = userState.mastery[cardId];
  return Boolean(m && m.up && m.rev);
}

function isCardOrientationMastered(cardId, isReversed) {
  const m = userState.mastery[cardId];
  if (!m) return false;
  return isReversed ? Boolean(m.rev) : Boolean(m.up);
}

function setCardOrientationMastery(cardId, isReversed, val) {
  if (!userState.mastery[cardId]) userState.mastery[cardId] = { up: false, rev: false };
  if (isReversed) userState.mastery[cardId].rev = val;
  else userState.mastery[cardId].up = val;
}

function countMasteredCards() {
  return TAROT_DECK.filter((c) => isCardFullyMastered(c.id)).length;
}

function loadUserState() {
  try {
    const savedV2 = localStorage.getItem('arcana_tarot_state_v2');
    if (savedV2) {
      userState = { ...userState, ...JSON.parse(savedV2) };
    } else {
      const savedV1 = localStorage.getItem('arcana_tarot_state_v1');
      if (savedV1) {
        const old = JSON.parse(savedV1);
        userState.xp = old.xp || 0;
        userState.streak = old.streak || 0;
        userState.quizCorrect = old.quizCorrect || 0;
        userState.quizTotal = old.quizTotal || 0;
        userState.journal = Array.isArray(old.journal) ? old.journal : [];
        if (Array.isArray(old.masteredCards)) {
          old.masteredCards.forEach((id) => {
            userState.mastery[id] = { up: true, rev: true };
          });
        }
        saveUserState();
      }
    }
  } catch (e) {}
  updateHeaderStats();
}

function saveUserState() {
  try {
    localStorage.setItem('arcana_tarot_state_v2', JSON.stringify(userState));
  } catch (e) {}
  updateHeaderStats();
}

function addXP(amount) {
  userState.xp += amount;
  saveUserState();
}

function updateHeaderStats() {
  document.getElementById('user-xp').textContent = userState.xp;
  document.getElementById('user-streak').textContent = userState.streak;
  document.getElementById('mastered-count').textContent = `${countMasteredCards()}/78`;

  let rank = 'Aprendiz';
  if (userState.xp >= 1500) rank = 'Gran Arcano';
  else if (userState.xp >= 900) rank = 'Maestro del Tarot';
  else if (userState.xp >= 450) rank = 'Oráculo Mayor';
  else if (userState.xp >= 180) rank = 'Lector Intuitivo';
  else if (userState.xp >= 60) rank = 'Iniciado';
  document.getElementById('user-rank').textContent = rank;
}

/****************************************************************************
 * 4. UTILITIES & CARD VISUAL BUILDER
 ****************************************************************************/
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function elementBadgeClass(element) {
  if (element === 'Fuego') return 'badge--fire';
  if (element === 'Agua') return 'badge--water';
  if (element === 'Aire') return 'badge--air';
  return 'badge--earth';
}

function buildTarotCardHTML(card, isReversed, opts = {}) {
  const { size = 'md', veilTitle = false, hideFooter = false } = opts;
  const sizeClass = size === 'sm' ? 'tarot-card--sm' : size === 'lg' ? 'tarot-card--lg' : '';
  const revClass = isReversed ? 'tarot-card--reversed' : '';
  const invImgClass = isReversed ? 'is-inverted' : '';
  const src = getCardImageSrc(card);

  return `
    <div class="tarot-card ${sizeClass} ${revClass}">
      <div class="tarot-card__art-wrap">
        <img src="${src}" alt="${veilTitle ? 'Carta de Tarot por identificar' : escapeHTML(card.name)}" class="tarot-card__img ${invImgClass}" loading="lazy" decoding="async">
        ${veilTitle ? '<div class="tarot-card__veil-top">✦ ✦ ✦</div><div class="tarot-card__veil">Arcano Oculto</div>' : ''}
      </div>
      ${hideFooter ? '' : `
        <div class="tarot-card__footer">
          <p class="tarot-card__name" title="${veilTitle ? '' : escapeHTML(card.name)}">${veilTitle ? '¿Qué carta es?' : escapeHTML(card.name)}</p>
          ${size === 'sm' ? '' : `<p class="tarot-card__meta">${veilTitle ? 'Observa el simbolismo' : (isReversed ? 'Invertida · 180°' : escapeHTML(card.element + ' · ' + card.number))}</p>`}
        </div>
      `}
    </div>
  `;
}

function buildCardBackHTML(hintText = 'Destapar') {
  return `
    <div class="tarot-back">
      <img src="${getCardBackSrc()}" alt="Reverso de carta Arcana Tarot" decoding="async">
      ${hintText ? `<span class="tarot-back__hint">${escapeHTML(hintText)}</span>` : ''}
    </div>
  `;
}

/****************************************************************************
 * 5. TAB 1: ACADEMIA DE CARTAS (5 MODOS + FLASHCARDS SRS)
 ****************************************************************************/
let academyMode = 'meaning'; // 'meaning' | 'duel' | 'visual' | 'context' | 'flashcards'
let currentQuiz = null;
let quizPreviewReversed = false;

let currentFlashcard = null;
let fcFlipped = false;

function getFilteredAcademyPool() {
  const suit = document.getElementById('quiz-deck-filter').value;
  if (suit === 'all') return TAROT_DECK;
  if (suit === 'major') return TAROT_DECK.filter((c) => c.arcana === 'major');
  return TAROT_DECK.filter((c) => c.suit === suit);
}

function pickWeightedCard(pool, orientPref) {
  const smartFocus = document.getElementById('quiz-smart-focus').checked;
  const pickOrientation = () => {
    if (orientPref === 'upright') return false;
    if (orientPref === 'reversed') return true;
    return Math.random() < 0.5;
  };

  if (smartFocus) {
    const pending = pool.filter((c) => {
      if (orientPref === 'upright') return !isCardOrientationMastered(c.id, false);
      if (orientPref === 'reversed') return !isCardOrientationMastered(c.id, true);
      return !isCardFullyMastered(c.id);
    });
    if (pending.length > 0 && Math.random() < 0.82) {
      const card = pending[Math.floor(Math.random() * pending.length)];
      let isRev = pickOrientation();
      if (orientPref === 'mixed') {
        const upDone = isCardOrientationMastered(card.id, false);
        const revDone = isCardOrientationMastered(card.id, true);
        if (upDone && !revDone) isRev = true;
        else if (!upDone && revDone) isRev = false;
      }
      return { card, isReversed: isRev };
    }
  }
  return {
    card: pool[Math.floor(Math.random() * pool.length)],
    isReversed: pickOrientation()
  };
}

function setQuizMode(mode) {
  academyMode = mode;
  ['meaning', 'duel', 'visual', 'context', 'flashcards'].forEach((m) => {
    const btn = document.getElementById(`quiz-mode-${m}`);
    if (btn) btn.classList.toggle('is-active', m === mode);
  });

  const quizView = document.getElementById('academy-quiz-view');
  const fcView = document.getElementById('academy-flashcards-view');
  if (mode === 'flashcards') {
    quizView.classList.add('hidden');
    fcView.classList.remove('hidden');
    loadNextFlashcard();
  } else {
    fcView.classList.add('hidden');
    quizView.classList.remove('hidden');
    generateCardQuestion();
  }
}

function refreshAcademyMode() {
  if (academyMode === 'flashcards') loadNextFlashcard();
  else generateCardQuestion();
}

function renderQuizCardVisual(card, isReversed, opts = {}) {
  const badge = document.getElementById('quiz-orientation-badge');
  if (opts.neutralOrientation) {
    badge.className = 'badge badge--gold';
    badge.innerHTML = `${icon('rotate')} ¿Al Derecho o Invertida?`;
  } else if (isReversed) {
    badge.className = 'badge badge--reversed';
    badge.innerHTML = `${icon('arrowDown')} Carta Invertida (180°)`;
  } else {
    badge.className = 'badge badge--upright';
    badge.innerHTML = `${icon('arrowUp')} Carta Al Derecho`;
  }

  document.getElementById('quiz-card-display').innerHTML = buildTarotCardHTML(card, isReversed, {
    size: 'lg',
    veilTitle: Boolean(opts.veilTitle)
  });
}

function generateCardQuestion() {
  const pool = getFilteredAcademyPool();
  const orientPref = document.getElementById('quiz-orientation-filter').value;
  const { card, isReversed } = pickWeightedCard(pool, orientPref);
  quizPreviewReversed = isReversed;

  document.getElementById('quiz-feedback-box').classList.add('hidden');
  document.getElementById('quiz-compare-flip-btn').classList.add('hidden');
  document.getElementById('quiz-study-open-btn').classList.add('hidden');

  const catEl = document.getElementById('quiz-question-category');
  const promptEl = document.getElementById('quiz-question-prompt');
  const optsEl = document.getElementById('quiz-options-container');

  const distractorsPool = shuffleArray(pool.filter((c) => c.id !== card.id));
  const fallbackOthers = distractorsPool.length >= 3
    ? distractorsPool
    : shuffleArray(TAROT_DECK.filter((c) => c.id !== card.id));

  let options = [];

  if (academyMode === 'duel') {
    // Show card upright neutrally; user identifies if the described meaning belongs to Upright or Reversed!
    renderQuizCardVisual(card, false, { neutralOrientation: true });
    catEl.textContent = 'Duelo de Polaridad · Derecho vs. Invertida';
    const shownKeywords = isReversed ? card.reversedKeywords : card.uprightKeywords;
    const shownMeaning = isReversed ? card.reversedMeaning : card.uprightMeaning;
    promptEl.innerHTML = `En una lectura, <strong>${escapeHTML(card.name)}</strong> manifiesta: «<em>${escapeHTML(shownKeywords)}</em> — ${escapeHTML(shownMeaning)}».<br>¿En qué orientación ha salido esta carta?`;

    options = [
      { label: 'Al Derecho', sub: 'Flujo directo y natural de la carta', isCorrect: !isReversed, isDuel: true, side: 'up' },
      { label: 'Invertida (180°)', sub: 'Bloqueo, interiorización, exceso o liberación', isCorrect: isReversed, isDuel: true, side: 'rev' }
    ];

    optsEl.innerHTML = `
      <div class="duel-btn-row">
        ${options.map((o, idx) => `
          <button id="quiz-opt-${idx}" class="duel-choice" onclick="answerCardQuiz(${idx})">
            <span style="font-size:1.35rem; color:${o.side === 'up' ? 'var(--upright-fg)' : 'var(--reversed-fg)'};">${icon(o.side === 'up' ? 'arrowUp' : 'arrowDown')}</span>
            <strong>${o.label}</strong>
            <span>${o.sub}</span>
          </button>
        `).join('')}
      </div>
    `;
  } else if (academyMode === 'visual') {
    // Blind Visual Recognition: hides English title strip on artwork!
    renderQuizCardVisual(card, isReversed, { veilTitle: true });
    catEl.textContent = 'Reconocimiento Visual del Simbolismo';
    promptEl.textContent = `Observa los símbolos y la escena (${isReversed ? 'mostrada invertida 180°' : 'mostrada al derecho'}). ¿Qué carta del Tarot es esta?`;

    options = shuffleArray([
      { text: `<strong>${escapeHTML(card.name)}</strong> · <span style="color:var(--ink-secondary);">${escapeHTML(card.arcana === 'major' ? 'Arcano Mayor ' + card.number : card.suitName + ' (' + card.element + ')')}</span>`, isCorrect: true },
      ...fallbackOthers.slice(0, 3).map((d) => ({
        text: `<strong>${escapeHTML(d.name)}</strong> · <span style="color:var(--ink-secondary);">${escapeHTML(d.arcana === 'major' ? 'Arcano Mayor ' + d.number : d.suitName + ' (' + d.element + ')')}</span>`,
        isCorrect: false
      }))
    ]);
    renderStandardQuizOptions(options);
  } else if (academyMode === 'context') {
    // Love or Work situational nuance
    const isLove = Math.random() < 0.5;
    renderQuizCardVisual(card, isReversed);
    catEl.textContent = isLove ? 'Contexto Real · Amor y Vínculos' : 'Contexto Real · Trabajo y Proyectos';
    promptEl.textContent = `En una consulta de ${isLove ? 'Amor y Vínculos' : 'Trabajo y Economía'} sale «${card.name}» ${isReversed ? 'INVERTIDA' : 'AL DERECHO'}. ¿Cuál es la lectura adecuada?`;

    const correctTxt = isLove
      ? (isReversed ? card.loveReversed : card.loveUpright)
      : (isReversed ? card.workReversed : card.workUpright);
    const oppositeTxt = isLove
      ? (isReversed ? card.loveUpright : card.loveReversed)
      : (isReversed ? card.workUpright : card.workReversed);
    const other1Txt = isLove ? fallbackOthers[0].loveUpright : fallbackOthers[0].workUpright;
    const other2Txt = isLove ? fallbackOthers[1].loveReversed : fallbackOthers[1].workReversed;

    options = shuffleArray([
      { text: escapeHTML(correctTxt), isCorrect: true },
      { text: escapeHTML(oppositeTxt), isCorrect: false, isOppositeTrap: true },
      { text: escapeHTML(other1Txt), isCorrect: false },
      { text: escapeHTML(other2Txt), isCorrect: false }
    ]);
    renderStandardQuizOptions(options);
  } else {
    // Meaning (Upright & Reversed mastery)
    renderQuizCardVisual(card, isReversed);
    catEl.textContent = isReversed ? 'Interpretación · Carta Invertida' : 'Interpretación · Carta Al Derecho';
    promptEl.textContent = isReversed
      ? `«${card.name}» aparece INVERTIDA (180°) en la tirada. ¿Qué significado e interpretación corresponde?`
      : `«${card.name}» aparece AL DERECHO en la tirada. ¿Qué significado e interpretación corresponde?`;

    const correctTxt = isReversed
      ? `<strong>${escapeHTML(card.reversedKeywords)}</strong> — ${escapeHTML(card.reversedMeaning)}`
      : `<strong>${escapeHTML(card.uprightKeywords)}</strong> — ${escapeHTML(card.uprightMeaning)}`;
    const oppositeTxt = isReversed
      ? `<strong>${escapeHTML(card.uprightKeywords)}</strong> — ${escapeHTML(card.uprightMeaning)}`
      : `<strong>${escapeHTML(card.reversedKeywords)}</strong> — ${escapeHTML(card.reversedMeaning)}`;

    options = shuffleArray([
      { text: correctTxt, isCorrect: true },
      { text: oppositeTxt, isCorrect: false, isOppositeTrap: true },
      { text: `<strong>${escapeHTML(fallbackOthers[0].uprightKeywords)}</strong> — ${escapeHTML(fallbackOthers[0].uprightMeaning)}`, isCorrect: false },
      { text: `<strong>${escapeHTML(fallbackOthers[1].reversedKeywords)}</strong> — ${escapeHTML(fallbackOthers[1].reversedMeaning)}`, isCorrect: false }
    ]);
    renderStandardQuizOptions(options);
  }

  currentQuiz = { card, isReversed, options, answered: false, mode: academyMode };
  document.getElementById('quiz-score-counter').textContent = `${userState.quizCorrect} / ${userState.quizTotal}`;
}

function renderStandardQuizOptions(options) {
  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('quiz-options-container').innerHTML = options.map((opt, idx) => `
    <button id="quiz-opt-${idx}" class="option-btn" onclick="answerCardQuiz(${idx})">
      <span class="option-key">${letters[idx]}</span>
      <span>${opt.text}</span>
    </button>
  `).join('');
}

function answerCardQuiz(selectedIndex) {
  if (!currentQuiz || currentQuiz.answered) return;
  currentQuiz.answered = true;

  const chosen = currentQuiz.options[selectedIndex];
  const { card, isReversed } = currentQuiz;
  userState.quizTotal++;

  // Reveal actual card (unveil visual mode, or animate rotation in duel mode!)
  quizPreviewReversed = isReversed;
  renderQuizCardVisual(card, isReversed, { veilTitle: false });

  currentQuiz.options.forEach((opt, idx) => {
    const btn = document.getElementById(`quiz-opt-${idx}`);
    if (!btn) return;
    btn.disabled = true;
    if (opt.isCorrect) btn.classList.add('is-correct');
    else if (idx === selectedIndex) btn.classList.add('is-wrong');
    else btn.classList.add('is-dimmed');
  });

  const fbBox = document.getElementById('quiz-feedback-box');
  const fbTitle = document.getElementById('quiz-feedback-title');
  const fbDetails = document.getElementById('quiz-feedback-details');
  fbBox.classList.remove('hidden');
  document.getElementById('quiz-compare-flip-btn').classList.remove('hidden');
  document.getElementById('quiz-study-open-btn').classList.remove('hidden');

  if (chosen.isCorrect) {
    playTone('correct');
    userState.quizCorrect++;
    userState.streak++;
    const gain = 20 + Math.min(userState.streak * 2, 20);
    setCardOrientationMastery(card.id, isReversed, true);
    addXP(gain);

    fbBox.className = 'feedback-box feedback-box--ok';
    fbTitle.style.color = 'var(--upright-fg)';
    fbTitle.innerHTML = `${icon('checkCircle')} ¡Lectura exacta! (+${gain} XP)`;
  } else {
    playTone('wrong');
    userState.streak = 0;
    saveUserState();

    fbBox.className = 'feedback-box feedback-box--err';
    fbTitle.style.color = 'var(--reversed-fg)';
    fbTitle.innerHTML = `${icon('xCircle')} ${chosen.isOppositeTrap
      ? '¡Atención! Confundiste su sentido al Derecho con el Invertido'
      : `Respuesta correcta: ${escapeHTML(card.name)} (${isReversed ? 'Invertida' : 'Al Derecho'})`}`;
  }

  document.getElementById('quiz-score-counter').textContent = `${userState.quizCorrect} / ${userState.quizTotal}`;

  fbDetails.innerHTML = `
    <div class="compare-grid">
      <div class="compare-pane ${!isReversed ? 'compare-pane--active-up' : ''}">
        <h5 style="color:var(--upright-fg);">${icon('arrowUp')} ${escapeHTML(card.name)} — Al Derecho</h5>
        <p class="kw">${escapeHTML(card.uprightKeywords)}</p>
        <p>${escapeHTML(card.uprightMeaning)}</p>
      </div>
      <div class="compare-pane ${isReversed ? 'compare-pane--active-rev' : ''}">
        <h5 style="color:var(--reversed-fg);">${icon('arrowDown')} ${escapeHTML(card.name)} — Invertida</h5>
        <p class="kw">${escapeHTML(card.reversedKeywords)}</p>
        <p>${escapeHTML(card.reversedMeaning)}</p>
      </div>
    </div>
    <div class="tip-callout" style="margin-top:10px;">
      <strong>Lente de inversión (${escapeHTML(card.reversedLens)}):</strong> ${escapeHTML(card.reversedTip)}
    </div>
  `;
}

function toggleQuizCardPreviewOrientation() {
  if (!currentQuiz) return;
  playTone('flip');
  quizPreviewReversed = !quizPreviewReversed;
  renderQuizCardVisual(currentQuiz.card, quizPreviewReversed);
}

function openCurrentQuizCardInModal() {
  if (!currentQuiz) return;
  openCardModal(currentQuiz.card.id, quizPreviewReversed);
}

/* --- Flashcards SRS Studio --- */
function loadNextFlashcard() {
  const pool = getFilteredAcademyPool();
  const orientPref = document.getElementById('quiz-orientation-filter').value;
  currentFlashcard = pickWeightedCard(pool, orientPref);
  fcFlipped = false;
  renderFlashcardView();
}

function renderFlashcardView() {
  if (!currentFlashcard) return;
  const { card, isReversed } = currentFlashcard;

  const badge = document.getElementById('fc-orientation-badge');
  if (isReversed) {
    badge.className = 'badge badge--reversed';
    badge.innerHTML = `${icon('arrowDown')} Invertida (180°)`;
  } else {
    badge.className = 'badge badge--upright';
    badge.innerHTML = `${icon('arrowUp')} Al Derecho`;
  }

  document.getElementById('fc-front-face').innerHTML = buildTarotCardHTML(card, isReversed, { size: 'lg' });
  document.getElementById('fc-back-face').innerHTML = `
    <div class="tarot-card tarot-card--lg ${isReversed ? 'tarot-card--reversed' : ''}" style="justify-content:center; text-align:center; padding:18px; gap:10px;">
      <span class="badge ${isReversed ? 'badge--reversed' : 'badge--upright'}" style="align-self:center;">${isReversed ? 'Invertida' : 'Al Derecho'}</span>
      <h4 style="margin:0; font-family:var(--font-display); font-size:1.05rem; color:var(--gold-200);">${escapeHTML(card.name)}</h4>
      <p style="margin:0; font-size:0.78rem; font-weight:700; color:var(--ink-primary);">${escapeHTML(isReversed ? card.reversedKeywords : card.uprightKeywords)}</p>
      <p style="margin:0; font-size:0.75rem; color:var(--ink-secondary); line-height:1.45;">${escapeHTML(isReversed ? card.reversedMeaning : card.uprightMeaning)}</p>
      <p style="margin:4px 0 0; font-size:0.7rem; color:var(--gold-300); font-style:italic;">Sí / No: ${escapeHTML(isReversed ? card.yesNoRev : card.yesNo)}</p>
    </div>
  `;

  document.getElementById('fc-flip-inner').classList.toggle('is-flipped', fcFlipped);
  document.getElementById('fc-flip-btn-label').textContent = fcFlipped ? 'Ver ilustración' : 'Ver significado';
  document.getElementById('fc-hidden-hint').classList.toggle('hidden', fcFlipped);
  document.getElementById('fc-revealed-panel').classList.toggle('hidden', !fcFlipped);

  const upDone = isCardOrientationMastered(card.id, false);
  const revDone = isCardOrientationMastered(card.id, true);
  document.getElementById('fc-mastery-pill').textContent = `Dominio: Der. ${upDone ? '✓' : '○'} · Inv. ${revDone ? '✓' : '○'}`;

  document.getElementById('fc-answer-content').innerHTML = `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <div class="info-block">
        <span class="info-block__label">${escapeHTML(card.name)} · ${isReversed ? 'Invertida (180°)' : 'Al Derecho'}</span>
        <p class="strong-text" style="margin-bottom:4px;">${escapeHTML(isReversed ? card.reversedKeywords : card.uprightKeywords)}</p>
        <p>${escapeHTML(isReversed ? card.reversedMeaning : card.uprightMeaning)}</p>
      </div>
      <div class="info-block">
        <span class="info-block__label">Simbolismo en la Imagen</span>
        <p>${escapeHTML(card.symbolism)}</p>
      </div>
      <div class="tip-callout">
        <strong>Consejo:</strong> ${escapeHTML(card.advice)}<br>
        <strong>Clave si sale invertida (${escapeHTML(card.reversedLens)}):</strong> ${escapeHTML(card.reversedTip)}
      </div>
    </div>
  `;
}

function flipFlashcard() {
  playTone('flip');
  fcFlipped = !fcFlipped;
  renderFlashcardView();
}

function toggleFlashcardOrientation() {
  if (!currentFlashcard) return;
  playTone('flip');
  currentFlashcard.isReversed = !currentFlashcard.isReversed;
  renderFlashcardView();
}

function rateFlashcard(rating) {
  if (!currentFlashcard) return;
  const { card, isReversed } = currentFlashcard;
  if (rating === 'mastered') {
    setCardOrientationMastery(card.id, isReversed, true);
    addXP(15);
    playTone('correct');
    showToast(`¡${card.name} (${isReversed ? 'Invertida' : 'Al Derecho'}) marcada como dominada!`, true);
  } else if (rating === 'good') {
    addXP(8);
    playTone('flip');
  } else {
    setCardOrientationMastery(card.id, isReversed, false);
    saveUserState();
    playTone('pick');
  }
  loadNextFlashcard();
}

/****************************************************************************
 * 6. TAB 2: MAESTRO DE TIRADAS (SELECTOR + ESQUEMAS/ORDEN + CASOS REALES)
 ****************************************************************************/
let spreadTrainerMode = 'selector'; // 'selector' | 'positions' | 'cases'
let currentSelectorChallenge = null;
let positionSubmode = 'quiz'; // 'quiz' | 'order'
let currentPosQuiz = null;
let orderProgressStep = 1;
let currentCaseStudy = null;

function setSpreadTrainerMode(mode) {
  spreadTrainerMode = mode;
  ['selector', 'positions', 'cases'].forEach((m) => {
    document.getElementById(`trainer-mode-${m}`).classList.toggle('is-active', m === mode);
    document.getElementById(`spread-trainer-${m}-view`).classList.toggle('hidden', m !== mode);
  });

  if (mode === 'selector') generateSpreadSelectorChallenge();
  else if (mode === 'positions') initPositionTrainerForSpread();
  else generateReadingCase();
}

/* --- Submode 1: Which spread fits the querent? --- */
function generateSpreadSelectorChallenge() {
  const challenge = SPREAD_SELECTOR_CHALLENGES[Math.floor(Math.random() * SPREAD_SELECTOR_CHALLENGES.length)];
  const opts = shuffleArray([challenge.correctSpreadId, ...challenge.distractors]).map((id) => ({
    spread: SPREADS[id],
    isCorrect: id === challenge.correctSpreadId
  }));
  currentSelectorChallenge = { challenge, opts, answered: false };

  document.getElementById('selector-querent-text').textContent = challenge.querent;
  document.getElementById('selector-feedback-box').classList.add('hidden');

  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('selector-options-container').innerHTML = opts.map((o, idx) => `
    <button id="sel-opt-${idx}" class="option-btn" onclick="answerSpreadSelector(${idx})">
      <span class="option-key">${letters[idx]}</span>
      <span>
        <strong>${escapeHTML(o.spread.name)}</strong> (${o.spread.count} ${o.spread.count === 1 ? 'carta' : 'cartas'} · ${escapeHTML(o.spread.level)})<br>
        <span style="color:var(--ink-secondary); font-size:0.8rem;">${escapeHTML(o.spread.whenToUse)}</span>
      </span>
    </button>
  `).join('');
}

function answerSpreadSelector(idx) {
  if (!currentSelectorChallenge || currentSelectorChallenge.answered) return;
  currentSelectorChallenge.answered = true;

  const chosen = currentSelectorChallenge.opts[idx];
  const correctSpread = SPREADS[currentSelectorChallenge.challenge.correctSpreadId];
  currentSelectorChallenge.opts.forEach((o, i) => {
    const btn = document.getElementById(`sel-opt-${i}`);
    btn.disabled = true;
    if (o.isCorrect) btn.classList.add('is-correct');
    else if (i === idx) btn.classList.add('is-wrong');
    else btn.classList.add('is-dimmed');
  });

  const fb = document.getElementById('selector-feedback-box');
  fb.classList.remove('hidden');

  if (chosen.isCorrect) {
    playTone('correct');
    userState.streak++;
    addXP(25);
    fb.className = 'feedback-box feedback-box--ok';
    fb.innerHTML = `
      <div class="feedback-head">
        <h4 class="feedback-title" style="color:var(--upright-fg);">${icon('checkCircle')} ¡Elección magistral! (+25 XP)</h4>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn--sm" onclick="openSpreadInSimulator('${correctSpread.id}')">Probar en la Mesa</button>
          <button class="btn btn--primary btn--sm" onclick="generateSpreadSelectorChallenge()">Siguiente Consulta</button>
        </div>
      </div>
      <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">${escapeHTML(currentSelectorChallenge.challenge.explanation)}</p>
    `;
  } else {
    playTone('wrong');
    userState.streak = 0;
    saveUserState();
    fb.className = 'feedback-box feedback-box--err';
    fb.innerHTML = `
      <div class="feedback-head">
        <h4 class="feedback-title" style="color:var(--reversed-fg);">${icon('xCircle')} La opción ideal era: ${escapeHTML(correctSpread.name)}</h4>
        <button class="btn btn--primary btn--sm" onclick="generateSpreadSelectorChallenge()">Siguiente Consulta</button>
      </div>
      <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">${escapeHTML(currentSelectorChallenge.challenge.explanation)}</p>
    `;
  }
}

/* --- Submode 2: Spread Geometry, Positions & Placement Order --- */
function populateTrainerSpreadSelector() {
  const sel = document.getElementById('trainer-spread-select');
  const keys = Object.keys(SPREADS).filter((k) => SPREADS[k].count > 1);
  sel.innerHTML = keys.map((k) => `<option value="${k}">${escapeHTML(SPREADS[k].name)} (${SPREADS[k].count} cartas)</option>`).join('');
  sel.value = 'cross_5';
}

function setPositionSubmode(sub) {
  positionSubmode = sub;
  document.getElementById('pos-submode-quiz').classList.toggle('is-active', sub === 'quiz');
  document.getElementById('pos-submode-order').classList.toggle('is-active', sub === 'order');
  initPositionTrainerForSpread();
}

function initPositionTrainerForSpread() {
  const spreadKey = document.getElementById('trainer-spread-select').value;
  const spread = SPREADS[spreadKey];

  document.getElementById('trainer-spread-meta').innerHTML = `
    <span class="badge badge--gold">${spread.count} Cartas</span>
    <span class="badge badge--earth">Nivel ${escapeHTML(spread.level)}</span>
    <span class="badge badge--air">${escapeHTML(spread.duration)}</span>
    <span class="badge badge--water">${escapeHTML(spread.category)}</span>
  `;
  document.getElementById('trainer-spread-desc').textContent = spread.description;
  document.getElementById('trainer-howto-steps').innerHTML = spread.howToSteps.map((st, i) => `
    <div class="step-item"><span class="step-num">${i + 1}</span><span>${escapeHTML(st)}</span></div>
  `).join('');
  document.getElementById('trainer-reading-tip').innerHTML = `<strong>Clave de lectura:</strong> ${escapeHTML(spread.readingTips)}`;

  document.getElementById('spread-cheatsheet-list').innerHTML = spread.positions.map((p) => `
    <div class="step-item">
      <span class="step-num">${p.num}</span>
      <div><strong style="color:var(--gold-200);">${escapeHTML(p.title)}:</strong> ${escapeHTML(p.desc)}</div>
    </div>
  `).join('');

  document.getElementById('position-quiz-feedback').classList.add('hidden');

  if (positionSubmode === 'order') {
    orderProgressStep = 1;
    currentPosQuiz = { spread, mode: 'order', answered: false };
    document.getElementById('pos-quiz-subtitle').textContent = 'Práctica de colocación en mesa: pulsa los huecos del esquema en orden exacto (1 → ' + spread.count + ')';
    updateOrderPrompt(spread);
    document.getElementById('position-quiz-options').innerHTML = '';
    renderTrainerSpreadSchematic(spread, { hideNumbers: true, placedCount: 0 });
  } else {
    const targetPos = spread.positions[Math.floor(Math.random() * spread.positions.length)];
    currentPosQuiz = { spread, targetPos, mode: 'quiz', answered: false };
    document.getElementById('pos-quiz-subtitle').textContent = 'Pulsa en la carta correcta del esquema o elige abajo:';
    document.getElementById('position-quiz-question').innerHTML = `En <span style="color:var(--gold-200);">${escapeHTML(spread.shortName)}</span>, ¿qué posición representa:<br><em style="color:var(--ink-secondary); font-weight:400;">«${escapeHTML(targetPos.desc)}»</em>`;
    renderTrainerSpreadSchematic(spread, { highlightNum: null });

    document.getElementById('position-quiz-options').innerHTML = spread.positions.map((p) => `
      <button id="pos-opt-${p.num}" class="option-btn" onclick="handleSchematicSlotClick(${p.num})">
        <span class="option-key">${p.num}</span>
        <span><strong>Posición ${p.num}:</strong> ${escapeHTML(p.title)}</span>
      </button>
    `).join('');
  }
}

function updateOrderPrompt(spread) {
  const pos = spread.positions[orderProgressStep - 1];
  document.getElementById('position-quiz-question').innerHTML = `
    Paso <strong>${orderProgressStep} de ${spread.count}</strong>: haz clic en el lugar de la mesa donde se coloca <span style="color:var(--gold-200);">«${escapeHTML(pos.title)}»</span>
  `;
}

function renderTrainerSpreadSchematic(spread, opts = {}) {
  const { highlightNum = null, hideNumbers = false, placedCount = 0 } = opts;
  const board = document.getElementById('trainer-spread-board');

  const slot = (pos) => {
    const isTarget = highlightNum === pos.num;
    const isDone = hideNumbers && pos.num <= placedCount;
    const cls = isTarget ? 'is-target' : isDone ? 'is-step-done' : '';
    const displayNum = hideNumbers ? (isDone ? pos.num : '?') : pos.num;
    const displayLabel = hideNumbers ? (isDone ? pos.shortTitle : 'Colocar aquí') : pos.shortTitle;
    return `
      <button class="schema-slot ${cls}" onclick="handleSchematicSlotClick(${pos.num})" title="${escapeHTML(pos.title)}">
        <span class="schema-slot__num">${displayNum}</span>
        <span class="schema-slot__label">${escapeHTML(displayLabel)}</span>
      </button>
    `;
  };

  const p = spread.positions;
  if (spread.layout === 'row3') {
    board.innerHTML = `<div style="display:flex; gap:14px; flex-wrap:wrap; justify-content:center;">${p.map(slot).join('')}</div>`;
  } else if (spread.layout === 'cross5') {
    board.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3, auto); gap:10px; align-items:center; justify-items:center;">
        <div></div>${slot(p[2])}<div></div>
        ${slot(p[0])}${slot(p[4])}${slot(p[1])}
        <div></div>${slot(p[3])}<div></div>
      </div>
    `;
  } else if (spread.layout === 'paths5') {
    board.innerHTML = `
      <div style="display:flex; align-items:center; gap:16px; flex-wrap:wrap; justify-content:center;">
        ${slot(p[0])}
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:0.7rem; font-weight:700; color:var(--gold-300); width:62px;">CAMINO A</span>
            ${slot(p[1])}${slot(p[2])}
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:0.7rem; font-weight:700; color:var(--water-fg); width:62px;">CAMINO B</span>
            ${slot(p[3])}${slot(p[4])}
          </div>
        </div>
      </div>
    `;
  } else if (spread.layout === 'mirror5') {
    board.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3, auto); gap:10px 16px; align-items:center; justify-items:center;">
        <div></div>${slot(p[2])}<div></div>
        ${slot(p[0])}${slot(p[3])}${slot(p[1])}
        <div></div>${slot(p[4])}<div></div>
      </div>
    `;
  } else if (spread.layout === 'horseshoe7') {
    board.innerHTML = `
      <div style="display:flex; gap:8px; align-items:flex-start; justify-content:center; flex-wrap:wrap; padding-bottom:30px;">
        <div style="margin-top:0">${slot(p[0])}</div>
        <div style="margin-top:18px">${slot(p[1])}</div>
        <div style="margin-top:34px">${slot(p[2])}</div>
        <div style="margin-top:46px">${slot(p[3])}</div>
        <div style="margin-top:34px">${slot(p[4])}</div>
        <div style="margin-top:18px">${slot(p[5])}</div>
        <div style="margin-top:0">${slot(p[6])}</div>
      </div>
    `;
  } else if (spread.layout === 'celtic10') {
    board.innerHTML = `
      <div style="display:flex; gap:18px; align-items:center; justify-content:center; flex-wrap:wrap;">
        <div style="display:grid; grid-template-columns:repeat(3, auto); gap:8px; align-items:center; justify-items:center;">
          <div></div>${slot(p[4])}<div></div>
          ${slot(p[3])}
          <div style="display:flex; gap:6px; padding:6px; border-radius:12px; border:1px dashed var(--border-brass);">${slot(p[0])}${slot(p[1])}</div>
          ${slot(p[5])}
          <div></div>${slot(p[2])}<div></div>
        </div>
        <div style="display:flex; flex-direction:column-reverse; gap:8px; padding-left:14px; border-left:1px solid var(--border-subtle);">
          ${slot(p[6])}${slot(p[7])}${slot(p[8])}${slot(p[9])}
        </div>
      </div>
    `;
  }
}

function handleSchematicSlotClick(chosenNum) {
  if (!currentPosQuiz || currentPosQuiz.answered) return;
  const { spread } = currentPosQuiz;
  const fb = document.getElementById('position-quiz-feedback');

  if (currentPosQuiz.mode === 'order') {
    if (chosenNum === orderProgressStep) {
      playTone('pick');
      renderTrainerSpreadSchematic(spread, { hideNumbers: true, placedCount: orderProgressStep });
      if (orderProgressStep === spread.count) {
        currentPosQuiz.answered = true;
        playTone('correct');
        addXP(35);
        fb.classList.remove('hidden');
        fb.className = 'feedback-box feedback-box--ok';
        fb.innerHTML = `
          <div class="feedback-head">
            <h4 class="feedback-title" style="color:var(--upright-fg);">${icon('checkCircle')} ¡Esquema completado en orden perfecto! (+35 XP)</h4>
            <button class="btn btn--primary btn--sm" onclick="initPositionTrainerForSpread()">Repetir secuencia</button>
          </div>
          <p style="margin:0; font-size:0.82rem; color:var(--ink-secondary);">Ya dominas la geometría y orden de colocación de <strong>${escapeHTML(spread.name)}</strong>.</p>
        `;
      } else {
        orderProgressStep++;
        updateOrderPrompt(spread);
        fb.classList.add('hidden');
      }
    } else {
      playTone('wrong');
      fb.classList.remove('hidden');
      fb.className = 'feedback-box feedback-box--err';
      const expected = spread.positions[orderProgressStep - 1];
      fb.innerHTML = `<p style="margin:0; font-size:0.82rem; color:var(--reversed-fg);">${icon('info')} Ese espacio corresponde a otra posición. Pista para el paso ${orderProgressStep} (${escapeHTML(expected.title)}): ${escapeHTML(expected.desc)}</p>`;
    }
    return;
  }

  // Standard position identification mode
  currentPosQuiz.answered = true;
  const isCorrect = chosenNum === currentPosQuiz.targetPos.num;
  renderTrainerSpreadSchematic(spread, { highlightNum: currentPosQuiz.targetPos.num });

  spread.positions.forEach((p) => {
    const btn = document.getElementById(`pos-opt-${p.num}`);
    if (!btn) return;
    btn.disabled = true;
    if (p.num === currentPosQuiz.targetPos.num) btn.classList.add('is-correct');
    else if (p.num === chosenNum) btn.classList.add('is-wrong');
    else btn.classList.add('is-dimmed');
  });

  fb.classList.remove('hidden');
  if (isCorrect) {
    playTone('correct');
    userState.streak++;
    addXP(25);
    fb.className = 'feedback-box feedback-box--ok';
    fb.innerHTML = `
      <div class="feedback-head">
        <h4 class="feedback-title" style="color:var(--upright-fg);">${icon('checkCircle')} ¡Exacto! Posición ${currentPosQuiz.targetPos.num}: ${escapeHTML(currentPosQuiz.targetPos.title)} (+25 XP)</h4>
        <button class="btn btn--primary btn--sm" onclick="initPositionTrainerForSpread()">Siguiente Reto</button>
      </div>
      <p style="margin:0; font-size:0.82rem; color:var(--ink-secondary);">${escapeHTML(currentPosQuiz.targetPos.desc)}</p>
    `;
  } else {
    playTone('wrong');
    userState.streak = 0;
    saveUserState();
    fb.className = 'feedback-box feedback-box--err';
    fb.innerHTML = `
      <div class="feedback-head">
        <h4 class="feedback-title" style="color:var(--reversed-fg);">${icon('xCircle')} Correspondía a la Posición ${currentPosQuiz.targetPos.num}: ${escapeHTML(currentPosQuiz.targetPos.title)}</h4>
        <button class="btn btn--primary btn--sm" onclick="initPositionTrainerForSpread()">Otro Reto</button>
      </div>
      <p style="margin:0; font-size:0.82rem; color:var(--ink-secondary);">${escapeHTML(currentPosQuiz.targetPos.desc)}</p>
    `;
  }
}

function toggleSpreadCheatSheet() {
  document.getElementById('spread-cheatsheet-list').classList.toggle('hidden');
}

function launchSpreadInSimulator() {
  const spreadKey = document.getElementById('trainer-spread-select').value;
  openSpreadInSimulator(spreadKey);
}

function openSpreadInSimulator(spreadKey) {
  document.getElementById('sim-spread-select').value = spreadKey;
  switchTab('simulator');
  setupSimulatorBoard();
}

/* --- Submode 3: Real Querent Cases --- */
function generateReadingCase() {
  const scenario = QUERENT_SCENARIOS[Math.floor(Math.random() * QUERENT_SCENARIOS.length)];
  const shuffled = shuffleArray(TAROT_DECK);
  const drawn = [0, 1, 2].map((i) => ({
    posTitle: scenario.positions[i],
    card: shuffled[i],
    isReversed: Math.random() < 0.48
  }));

  document.getElementById('case-spread-badge').textContent = scenario.spreadName;
  document.getElementById('case-category-badge').textContent = scenario.category;
  document.getElementById('case-querent-title').textContent = scenario.title;
  document.getElementById('case-feedback-box').classList.add('hidden');

  document.getElementById('case-cards-row').innerHTML = drawn.map((d) => `
    <div class="case-card-box">
      <span style="font-size:0.73rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--gold-300);">${escapeHTML(d.posTitle)}</span>
      <div class="case-card-box__visual" onclick="openCardModal('${d.card.id}', ${d.isReversed})" title="Pulsa para estudiar esta carta">
        ${buildTarotCardHTML(d.card, d.isReversed, { size: 'md' })}
      </div>
      <span class="badge ${d.isReversed ? 'badge--reversed' : 'badge--upright'}">
        ${escapeHTML(d.card.name)} (${d.isReversed ? 'Invertida' : 'Al Derecho'})
      </span>
    </div>
  `).join('');

  const kw = (d, flip = false) => {
    const rev = flip ? !d.isReversed : d.isReversed;
    return (rev ? d.card.reversedKeywords : d.card.uprightKeywords).split(',')[0].trim().toLowerCase();
  };
  const mean = (d, flip = false) => {
    const rev = flip ? !d.isReversed : d.isReversed;
    return rev ? d.card.reversedMeaning : d.card.uprightMeaning;
  };

  const correctText = `En «${drawn[0].posTitle}», ${drawn[0].card.name} (${drawn[0].isReversed ? 'Invertida' : 'Al Derecho'}) refleja ${kw(drawn[0])}; en «${drawn[1].posTitle}», ${drawn[1].card.name} (${drawn[1].isReversed ? 'Invertida' : 'Al Derecho'}) señala ${kw(drawn[1])}; y en «${drawn[2].posTitle}», ${drawn[2].card.name} orienta: ${mean(drawn[2])}`;
  const flippedText = `En «${drawn[0].posTitle}», ${drawn[0].card.name} muestra ${kw(drawn[0], true)}; en «${drawn[1].posTitle}», ${drawn[1].card.name} refleja ${kw(drawn[1], true)}; y en «${drawn[2].posTitle}», ${drawn[2].card.name} propone: ${mean(drawn[2], true)}`;
  const swappedText = `La tercera carta (${drawn[2].card.name}) anula por completo las dos primeras, indicando que el consultante debe ignorar ${kw(drawn[0])} y asumir un destino inamovible sin margen de acción.`;

  const options = shuffleArray([
    { text: correctText, isCorrect: true },
    { text: flippedText, isCorrect: false, reason: 'Esta opción leyó al revés la orientación (Al Derecho vs. Invertida) de las cartas que salieron en la mesa.' },
    { text: swappedText, isCorrect: false, reason: 'En Tarot ético y constructivo las posiciones dialogan entre sí y nunca anulan la libertad del consultante.' }
  ]);

  currentCaseStudy = { drawn, options, answered: false };

  document.getElementById('case-options-container').innerHTML = options.map((opt, idx) => `
    <button id="case-opt-${idx}" class="option-btn" onclick="answerCaseStudy(${idx})">
      <span class="option-key">${idx + 1}</span>
      <span>${escapeHTML(opt.text)}</span>
    </button>
  `).join('');
}

function answerCaseStudy(idx) {
  if (!currentCaseStudy || currentCaseStudy.answered) return;
  currentCaseStudy.answered = true;
  const chosen = currentCaseStudy.options[idx];
  const fb = document.getElementById('case-feedback-box');
  fb.classList.remove('hidden');

  currentCaseStudy.options.forEach((opt, i) => {
    const btn = document.getElementById(`case-opt-${i}`);
    btn.disabled = true;
    if (opt.isCorrect) btn.classList.add('is-correct');
    else if (i === idx) btn.classList.add('is-wrong');
    else btn.classList.add('is-dimmed');
  });

  if (chosen.isCorrect) {
    playTone('correct');
    userState.streak++;
    addXP(35);
    fb.className = 'feedback-box feedback-box--ok';
    fb.innerHTML = `
      <div class="feedback-head">
        <h4 class="feedback-title" style="color:var(--upright-fg);">${icon('checkCircle')} ¡Síntesis Maestra! (+35 XP)</h4>
        <button class="btn btn--primary btn--sm" onclick="generateReadingCase()">Siguiente Caso</button>
      </div>
      <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">Integraste con precisión cada posición espacial junto con la orientación exacta (Derecho / Invertida) de las tres cartas.</p>
    `;
  } else {
    playTone('wrong');
    userState.streak = 0;
    saveUserState();
    fb.className = 'feedback-box feedback-box--err';
    fb.innerHTML = `
      <div class="feedback-head">
        <h4 class="feedback-title" style="color:var(--reversed-fg);">${icon('xCircle')} Clave de corrección</h4>
        <button class="btn btn--primary btn--sm" onclick="generateReadingCase()">Probar otro Caso</button>
      </div>
      <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">${escapeHTML(chosen.reason)}</p>
    `;
  }
}

/****************************************************************************
 * 7. TAB 3: MESA DE TIRADAS INTERACTIVA (TRUE GEOMETRY + FAN PICKER)
 ****************************************************************************/
let currentSimSpread = null;
let simDealtCards = []; // [{ pos, card, isReversed, picked, revealed, guessedPractice }]
let selectedSimSlotIndex = null;
let simManualPickMode = false;
let simFanDeck = []; // 22 shuffled candidate cards displayed in the interactive fan

function populateSimulatorSpreadSelector() {
  const sel = document.getElementById('sim-spread-select');
  sel.innerHTML = Object.values(SPREADS).map((s) =>
    `<option value="${s.id}">${s.count} ${s.count === 1 ? 'Carta' : 'Cartas'} — ${escapeHTML(s.name)}</option>`
  ).join('');
  sel.value = 'dynamic_3';
}

function insertSampleQuestion() {
  const spread = SPREADS[document.getElementById('sim-spread-select').value] || SPREADS.dynamic_3;
  const q = spread.sampleQuestions[Math.floor(Math.random() * spread.sampleQuestions.length)];
  document.getElementById('sim-question-input').value = q;
}

function setupSimulatorBoard() {
  const spreadKey = document.getElementById('sim-spread-select').value;
  currentSimSpread = SPREADS[spreadKey];
  document.getElementById('sim-board-title').textContent = currentSimSpread.name;
  document.getElementById('sim-board-level').textContent = `${currentSimSpread.level} · ${currentSimSpread.count} ${currentSimSpread.count === 1 ? 'carta' : 'cartas'}`;
  document.getElementById('sim-spread-hint').textContent = currentSimSpread.whenToUse;
  startSimulatorSpread(true);
}

function startSimulatorSpread(instantDeal = true) {
  playTone('flip');
  const majorOnly = document.getElementById('sim-major-only').checked;
  const allowReversed = document.getElementById('sim-allow-reversed').checked;

  const sourcePool = majorOnly ? TAROT_DECK.filter((c) => c.arcana === 'major') : TAROT_DECK;
  const shuffled = shuffleArray(sourcePool);

  simManualPickMode = !instantDeal;
  selectedSimSlotIndex = null;

  document.getElementById('sim-inspector-empty').classList.remove('hidden');
  document.getElementById('sim-inspector-content').classList.add('hidden');
  document.getElementById('sim-panoramic-box').classList.add('hidden');
  document.getElementById('sim-journal-notes').value = '';

  if (instantDeal) {
    document.getElementById('sim-fan-box').classList.add('hidden');
    document.getElementById('sim-table-instruction').textContent = 'Pulsa en cada carta para destaparla e interpretarla';
    simDealtCards = currentSimSpread.positions.map((pos, idx) => ({
      pos,
      card: shuffled[idx],
      isReversed: allowReversed ? Math.random() < 0.45 : false,
      picked: true,
      revealed: false,
      guessedPractice: false
    }));
  } else {
    simFanDeck = shuffled.slice(0, Math.min(22, shuffled.length)).map((card, i) => ({
      idx: i,
      card,
      isReversed: allowReversed ? Math.random() < 0.45 : false,
      used: false
    }));
    simDealtCards = currentSimSpread.positions.map((pos) => ({
      pos,
      card: null,
      isReversed: false,
      picked: false,
      revealed: false,
      guessedPractice: false
    }));
    document.getElementById('sim-fan-box').classList.remove('hidden');
    document.getElementById('sim-table-instruction').textContent = 'Elige tus cartas del abanico en orden para cada posición';
    renderSimFan();
  }

  renderSimTableSlots();
}

function renderSimFan() {
  const nextSlotIdx = simDealtCards.findIndex((s) => !s.picked);
  const fanBox = document.getElementById('sim-fan-box');
  if (nextSlotIdx === -1) {
    fanBox.classList.add('hidden');
    simManualPickMode = false;
    document.getElementById('sim-table-instruction').textContent = '¡Cartas elegidas! Pulsa en cada una para destaparla';
    return;
  }

  const nextPos = simDealtCards[nextSlotIdx].pos;
  document.getElementById('sim-fan-prompt').innerHTML = `Elige una carta del abanico para la <strong>Posición ${nextPos.num}: ${escapeHTML(nextPos.title)}</strong> (${nextSlotIdx + 1}/${simDealtCards.length})`;

  document.getElementById('sim-card-fan').innerHTML = simFanDeck.map((item, i) => `
    <button type="button" class="fan-card ${item.used ? 'is-picked' : ''}" onclick="pickCardFromFan(${i})" aria-label="Elegir carta ${i + 1} del abanico">
      <img src="${getCardBackSrc()}" alt="">
    </button>
  `).join('');
}

function pickCardFromFan(fanIdx) {
  const item = simFanDeck[fanIdx];
  const nextSlotIdx = simDealtCards.findIndex((s) => !s.picked);
  if (!item || item.used || nextSlotIdx === -1) return;

  playTone('pick');
  item.used = true;
  simDealtCards[nextSlotIdx].card = item.card;
  simDealtCards[nextSlotIdx].isReversed = item.isReversed;
  simDealtCards[nextSlotIdx].picked = true;

  renderSimFan();
  renderSimTableSlots();
}

function autoCompleteRemainingPicks() {
  const unused = simFanDeck.filter((i) => !i.used);
  let u = 0;
  simDealtCards.forEach((slot) => {
    if (!slot.picked && unused[u]) {
      unused[u].used = true;
      slot.card = unused[u].card;
      slot.isReversed = unused[u].isReversed;
      slot.picked = true;
      u++;
    }
  });
  playTone('flip');
  renderSimFan();
  renderSimTableSlots();
}

function buildSimSlotHTML(idx) {
  const slot = simDealtCards[idx];
  const isSelected = selectedSimSlotIndex === idx;
  const nextPendingIdx = simDealtCards.findIndex((s) => !s.picked);
  const isPendingTarget = simManualPickMode && nextPendingIdx === idx;
  const cardDensity = currentSimSpread.count >= 5 ? 'sm' : 'md';

  let visualHTML = '';
  if (!slot.picked) {
    visualHTML = `
      <div class="sim-slot__empty">
        <span class="schema-slot__num">${slot.pos.num}</span>
        <span>${isPendingTarget ? 'Elige del abanico' : 'Pendiente'}</span>
      </div>
    `;
  } else {
    visualHTML = `
      <div class="flip-scene">
        <div class="flip-card ${slot.revealed ? 'is-flipped' : ''}">
          <div class="flip-face">${buildCardBackHTML(cardDensity === 'sm' ? String(slot.pos.num) : 'Destapar')}</div>
          <div class="flip-face flip-face--front">
            ${buildTarotCardHTML(slot.card, slot.isReversed, { size: cardDensity, hideFooter: true })}
          </div>
        </div>
      </div>
    `;
  }

  let caption = 'Boca abajo';
  let capClass = '';
  if (!slot.picked) {
    caption = 'Sin colocar';
  } else if (slot.revealed) {
    caption = `${slot.card.name} (${slot.isReversed ? 'Inv.' : 'Der.'})`;
    capClass = slot.isReversed ? 'sim-slot__caption--rev' : 'sim-slot__caption--up';
  }

  return `
    <div class="sim-slot ${isSelected ? 'is-selected' : ''} ${isPendingTarget ? 'is-pending-pick' : ''}" onclick="clickSimCardSlot(${idx})" role="button" tabindex="0">
      <span class="sim-slot__pos" title="${escapeHTML(slot.pos.title)}">${slot.pos.num}. ${escapeHTML(slot.pos.shortTitle)}</span>
      <div class="sim-slot__card-shell">${visualHTML}</div>
      <span class="sim-slot__caption ${capClass}">${escapeHTML(caption)}</span>
    </div>
  `;
}

function renderSimTableSlots() {
  const container = document.getElementById('sim-table-slots');
  const layout = currentSimSpread.layout;

  if (layout === 'single') {
    container.innerHTML = `<div class="spread-layout layout-single">${buildSimSlotHTML(0)}</div>`;
  } else if (layout === 'row3') {
    container.innerHTML = `<div class="spread-layout layout-row3">${[0, 1, 2].map(buildSimSlotHTML).join('')}</div>`;
  } else if (layout === 'cross5') {
    container.innerHTML = `
      <div class="spread-layout layout-cross5">
        <div></div>${buildSimSlotHTML(2)}<div></div>
        ${buildSimSlotHTML(0)}${buildSimSlotHTML(4)}${buildSimSlotHTML(1)}
        <div></div>${buildSimSlotHTML(3)}<div></div>
      </div>
    `;
  } else if (layout === 'paths5') {
    container.innerHTML = `
      <div class="spread-layout layout-paths5">
        <div>${buildSimSlotHTML(0)}</div>
        <div class="paths-branches">
          <div class="path-lane">
            <span class="path-lane__tag">Camino A</span>
            ${buildSimSlotHTML(1)}${buildSimSlotHTML(2)}
          </div>
          <div class="path-lane">
            <span class="path-lane__tag" style="color:var(--water-fg);">Camino B</span>
            ${buildSimSlotHTML(3)}${buildSimSlotHTML(4)}
          </div>
        </div>
      </div>
    `;
  } else if (layout === 'mirror5') {
    container.innerHTML = `
      <div class="spread-layout layout-mirror5">
        <div>${buildSimSlotHTML(0)}</div>
        <div class="mirror-col-center">
          ${buildSimSlotHTML(2)}
          ${buildSimSlotHTML(3)}
          ${buildSimSlotHTML(4)}
        </div>
        <div>${buildSimSlotHTML(1)}</div>
      </div>
    `;
  } else if (layout === 'horseshoe7') {
    container.innerHTML = `
      <div class="spread-layout layout-horseshoe7">
        ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<div class="hs-pos-${i + 1}">${buildSimSlotHTML(i)}</div>`).join('')}
      </div>
    `;
  } else if (layout === 'celtic10') {
    container.innerHTML = `
      <div class="spread-layout layout-celtic10">
        <div class="celtic-cross-grid">
          <div></div>${buildSimSlotHTML(4)}<div></div>
          ${buildSimSlotHTML(3)}
          <div class="celtic-center-pair">
            ${buildSimSlotHTML(0)}
            ${buildSimSlotHTML(1)}
          </div>
          ${buildSimSlotHTML(5)}
          <div></div>${buildSimSlotHTML(2)}<div></div>
        </div>
        <div class="celtic-staff">
          ${buildSimSlotHTML(6)}
          ${buildSimSlotHTML(7)}
          ${buildSimSlotHTML(8)}
          ${buildSimSlotHTML(9)}
        </div>
      </div>
    `;
  }
}

function clickSimCardSlot(idx) {
  const slot = simDealtCards[idx];
  if (!slot || !slot.picked) {
    showToast('Primero elige una carta del abanico superior para colocarla aquí.', false);
    return;
  }
  if (!slot.revealed) {
    slot.revealed = true;
    playTone('flip');
    addXP(5);
  }
  selectedSimSlotIndex = idx;
  renderSimTableSlots();
  openSimInspector(idx);
  checkIfAllSimRevealed();
}

function revealAllSimCards() {
  if (simManualPickMode) autoCompleteRemainingPicks();
  playTone('flip');
  simDealtCards.forEach((s) => {
    if (s.picked) {
      s.revealed = true;
      s.guessedPractice = true;
    }
  });
  selectedSimSlotIndex = 0;
  renderSimTableSlots();
  openSimInspector(0);
  checkIfAllSimRevealed();
}

function openSimInspector(idx) {
  const slot = simDealtCards[idx];
  if (!slot || !slot.card) return;

  document.getElementById('sim-inspector-empty').classList.add('hidden');
  document.getElementById('sim-inspector-content').classList.remove('hidden');

  document.getElementById('sim-insp-pos-badge').textContent = `Posición ${slot.pos.num}: ${slot.pos.title}`;
  document.getElementById('sim-insp-pos-role').textContent = slot.pos.desc;
  document.getElementById('sim-insp-card-name').textContent = slot.card.name;
  document.getElementById('sim-insp-card-meta').textContent = `${slot.card.arcana === 'major' ? 'Arcano Mayor ' + slot.card.number : 'Arcano Menor · ' + slot.card.suitName} · ${slot.card.element} · ${slot.card.astro}`;
  document.getElementById('sim-insp-thumb').innerHTML = buildTarotCardHTML(slot.card, slot.isReversed, { size: 'sm', hideFooter: true });

  const orientBadge = document.getElementById('sim-insp-orientation');
  if (slot.isReversed) {
    orientBadge.className = 'badge badge--reversed';
    orientBadge.innerHTML = `${icon('arrowDown')} Invertida`;
  } else {
    orientBadge.className = 'badge badge--upright';
    orientBadge.innerHTML = `${icon('arrowUp')} Al Derecho`;
  }

  const practiceMode = document.getElementById('sim-practice-guess').checked;
  const practiceBox = document.getElementById('sim-insp-practice-box');
  const meaningBox = document.getElementById('sim-insp-meaning-box');

  if (practiceMode && !slot.guessedPractice) {
    practiceBox.classList.remove('hidden');
    meaningBox.classList.add('hidden');

    const correctKw = slot.isReversed ? slot.card.reversedKeywords : slot.card.uprightKeywords;
    const oppositeKw = slot.isReversed ? slot.card.uprightKeywords : slot.card.reversedKeywords;
    const randomOther = shuffleArray(TAROT_DECK.filter((c) => c.id !== slot.card.id))[0];

    const opts = shuffleArray([
      { text: correctKw, isCorrect: true },
      { text: oppositeKw, isCorrect: false, opposite: true },
      { text: randomOther.uprightKeywords, isCorrect: false }
    ]);

    document.getElementById('sim-insp-practice-options').innerHTML = opts.map((o, i) => `
      <button class="option-btn" style="padding:10px 12px; font-size:0.8rem;" onclick="resolveSimPracticeGuess(${idx}, ${o.isCorrect}, ${Boolean(o.opposite)})">
        <span class="option-key">${['A', 'B', 'C'][i]}</span>
        <span>${escapeHTML(o.text)}</span>
      </button>
    `).join('');
  } else {
    practiceBox.classList.add('hidden');
    meaningBox.classList.remove('hidden');
  }

  document.getElementById('sim-insp-keywords').textContent = slot.isReversed ? slot.card.reversedKeywords : slot.card.uprightKeywords;
  document.getElementById('sim-insp-meaning').textContent = slot.isReversed ? slot.card.reversedMeaning : slot.card.uprightMeaning;
  document.getElementById('sim-insp-advice').textContent = slot.card.advice;
  document.getElementById('sim-insp-symbolism').textContent = slot.card.symbolism;

  const revTipWrap = document.getElementById('sim-insp-revtip-wrap');
  if (slot.isReversed) {
    revTipWrap.classList.remove('hidden');
    revTipWrap.innerHTML = `<strong>Clave de inversión (${escapeHTML(slot.card.reversedLens)}):</strong> ${escapeHTML(slot.card.reversedTip)}`;
  } else {
    revTipWrap.classList.add('hidden');
  }

  document.getElementById('sim-insp-opposite-label').textContent = slot.isReversed
    ? 'Contraste: ¿Qué diría si saliera Al Derecho?'
    : 'Contraste: ¿Qué diría si saliera Invertida (180°)?';
  document.getElementById('sim-insp-opposite-text').textContent = slot.isReversed
    ? `${slot.card.uprightKeywords} — ${slot.card.uprightMeaning}`
    : `${slot.card.reversedKeywords} — ${slot.card.reversedMeaning}`;
}

function resolveSimPracticeGuess(idx, isCorrect, wasOpposite) {
  simDealtCards[idx].guessedPractice = true;
  if (isCorrect) {
    playTone('correct');
    addXP(15);
    showToast('¡Acierto en la mesa! (+15 XP)', true);
  } else {
    playTone('wrong');
    showToast(wasOpposite ? 'Casi: esa era su orientación opuesta. Observa el contraste en el panel.' : 'Revisa la clave en el inspector para fijar su significado.', false);
  }
  openSimInspector(idx);
}

function openSelectedSimCardInModal() {
  if (selectedSimSlotIndex === null) return;
  const slot = simDealtCards[selectedSimSlotIndex];
  if (slot && slot.card) openCardModal(slot.card.id, slot.isReversed);
}

function checkIfAllSimRevealed() {
  if (!simDealtCards.length || !simDealtCards.every((s) => s.picked && s.revealed)) return;

  const panBox = document.getElementById('sim-panoramic-box');
  panBox.classList.remove('hidden');

  const total = simDealtCards.length;
  const majors = simDealtCards.filter((s) => s.card.arcana === 'major').length;
  const reversedCount = simDealtCards.filter((s) => s.isReversed).length;
  const courtCount = simDealtCards.filter((s) => s.card.rankIndex >= 11).length;

  const elemCounts = { Fuego: 0, Agua: 0, Aire: 0, Tierra: 0 };
  simDealtCards.forEach((s) => {
    if (elemCounts[s.card.element] !== undefined) elemCounts[s.card.element]++;
  });
  const sortedElems = Object.entries(elemCounts).sort((a, b) => b[1] - a[1]);
  const domElement = sortedElems[0];
  const missingElements = sortedElems.filter(([, cnt]) => cnt === 0).map(([name]) => name);

  // Check repeated numbers (e.g., multiple 5s or Aces)
  const numFreq = {};
  simDealtCards.forEach((s) => {
    if (s.card.arcana === 'minor') numFreq[s.card.number] = (numFreq[s.card.number] || 0) + 1;
  });
  const repeatedNums = Object.entries(numFreq).filter(([, c]) => c >= 2).map(([n, c]) => `${c}× ${n}`);

  document.getElementById('sim-panoramic-stats').innerHTML = `
    <span class="badge badge--gold">Mayores: ${majors}/${total}</span>
    <span class="badge ${reversedCount > total / 2 ? 'badge--reversed' : 'badge--upright'}">Invertidas: ${reversedCount}/${total}</span>
    ${courtCount > 0 ? `<span class="badge badge--air">Corte: ${courtCount}</span>` : ''}
    ${repeatedNums.length ? `<span class="badge badge--fire">Números repetidos: ${escapeHTML(repeatedNums.join(', '))}</span>` : ''}
  `;

  const elemMeta = [
    { key: 'Fuego', color: 'var(--fire-fg)' },
    { key: 'Agua', color: 'var(--water-fg)' },
    { key: 'Aire', color: 'var(--air-fg)' },
    { key: 'Tierra', color: 'var(--earth-fg)' }
  ];
  document.getElementById('sim-elemental-bars').innerHTML = elemMeta.map((em) => {
    const val = elemCounts[em.key];
    const pct = Math.round((val / total) * 100);
    return `
      <div class="elem-meter">
        <div class="elem-meter__top" style="color:${em.color};">
          <span>${em.key}</span><span>${val}</span>
        </div>
        <div class="elem-meter__track">
          <div class="elem-meter__fill" style="width:${pct}%; background:${em.color};"></div>
        </div>
      </div>
    `;
  }).join('');

  const first = simDealtCards[0];
  const last = simDealtCards[total - 1];
  const majNote = majors >= Math.ceil(total / 2)
    ? 'La fuerte presencia de Arcanos Mayores señala una etapa vital con aprendizajes profundos.'
    : 'El protagonismo de Arcanos Menores indica que tienes gran margen de acción práctica en lo cotidiano.';
  const revNote = reversedCount >= Math.ceil(total * 0.6)
    ? 'Varias cartas invertidas invitan a revisar bloqueos internos o procesos que maduran puertas adentro.'
    : 'El predominio de cartas al derecho favorece que la energía fluya hacia afuera con claridad.';
  const missNote = (total >= 3 && missingElements.length > 0 && missingElements.length <= 2)
    ? ` Observa la ausencia de <strong>${missingElements.join(' y ')}</strong>: recuerda integrar esa dimensión conscientemente.`
    : '';

  document.getElementById('sim-panoramic-narrative').innerHTML = `
    <strong>Hilo conductor:</strong> ${majNote} ${revNote} El elemento <strong>${domElement[0]}</strong> marca el pulso principal.${missNote}
    ${total > 1
      ? ` Partiendo de <em>${escapeHTML(first.pos.title)}</em> con <strong>${escapeHTML(first.card.name)} (${first.isReversed ? 'Invertida' : 'Al Derecho'})</strong>, la lectura converge en <em>${escapeHTML(last.pos.title)}</em> a través de <strong>${escapeHTML(last.card.name)} (${last.isReversed ? 'Invertida' : 'Al Derecho'})</strong>: ${escapeHTML(last.isReversed ? last.card.reversedMeaning : last.card.uprightMeaning)}`
      : ` Consejo central de <strong>${escapeHTML(first.card.name)}</strong>: ${escapeHTML(first.card.advice)}`}
  `;
}

/* --- Reading Journal --- */
function saveReadingToJournal() {
  const q = document.getElementById('sim-question-input').value.trim() || 'Lectura general de orientación';
  const notes = document.getElementById('sim-journal-notes').value.trim();
  const entry = {
    id: Date.now(),
    date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    question: q,
    notes,
    spreadId: currentSimSpread.id,
    spreadName: currentSimSpread.name,
    cards: simDealtCards.map((s) => ({
      cardId: s.card.id,
      label: `${s.pos.num}. ${s.pos.shortTitle}: ${s.card.name} (${s.isReversed ? 'Inv.' : 'Der.'})`,
      isReversed: s.isReversed
    }))
  };
  userState.journal.unshift(entry);
  userState.journal = userState.journal.slice(0, 24);
  saveUserState();
  renderReadingJournal();
  playTone('correct');
  showToast('Tirada guardada en tu Diario personal.', true);
}

function renderReadingJournal() {
  const list = document.getElementById('sim-journal-list');
  if (!userState.journal || userState.journal.length === 0) {
    list.innerHTML = `<p style="margin:0; color:var(--ink-muted); font-style:italic; font-size:0.84rem; grid-column:1 / -1;">Aún no has guardado ninguna tirada. Destapa todas las cartas de la mesa y pulsa «Guardar en Diario».</p>`;
    return;
  }

  list.innerHTML = userState.journal.map((item) => {
    const cardsMarkup = (item.cards || []).map((c) => {
      if (typeof c === 'string') return escapeHTML(c);
      return `<button type="button" onclick="openCardModal('${c.cardId}', ${Boolean(c.isReversed)})" style="background:none; border:none; padding:0; text-align:left; color:${c.isReversed ? 'var(--reversed-fg)' : 'var(--ink-secondary)'}; text-decoration:underline dotted; font-size:0.75rem;">${escapeHTML(c.label)}</button>`;
    }).join(' · ');

    return `
      <article class="journal-entry">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-size:0.72rem; font-weight:700; color:var(--gold-300);">${escapeHTML(item.spreadName)}</span>
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:0.7rem; color:var(--ink-muted);">${escapeHTML(item.date)}</span>
            <button type="button" onclick="deleteJournalEntry(${item.id})" title="Eliminar lectura" style="background:none; border:none; color:var(--ink-muted); padding:2px;">${icon('close')}</button>
          </div>
        </div>
        <p style="margin:0; font-weight:600; color:var(--ink-primary);">«${escapeHTML(item.question)}»</p>
        <div style="line-height:1.5;">${cardsMarkup}</div>
        ${item.notes ? `<p style="margin:2px 0 0; font-size:0.76rem; color:var(--gold-200); border-left:2px solid var(--border-brass); padding-left:8px;">${escapeHTML(item.notes)}</p>` : ''}
      </article>
    `;
  }).join('');
}

function deleteJournalEntry(id) {
  userState.journal = userState.journal.filter((j) => j.id !== id);
  saveUserState();
  renderReadingJournal();
}

function clearReadingJournal() {
  if (!userState.journal.length) return;
  userState.journal = [];
  saveUserState();
  renderReadingJournal();
  showToast('Diario vaciado.', false);
}

function exportReadingJournal() {
  if (!userState.journal || !userState.journal.length) {
    showToast('Tu diario aún está vacío.', false);
    return;
  }
  const lines = ['ARCANA TAROT — DIARIO PERSONAL DE TIRADAS', '=========================================', ''];
  userState.journal.forEach((item) => {
    lines.push(`[${item.date}] ${item.spreadName}`);
    lines.push(`Pregunta: ${item.question}`);
    const cardsTxt = item.cards.map((c) => (typeof c === 'string' ? c : c.label)).join(' | ');
    lines.push(`Cartas: ${cardsTxt}`);
    if (item.notes) lines.push(`Notas: ${item.notes}`);
    lines.push('');
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ArcanaTarot_Diario_${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Diario exportado como archivo de texto.', true);
}

/****************************************************************************
 * 8. TAB 4: GRIMORIO DE 78 CARTAS, GUÍA DE FUNDAMENTOS & STUDY MODAL
 ****************************************************************************/
let grimoireSuitFilter = 'all';
let grimoireGlobalReversed = false;
let grimoireViewMode = 'cards'; // 'cards' | 'guide'

function setGrimoireView(view) {
  grimoireViewMode = view;
  document.getElementById('grim-view-cards-btn').classList.toggle('is-active', view === 'cards');
  document.getElementById('grim-view-guide-btn').classList.toggle('is-active', view === 'guide');
  document.getElementById('grimoire-grid').classList.toggle('hidden', view !== 'cards');
  document.getElementById('grimoire-filters-wrap').classList.toggle('hidden', view !== 'cards');
  document.getElementById('grimoire-global-flip-btn').classList.toggle('hidden', view !== 'cards');
  document.getElementById('grimoire-guide-view').classList.toggle('hidden', view !== 'guide');
}

function setGrimoireFilter(suit) {
  grimoireSuitFilter = suit;
  document.querySelectorAll('.grim-filter-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.suit === suit);
  });
  renderGrimoireGrid();
}

function toggleGrimoireGlobalOrientation() {
  playTone('flip');
  grimoireGlobalReversed = !grimoireGlobalReversed;
  document.getElementById('grimoire-global-flip-text').textContent = grimoireGlobalReversed
    ? 'Viendo Invertidas · Girar al Derecho'
    : 'Girar todas a Invertidas';
  renderGrimoireGrid();
}

function renderGrimoireGrid() {
  const query = (document.getElementById('grimoire-search').value || '').toLowerCase().trim();
  const filtered = TAROT_DECK.filter((c) => {
    const mastered = isCardFullyMastered(c.id);
    let suitMatch = true;
    if (grimoireSuitFilter === 'major') suitMatch = c.arcana === 'major';
    else if (grimoireSuitFilter === 'mastered') suitMatch = mastered;
    else if (grimoireSuitFilter === 'pending') suitMatch = !mastered;
    else if (grimoireSuitFilter !== 'all') suitMatch = c.suit === grimoireSuitFilter;
    if (!suitMatch) return false;

    if (!query) return true;
    return c.name.toLowerCase().includes(query)
      || c.uprightKeywords.toLowerCase().includes(query)
      || c.reversedKeywords.toLowerCase().includes(query)
      || c.symbolism.toLowerCase().includes(query)
      || c.element.toLowerCase().includes(query)
      || c.astro.toLowerCase().includes(query);
  });

  const grid = document.getElementById('grimoire-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="panel" style="grid-column:1/-1; text-align:center; color:var(--ink-muted);">No se encontraron cartas con ese filtro o búsqueda.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((card) => {
    const fullyMastered = isCardFullyMastered(card.id);
    const upDone = isCardOrientationMastered(card.id, false);
    const revDone = isCardOrientationMastered(card.id, true);
    return `
      <article class="grim-item ${fullyMastered ? 'is-mastered' : ''}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <span class="badge ${grimoireGlobalReversed ? 'badge--reversed' : 'badge--upright'}">
            ${grimoireGlobalReversed ? 'Invertida 180°' : 'Al Derecho'}
          </span>
          <button type="button" class="btn btn--sm ${fullyMastered ? 'btn--upright' : 'btn--ghost'}" onclick="toggleMasteredCard('${card.id}')" title="Marcar carta como dominada (Derecho e Invertida)">
            ${icon('check')}
            <span>${fullyMastered ? 'Dominada' : (upDone || revDone ? '1/2' : 'Pendiente')}</span>
          </button>
        </div>

        <div class="grim-item__body" onclick="openCardModal('${card.id}', ${grimoireGlobalReversed})">
          <div class="grim-item__thumb">
            ${buildTarotCardHTML(card, grimoireGlobalReversed, { size: 'sm', hideFooter: true })}
          </div>
          <div class="grim-item__info">
            <h3 class="grim-item__title">${escapeHTML(card.number)} · ${escapeHTML(card.name)}</h3>
            <span class="badge ${elementBadgeClass(card.element)}" style="align-self:flex-start;">${escapeHTML(card.element)}</span>
            <p class="grim-item__kw">${escapeHTML(grimoireGlobalReversed ? card.reversedKeywords : card.uprightKeywords)}</p>
            <p class="grim-item__desc">${escapeHTML(grimoireGlobalReversed ? card.reversedMeaning : card.uprightMeaning)}</p>
          </div>
        </div>

        <button type="button" class="btn btn--sm btn--ghost" style="width:100%;" onclick="openCardModal('${card.id}', ${grimoireGlobalReversed})">
          ${icon('flip')}
          <span>Estudiar Derecho vs. Invertida</span>
        </button>
      </article>
    `;
  }).join('');
}

function toggleMasteredCard(cardId) {
  const currentlyFull = isCardFullyMastered(cardId);
  userState.mastery[cardId] = { up: !currentlyFull, rev: !currentlyFull };
  if (!currentlyFull) {
    playTone('correct');
    addXP(10);
  } else {
    saveUserState();
  }
  renderGrimoireGrid();
}

function renderFundamentalsGuide() {
  document.getElementById('guide-reversals-grid').innerHTML = TAROT_FUNDAMENTALS.reversals.map((r) => `
    <div class="info-block">
      <span class="info-block__label">${escapeHTML(r.title)}</span>
      <p>${escapeHTML(r.desc)}</p>
    </div>
  `).join('');

  document.getElementById('guide-elements-grid').innerHTML = TAROT_FUNDAMENTALS.elements.map((e) => `
    <div class="info-block" style="display:flex; flex-direction:column; gap:6px;">
      <span class="badge badge--${e.color}" style="align-self:flex-start;">${escapeHTML(e.name)}</span>
      <p><strong style="color:var(--ink-primary);">Esencia:</strong> ${escapeHTML(e.themes)}</p>
      <p style="font-size:0.78rem;"><strong style="color:var(--reversed-fg);">Exceso:</strong> ${escapeHTML(e.excess)}</p>
      <p style="font-size:0.78rem;"><strong style="color:var(--ink-muted);">Carencia:</strong> ${escapeHTML(e.lack)}</p>
    </div>
  `).join('');

  document.getElementById('guide-numerology-grid').innerHTML = Object.entries(NUMEROLOGY_NOTES).map(([k, desc]) => `
    <div class="info-block">
      <span class="info-block__label">${escapeHTML(k)}</span>
      <p>${escapeHTML(desc)}</p>
    </div>
  `).join('');

  document.getElementById('guide-ritual-list').innerHTML = TAROT_FUNDAMENTALS.ritual.map((r, i) => `
    <div class="step-item">
      <span class="step-num">${i + 1}</span>
      <div><strong style="color:var(--gold-200);">${escapeHTML(r.step)}:</strong> ${escapeHTML(r.text)}</div>
    </div>
  `).join('');
}

/* --- Detailed Card Study Modal --- */
let activeModalCardId = null;
let modalPreviewReversed = false;

function openCardModal(cardId, startReversed = false) {
  const card = TAROT_BY_ID[cardId];
  if (!card) return;
  activeModalCardId = cardId;
  modalPreviewReversed = Boolean(startReversed);
  renderCardModal();
  document.getElementById('card-study-modal').classList.remove('hidden');
}

function navigateStudyModal(delta) {
  if (!activeModalCardId) return;
  const idx = TAROT_DECK.findIndex((c) => c.id === activeModalCardId);
  if (idx === -1) return;
  const nextIdx = (idx + delta + TAROT_DECK.length) % TAROT_DECK.length;
  activeModalCardId = TAROT_DECK[nextIdx].id;
  playTone('flip');
  renderCardModal();
}

function flipModalCard() {
  playTone('flip');
  modalPreviewReversed = !modalPreviewReversed;
  renderCardModal();
}

function toggleModalOrientationMastery(isRev) {
  if (!activeModalCardId) return;
  const cur = isCardOrientationMastered(activeModalCardId, isRev);
  setCardOrientationMastery(activeModalCardId, isRev, !cur);
  if (!cur) {
    playTone('correct');
    addXP(8);
  } else {
    saveUserState();
  }
  renderCardModal();
  renderGrimoireGrid();
}

function renderCardModal() {
  const card = TAROT_BY_ID[activeModalCardId];
  if (!card) return;
  const deckPos = TAROT_DECK.findIndex((c) => c.id === card.id) + 1;
  document.getElementById('modal-card-counter').textContent = `Carta ${deckPos} de 78`;

  const upDone = isCardOrientationMastered(card.id, false);
  const revDone = isCardOrientationMastered(card.id, true);

  document.getElementById('modal-card-body').innerHTML = `
    <div class="study-modal-grid">
      <div style="display:flex; flex-direction:column; align-items:center; gap:12px;">
        <div style="width:225px; max-width:100%;">
          ${buildTarotCardHTML(card, modalPreviewReversed, { size: 'lg' })}
        </div>
        <button class="btn btn--primary btn--sm" style="width:100%;" onclick="flipModalCard()">
          ${icon('rotate')}
          <span>${modalPreviewReversed ? 'Girar Al Derecho' : 'Girar a Invertida (180°)'}</span>
        </button>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; width:100%;">
          <button class="btn btn--sm ${upDone ? 'btn--upright' : 'btn--ghost'}" onclick="toggleModalOrientationMastery(false)">
            ${icon('check')} Der.
          </button>
          <button class="btn btn--sm ${revDone ? 'btn--reversed' : 'btn--ghost'}" onclick="toggleModalOrientationMastery(true)">
            ${icon('check')} Inv.
          </button>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:11px; min-width:0;">
        <div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
            <span class="badge badge--gold">${card.arcana === 'major' ? 'Arcano Mayor' : 'Arcano Menor · ' + escapeHTML(card.suitName)}</span>
            <span class="badge ${elementBadgeClass(card.element)}">${escapeHTML(card.element)}</span>
            <span class="badge badge--air">Sí/No: ${escapeHTML(card.yesNo)} (Inv: ${escapeHTML(card.yesNoRev)})</span>
          </div>
          <h3 style="margin:0; font-family:var(--font-display); font-size:1.35rem; color:var(--gold-200);">${escapeHTML(card.number)} — ${escapeHTML(card.name)}</h3>
          <p style="margin:3px 0 0; font-size:0.8rem; color:var(--ink-muted);">${escapeHTML(card.astro)}${card.numerologyNote ? ' · ' + escapeHTML(card.numerologyNote) : ''}</p>
        </div>

        <div class="info-block">
          <span class="info-block__label">Simbolismo Clave en la Ilustración (RWS)</span>
          <p>${escapeHTML(card.symbolism)}</p>
        </div>

        <div class="compare-grid">
          <div class="compare-pane compare-pane--active-up">
            <h5 style="color:var(--upright-fg);">${icon('arrowUp')} Significado Al Derecho</h5>
            <p class="kw">${escapeHTML(card.uprightKeywords)}</p>
            <p>${escapeHTML(card.uprightMeaning)}</p>
          </div>
          <div class="compare-pane compare-pane--active-rev">
            <h5 style="color:var(--reversed-fg);">${icon('arrowDown')} Significado Invertida</h5>
            <p class="kw">${escapeHTML(card.reversedKeywords)}</p>
            <p>${escapeHTML(card.reversedMeaning)}</p>
          </div>
        </div>

        <div class="tip-callout">
          <strong>Lente de inversión (${escapeHTML(card.reversedLens)}):</strong> ${escapeHTML(card.reversedTip)}
        </div>

        <div class="compare-grid">
          <div class="info-block">
            <span class="info-block__label">${icon('heart')} Amor y Vínculos</span>
            <p>${escapeHTML(modalPreviewReversed ? card.loveReversed : card.loveUpright)}</p>
          </div>
          <div class="info-block">
            <span class="info-block__label">${icon('briefcase')} Trabajo y Proyectos</span>
            <p>${escapeHTML(modalPreviewReversed ? card.workReversed : card.workUpright)}</p>
          </div>
        </div>

        <div class="info-block">
          <span class="info-block__label">${icon('lightbulb')} Consejo y Pregunta de Reflexión</span>
          <p style="margin-bottom:4px;"><strong style="color:var(--ink-primary);">${escapeHTML(card.advice)}</strong></p>
          <p style="font-style:italic; color:var(--gold-200);">${escapeHTML(card.reflection)}</p>
        </div>
      </div>
    </div>
  `;
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

function handleBackdropClose(event, modalId) {
  if (event.target.id === modalId) closeModal(modalId);
}

/****************************************************************************
 * 9. PWA INSTALLATION & OFFLINE 78-CARD PRECACHE MANAGER
 ****************************************************************************/
let deferredInstallPrompt = null;
let swRegistration = null;

function isRunningStandalonePWA() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function initPWA() {
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const installBtn = document.getElementById('pwa-install-btn');
  const installLabel = document.getElementById('pwa-install-label');

  if (isRunningStandalonePWA()) {
    installLabel.textContent = 'Sin conexión';
    document.getElementById('pwa-already-installed-box').classList.remove('hidden');
  }

  // Standalone single-file HTML opened from file:// already embeds all 78 cards
  if (!isHttp) {
    document.getElementById('pwa-offline-cache-box').classList.add('hidden');
    installLabel.textContent = 'Versión Local';
    return;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installLabel.textContent = 'Instalar App';
    document.getElementById('pwa-native-install-box').classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installLabel.textContent = 'Instalada';
    document.getElementById('pwa-native-install-box').classList.add('hidden');
    document.getElementById('pwa-already-installed-box').classList.remove('hidden');
    showToast('¡Arcana Tarot se ha instalado como aplicación!', true);
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        swRegistration = reg;
      })
      .catch(() => {});

    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'PRECACHE_PROGRESS') {
        const { done, total } = event.data;
        const pct = Math.round((done / total) * 100);
        document.getElementById('offline-progress-wrap').classList.remove('hidden');
        document.getElementById('offline-progress-fill').style.width = `${pct}%`;
        document.getElementById('offline-cache-status').textContent = done >= total
          ? `¡Listo! Las ${total} cartas están guardadas para jugar sin internet.`
          : `Guardando baraja sin conexión: ${done}/${total} cartas (${pct}%)…`;
        if (done >= total) {
          const btn = document.getElementById('cache-all-cards-btn');
          btn.disabled = false;
          btn.innerHTML = `${icon('checkCircle')} <span>78/78 Cartas listas sin conexión</span>`;
          showToast('¡Baraja completa guardada para uso sin conexión!', true);
        }
      }
    });
  }
}

function openInstallModal() {
  document.getElementById('install-modal').classList.remove('hidden');
}

async function triggerNativeInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  if (choice && choice.outcome === 'accepted') {
    deferredInstallPrompt = null;
    closeModal('install-modal');
  }
}

function precacheAllCardsOffline() {
  const controller = (navigator.serviceWorker && navigator.serviceWorker.controller)
    || (swRegistration && swRegistration.active);
  if (!controller) {
    showToast('Recarga una vez la página para activar el caché sin conexión.', false);
    return;
  }
  const btn = document.getElementById('cache-all-cards-btn');
  btn.disabled = true;
  btn.innerHTML = `${icon('download')} <span>Descargando 78 cartas…</span>`;
  document.getElementById('offline-progress-wrap').classList.remove('hidden');

  const urls = TAROT_DECK.map((c) => `./assets/cards/${c.image}`);
  controller.postMessage({ type: 'PRECACHE_DECK', urls });
}

/****************************************************************************
 * 10. NAVIGATION, KEYBOARD SHORTCUTS & INITIALIZATION
 ****************************************************************************/
function switchTab(tabId) {
  const tabs = ['quiz', 'spreads', 'simulator', 'grimoire'];
  if (!tabs.includes(tabId)) tabId = 'quiz';

  tabs.forEach((t) => {
    document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tabId);
    const deskBtn = document.getElementById(`tab-btn-${t}`);
    const mobBtn = document.getElementById(`mob-tab-${t}`);
    if (deskBtn) deskBtn.classList.toggle('is-active', t === tabId);
    if (mobBtn) mobBtn.classList.toggle('is-active', t === tabId);
  });

  if (history.replaceState) {
    history.replaceState(null, '', `#${tabId}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-ico]').forEach((el) => {
    el.innerHTML = icon(el.dataset.ico);
  });
  document.getElementById('pwa-install-icon').innerHTML = icon('smartphone');
  document.getElementById('hdr-xp-ico').innerHTML = icon('sparkles');
  document.getElementById('hdr-streak-ico').innerHTML = icon('flame');
  document.getElementById('hdr-mastery-ico').innerHTML = icon('award');
  renderSoundIcon();

  const brandImg = document.getElementById('brand-icon-img');
  if (brandImg) brandImg.src = getBrandIconSrc();
}

function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    const studyOpen = !document.getElementById('card-study-modal').classList.contains('hidden');
    const installOpen = !document.getElementById('install-modal').classList.contains('hidden');

    if (e.key === 'Escape') {
      if (studyOpen) closeModal('card-study-modal');
      if (installOpen) closeModal('install-modal');
      return;
    }

    if (studyOpen) {
      if (e.key === 'ArrowLeft') navigateStudyModal(-1);
      if (e.key === 'ArrowRight') navigateStudyModal(1);
      return;
    }

    const quizActive = !document.getElementById('tab-quiz').classList.contains('hidden');
    if (quizActive && academyMode === 'flashcards' && e.code === 'Space') {
      e.preventDefault();
      flipFlashcard();
      return;
    }

    if (quizActive && academyMode !== 'flashcards' && currentQuiz) {
      if (e.key === 'Enter' && currentQuiz.answered) {
        generateCardQuestion();
        return;
      }
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined && !currentQuiz.answered && idx < currentQuiz.options.length) {
        answerCardQuiz(idx);
      }
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  hydrateStaticIcons();
  loadUserState();
  populateTrainerSpreadSelector();
  populateSimulatorSpreadSelector();
  renderFundamentalsGuide();

  generateCardQuestion();
  generateSpreadSelectorChallenge();
  setupSimulatorBoard();
  renderReadingJournal();
  renderGrimoireGrid();
  initPWA();
  initKeyboardShortcuts();

  // Support PWA shortcut deep links (#quiz, #spreads, #simulator, #grimoire)
  const hash = (window.location.hash || '').replace('#', '');
  if (['quiz', 'spreads', 'simulator', 'grimoire'].includes(hash)) {
    switchTab(hash);
  }
});
