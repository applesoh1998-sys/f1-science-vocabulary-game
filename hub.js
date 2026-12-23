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
    root.innerHTML = intro('INTERACTIVE CLASSROOM', '互动教学中心', '选择年级，进入科目与课堂互动活动。') +
      `<section class="hub-section"><div class="section-title"><div><p class="eyebrow">CHOOSE A FORM</p><h2>选择年级</h2></div></div>
      <div class="form-grid">${forms.map(f => `<a class="form-tile form-${f.form}" href="${formLink(f.form)}">
        <span class="tile-number">0${f.form}</span><strong>Form ${f.form}</strong><span class="tile-sub">中学第 ${f.form} 年</span>
        <span class="tile-bottom">${f.subjects.length ? f.subjects.length + ' 个科目' : '等待添加内容'} <b>↗</b></span></a>`).join('')}</div></section>`;
  }
  function subjects(form) {
    root.innerHTML = crumbs(form) + intro('FORM ' + form.form, 'Form ' + form.form, '选择科目，查看可用的互动教学内容。') +
      `<section class="hub-section"><div class="section-title"><div><p class="eyebrow">SUBJECTS</p><h2>选择科目</h2></div></div>
      ${form.subjects.length ? `<div class="subject-grid">${form.subjects.map(s => `<a class="subject-tile" href="${subjectLink(form.form, s.id)}">
        <span class="subject-icon" aria-hidden="true">${escape(s.icon)}</span><span class="eyebrow">${escape(s.english)}</span>
        <strong>${escape(s.title)}</strong><span>${escape(s.description)}</span><b class="tile-bottom">${s.activities.length} 个互动内容 ↗</b></a>`).join('')}</div>`
      : '<div class="empty-state"><strong>这个年级还没有添加内容</strong><p>添加科目后，内容会显示在这里。</p></div>'}</section>`;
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
    root.innerHTML = intro('CONTENT MANAGER', '添加互动内容', '填写网站链接，加入指定年级和科目。草稿只保存在此浏览器。') +
      `<section class="hub-section"><form id="add-content" class="manage-form">
        <label>年级<select name="form">${forms.map(f => `<option value="${f.form}">Form ${f.form}</option>`).join('')}</select></label>
        <label>科目名称（华文）<input name="subject" required placeholder="例如 科学"></label>
        <label>科目英文名称<input name="english" required placeholder="Science"></label>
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
      const english = values.english.trim();
      const id = english.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const status = root.querySelector('#manage-status');
      if (!id || !values.subject.trim() || !values.title.trim() || !values.subtitle.trim()) {
        status.textContent = '请填写完整资料，科目英文名称需包含英文字母。'; return;
      }
      const entry = { form: Number(values.form), id, subject: values.subject.trim(), english, title: values.title.trim(), subtitle: values.subtitle.trim(), href: url.href };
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
    const subject = form && parts[2] ? form.subjects.find(s => s.id === decodeURIComponent(parts[2])) : null;
    if (subject) activities(form, subject);
    else if (form) subjects(form);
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
