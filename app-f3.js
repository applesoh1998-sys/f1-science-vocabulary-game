import { chapters, bab2Words } from './words-f3.js';

const chapterGrid = document.querySelector('#chapter-grid');
const homeViews = [...document.querySelectorAll('.home-view')];
const gameView = document.querySelector('#game-view');
const app = document.querySelector('#app');
const soundToggle = document.querySelector('#sound-toggle');
const soundIcon = document.querySelector('#sound-icon');
const state = { round: 0, screen: 'home', card: 0, question: 0, score: 0, answered: false, sound: false, audio: null };
const roundWords = [bab2Words.slice(0, 20), bab2Words.slice(20, 40)];
const languageInfo = { bm: { name: 'BAHASA MELAYU', label: '马来文' }, zh: { name: '华文', label: '华文' }, en: { name: 'ENGLISH', label: '英文' } };

function renderChapters() {
  chapterGrid.innerHTML = chapters.map((chapter) => {
    const ready = chapter.status === 'ready';
    return `<button class="chapter-card ${ready ? 'chapter-ready' : 'chapter-soon'}" type="button" ${ready ? 'data-action="open-bab2"' : 'disabled'} aria-label="Bab ${chapter.id}：${chapter.title}${ready ? '，开始游戏' : '，即将开放'}">
      <span class="chapter-number">BAB ${String(chapter.id).padStart(2, '0')}</span>
      <span class="chapter-title">${chapter.title}</span><span class="chapter-english">${chapter.english}</span>
      <span class="chapter-bottom"><span>${ready ? '40 个三语生字' : 'COMING SOON'}</span><span class="chapter-arrow">${ready ? '↗' : '· · ·'}</span></span>
    </button>`;
  }).join('');
}

