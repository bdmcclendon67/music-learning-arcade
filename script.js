const buttons = document.querySelectorAll('[data-lang]');
function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en][data-es]').forEach(element => {
    element.textContent = element.dataset[language];
    if (element.classList.contains('play')) element.setAttribute('aria-label', element.textContent + ' ' + element.closest('article').querySelector('h2').textContent);
  });
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
}
buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
