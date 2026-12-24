(() => {
  const params = new URLSearchParams(location.search);
  const form = Number(params.get('form') || 1);
  const bab = Number(params.get('bab') || 1);
  document.querySelector('#concept-status').textContent =
    'Form ' + form + ' · Bab ' + bab + ' 的学前概念尚未加入。目前可使用以下课程。';
  const slot = document.querySelector('[data-teacher-nav]');
  slot.dataset.form = form;
  slot.dataset.bab = bab;
})();
