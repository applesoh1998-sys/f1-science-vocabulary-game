// Keep lesson navigation next to the top line when a vocabulary screen changes.
(() => {
  const app = document.querySelector('#app');
  if (!app) return;
  function placeControls() {
    const top = app.querySelector('.game-topline');
    if (!top) return;
    const groups = [...app.querySelectorAll('.card-controls, .study-shortcuts, .summary-actions, .oral-controls, .result-actions, .spelling-controls, .reveal-button')]
      .filter(group => !group.closest('.lesson-actions'));
    if (!groups.length) return;
    let toolbar = app.querySelector('.lesson-actions');
    if (!toolbar) {
      toolbar = document.createElement('div');
      toolbar.className = 'lesson-actions';
      top.insertAdjacentElement('afterend', toolbar);
    }
    for (const group of groups) {
      const form = group.closest('form');
      if (form) {
        if (!form.id) form.id = 'lesson-spelling-form';
        group.querySelectorAll('button[type="submit"]').forEach(button => button.setAttribute('form', form.id));
      }
      toolbar.appendChild(group);
    }
  }
  new MutationObserver(placeControls).observe(app, { childList: true, subtree: true });
  placeControls();
})();
