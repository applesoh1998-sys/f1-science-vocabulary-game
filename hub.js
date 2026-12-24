(() => {
  const root = document.querySelector('#hub');
  const baseForms = window.TEACHING_HUB || [];
  const storageKey = 'classroom-hub-drafts-v1';
  let drafts = [];
  try { drafts = JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { /* Storage may be unavailable. */ }
  if (!Array.isArray(drafts)) drafts = [];
  const forms = JSON.parse(JSON.stringify(baseForms));
  function addActivity(list, entry) {
    const form = list.find(f => f.form === entry.form);
    if (!form) return;
    let subject = form.subjects.find(s => s.id === entry.id);
    if (!subject) {
      subject = { id: entry.id, title: entry.subject, english: entry.english, icon: '✦', description: entry.subject + '互动教学', activities: [] };
      form.subjects.push(subject);
    }
    if (!subject.activities.some(a => a.href === entry.href)) subject.activities.push({ title: entry.title, subtitle: entry.subtitle, href: entry.href });
  }
  drafts.forEach(entry => addActivity(forms, entry));
  const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const formLink = (n) => '#/form/' + n;
  const subjectLink = (n, id) => formLink(n) + '/' + encodeURIComponent(id);
  const intro = (eyebrow, title, copy) => `<section class="hub-intro"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="intro-copy">${copy}</p></section>`;
  const crumbs = (form, subject) => `<nav class="crumbs" aria-label="当前位置"><a href="#/">首页</a><span>›</span>${subject ? `<a href="${formLink(form.form)}">Form ${form.form}</a><span>›</span><strong>${escape(subject.title)}</strong>` : `<strong>Form ${form.form}</strong>`}</nav>`;
  function home() {
    root.innerHTML = intro('SCIENCE CLASSROOM', '科学互动教学中心', '选择年级，再选择课堂活动。') +
      `<section class="hub-section"><div class="section-title"><div><p class="eyebrow">CHOOSE A FORM</p><h2>选择年级</h2></div></div>
      <div class="form-grid">${forms.map(f => `<a class="form-tile form-${f.form}" href="${formLink(f.form)}">
        <span class="tile-number">0${f.form}</span><strong>Form ${f.form}</strong><span class="tile-sub">中学第 ${f.form} 年</span>
        <span class="tile-bottom">科学活动 <b>↗</b></span></a>`).join('')}</div></section>`;
  }
  function subjects(form, initialBab = 1) {
    let bab = [1,2,3,4,5].includes(initialBab) ? initialBab : 1;
    root.innerHTML = crumbs(form) + intro('FORM ' + form.form + ' · SCIENCE', 'Form ' + form.form + ' 科学', '选择章节后，点击图标进入课堂活动。') +
      `<section class="hub-section"><label class="chapter-choice">章节
        <select id="chapter-choice">${[1,2,3,4,5].map(n => '<option value="' + n + '"' + (n === bab ? ' selected' : '') + '>Bab ' + n + '</option>').join('')}</select>
      </label><div id="activity-icons"></div><div id="chapter-extra"></div></section>`;
    const update = () => {
      root.querySelector('#activity-icons').innerHTML = window.teacherTools(form.form, bab);
      const extra = form.subjects.find(s => s.id === 'science')?.activities.filter(a =>
        /Food War|额外练习/.test(a.title) && (bab === 2));
      root.querySelector('#chapter-extra').innerHTML = (extra || []).map(a =>
        `<a class="activity-tile" href="${escape(a.href)}"><strong>${escape(a.title)}</strong> · ${escape(a.subtitle)} ↗</a>`).join('');
    };
    root.querySelector('#chapter-choice').addEventListener('change', event => {
      bab = Number(event.target.value);
      location.hash = '/form/' + form.form + '/bab/' + bab;
    });
    update();
  }
  function activities(form, subject) {
    root.innerHTML = crumbs(form, subject) + intro('FORM ' + form.form + ' · ' + escape(subject.english).toUpperCase(), escape(subject.title), escape(subject.description)) +
      (subject.id === 'science' ? `<section class="warmup-card">
        <div><p class="eyebrow">TEACHER TOOLS</p><h2>教师课堂快捷入口</h2>
        <p>课前复习、生字和游戏，选择章节即可进入。</p>
        <a class="teacher-entry" href="teacher.html?form=${form.form}&amp;bab=1">🎯 打开教师图标页面 ↗</a></div>
        <div class="warmup-links">${[1,2,3,4,5].map(bab => `<a href="warmup.html?form=${form.form}&amp;bab=${bab}">Bab ${bab} ↗</a>`).join('')}</div>
      </section>` : '') +
      `<section class="hub-section"><div class="section-title"><div><p class="eyebrow">INTERACTIVE ACTIVITIES</p><h2>选择互动内容</h2></div></div>
      <div class="activity-list">${subject.activities.map((a, i) => `<a class="activity-tile" href="${escape(a.href)}">
        <span class="activity-number">${String(i + 1).padStart(2, '0')}</span><span><strong>${escape(a.title)}</strong><small>${escape(a.subtitle)}</small></span><b>进入 ↗</b></a>`).join('')}</div></section>`;
  }
  function manage() {
    root.innerHTML = intro('CONTENT MANAGER', '添加科学互动内容', '填写网站链接，加入指定年级。草稿只保存在此浏览器。') +
      `<section class="hub-section"><form id="add-content" class="manage-form">
        <label>年级<select name="form">${forms.map(f => `<option value="${f.form}">Form ${f.form}</option>`).join('')}</select></label>
        <label>活动名称<input name="title" required placeholder="例如 Bab 2 生字游戏"></label>
        <label>活动说明<input name="subtitle" required placeholder="例如 呼吸系统"></label>
        <label>网页链接<input name="href" type="url" required placeholder="https://"></label>
        <button class="manage-button" type="submit">加入本机草稿</button><p id="manage-status" role="status"></p>
      </form><div class="manage-help"><strong>发布给其他人</strong><p>下载完整的 hub-data.js，替换网站仓库中的同名文件并发布。发布后所有人都能看到。</p>
      <button id="export-data" class="manage-button" type="button">下载网站目录</button>
      <button id="clear-drafts" class="manage-button secondary" type="button">清除本机草稿</button>
      <p>本机草稿 ${drafts.length} 项。</p></div></section>`;
    root.querySelector('#add-content').addEventListener('submit', event => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.currentTarget));
      let url;
      try { url = new URL(values.href); } catch { return; }
      if (!['https:', 'http:'].includes(url.protocol)) return;
      const english = 'Science';
      const id = english.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const status = root.querySelector('#manage-status');
      if (!values.title.trim() || !values.subtitle.trim()) {
        status.textContent = '请填写完整资料。'; return;
      }
      const entry = { form: Number(values.form), id, subject: '科学', english, title: values.title.trim(), subtitle: values.subtitle.trim(), href: url.href };
      drafts.push(entry);
      try { localStorage.setItem(storageKey, JSON.stringify(drafts)); } catch { status.textContent = '浏览器无法保存草稿。'; drafts.pop(); return; }
      location.reload();
    });
    root.querySelector('#export-data').addEventListener('click', () => {
      const blob = new Blob(['window.TEACHING_HUB = ' + JSON.stringify(forms, null, 2) + ';\n'], { type: 'text/javascript' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'hub-data.js'; link.click();
      URL.revokeObjectURL(url);
    });
    root.querySelector('#clear-drafts').addEventListener('click', () => {
      if (!confirm('清除这个浏览器的所有未发布草稿？')) return;
      try { localStorage.removeItem(storageKey); } catch { return; }
      location.reload();
    });
  }
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts[0] === 'manage') { manage(); root.focus({ preventScroll: true }); window.scrollTo(0, 0); return; }
    const form = parts[0] === 'form' ? forms.find(f => f.form === Number(parts[1])) : null;
    const subject = form && parts[2] && parts[2] !== 'bab' ? form.subjects.find(s => s.id === decodeURIComponent(parts[2])) : null;
    if (subject && subject.id !== 'science') activities(form, subject);
    else if (form) subjects(form, parts[2] === 'bab' ? Number(parts[3]) : 1);
    else home();
    root.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  document.querySelector('#fullscreen').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* Fullscreen may be unavailable in this browser. */ }
  });
  window.addEventListener('hashchange', route);
  route();
})();
