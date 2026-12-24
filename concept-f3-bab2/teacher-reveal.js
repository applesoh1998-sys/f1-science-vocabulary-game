// Each prompt is shown independently of its answer.
const prompts = [
  ['Apakah struktur utama sistem respirasi manusia?', 'What are the main structures of the human respiratory system?'],
  ['Apakah maksud pernafasan?', 'What is breathing?'],
  ['Apakah itu sistem respirasi manusia?', 'What is the human respiratory system?'],
  ['Apakah fungsi sistem respirasi manusia?', 'What is the function of the human respiratory system?'],
  ['Namakan struktur yang dilabelkan 1 hingga 6.', 'Name the structures labelled 1 to 6.'],
  ['Apakah laluan udara semasa tarikan nafas?', 'What is the direction of air during inhalation?'],
  ['Apakah laluan udara semasa hembusan nafas?', 'What is the direction of air during exhalation?']
];
let answerVisible = false;
function structureQuestion() {
  return '<img class="diagram" src="./respiratory-question.svg" alt="呼吸系统示意图，数字 1 至 6 标示结构">';
}
function answerContent() {
  if (index === 0 || index === 4) {
    return '<div class="ms">Struktur sistem respirasi manusia</div><div class="en">Human respiratory system structure</div>' +
      '<div class="structure-grid">' +
      [['Rongga hidung','Nasal cavity'],['Trakea','Trachea'],['Bronkus','Bronchus'],['Bronkiol','Bronchiole'],['Alveolus','Alveolus'],['Diafragma','Diaphragm']].map(([ms,en],i)=>'<div class="structure-item"><strong>'+(i+1)+'. '+ms+'</strong><span>'+en+'</span></div>').join('') +
      '</div>' +
      '<img class="diagram" src="./respiratory-question.svg" alt="呼吸系统编号示意图">' +
      '<details><summary>查看原笔记图片</summary>' +
      block(steps[4]) + '</details>';
  }
  return block(steps[index]);
}
render = function () {
  answerVisible = false;
  const part = index < steps.findIndex(step => step.part === '2.2') ? '2.1' :
    index < steps.findIndex(step => step.part === '2.3') ? '2.2' : '2.3';
  el('topicPicker').value = part;
  el('partTitle').textContent = 'BAB 2 · ' + ({'2.1':'STRUKTUR & PERNAFASAN','2.2':'PERTUKARAN GAS','2.3':'KESIHATAN RESPIRASI'}[part]);
  el('count').textContent = summary ? '完整笔记' : (index + 1) + ' / ' + steps.length;
  el('bar').style.width = summary ? '100%' : ((index + 1) / steps.length * 100) + '%';
  el('stage').classList.toggle('summary', summary);
  el('prev').disabled = !summary && index === 0;
  el('next').textContent = summary ? '返回教学 →' : index === steps.length - 1 ? '完整笔记 →' : '下一步 →';
  el('summary').textContent = summary ? '返回教学' : '📖 完整笔记';
  if (summary) {
    el('stage').innerHTML = '<div class="section">完整笔记 · Nota lengkap</div>' +
      answerContentForSummary();
    return;
  }
  const p = prompts[index];
  el('stage').innerHTML = '<div class="section">题目 · Soalan</div><div class="ms">' + p[0] +
    '</div><div class="en">' + p[1] + '</div>' + (index === 0 || index === 4 ? structureQuestion() : '') +
    '<button class="primary" id="revealAnswer" type="button" aria-expanded="false">显示答案 · Jawapan</button>' +
    '<div id="answerPanel" class="hidden"></div>';
  el('revealAnswer').onclick = () => {
    answerVisible = !answerVisible;
    const panel = el('answerPanel');
    if (answerVisible) panel.innerHTML = '<hr><div class="section">答案 · Jawapan</div>' + answerContent();
    panel.classList.toggle('hidden', !answerVisible);
    el('revealAnswer').textContent = answerVisible ? '隐藏答案' : '显示答案 · Jawapan';
    el('revealAnswer').setAttribute('aria-expanded', String(answerVisible));
  };
};
function answerContentForSummary() {
  return '<h2>Struktur sistem respirasi manusia</h2><div class="en">Human respiratory system structure</div>' +
    structureQuestion() + '<div class="structure-grid">' +
    [['Rongga hidung','Nasal cavity'],['Trakea','Trachea'],['Bronkus','Bronchus'],['Bronkiol','Bronchiole'],['Alveolus','Alveolus'],['Diafragma','Diaphragm']].map(([ms,en],i)=>'<div class="structure-item"><strong>'+(i+1)+'. '+ms+'</strong><span>'+en+'</span></div>').join('') +
    '</div>' +
    steps.slice(1).filter((_, i) => i !== 3).map(block).join('');
}
render();