function setScreen(screen) {
  state.screen = screen;
  homeViews.forEach((view) => view.classList.toggle('hidden', screen !== 'home'));
  gameView.classList.toggle('hidden', screen === 'home');
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openRound(round) {
  state.round = round;
  state.card = 0;
  state.question = 0;
  state.score = 0;
  state.answered = false;
  state.screen = 'cards';
  setScreen('cards');
  renderCards();
}

function topLine(stage, step, score = state.score) {
  return `<div class="game-topline"><button class="text-button" data-action="home">← 返回章节</button><div class="game-ident">F3 SCIENCE <span>·</span> BAB 2</div><div class="game-stats"><span>${stage}</span><strong>${step}</strong><b>⭐ ${score}</b></div></div>`;
}

function renderCards() {
  const words = roundWords[state.round];
  const word = words[state.card];
  const first = state.card === 0;
  const last = state.card === words.length - 1;
  gameView.innerHTML = `${topLine('生字学习', `${state.card + 1} / 20`)}
    <section class="game-intro"><p class="eyebrow">BAB 2 · ROUND ${state.round + 1}</p><h1>先认识，再挑战<span class="title-spark">✦</span></h1><p>逐张认识这轮的20个三语生字。准备好后，就来挑战吧！</p></section>
    <section class="flashcard-wrap"><div class="flashcard-progress"><span>学习词卡</span><span>${String(state.card + 1).padStart(2, '0')} <i>/ 20</i></span></div>
      <button class="flashcard ${state.answered ? 'flipped' : ''}" type="button" data-action="flip" aria-label="${state.answered ? '三语答案' : `${languageInfo.bm.name} ${word.bm}，点击查看三语答案`}">
        ${state.answered ? `<span class="flash-label">三语词汇</span><span class="flash-term zh-term">${word.zh}</span><span class="flash-translation">${word.bm}</span><span class="flash-translation">${word.en}</span>` : `<span class="flash-label">${languageInfo.bm.name} · 点击翻开答案</span><span class="flash-term">${word.bm}</span><span class="flash-hint">点一下，看看三语词汇 <span>↗</span></span>`}
      </button>
      <div class="card-controls"><button class="secondary-button" data-action="prev-card" ${first ? 'disabled' : ''}>← 上一张</button><button class="primary-button" data-action="${last ? 'start-quiz' : 'next-card'}">${last ? '开始挑战' : '下一张 →'}</button></div>
      <div class="progress-track"><span style="width:${((state.card + 1) / 20) * 100}%"></span></div>
    </section><p class="game-tip">提示：课堂上由老师点击学生口头回答的选项。</p>`;
}

function quizQuestion() {
  const wordIndex = state.question;
  const word = roundWords[state.round][wordIndex];
  const promptKey = ['bm', 'zh', 'en'][wordIndex % 3];
  const answerKeys = Object.keys(languageInfo).filter((key) => key !== promptKey);
  return { word, promptKey, answerKeys, wordIndex };
}

function distractorIndexes(answerIndex, wordCount) {
  // Select neighboring vocabulary entries while skipping the correct word.
  return [1, 7, 13].map((offset) => (answerIndex + offset) % wordCount);
}

function renderQuiz() {
  if (state.question >= 20) return renderResults();
  const words = roundWords[state.round];
  const { word, promptKey, answerKeys, wordIndex } = quizQuestion();
  const choices = [wordIndex, ...distractorIndexes(wordIndex, words.length)];
  const rotate = (state.question * 7 + state.round * 3) % choices.length;
  const ordered = choices.slice(rotate).concat(choices.slice(0, rotate));
  const answeredClass = state.answered ? ' choices-answered' : '';
  gameView.innerHTML = `${topLine('第一关', `${state.question + 1} / 20`)}
    <section class="game-intro quiz-heading"><p class="eyebrow">BAB 2 · ROUND ${state.round + 1}</p><h1>眼明手快 <span class="title-spark">✦</span></h1><p>从四个选项中选出正确的三语词义组合。</p></section>
    <section class="quiz-panel"><div class="question-overline"><span>第 ${String(state.question + 1).padStart(2, '0')} 题 · 100 分</span><span>${languageInfo[promptKey].label} → 另外两种语言</span></div>
      <div class="question-card"><span class="question-language">${languageInfo[promptKey].name}</span><strong>${word[promptKey]}</strong><span class="question-prompt">请选出相对应的两种语言</span></div>
      <div class="option-grid${answeredClass}" role="group" aria-label="四个三语词义选项">${ordered.map((index, position) => {
        const optionWord = words[index];
        const correct = index === wordIndex;
        let feedback = '';
        if (state.answered && correct) feedback = ' option-correct';
        else if (state.answered && !correct && state.selected === index) feedback = ' option-wrong';
        return `<button class="answer-option${feedback}" data-action="answer" data-index="${index}" ${state.answered ? 'disabled' : ''} aria-label="选项 ${position + 1}：${optionWord[answerKeys[0]]}，${optionWord[answerKeys[1]]}"><span class="option-letter">${String.fromCharCode(65 + position)}</span><span class="option-terms"><span><i>${languageInfo[answerKeys[0]].label}</i>${optionWord[answerKeys[0]]}</span><span><i>${languageInfo[answerKeys[1]].label}</i>${optionWord[answerKeys[1]]}</span></span>${state.answered && correct ? '<span class="option-mark">✓</span>' : ''}</button>`;
      }).join('')}</div>
      ${state.answered ? `<div class="feedback-banner ${state.lastCorrect ? 'feedback-good' : 'feedback-try'}"><span class="feedback-icon">${state.lastCorrect ? '✦' : '↺'}</span><span><strong>${state.lastCorrect ? '+100 分！答对了' : '正确答案已揭晓'}</strong><small>${word.bm} · ${word.zh} · ${word.en}</small></span><button class="primary-button" data-action="next-question">${state.question === 19 ? '查看成绩 →' : '下一题 →'}</button></div>` : '<p class="quiz-footnote">老师听学生回答后，点击对应选项揭晓答案。</p>'}
    </section>`;
}

function renderResults() {
  const max = 2000;
  const percent = Math.round((state.score / max) * 100);
  let message = '继续加油，每一次练习都会进步！';
  if (percent >= 90) message = '太厉害了！你已经掌握这轮生字。';
  else if (percent >= 60) message = '做得不错！再复习一次会更熟练。';
  gameView.innerHTML = `${topLine('本轮完成', '20 / 20')}
    <section class="result-wrap"><div class="result-orbit" aria-hidden="true">✦</div><p class="eyebrow">ROUND ${state.round + 1} COMPLETE</p><h1>挑战完成！</h1><p class="result-copy">${message}</p><div class="score-card"><span>本轮得分</span><strong>${state.score}<i> / ${max}</i></strong><div class="score-track"><span style="width:${percent}%"></span></div><small>${percent}% 正确率</small></div><div class="result-actions"><button class="secondary-button" data-action="retry">再玩一次</button>${state.round === 0 ? '<button class="primary-button" data-action="round-two">挑战第 2 轮 →</button>' : '<button class="primary-button" data-action="home">返回章节首页 →</button>'}</div></section>`;
}

function beep(correct) {
  if (!state.sound) return;
  try {
    state.audio ??= new AudioContext();
    const oscillator = state.audio.createOscillator();
    const gain = state.audio.createGain();
    oscillator.connect(gain); gain.connect(state.audio.destination);
    oscillator.frequency.value = correct ? 660 : 250;
    gain.gain.setValueAtTime(0.075, state.audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, state.audio.currentTime + 0.17);
    oscillator.start(); oscillator.stop(state.audio.currentTime + 0.17);
  } catch { /* Sound is optional when audio is unavailable. */ }
}

function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.remove('hidden');
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => element.classList.add('hidden'), 2100);
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  if (action === 'open-bab2') { openRound(0); return; }
  if (action === 'home') { setScreen('home'); return; }
  if (action === 'flip') { state.answered = !state.answered; renderCards(); return; }
  if (action === 'prev-card') { state.card = Math.max(0, state.card - 1); state.answered = false; renderCards(); return; }
  if (action === 'next-card') { state.card = Math.min(19, state.card + 1); state.answered = false; renderCards(); return; }
  if (action === 'start-quiz') { state.question = 0; state.score = 0; state.answered = false; setScreen('quiz'); renderQuiz(); return; }
  if (action === 'answer' && !state.answered) {
    const index = Number(target.dataset.index);
    const { wordIndex } = quizQuestion();
    state.selected = index;
    state.lastCorrect = index === wordIndex;
    state.score += state.lastCorrect ? 100 : 0;
    state.answered = true;
    beep(state.lastCorrect);
    renderQuiz();
    return;
  }
  if (action === 'next-question') { state.question += 1; state.answered = false; renderQuiz(); return; }
  if (action === 'retry') { openRound(state.round); return; }
  if (action === 'round-two') { openRound(1); return; }
});

soundToggle.addEventListener('click', () => {
  state.sound = !state.sound;
  soundToggle.setAttribute('aria-label', state.sound ? '关闭音效' : '开启音效');
  soundIcon.textContent = state.sound ? '♫' : '♪';
  soundToggle.classList.toggle('is-on', state.sound);
  toast(state.sound ? '答题音效已开启' : '答题音效已关闭');
});

document.addEventListener('keydown', async (event) => {
  if (event.key.toLowerCase() === 'f' && state.screen !== 'home') {
    event.preventDefault();
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch { toast('当前浏览器暂不支持全屏'); }
  }
});

renderChapters();
