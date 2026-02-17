// ============================================
// RECIPE DATA
// ============================================
const recipes = [
  { id:1, title: 'Tomato Pasta', difficulty: 'easy', time: 20, desc: 'Simple tomato and basil pasta.' },
  { id:2, title: 'Beef Stew', difficulty: 'hard', time: 120, desc: 'Slow-cooked hearty beef stew.' },
  { id:3, title: 'Pancakes', difficulty: 'easy', time: 15, desc: 'Fluffy breakfast pancakes.' },
  { id:4, title: 'Chicken Curry', difficulty: 'medium', time: 45, desc: 'Spiced chicken curry.' },
  { id:5, title: 'Quinoa Salad', difficulty: 'easy', time: 25, desc: 'Healthy quinoa salad with veggies.' },
  { id:6, title: 'Souffle', difficulty: 'hard', time: 60, desc: 'Delicate cheese souffle.' },
  { id:7, title: 'Stir-Fry Veggies', difficulty: 'medium', time: 18, desc: 'Quick vegetable stir-fry.' },
  { id:8, title: 'Oven Salmon', difficulty: 'medium', time: 30, desc: 'Roasty salmon with lemon.' }
];

// ============================================
// STATE MANAGEMENT
// ============================================
let currentFilter = 'all';
let currentSort = 'none';

// ============================================
// DOM REFERENCES
// ============================================
const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

// ============================================
// PURE FILTER FUNCTIONS
// ============================================
const filterByDifficulty = (recipesArr, difficulty) => {
  return recipesArr.filter(r => r.difficulty === difficulty);
};

const filterByTime = (recipesArr, maxTime) => {
  return recipesArr.filter(r => r.time <= maxTime);
};

const applyFilter = (recipesArr, filterType) => {
  switch(filterType){
    case 'easy': return filterByDifficulty(recipesArr, 'easy');
    case 'medium': return filterByDifficulty(recipesArr, 'medium');
    case 'hard': return filterByDifficulty(recipesArr, 'hard');
    case 'quick': return filterByTime(recipesArr, 30);
    case 'all':
    default: return recipesArr;
  }
};

// ============================================
// PURE SORT FUNCTIONS
// ============================================
const sortByName = (recipesArr) => {
  return [...recipesArr].sort((a,b) => a.title.localeCompare(b.title));
};

const sortByTime = (recipesArr) => {
  return [...recipesArr].sort((a,b) => a.time - b.time);
};

const applySort = (recipesArr, sortType) => {
  switch(sortType){
    case 'name': return sortByName(recipesArr);
    case 'time': return sortByTime(recipesArr);
    case 'none':
    default: return recipesArr;
  }
};

// ============================================
// RENDER FUNCTIONS
// ============================================
const createRecipeCard = (recipe) => {
  const el = document.createElement('div');
  el.className = 'card';
  const title = document.createElement('h4'); title.textContent = recipe.title;
  const meta = document.createElement('div'); meta.className = 'meta';
  meta.textContent = `${recipe.difficulty} • ${recipe.time} min`;
  const desc = document.createElement('div'); desc.className = 'desc'; desc.textContent = recipe.desc;
  el.appendChild(title); el.appendChild(meta); el.appendChild(desc);
  return el;
};

const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML = '';
  if(!recipesToRender.length){
    recipeContainer.textContent = 'No recipes match your filter.';
    return;
  }
  const fragment = document.createDocumentFragment();
  recipesToRender.forEach(r => fragment.appendChild(createRecipeCard(r)));
  recipeContainer.appendChild(fragment);
};

// ============================================
// MAIN UPDATE FUNCTION
// ============================================
const updateDisplay = () => {
  let recipesToDisplay = recipes;
  recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
  recipesToDisplay = applySort(recipesToDisplay, currentSort);
  renderRecipes(recipesToDisplay);
  console.log(`Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`);
};

// ============================================
// UI HELPER FUNCTIONS
// ============================================
const updateActiveButtons = () => {
  filterButtons.forEach(btn => {
    const filterType = btn.dataset.filter;
    if(filterType === currentFilter) btn.classList.add('active'); else btn.classList.remove('active');
  });
  sortButtons.forEach(btn => {
    const sortType = btn.dataset.sort;
    if(sortType === currentSort) btn.classList.add('active'); else btn.classList.remove('active');
  });
};

// ============================================
// EVENT HANDLERS
// ============================================
const handleFilterClick = (event) => {
  const btn = event.currentTarget;
  const filterType = btn.dataset.filter;
  currentFilter = filterType;
  updateActiveButtons();
  updateDisplay();
};

const handleSortClick = (event) => {
  const btn = event.currentTarget;
  const sortType = btn.dataset.sort;
  currentSort = sortType;
  updateActiveButtons();
  updateDisplay();
};

// ============================================
// EVENT LISTENER SETUP
// ============================================
const setupEventListeners = () => {
  filterButtons.forEach(btn => btn.addEventListener('click', handleFilterClick));
  sortButtons.forEach(btn => btn.addEventListener('click', handleSortClick));
  console.log('Event listeners attached!');
};

// ============================================
// INITIALIZATION
// ============================================
setupEventListeners();
updateDisplay();
