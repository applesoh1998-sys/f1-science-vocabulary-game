(() => {
  const stage = document.querySelector('#stage');
  const topics = {
    1: ['科学与实验室', '细胞', '协调与反应', '生殖', '物质'],
    2: ['生物多样性', '生态系统', '营养', '人类健康', '水与溶液'],
    3: ['刺激与反应', '呼吸', '运输', '金属的活泼性', '热化学'],
    4: ['实验室安全', '紧急援助', '健康参数测量', '绿色科技', '遗传学'],
    5: ['微生物', '营养与食品科技', '环境可持续性', '反应速率', '碳化合物']
  };
  const params = new URLSearchParams(location.search);
  const valid = (n, max) => Number.isInteger(n) && n >= 1 && n <= max;
  const initialForm = Number(params.get('form') || 1);
  const initialBab = Number(params.get('bab') || 1);
  const state = {
    form: valid(initialForm, 5) ? initialForm : 1,
    bab: valid(initialBab, 5) ? initialBab : 1,
    mode: 'mixed', screen: 'setup', questions: [], index: 0,
    selected: -1, revealed: false, remaining: 180, deadline: 0, interval: null
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const shuffle = a => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  const unique = (items, key) => {
    const seen = new Set();
    return items.filter(item => {
      const k = key(item).trim().toLowerCase();
      if (!k || seen.has(k)) return false;
      seen.add(k); return true;
    });
  };
  function words() {
    const sets = state.form === 1 ? window.F1_WORD_SETS : window.WORD_SETS.filter(s => s.form === state.form);
    return unique(sets.filter(s => s.chapter === 'Bab ' + state.bab).flatMap(s => s.words), w => w.zh);
  }
  function vocabulary(count) {
    const pool = words();
    if (pool.length < 4) return [];
    return shuffle(pool).slice(0, count).map(word => {
      const paired = Math.random() < .5;
      const display = w => paired ? w.bm + ' / ' + w.en : w.zh;
      const correct = display(word);
      const distractors = shuffle(unique(pool.filter(w => display(w) !== correct), display)).slice(0, 3);
      if (distractors.length < 3) return null;
      return {
        type: '词汇理解',
        prompt: paired ? '哪一组马来文和英文对应这个华文？' : '这组马来文和英文的华文意思是什么？',
        clue: paired ? word.zh : word.bm + ' / ' + word.en,
        options: shuffle([{ text: correct, correct: true }, ...distractors.map(w => ({ text: display(w), correct: false }))]),
        explanation: word.bm + ' · ' + word.en + ' · ' + word.zh
      };
    }).filter(Boolean);
  }
  function makeQuestions() {
    const concepts = state.mode === 'mixed' ? (window.WARMUP_BANK[state.form + '-' + state.bab] || []) : [];
    const conceptQuestions = concepts.map(([prompt, correct, ...others]) => ({
      type: '科学概念', prompt, clue: '',
      options: shuffle([{ text: correct, correct: true }, ...others.map(text => ({ text, correct: false }))]),
      explanation: '正确答案：' + correct
    }));
    return shuffle([...conceptQuestions, ...vocabulary(5 - conceptQuestions.length)]);
  }
  function stopTimer() {
    if (state.interval !== null) clearInterval(state.interval);
    state.interval = null;
  }
  function clockText() {
    const seconds = Math.max(0, Math.ceil(state.remaining));
    return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  }
  function tick() {
    state.remaining = Math.max(0, (state.deadline - Date.now()) / 1000);
    const timer = document.querySelector('#timer');
    if (timer) timer.textContent = clockText();
    if (state.remaining <= 0) {
      stopTimer();
      const toggle = document.querySelector('#pause');
      if (toggle) { toggle.textContent = '时间到'; toggle.disabled = true; }
    }
  }
  function resume() {
    stopTimer();
    if (state.remaining <= 0) return;
    state.deadline = Date.now() + state.remaining * 1000;
    state.interval = setInterval(tick, 250);
    const toggle = document.querySelector('#pause');
    if (toggle) toggle.textContent = '暂停';
  }
  function setup() {
    stopTimer();
    state.screen = 'setup';
    stage.innerHTML = `<section class="panel">
      <p class="eyebrow">3-MINUTE WARM-UP</p><h1>课前 3 分钟</h1>
      <p class="intro">5 道四选一，全班看投影一起作答。老师选题、揭晓答案，再进入下一题。</p>
      <div class="settings">
        <label>年级<select id="form">${[1,2,3,4,5].map(n => `<option value="${n}" ${n === state.form ? 'selected' : ''}>Form ${n}</option>`).join('')}</select></label>
        <label>章节<select id="bab"></select></label>
        <label>复习方式<select id="mode"><option value="mixed" ${state.mode === 'mixed' ? 'selected' : ''}>科学概念 + 三语词汇</option><option value="vocab" ${state.mode === 'vocab' ? 'selected' : ''}>全部三语词汇</option></select></label>
      </div>
      <p class="hint">可举手、齐声回答或让学生说 A–D。老师可点击班级选择，也可直接揭晓。计时器可暂停。</p>
      <div class="actions"><button class="primary" data-action="start">开始 5 题 →</button></div>
    </section>`;
    updateChapters();
  }
  function updateChapters() {
    window.updateTeacherNav(state.form, state.bab);
    stage.querySelector('#bab').innerHTML = topics[state.form].map((name, i) =>
      `<option value="${i + 1}" ${i + 1 === state.bab ? 'selected' : ''}>Bab ${i + 1} · ${esc(name)}</option>`).join('');
  }
  function start() {
    state.questions = makeQuestions();
    if (state.questions.length !== 5) {
      stage.insertAdjacentHTML('beforeend', '<p class="feedback">这章的词汇不足以产生 5 题，请选择其他章节。</p>');
      return;
    }
    state.index = 0; state.selected = -1; state.revealed = false;
    state.remaining = 180; state.screen = 'quiz';
    const url = new URL(location.href);
    url.searchParams.set('form', state.form); url.searchParams.set('bab', state.bab);
    history.replaceState(null, '', url);
    renderQuestion(); resume();
  }
  function renderQuestion() {
    const q = state.questions[state.index];
    stage.innerHTML = `<section class="panel">
      <div class="status"><span>Form ${state.form} · Bab ${state.bab} · 第 ${state.index + 1} / 5 题</span>
        <div class="actions"><span class="timer" id="timer">${clockText()}</span>
          <button class="primary" data-action="${state.revealed ? 'next' : 'reveal'}">${state.revealed ? (state.index === 4 ? '完成本轮 →' : '下一题 →') : '揭晓答案'}</button>
          <button id="pause" data-action="pause">${state.remaining <= 0 ? '时间到' : state.interval === null ? '继续计时' : '暂停'}</button>
          <button data-action="setup">返回设置</button>
        </div></div>
      <div class="progress"><i style="width:${(state.index + 1) * 20}%"></i></div>
      <div class="question"><p>${esc(q.type)} · 选择一项</p><h1>${esc(q.prompt)}</h1>${q.clue ? `<p class="clue">${esc(q.clue)}</p>` : ''}</div>
      <div class="options">${q.options.map((o, i) => {
        const cls = state.revealed ? (o.correct ? 'correct' : state.selected === i ? 'wrong' : '') : state.selected === i ? 'selected' : '';
        return `<button class="option ${cls}" data-action="choose" data-index="${i}" aria-pressed="${state.selected === i}" ${state.revealed ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${esc(o.text)}</span></button>`;
      }).join('')}</div>
      ${state.revealed ? `<div class="feedback">✓ ${esc(q.explanation)}</div>` : '<p class="hint">先让全班讨论或说出 A–D，再点击揭晓。</p>'}
    </section>`;
    if (state.remaining <= 0) document.querySelector('#pause').disabled = true;
  }
  function finish() {
    stopTimer(); state.screen = 'done';
    stage.innerHTML = `<section class="panel"><p class="eyebrow">WARM-UP COMPLETE</p><h1>五题复习完成！</h1>
      <p class="intro">Form ${state.form} · Bab ${state.bab} · ${esc(topics[state.form][state.bab - 1])}</p>
      <div class="actions"><button class="primary" data-action="start">再来一轮 →</button><button data-action="setup">选择其他章节</button></div>
    </section>`;
  }
  stage.addEventListener('change', e => {
    if (e.target.id === 'form') { state.form = Number(e.target.value); state.bab = 1; updateChapters(); }
    if (e.target.id === 'bab') { state.bab = Number(e.target.value); window.updateTeacherNav(state.form, state.bab); }
    if (e.target.id === 'mode') state.mode = e.target.value;
  });
  function act(action, index) {
    if (action === 'start') return start();
    if (action === 'setup') return setup();
    if (state.screen !== 'quiz') return;
    if (action === 'pause') {
      if (state.interval !== null) {
        tick(); stopTimer();
        if (state.remaining > 0) document.querySelector('#pause').textContent = '继续计时';
      } else resume();
      return;
    }
    if (action === 'choose' && !state.revealed && index >= 0 && index < 4) state.selected = index;
    else if (action === 'reveal' && !state.revealed) state.revealed = true;
    else if (action === 'next' && state.revealed) {
      if (state.index === 4) return finish();
      state.index++; state.selected = -1; state.revealed = false;
    } else return;
    renderQuestion();
  }
  stage.addEventListener('click', e => {
    const button = e.target.closest('[data-action]');
    if (button) act(button.dataset.action, Number(button.dataset.index));
  });
  document.addEventListener('keydown', e => {
    if (state.screen !== 'quiz' || e.repeat || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const i = '1234abcd'.indexOf(e.key.toLowerCase());
    if (i >= 0) { e.preventDefault(); act('choose', i % 4); }
    if (e.key === 'Enter' && !/^(BUTTON|A)$/.test(e.target.tagName)) { e.preventDefault(); act(state.revealed ? 'next' : 'reveal'); }
  });
  document.querySelector('#fullscreen').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* Browser may disallow fullscreen. */ }
  });
  setup();
})();
