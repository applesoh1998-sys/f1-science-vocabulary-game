// Shared teacher shortcuts. All destinations stay within the classroom site.
window.teacherTools = (form, bab) => {
  const icons = {
    review: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="7" width="28" height="35" rx="4"/><path d="M18 7V4h12v3M16 19l3 3 5-6M27 20h6M16 30l3 3 5-6M27 31h6"/></svg>',
    words: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 13c-5-5-12-6-19-4v27c8-2 14 0 19 5 5-5 11-7 19-5V9c-7-2-14-1-19 4zM24 13v28"/></svg>',
    game: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 14h18c6 0 9 5 11 15 2 9-3 13-9 7l-5-5H18l-5 5c-6 6-11 2-9-7 2-10 5-15 11-15zM14 19v10M9 24h10"/><circle cx="34" cy="21" r="2"/><circle cx="39" cy="26" r="2"/></svg>',
    concept: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a15 15 0 0 0-9 27v5h18v-5A15 15 0 0 0 24 6zM18 43h12M20 38v-5M28 38v-5M13 13l-4-3M35 13l4-3M9 24H4M44 24h-5M19 20l5 5 7-9"/></svg>'
  };
  const vocab = form === 1 ? 'science-f1.html?bab=' + bab + '&part=1' :
    'science-other.html?form=' + form + '&bab=' + bab + '&part=1';
  const game = form === 5 && bab === 2 ? 'food-war-f5.html' :
    vocab + (vocab.includes('?') ? '&' : '?') + 'mode=game';
  const items = [
    ...(form === 3 && bab === 2 ? [['concept', '学前概念', '双语互动 · Bab 2.1–2.3', 'concept-f3-bab2/index.html']] : []),
    ['review', '课前复习', '5 题选择 · 全班作答', 'warmup.html?form=' + form + '&bab=' + bab],
    ['words', '生字', '三语词卡 · 拼写 · 总结', vocab],
    ['game', '游戏', form === 5 && bab === 2 ? 'Food War · Team PK' : '口头挑战 · Spelling · Ejaan', game]
  ];
  return '<nav class="teacher-tools" aria-label="教师快捷入口">' + items.map(([icon, title, desc, href]) =>
    '<a class="teacher-tool tool-' + icon + '" href="' + href.replaceAll('&', '&amp;') + '"><span class="tool-icon">' +
    icons[icon] + '</span><span><strong>' + title + '</strong><small>' + desc + '</small></span></a>').join('') + '</nav>';
};
