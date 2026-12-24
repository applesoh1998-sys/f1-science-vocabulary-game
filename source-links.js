(() => {
  const slot = document.querySelector('[data-source-links]');
  if (!slot) return;
  const params = new URLSearchParams(location.search);
  const form = Number(slot.dataset.form || params.get('form') || 1);
  const bab = Number(slot.dataset.bab || params.get('bab') || 1);
  const items = (window.SCIENCE_RESOURCES || []).filter(item => item.form === form && item.bab === bab);
  const heading = document.createElement('strong');
  heading.textContent = '本章课件与视频';
  slot.appendChild(heading);
  for (const item of items) {
    const link = document.createElement('a');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = (item.type === 'video' ? '▶ ' : '📑 ') + item.title;
    slot.appendChild(link);
  }
  if (!items.length) {
    const message = document.createElement('span');
    message.textContent = '共享课件清单暂无本章文件。';
    slot.appendChild(message);
  }
  const status = document.createElement('small');
  status.textContent = 'Google Drive 文件清单每 6 小时尝试更新。OneDrive 视频请从资料夹打开。';
  slot.appendChild(status);
})();
