const RecipeApp = (() => {
    'use strict';

    // ============================================
    // PRIVATE: DATA
    // ============================================
    const recipes = [
        {
            id: 1,
            title: 'Classic Pancakes',
            difficulty: 'easy',
            time: 25,
            servings: 4,
            description: 'Fluffy pancakes perfect for breakfast',
            ingredients: ['flour', 'eggs', 'milk', 'butter', 'baking powder'],
            steps: [
                'Mix dry ingredients',
                'Combine wet ingredients',
                'Mix together gently',
                'Cook on griddle until golden',
                'Serve hot'
            ]
        },
        {
            id: 2,
            title: 'Spaghetti Carbonara',
            difficulty: 'medium',
            time: 20,
            servings: 2,
            description: 'Creamy Italian pasta with bacon and eggs',
            ingredients: ['spaghetti', 'bacon', 'eggs', 'parmesan', 'salt', 'pepper'],
            steps: [
                'Cook spaghetti',
                'Fry bacon until crispy',
                'Beat eggs with cheese',
                [
                    'Mix hot pasta with bacon',
                    'Add egg mixture off heat',
                    'Toss constantly'
                ],
                'Season and serve'
            ]
        },
        {
            id: 3,
            title: 'Beef Tacos',
            difficulty: 'easy',
            time: 15,
            servings: 4,
            description: 'Delicious seasoned beef tacos',
            ingredients: ['ground beef', 'taco shells', 'lettuce', 'tomato', 'cheese', 'salsa'],
            steps: [
                'Brown ground beef',
                'Add taco seasoning',
                'Warm taco shells',
                'Assemble tacos with toppings',
                'Serve immediately'
            ]
        },
        {
            id: 4,
            title: 'Chicken Stir Fry',
            difficulty: 'medium',
            time: 30,
            servings: 3,
            description: 'Quick and healthy Asian-inspired dish',
            ingredients: ['chicken breast', 'bell peppers', 'broccoli', 'soy sauce', 'garlic', 'ginger', 'rice'],
            steps: [
                'Cut chicken and vegetables',
                'Heat wok or large pan',
                'Cook chicken until golden',
                'Add vegetables',
                [
                    'Stir fry for 5 minutes',
                    'Add sauce',
                    'Cook until vegetables are tender'
                ],
                'Serve over rice'
            ]
        },
        {
            id: 5,
            title: 'Chocolate Chip Cookies',
            difficulty: 'easy',
            time: 35,
            servings: 24,
            description: 'Classic homemade chocolate chip cookies',
            ingredients: ['butter', 'sugar', 'eggs', 'flour', 'chocolate chips', 'vanilla', 'baking soda', 'salt'],
            steps: [
                'Preheat oven to 375°F',
                'Cream butter and sugar',
                'Beat in eggs and vanilla',
                'Mix in flour, baking soda, and salt',
                'Fold in chocolate chips',
                'Drop spoonfuls on baking sheet',
                'Bake for 10-12 minutes'
            ]
        },
        {
            id: 6,
            title: 'Caesar Salad',
            difficulty: 'easy',
            time: 10,
            servings: 2,
            description: 'Crisp romaine with creamy caesar dressing',
            ingredients: ['romaine lettuce', 'parmesan', 'croutons', 'caesar dressing', 'lemon'],
            steps: [
                'Wash and chop romaine',
                'Make or prepare dressing',
                'Toss lettuce with dressing',
                'Add croutons and cheese',
                'Serve immediately'
            ]
        },
        {
            id: 7,
            title: 'Beef Bourguignon',
            difficulty: 'hard',
            time: 180,
            servings: 6,
            description: 'Rich French stew with red wine and vegetables',
            ingredients: ['beef chuck', 'red wine', 'beef broth', 'carrots', 'onions', 'mushrooms', 'garlic', 'tomato paste'],
            steps: [
                'Brown beef pieces',
                'Sauté aromatic vegetables',
                'Add tomato paste and cook',
                'Deglaze with red wine',
                [
                    'Add beef broth',
                    'Add browned beef back',
                    'Bring to simmer'
                ],
                'Cover and cook 2-3 hours',
                'Add vegetables in last hour',
                'Season to taste'
            ]
        },
        {
            id: 8,
            title: 'Vegetable Soup',
            difficulty: 'easy',
            time: 40,
            servings: 4,
            description: 'Healthy homemade vegetable soup',
            ingredients: ['carrots', 'celery', 'onion', 'potatoes', 'tomatoes', 'vegetable broth', 'herbs'],
            steps: [
                'Chop all vegetables',
                'Heat olive oil in pot',
                'Sauté onions, celery, carrots',
                'Add potatoes and tomatoes',
                'Pour in vegetable broth',
                [
                    'Bring to boil',
                    'Reduce heat',
                    'Simmer 30 minutes'
                ],
                'Season with herbs and salt',
                'Serve hot'
            ]
        }
    ];

    // ============================================
    // PRIVATE: STATE
    // ============================================
    let currentFilter = 'all';
    let currentSort = 'none';
    let searchQuery = '';
    let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
    let debounceTimer;

    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');
    const searchInput = document.querySelector('#search-input');
    const clearSearchBtn = document.querySelector('#clear-search');
    const recipeCountDisplay = document.querySelector('#recipe-count');

    // ============================================
    // PRIVATE: PURE FILTER FUNCTIONS
    // ============================================

    const filterByDifficulty = (recipeList, difficulty) => {
        return recipeList.filter(recipe => recipe.difficulty === difficulty);
    };

    const filterByTime = (recipeList, maxTime) => {
        return recipeList.filter(recipe => recipe.time <= maxTime);
    };

    const filterBySearch = (recipeList, query) => {
        if (!query || query.trim() === '') {
            return recipeList;
        }

        const lowerQuery = query.toLowerCase().trim();

        return recipeList.filter(recipe => {
            // Search in title
            const titleMatch = recipe.title.toLowerCase().includes(lowerQuery);

            // Search in ingredients using .some()
            const ingredientMatch = recipe.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(lowerQuery)
            );

            // Search in description
            const descriptionMatch = recipe.description.toLowerCase().includes(lowerQuery);

            return titleMatch || ingredientMatch || descriptionMatch;
        });
    };

    const filterFavorites = (recipeList) => {
        return recipeList.filter(recipe => favorites.includes(recipe.id));
    };

    const applyFilter = (recipeList, filterType) => {
        switch (filterType) {
            case 'easy':
                return filterByDifficulty(recipeList, 'easy');
            case 'medium':
                return filterByDifficulty(recipeList, 'medium');
            case 'hard':
                return filterByDifficulty(recipeList, 'hard');
            case 'quick':
                return filterByTime(recipeList, 30);
            case 'favorites':
                return filterFavorites(recipeList);
            case 'all':
            default:
                return recipeList;
        }
    };

    // ============================================
    // PRIVATE: PURE SORT FUNCTIONS
    // ============================================

    const sortByTitle = (recipeList, order) => {
        const sorted = [...recipeList].sort((a, b) => {
            const comparison = a.title.localeCompare(b.title);
            return order === 'asc' ? comparison : -comparison;
        });
        return sorted;
    };

    const sortByTime = (recipeList, order) => {
        const sorted = [...recipeList].sort((a, b) => {
            const comparison = a.time - b.time;
            return order === 'asc' ? comparison : -comparison;
        });
        return sorted;
    };

    const applySort = (recipeList, sortType) => {
        switch (sortType) {
            case 'title-asc':
                return sortByTitle(recipeList, 'asc');
            case 'title-desc':
                return sortByTitle(recipeList, 'desc');
            case 'time-asc':
                return sortByTime(recipeList, 'asc');
            case 'time-desc':
                return sortByTime(recipeList, 'desc');
            case 'none':
            default:
                return recipeList;
        }
    };

    // ============================================
    // PRIVATE: RENDER FUNCTIONS
    // ============================================

    const renderSteps = (steps) => {
        return steps
            .map((step, index) => {
                if (Array.isArray(step)) {
                    // Nested steps
                    const nestedHTML = step
                        .map((nestedStep, nestedIndex) => {
                            return `<li>${nestedStep}</li>`;
                        })
                        .join('');
                    return `<li>${steps[index - 1] || 'Sub-steps'}<ol class="nested-steps">${nestedHTML}</ol></li>`;
                }
                if (typeof step === 'string') {
                    return `<li>${step}</li>`;
                }
                return '';
            })
            .filter(step => step !== '')
            .join('');
    };

    const createRecipeCard = (recipe) => {
        // Check if favorited
        const isFavorited = favorites.includes(recipe.id);
        const heartIcon = isFavorited ? '❤️' : '🤍';

        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <!-- Favorite Button -->
                <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" 
                        data-recipe-id="${recipe.id}">
                    ${heartIcon}
                </button>

                <h3>${recipe.title}</h3>

                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span>👥 ${recipe.servings} servings</span>
                    <span>
                        ${
                            recipe.difficulty === 'easy'
                                ? '🟢 Easy'
                                : recipe.difficulty === 'medium'
                                    ? '🟡 Medium'
                                    : '🔴 Hard'
                        }
                    </span>
                </div>

                <p>${recipe.description}</p>

                <div class="ingredients">
                    <button class="toggle-btn" data-toggle="ingredients-${recipe.id}">
                        📋 Ingredients
                    </button>
                    <ul id="ingredients-${recipe.id}" style="display: none;">
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>

                <div class="steps">
                    <button class="toggle-btn" data-toggle="steps-${recipe.id}">
                        👟 Steps
                    </button>
                    <ol id="steps-${recipe.id}" style="display: none;">
                        ${renderSteps(recipe.steps)}
                    </ol>
                </div>
            </div>
        `;
    };

    const renderRecipes = (recipeList) => {
        if (recipeList.length === 0) {
            recipeContainer.innerHTML = `<div class="no-results">No recipes found. Try different filters or search terms.</div>`;
            return;
        }

        recipeContainer.innerHTML = recipeList.map(createRecipeCard).join('');
    };

    // ============================================
    // PRIVATE: UI HELPER FUNCTIONS
    // ============================================

    const updateActiveButtons = () => {
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === currentFilter) {
                btn.classList.add('active');
            }
        });

        sortButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.sort === currentSort) {
                btn.classList.add('active');
            }
        });
    };

    const updateRecipeCounter = (showing, total) => {
        if (recipeCountDisplay) {
            recipeCountDisplay.textContent = `Showing ${showing} of ${total} recipes`;
        }
    };

    const updateDisplay = () => {
        let recipesToDisplay = recipes;

        // Apply search FIRST (narrows results)
        recipesToDisplay = filterBySearch(recipesToDisplay, searchQuery);

        // Then apply filters
        recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);

        // Then apply sorts
        recipesToDisplay = applySort(recipesToDisplay, currentSort);

        // Update counter
        updateRecipeCounter(recipesToDisplay.length, recipes.length);

        // Render
        renderRecipes(recipesToDisplay);
        updateActiveButtons();
    };

    // ============================================
    // PRIVATE: FAVORITES MANAGEMENT
    // ============================================

    const saveFavorites = () => {
        localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    };

    const toggleFavorite = (recipeId) => {
        const id = parseInt(recipeId);

        if (favorites.includes(id)) {
            // Remove from favorites
            favorites = favorites.filter(favId => favId !== id);
        } else {
            // Add to favorites
            favorites.push(id);
        }

        saveFavorites();
        updateDisplay();
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================

    const handleFilterClick = (event) => {
        if (!event.target.classList.contains('filter-btn')) {
            return;
        }

        currentFilter = event.target.dataset.filter;
        updateDisplay();
    };

    const handleSortClick = (event) => {
        if (!event.target.classList.contains('sort-btn')) {
            return;
        }

        currentSort = event.target.dataset.sort;
        updateDisplay();
    };

    const handleToggleClick = (event) => {
        const toggleBtn = event.target;

        if (!toggleBtn.classList.contains('toggle-btn')) {
            return;
        }

        const targetId = toggleBtn.dataset.toggle;
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const isHidden = targetElement.style.display === 'none';
            targetElement.style.display = isHidden ? 'block' : 'none';
            toggleBtn.classList.toggle('hidden');
        }
    };

    const handleSearchInput = (event) => {
        const query = event.target.value;

        // Show/hide clear button
        if (clearSearchBtn) {
            clearSearchBtn.style.display = query ? 'block' : 'none';
        }

        // Debouncing: clear existing timer and set new one
        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {
            searchQuery = query;
            updateDisplay();
        }, 300);
    };

    const handleClearSearch = () => {
        searchQuery = '';
        if (searchInput) {
            searchInput.value = '';
        }
        if (clearSearchBtn) {
            clearSearchBtn.style.display = 'none';
        }
        clearTimeout(debounceTimer);
        updateDisplay();
    };

    const handleFavoriteClick = (event) => {
        if (!event.target.classList.contains('favorite-btn')) {
            return;
        }

        const recipeId = event.target.dataset.recipeId;
        toggleFavorite(recipeId);
    };

    // ============================================
    // PRIVATE: INITIALIZATION
    // ============================================

    const setupEventListeners = () => {
        // Filter and sort buttons (event delegation via button groups)
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilterClick);
        });

        sortButtons.forEach(btn => {
            btn.addEventListener('click', handleSortClick);
        });

        // Toggle ingredients/steps
        recipeContainer.addEventListener('click', handleToggleClick);

        // Search input
        if (searchInput) {
            searchInput.addEventListener('input', handleSearchInput);
        }

        // Clear search button
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', handleClearSearch);
        }

        // Favorite button click (event delegation on recipeContainer)
        recipeContainer.addEventListener('click', handleFavoriteClick);

        console.log('Event listeners attached!');
    };

    const init = () => {
        console.log('🍳 RecipeJS initializing...');
        setupEventListeners();
        updateDisplay();
        console.log('✅ RecipeJS ready!');
        console.log(`📊 ${recipes.length} recipes loaded`);
        console.log(`❤️  ${favorites.length} favorites saved`);
    };

    // ============================================
    // PUBLIC API
    // ============================================
    return {
        init,
        updateDisplay
    };
})();

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', RecipeApp.init);
} else {
    RecipeApp.init();
}
