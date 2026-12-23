(() => {
  const params = new URLSearchParams(location.search);
  const valid = n => Number.isInteger(n) && n >= 1 && n <= 5;
  let form = Number(params.get('form') || 1);
  let bab = Number(params.get('bab') || 1);
  if (!valid(form)) form = 1;
  if (!valid(bab)) bab = 1;
  const formSelect = document.querySelector('#form');
  const babSelect = document.querySelector('#bab');
  formSelect.innerHTML = [1,2,3,4,5].map(n => '<option value="' + n + '">Form ' + n + '</option>').join('');
  babSelect.innerHTML = [1,2,3,4,5].map(n => '<option value="' + n + '">Bab ' + n + '</option>').join('');
  function render() {
    formSelect.value = form;
    babSelect.value = bab;
    document.querySelector('#tools').innerHTML = window.teacherTools(form, bab);
    const url = new URL(location.href);
    url.searchParams.set('form', form); url.searchParams.set('bab', bab);
    history.replaceState(null, '', url);
  }
  formSelect.addEventListener('change', () => { form = Number(formSelect.value); render(); });
  babSelect.addEventListener('change', () => { bab = Number(babSelect.value); render(); });
  document.querySelector('#fullscreen').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* Fullscreen may be unavailable. */ }
  });
  render();
})();
