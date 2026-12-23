(() => {
  const app = document.querySelector('#app');
  const toastEl = document.querySelector('#toast');
  const requestedForm = Number(new URLSearchParams(location.search).get('form') || 2);
  document.querySelector('.brand-mark').textContent = 'F' + requestedForm;
  const sets = (window.WORD_SETS || []).filter(set => set.form === requestedForm);
  const requestedBab = Number(new URLSearchParams(location.search).get('bab') || 1);
  const chapterSets = () => sets.map((set, index) => ({ set, index })).filter(({ set }) => set.chapter === `Bab ${requestedBab}`);
  const state = { screen: 'home', setIndex: 0, card: 0, mode: '', question: 0, revealed: false, summaryPage: 0, spellingValue: '', spellingChecked: false };
  const lang = { bm: 'Bahasa Melayu', en: 'English' };
  const currentSet = () => sets[state.setIndex];
  const currentWord = (index = state.card) => currentSet().words[index];

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => toastEl.classList.add('hidden'), 1800);
  }

  function setScreen(screen) {
    const changed = state.screen !== screen;
    state.screen = screen;
    document.body.dataset.screen = screen;
    if (changed) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      app.focus({ preventScroll: true });
    }
  }

  function topLine(stage, step = '', compact = false) {
    const set = currentSet();
    return `<div class="game-topline${compact ? ' compact-topline' : ''}">
      <button class="text-button" data-action="home">← 返回首页</button>
      <div class="game-ident">${compact ? '' : `F${requestedForm} SCIENCE <span>·</span> ${set.chapter.toUpperCase()} · PART ${set.part} · ${set.label.toUpperCase()}`}</div>
      <div class="game-stats"><span>${stage}</span><strong>${step}</strong></div>
    </div>`;
  }

  function renderHome() {
    setScreen('home');
    app.innerHTML = `<section class="hero home-view">
      <div class="hero-copy">
        <p class="eyebrow">FORM ${requestedForm} SCIENCE · KSSM · BAB ${requestedBab}</p>
        <h1>F${requestedForm} Science<br /><span>生字大挑战</span></h1>
        <p class="hero-description">先认识三语词卡，再开口练习。<br class="desktop-only" />马来文、华文、英文，一起学会。</p>
        <div class="hero-pills"><span>✦ ${chapterSets().length} 个学习 Part</span><span>✦ 大字投屏</span><span>✦ 课堂口答</span><span>✦ 不保存记录</span></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="lab-stage">
          <div class="test-tube tube-left"><i></i><b></b></div>
          <div class="flask flask-left"><i></i><b></b><em></em></div>
          <div class="ghs-diamond"><span>!</span></div>
          <div class="flask flask-right"><i></i><b></b><em></em></div>
          <div class="test-tube tube-right"><i></i><b></b></div>
          <div class="lab-bench"></div>
          <span class="lab-caption">SCIENCE LAB · SAFETY FIRST</span>
        </div>
      </div>
    </section>
    <section class="set-section">
      <div class="section-heading"><div><p class="eyebrow">CHOOSE A VOCABULARY PART</p><h2>F${requestedForm} Science · Bab ${requestedBab}</h2></div><span class="section-note">三语词汇 · 持续累计</span></div>
      ${window.teacherTools(requestedForm, requestedBab)}
      <div class="set-grid">${chapterSets().map(({ set, index }) => `<button class="set-card" type="button" data-action="open-set" data-index="${index}">
        <span class="set-number">${set.chapter.toUpperCase()} · PART ${set.part}</span><span class="set-title">${set.title}</span>
        <span class="set-description">${set.description}</span><span class="set-bottom"><span>${set.words.length} 个三语词汇</span><span class="set-arrow">↗</span></span>
      </button>`).join('')}</div>
      <nav class="chapter-nav" aria-label="选择章节">${[1,2,3,4,5].map(bab => `<a class="secondary-button" href="?form=${requestedForm}&bab=${bab}">Bab ${bab}</a>`).join(' ')}</nav>
    </section>`;
  }

  function openSet(index) {
    state.setIndex = index;
    state.card = 0;
    state.mode = '';
    state.question = 0;
    state.revealed = false;
    renderStudy();
  }

  function renderStudy() {
    setScreen('study');
    const set = currentSet();
    const word = currentWord();
    const last = state.card === set.words.length - 1;
    app.innerHTML = `<div class="study-view">${topLine('生字学习', `${state.card + 1} / ${set.words.length}`, true)}
      <section class="flashcard-wrap"><div class="flashcard-progress"><span>学习词卡</span><span>${String(state.card + 1).padStart(2, '0')} <i>/ ${set.words.length}</i></span></div>
        <button class="flashcard ${state.revealed ? 'flipped' : ''}" type="button" data-action="flip" aria-label="${state.revealed ? '显示三语词汇' : `显示马来文词汇 ${word.bm}，点击翻开答案`}">
          ${state.revealed ? `<span class="flash-label">三语词汇</span><span class="flash-term zh-term">${word.zh}</span><span class="flash-translation">${word.bm}</span><span class="flash-translation">${word.en}</span>` : `<span class="flash-label">BAHASA MELAYU + ENGLISH</span><span class="flash-term">${word.bm}</span><span class="flash-translation front-english">${word.en}</span><span class="flash-hint">点击查看华文 <span>↗</span></span>`}
        </button>
        <div class="card-controls"><button class="secondary-button" data-action="prev-card" ${state.card === 0 ? 'disabled' : ''}>← 上一张</button><button class="primary-button" data-action="${last ? 'show-summary' : 'next-card'}">${last ? '查看词汇总结 →' : '下一张 →'}</button></div>
        <div class="progress-track"><span style="width:${((state.card + 1) / set.words.length) * 100}%"></span></div>
        <nav class="study-shortcuts" aria-label="快速前往">
          <button class="secondary-button" type="button" data-action="quick-practice">直接去练习</button>
          <button class="secondary-button" type="button" data-action="quick-summary">直接看总结</button>
          <a class="secondary-button" href="warmup.html?form=${requestedForm}&amp;bab=${requestedBab}">课前 3 分钟</a>
        </nav>
      </section>
      ${window.teacherTools(requestedForm, requestedBab)}
      <section class="study-heading"><p class="eyebrow">${set.chapter.toUpperCase()} · PART ${set.part} · ${set.label.toUpperCase()}</p><h1>先认识，再挑战<span class="title-spark">✦</span></h1><p>点击词卡查看华文。学完20个词后，先看总结，再开始口头练习。</p></section>
      <p class="game-tip">这一轮的学习进度只在当前页面中显示，不会保存。</p></div>`;
  }

  function renderSummary() {
    setScreen('summary');
    const set = currentSet();
    const pageSize = 10;
    const startIndex = state.summaryPage * pageSize;
    const pageWords = set.words.slice(startIndex, startIndex + pageSize);
    const midpoint = Math.ceil(pageWords.length / 2);
    const renderColumn = (start, end) => `<div class="summary-table">
      <div class="summary-row summary-table-head"><span>#</span><span>Bahasa Melayu</span><span>English</span><span>华文</span></div>
      ${pageWords.slice(start, end).map((word, offset) => `<div class="summary-row">
        <span class="summary-number">${String(startIndex + start + offset + 1).padStart(2, '0')}</span>
        <span class="summary-term">${word.bm}</span><span class="summary-term">${word.en}</span><span class="summary-term summary-zh">${word.zh}</span>
      </div>`).join('')}
    </div>`;
    const pageCount = Math.ceil(set.words.length / pageSize);
    const isLastPage = state.summaryPage >= pageCount - 1;
    app.innerHTML = `<div class="summary-view">${topLine('词汇总结', `${startIndex + 1}–${Math.min(startIndex + pageSize, set.words.length)} / ${set.words.length}`, true)}
      <header class="summary-heading"><p class="eyebrow">${set.chapter.toUpperCase()} · PART ${set.part} · ${set.title.toUpperCase()}</p><h1>三语词汇总结</h1><p>每页 10 个词｜按马来文、英文和华文抄写</p></header>
      <section class="summary-columns" aria-label="本 Part 三语词汇清单">
        ${renderColumn(0, midpoint)}${renderColumn(midpoint, pageWords.length)}
      </section>
      <div class="summary-actions">${state.summaryPage > 0 ? '<button class="secondary-button" data-action="summary-prev">← 上一页</button>' : '<button class="secondary-button" data-action="back-to-cards">回看词卡</button>'}${isLastPage ? '<button class="primary-button" data-action="choose-mode">开始口头练习 →</button>' : '<button class="primary-button" data-action="summary-next">看下一页 →</button>'}</div>
      <p class="game-tip">这份总结只显示在当前页面，学生可直接看屏幕抄写；不会保存记录。</p>
    </div>`;
  }

  function renderModePicker() {
    setScreen('mode-picker');
    const set = currentSet();
    app.innerHTML = `${topLine('选择练习方式', '')}<section class="game-intro mode-intro"><p class="eyebrow">${set.chapter.toUpperCase()} · PART ${set.part} · ${set.label.toUpperCase()}</p><h1>准备开口了吗？</h1><p>选一个方式，老师听学生回答后再翻开答案。</p></section>
      <section class="mode-grid">
        <button class="mode-card mode-blue" data-action="start-mode" data-mode="paired"><span class="mode-number">练习 A</span><span class="mode-title">隐藏华文</span><span class="mode-copy">屏幕显示马来文或英文，学生说出另一种语言。</span><span class="mode-example">Bahaya kesihatan <b>→ 说出英文</b></span><span class="mode-cta">开始口头配对 <b>→</b></span></button>
        <button class="mode-card mode-gold" data-action="start-mode" data-mode="chinese"><span class="mode-number">练习 B</span><span class="mode-title">说出华文</span><span class="mode-copy">屏幕显示马来文和英文，学生说出华文意思。</span><span class="mode-example">Bahaya kesihatan · Health hazard <b>→ 说出华文</b></span><span class="mode-cta">开始华文抢答 <b>→</b></span></button>
        <button class="mode-card mode-spelling-blue" data-action="start-mode" data-mode="spell-en"><span class="mode-number">练习 C · SPELLING</span><span class="mode-title">英文拼写</span><span class="mode-copy">看华文提示，拼出对应的英文词汇。</span><span class="mode-example">健康危害 <b>→ Spell “Health hazard”</b></span><span class="mode-cta">开始英文拼写 <b>→</b></span></button>
        <button class="mode-card mode-spelling-gold" data-action="start-mode" data-mode="spell-bm"><span class="mode-number">练习 D · EJAAN</span><span class="mode-title">马来文拼写</span><span class="mode-copy">看华文提示，拼出对应的马来文词汇。</span><span class="mode-example">健康危害 <b>→ Eja “Bahaya kesihatan”</b></span><span class="mode-cta">开始马来文 Ejaan <b>→</b></span></button>
      </section><p class="game-tip">不计分、不保存；按自己的节奏练完一轮即可。</p>`;
  }

  function renderSpellingPractice() {
    setScreen('spelling');
    const set = currentSet();
    if (state.question >= set.words.length) return renderComplete();
    const word = currentWord(state.question);
    const targetKey = state.mode === 'spell-en' ? 'en' : 'bm';
    const targetLanguage = targetKey === 'en' ? 'English spelling' : 'Ejaan Bahasa Melayu';
    const target = word[targetKey];
    const isCorrect = state.spellingValue.trim().toLocaleLowerCase() === target.toLocaleLowerCase();
    const response = state.spellingChecked
      ? `<p class="spelling-feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}" role="status">${isCorrect ? '✓ 拼写正确！' : '再检查一下拼写，可以修改后重试。'}</p>`
      : '';
    const answer = state.revealed
      ? `<div class="oral-answer"><span>参考答案 · ${targetLanguage}</span><strong>${target}</strong></div>`
      : '';
    app.innerHTML = `<div class="practice-view spelling-view">${topLine(targetKey === 'en' ? '英文拼写' : '马来文 Ejaan', `${state.question + 1} / ${set.words.length}`)}
      <section class="oral-panel spelling-panel"><div class="question-overline"><span>第 ${String(state.question + 1).padStart(2, '0')} 题</span><span>${targetLanguage}</span></div>
        <div class="oral-prompt spelling-prompt"><span class="question-language">华文提示</span><strong>${word.zh}</strong><span class="spelling-direction">${targetKey === 'en' ? '请拼写英文' : '请拼写马来文'}</span></div>
        <form class="spelling-form" data-action="check-spelling"><label for="spelling-answer">输入拼写，或看提示后口头拼读</label><input id="spelling-answer" name="answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(state.spellingValue)}" placeholder="在这里输入答案" aria-describedby="spelling-help"><div class="spelling-controls"><button class="primary-button" type="submit">检查拼写</button><button class="secondary-button" type="button" data-action="show-spelling-answer">显示答案</button></div></form>
        ${response}${answer}
        <div class="oral-controls"><button class="secondary-button" data-action="back-modes">换一种练法</button><button class="primary-button" data-action="next-spelling" ${(!isCorrect && !state.revealed) ? 'disabled' : ''}>${state.question === set.words.length - 1 ? '完成这一轮 →' : '下一题 →'}</button></div>
        <div class="progress-track"><span style="width:${((state.question + 1) / set.words.length) * 100}%"></span></div>
      </section><section class="game-intro oral-intro"><p class="eyebrow">${set.chapter.toUpperCase()} · PART ${set.part} · ${set.label.toUpperCase()}</p><h1>${targetKey === 'en' ? 'Spelling · 英文拼写' : 'Ejaan · 马来文拼写'}<span class="title-spark">✦</span></h1><p>根据华文提示，拼写出${targetKey === 'en' ? '英文' : '马来文'}词汇。</p></section>
      <p class="game-tip">输入后检查拼写，或让学生先口头拼读；本练习不保存答案和成绩。</p></div>`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function renderOralPractice() {
    setScreen('practice');
    const set = currentSet();
    if (state.question >= set.words.length) return renderComplete();
    const word = currentWord(state.question);
    const promptKey = state.mode === 'paired' ? (state.question % 2 === 0 ? 'bm' : 'en') : '';
    const answerKey = state.mode === 'paired' ? (promptKey === 'bm' ? 'en' : 'bm') : 'zh';
    const instruction = state.mode === 'paired'
      ? `看到${lang[promptKey]}后，说出${lang[answerKey]}。华文不会显示。`
      : '看到马来文和英文后，说出华文意思。';
    const prompt = state.mode === 'paired'
      ? `<div class="oral-prompt"><span class="question-language">${lang[promptKey].toUpperCase()}</span><strong>${word[promptKey]}</strong></div>`
      : `<div class="oral-prompt dual-prompt"><span class="question-language">BAHASA MELAYU + ENGLISH</span><strong>${word.bm}</strong><span class="dual-english">${word.en}</span></div>`;
    const answer = state.revealed
      ? `<div class="oral-answer"><span>参考答案 · ${lang[answerKey] || '华文'}</span><strong>${word[answerKey]}</strong></div>`
      : `<button class="reveal-button" data-action="reveal">我已经回答 · 显示答案</button>`;
    app.innerHTML = `<div class="practice-view">${topLine(state.mode === 'paired' ? '隐藏华文' : '说出华文', `${state.question + 1} / ${set.words.length}`)}
      <section class="oral-panel"><div class="question-overline"><span>第 ${String(state.question + 1).padStart(2, '0')} 题</span><span>${state.mode === 'paired' ? '华文已隐藏' : '说出华文意思'}</span></div>
        ${prompt}${answer}<div class="oral-controls"><button class="secondary-button" data-action="back-modes">换一种练法</button><button class="primary-button" data-action="next-question" ${!state.revealed ? 'disabled' : ''}>${state.question === set.words.length - 1 ? '完成这一轮 →' : '下一题 →'}</button></div>
        <div class="progress-track"><span style="width:${((state.question + 1) / set.words.length) * 100}%"></span></div>
      </section>
      <section class="game-intro oral-intro"><p class="eyebrow">${set.chapter.toUpperCase()} · PART ${set.part} · ${set.label.toUpperCase()}</p><h1>${state.mode === 'paired' ? '看词说另一种语言' : '看马英，说华文'}<span class="title-spark">✦</span></h1><p>${instruction}</p></section>
      <p class="game-tip">先让学生口头回答，再点击显示答案；本轮不记录对错。</p></div>`;
  }

  function renderComplete() {
    setScreen('complete');
    const set = currentSet();
    app.innerHTML = `${topLine('本轮完成', `${set.words.length} / ${set.words.length}`)}
      <section class="result-wrap"><div class="result-orbit" aria-hidden="true">✦</div><p class="eyebrow">${set.label.toUpperCase()} COMPLETE</p><h1>这一轮完成！</h1><p class="result-copy">成绩和进度没有保存。需要时可以重新开始，或换另一种练习方式。</p>
      <div class="completion-card"><span>已练习</span><strong>${set.words.length}<i> 个词汇</i></strong><small>F${requestedForm} Science · ${set.chapter} · Part ${set.part}: ${set.title}</small></div>
      <div class="result-actions"><button class="secondary-button" data-action="home">返回首页</button><button class="primary-button" data-action="retry">再练一次 →</button></div></section>`;
  }

  function startMode(mode) {
    state.mode = mode;
    state.question = 0;
    state.revealed = false;
    state.spellingValue = '';
    state.spellingChecked = false;
    if (mode.startsWith('spell-')) return renderSpellingPractice();
    renderOralPractice();
  }

  app.addEventListener('input', (event) => {
    if (event.target.matches('#spelling-answer')) state.spellingValue = event.target.value;
  });

  app.addEventListener('submit', (event) => {
    if (!event.target.matches('[data-action="check-spelling"]')) return;
    event.preventDefault();
    state.spellingValue = event.target.elements.answer.value;
    state.spellingChecked = true;
    renderSpellingPractice();
    document.querySelector('#spelling-answer')?.focus({ preventScroll: true });
  });

  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'home') { renderHome(); return; }
    if (action === 'open-set') { openSet(Number(button.dataset.index)); return; }
    if (action === 'flip') { state.revealed = !state.revealed; renderStudy(); return; }
    if (action === 'prev-card') { state.card = Math.max(0, state.card - 1); state.revealed = false; renderStudy(); return; }
    if (action === 'next-card') { state.card = Math.min(currentSet().words.length - 1, state.card + 1); state.revealed = false; renderStudy(); return; }
    if (action === 'show-summary') { state.summaryPage = 0; renderSummary(); return; }
    if (action === 'quick-summary') { state.summaryPage = 0; renderSummary(); return; }
    if (action === 'quick-practice') { renderModePicker(); return; }
    if (action === 'summary-next') { state.summaryPage += 1; renderSummary(); return; }
    if (action === 'summary-prev') { state.summaryPage = Math.max(0, state.summaryPage - 1); renderSummary(); return; }
    if (action === 'back-to-cards') { renderStudy(); return; }
    if (action === 'choose-mode') { renderModePicker(); return; }
    if (action === 'start-mode') { startMode(button.dataset.mode); return; }
    if (action === 'show-spelling-answer') { state.revealed = true; renderSpellingPractice(); return; }
    if (action === 'next-spelling') { state.question += 1; state.spellingValue = ''; state.spellingChecked = false; state.revealed = false; renderSpellingPractice(); return; }
    if (action === 'reveal') { state.revealed = true; renderOralPractice(); return; }
    if (action === 'next-question') { state.question += 1; state.revealed = false; renderOralPractice(); return; }
    if (action === 'back-modes') { renderModePicker(); return; }
    if (action === 'retry') { openSet(state.setIndex); return; }
    if (action === 'fullscreen') {
      try {
        if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
        else await document.exitFullscreen();
      } catch { toast('当前浏览器暂不支持全屏'); }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (state.screen === 'study' && event.key === 'ArrowRight' && state.card < currentSet().words.length - 1) {
      state.card += 1; state.revealed = false; renderStudy();
    }
    if (state.screen === 'study' && event.key === 'ArrowLeft' && state.card > 0) {
      state.card -= 1; state.revealed = false; renderStudy();
    }
  });

  const requestedPart = new URLSearchParams(location.search).get('part');
  const requestedIndex = sets.findIndex(set => set.chapter === `Bab ${requestedBab}` && String(set.part) === requestedPart);
  if (requestedIndex >= 0) {
    openSet(requestedIndex);
    if (new URLSearchParams(location.search).get('mode') === 'game') renderModePicker();
  }
  else renderHome();
})();

