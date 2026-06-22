
import { fetchProducts, fetchCategories, fetchProductDetailWithRecommendations } from './api.js';
import { renderProductsGrid, populateCategoriesDropdown, renderModalContent } from './render.js';


let masterProductsArray = [];
let favorites = JSON.parse(localStorage.getItem('lumi_favs')) || [];


const gridEl = document.getElementById('products-grid');
const searchEl = document.getElementById('search-input');
const filterEl = document.getElementById('category-filter');
const favCountEl = document.getElementById('fav-count');
const resetBtn = document.getElementById('reset-filters');

const loadingState = document.getElementById('loading-state');
const errorState = document.getElementById('error-state');
const emptyState = document.getElementById('empty-state');
const retryBtn = document.getElementById('retry-btn');

const modal = document.getElementById('detail-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.querySelector('.close-modal');


async function initApp() {
  showState(loadingState);
  try {
    const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
    masterProductsArray = products;
    
    populateCategoriesDropdown(filterEl, categories);
    updateUIFeedback();
    
    
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
  } catch (err) {
    showState(errorState);
  }
}

function showState(stateElement) {
  [loadingState, errorState, emptyState].forEach(el => el.classList.add('hidden'));
  stateElement.classList.remove('hidden');
}


function updateUIFeedback() {
  const searchString = searchEl.value.toLowerCase().trim();
  const activeCategory = filterEl.value;
  
  let processedList = masterProductsArray.filter(prod => {
    const matchesSearch = prod.title.toLowerCase().includes(searchString) || 
                          prod.description.toLowerCase().includes(searchString);
    const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  favCountEl.textContent = favorites.length;

  if (processedList.length === 0) {
    gridEl.innerHTML = '';
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    renderProductsGrid(gridEl, processedList, handleOpenModal, handleToggleFavorite, favorites);
  }
}


async function handleOpenModal(id) {
  try {
    modal.classList.remove('hidden');
    modalBody.innerHTML = '<div class="spinner"></div>';
    const payloadData = await fetchProductDetailWithRecommendations(id);
    renderModalContent(modalBody, payloadData);
  } catch (err) {
    modalBody.innerHTML = '<p>Error loading product profile specifics.</p>';
  }
}

function handleToggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(favId => favId !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem('lumi_favs', JSON.stringify(favorites));
  updateUIFeedback();
}

searchEl.addEventListener('input', updateUIFeedback);
filterEl.addEventListener('change', updateUIFeedback);

resetBtn.addEventListener('click', () => {
  searchEl.value = '';
  filterEl.value = 'all';
  updateUIFeedback();
});

retryBtn.addEventListener('click', initApp);
closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
document.querySelector('.modal-backdrop').addEventListener('click', () => modal.classList.add('hidden'));


initApp();


const accountTrigger = document.getElementById('account-menu-trigger');
const accountDropdown = document.getElementById('account-dropdown-menu');

// Toggle Dropdown when clicking the Account menu link
accountTrigger.addEventListener('click', (event) => {
  event.preventDefault(); // Stop page jumping behavior
  const isOpen = accountDropdown.classList.toggle('is-open');
  accountTrigger.setAttribute('aria-expanded', isOpen);
});


document.addEventListener('click', (event) => {
  const isClickInside = accountTrigger.contains(event.target) || accountDropdown.contains(event.target);
  
  if (!isClickInside && accountDropdown.classList.contains('is-open')) {
    accountDropdown.classList.remove('is-open');
    accountTrigger.setAttribute('aria-expanded', 'false');
  }
});

// Dropdown inner click routes triggers placeholders
document.getElementById('btn-login').addEventListener('click', () => {
  alert('Redirecting to secure login interface...');
  accountDropdown.classList.remove('is-open');
});

document.getElementById('btn-signup').addEventListener('click', () => {
  alert('Redirecting to user profile registration wizard...');
  accountDropdown.classList.remove('is-open');
});