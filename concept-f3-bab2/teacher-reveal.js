// The teacher can reveal an answer or move on at any time.
const structureNames = [['Rongga hidung','Nasal cavity'],['Trakea','Trachea'],['Bronkus','Bronchus'],['Bronkiol','Bronchiole'],['Alveolus','Alveolus'],['Diafragma','Diaphragm']];
let answerVisible = false;
const diagram = () => '<img class="diagram" src="./respiratory-question.svg" alt="呼吸系统编号示意图">';
function interactiveStructure() {
  return '<div class="diagram-lesson">' + diagram() + '<div class="label-list">' +
    structureNames.map((_, i) => '<button class="label-reveal" type="button" data-label="' + i +
      '" aria-expanded="false"><b>' + (i + 1) + '</b><span>点击显示答案</span></button>').join('') + '</div></div>';
}
function answerFor(entry) {
  if (entry.source === 4) {
    return diagram() + '<div class="structure-grid">' + structureNames.map(([ms, en], i) =>
      '<div class="structure-item"><strong>' + (i + 1) + '. ' + ms + '</strong><span>' + en + '</span></div>').join('') + '</div>';
  }
  return block(entry.answer);
}
function completeNotes() {
  return lessonPlan.map(([part]) => '<h2>Bab ' + part + '</h2>' + flowStages.map((name, stage) =>
    '<h3>' + (stage + 1) + '. ' + name + '</h3>' + lessonEntries.filter(e => e.part === part && e.stage === stage)
      .map(e => '<div class="note"><div class="section">' + e.prompt[0] + '</div>' + answerFor(e) + '</div>').join('')
  ).join('')).join('');
}
render = function () {
  answerVisible = false;
  const entry = lessonEntries[index];
  el('topicPicker').value = entry.part;
  el('partTitle').textContent = 'BAB ' + entry.part + ' · ' +
    ({'2.1':'STRUKTUR & PERNAFASAN','2.2':'PERTUKARAN GAS','2.3':'KESIHATAN RESPIRASI'}[entry.part]);
  el('count').textContent = summary ? '完整笔记' : (index + 1) + ' / ' + lessonEntries.length;
  el('bar').style.width = summary ? '100%' : ((index + 1) / lessonEntries.length * 100) + '%';
  el('stage').classList.toggle('summary', summary);
  el('prev').disabled = !summary && index === 0;
  el('next').textContent = summary ? '返回教学 →' : index === lessonEntries.length - 1 ? '完整笔记 →' : '下一步 →';
  el('summary').textContent = summary ? '返回教学' : '📖 完整笔记';
  el('revealAnswer').hidden = summary || entry.source === 4;
  el('revealAnswer').textContent = '显示答案 · Jawapan';
  el('revealAnswer').setAttribute('aria-expanded', 'false');
  el('flowNav').innerHTML = flowStages.map((name, stage) =>
    '<button type="button" data-stage="' + stage + '" ' + (!summary && stage === entry.stage ? 'aria-current="step"' : '') +
    '>' + (stage + 1) + ' · ' + name + '</button>').join('');
  el('flowNav').querySelectorAll('[data-stage]').forEach(button => {
    button.onclick = () => {
      index = lessonEntries.findIndex(e => e.part === entry.part && e.stage === Number(button.dataset.stage));
      summary = false; render();
    };
  });
  if (summary) {
    el('stage').innerHTML = '<div class="section">完整笔记 · Nota lengkap</div>' + completeNotes();
    return;
  }
  const isDiagram = entry.source === 4;
  el('stage').innerHTML = '<div class="section">' + flowStages[entry.stage] + ' · 题目 / Soalan</div><div class="ms">' +
    entry.prompt[0] + '</div><div class="en">' + entry.prompt[1] + '</div>' +
    (isDiagram ? interactiveStructure() : '') + '<div id="answerPanel" class="hidden"></div>';
  el('stage').querySelectorAll('[data-label]').forEach(button => {
    button.onclick = () => {
      const [ms, en] = structureNames[Number(button.dataset.label)];
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      button.querySelector('span').textContent = open ? '点击显示答案' : ms + ' · ' + en;
    };
  });
  el('revealAnswer').onclick = () => {
    answerVisible = !answerVisible;
    const panel = el('answerPanel');
    if (answerVisible) panel.innerHTML = '<hr><div class="section">答案 · Jawapan</div>' + answerFor(entry);
    panel.classList.toggle('hidden', !answerVisible);
    el('revealAnswer').textContent = answerVisible ? '隐藏答案' : '显示答案 · Jawapan';
    el('revealAnswer').setAttribute('aria-expanded', String(answerVisible));
  };
};
next = function () {
  if (summary) summary = false;
  else if (index < lessonEntries.length - 1) index++;
  else summary = true;
  render();
};
prev = function () {
  if (summary) summary = false;
  else index = Math.max(0, index - 1);
  render();
};
el('topicPicker').addEventListener('change', event => {
  const start = lessonEntries.findIndex(e => e.part === event.target.value);
  if (start >= 0) { index = start; summary = false; render(); }
});
render();
