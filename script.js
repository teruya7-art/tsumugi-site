// 今回のJavaScriptは「スマホメニューを開く・閉じる」だけです。
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'メニューを開く');
  navigation.classList.remove('is-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
  navigation.classList.toggle('is-open', !isOpen);
});

// メニュー内のリンクを選んだときは閉じます。
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Escキーでも閉じられます。
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

// PCの幅に戻したときはメニュー状態をリセットします。
window.matchMedia('(min-width: 701px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});
