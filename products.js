const filterButtons = document.querySelectorAll('.product-filter button');
const productCards = document.querySelectorAll('.product-card');


const searchInput = document.getElementById('product-name-search');
let selectedCategory = 'all';

function applyProductFilters() {
  const keyword = searchInput.value.trim();
const noResults = document.getElementById('no-results');
let visibleCount = 0;
  productCards.forEach(card => {
    const productName = card.querySelector('h2').textContent;
    const categoryMatch = selectedCategory === 'all' ||
                          card.dataset.category === selectedCategory;
    const nameMatch = keyword === '' || productName.includes(keyword);

    card.hidden = !(categoryMatch && nameMatch);
    if (!card.hidden) {
  visibleCount++;
}
  });
  noResults.hidden = visibleCount > 0;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectedCategory = button.dataset.filter;
    applyProductFilters();
  });
});

searchInput.addEventListener('input', applyProductFilters);

 

const favoriteButtons = document.querySelectorAll('.favorite-button');
const favoriteKeys = ['shirt', 'denim', 'jacket'];

favoriteButtons.forEach((button, index) => {
    const savedFavorite = localStorage.getItem('favorite-' + favoriteKeys[index]);
  if (savedFavorite === 'true') {
    button.setAttribute('aria-pressed', 'true');
    button.textContent = '♥ お気に入り済み';
  }
  button.addEventListener('click', () => {
    const isFavorite = button.getAttribute('aria-pressed') === 'true';

    button.setAttribute('aria-pressed', String(!isFavorite));
    localStorage.setItem('favorite-' + favoriteKeys[index], String(!isFavorite));
    button.textContent = isFavorite ? '♡ お気に入り' : '♥ お気に入り済み';
  });
});