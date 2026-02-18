// ============================================
// RECIPE APP - IIFE MODULE PATTERN
// ============================================
const RecipeApp = (() => {

    // ============================================
    // PRIVATE: RECIPE DATA
    // ============================================
    const recipes = [
        {
            id: 1,
            title: 'Tomato Pasta',
            difficulty: 'easy',
            time: 20,
            description: 'Simple tomato and basil pasta.',
            ingredients: [
                '400g spaghetti',
                '2 cans (400g) crushed tomatoes',
                '4 cloves garlic, minced',
                'Fresh basil leaves',
                '3 tbsp olive oil',
                'Salt and pepper to taste',
                'Parmesan cheese'
            ],
            steps: [
                'Bring a large pot of salted water to boil',
                {
                    text: 'Prepare the sauce',
                    substeps: [
                        'Heat olive oil in a large pan over medium heat',
                        'Add minced garlic and sauté for 1 minute',
                        'Pour in crushed tomatoes',
                        'Simmer for 15 minutes, stirring occasionally',
                        'Season with salt and pepper to taste'
                    ]
                },
                'Cook spaghetti according to package directions',
                'Drain pasta, reserving 1 cup pasta water',
                'Add pasta to the sauce, mix well',
                'Add fresh basil leaves and toss gently',
                'Top with Parmesan cheese and serve immediately'
            ]
        },
        {
            id: 2,
            title: 'Beef Stew',
            difficulty: 'hard',
            time: 120,
            description: 'Slow-cooked hearty beef stew.',
            ingredients: [
                '2 pounds beef chuck, cubed',
                '4 large potatoes, diced',
                '4 carrots, cut into chunks',
                '2 onions, chopped',
                '4 cloves garlic, minced',
                '3 cups beef broth',
                '2 tbsp tomato paste',
                '2 bay leaves',
                'Fresh thyme',
                'Salt and pepper',
                '2 tbsp flour',
                'Olive oil'
            ],
            steps: [
                {
                    text: 'Prepare the meat',
                    substeps: [
                        'Pat beef dry with paper towels',
                        'Season flour with salt and pepper',
                        'Coat beef pieces in seasoned flour',
                        'Heat olive oil in a large pot over medium-high heat',
                        'Brown beef in batches, about 4 minutes per side',
                        'Set aside'
                    ]
                },
                {
                    text: 'Build the stew',
                    substeps: [
                        'Add onions, carrots, and garlic to the pot',
                        'Sauté until onions are soft, about 5 minutes',
                        'Stir in tomato paste and cook for 2 minutes',
                        'Add beef broth and deglaze the pot',
                        'Return beef to the pot'
                    ]
                },
                'Add potatoes, bay leaves, and thyme',
                'Bring to a boil, then reduce heat and simmer',
                'Cover and simmer for 90 minutes, stirring occasionally',
                'Check that beef is tender and potatoes are cooked through',
                'Season with additional salt and pepper as needed',
                'Serve hot with crusty bread'
            ]
        },
        {
            id: 3,
            title: 'Pancakes',
            difficulty: 'easy',
            time: 15,
            description: 'Fluffy breakfast pancakes.',
            ingredients: [
                '2 cups all-purpose flour',
                '2 tbsp sugar',
                '2 tsp baking powder',
                '1 tsp salt',
                '2 eggs',
                '2 cups milk',
                '4 tbsp melted butter',
                'Butter for griddle',
                'Maple syrup for serving',
                'Fresh berries (optional)'
            ],
            steps: [
                'Heat a griddle or frying pan over medium heat',
                {
                    text: 'Combine dry ingredients',
                    substeps: [
                        'In a large bowl, whisk together flour, sugar, baking powder, and salt',
                        'Make a well in the center of the dry mixture'
                    ]
                },
                {
                    text: 'Mix wet ingredients',
                    substeps: [
                        'In a separate bowl, beat eggs',
                        'Add milk and melted butter to eggs',
                        'Whisk until well combined'
                    ]
                },
                'Pour wet ingredients into the well in dry ingredients',
                'Stir until just combined (lumps are okay)',
                'Lightly butter the hot griddle',
                'Pour 1/4 cup batter onto the griddle for each pancake',
                'Cook until edges look set and bubbles form on top (2-3 minutes)',
                'Flip and cook until golden brown on the other side (1-2 minutes)',
                'Transfer to a plate and keep warm',
                'Serve with maple syrup and fresh berries'
            ]
        },
        {
            id: 4,
            title: 'Chicken Curry',
            difficulty: 'medium',
            time: 45,
            description: 'Spiced chicken curry.',
            ingredients: [
                '2 pounds chicken breast, diced',
                '2 onions, diced',
                '4 cloves garlic, minced',
                '1 tbsp fresh ginger, minced',
                '3 tbsp curry powder',
                '1 can (14 oz) coconut milk',
                '1 can (14 oz) diced tomatoes',
                '2 tbsp olive oil',
                'Salt and pepper',
                'Fresh cilantro',
                'Lime juice',
                'Rice for serving'
            ],
            steps: [
                'Heat olive oil in a large pot over medium-high heat',
                'Add diced onions and cook until softened, about 5 minutes',
                'Stir in garlic and ginger, cook for 1 minute',
                'Add curry powder and cook for 1 minute until fragrant',
                'Add diced chicken and cook until starting to brown, about 5 minutes',
                'Pour in coconut milk and diced tomatoes',
                'Bring to a simmer and cook uncovered for 20-25 minutes',
                'Season with salt and pepper to taste',
                'Stir in fresh cilantro and lime juice',
                'Serve over cooked rice'
            ]
        },
        {
            id: 5,
            title: 'Quinoa Salad',
            difficulty: 'easy',
            time: 25,
            description: 'Healthy quinoa salad with veggies.',
            ingredients: [
                '2 cups cooked quinoa (cooled)',
                '1 cucumber, diced',
                '2 bell peppers (any color), diced',
                '1 red onion, finely diced',
                '1 cup cherry tomatoes, halved',
                '1 avocado, sliced',
                '1/2 cup feta cheese, crumbled',
                '1/4 cup fresh parsley, chopped',
                '3 tbsp olive oil',
                '2 tbsp lemon juice',
                '1 clove garlic, minced',
                'Salt and pepper'
            ],
            steps: [
                'Cook quinoa according to package directions and let cool completely',
                'While quinoa cools, prepare all vegetables and dice them',
                'In a large bowl, combine cooked quinoa with cucumber, peppers, onion, tomatoes',
                'In a small bowl, whisk together olive oil, lemon juice, and minced garlic',
                'Add salt and pepper to the dressing and mix well',
                'Pour dressing over the quinoa mixture',
                'Toss until all ingredients are well coated',
                'Top with sliced avocado and crumbled feta cheese',
                'Garnish with fresh parsley',
                'Serve immediately or chill until ready to serve'
            ]
        },
        {
            id: 6,
            title: 'Souffle',
            difficulty: 'hard',
            time: 60,
            description: 'Delicate cheese souffle.',
            ingredients: [
                '4 tbsp butter',
                '4 tbsp all-purpose flour',
                '2 cups whole milk, warmed',
                '1 tsp Dijon mustard',
                'Pinch of cayenne pepper',
                '2 cups sharp cheddar cheese, grated',
                '6 eggs, separated',
                'Salt and white pepper',
                'Butter and breadcrumbs for the dish',
                'Nutmeg'
            ],
            steps: [
                {
                    text: 'Prepare the soufflé dish',
                    substeps: [
                        'Preheat oven to 375°F (190°C)',
                        'Butter the bottom and sides of a 2-quart soufflé dish',
                        'Sprinkle breadcrumbs inside the dish, coating evenly',
                        'Set aside'
                    ]
                },
                {
                    text: 'Make the cheese sauce base',
                    substeps: [
                        'Melt 4 tbsp butter in a sauce pan over medium heat',
                        'Add flour and whisk constantly for 2 minutes to create a roux',
                        'Slowly add warmed milk while whisking to avoid lumps',
                        'Continue cooking and stirring until the sauce thickens, about 5 minutes',
                        'Remove from heat'
                    ]
                },
                {
                    text: 'Season and add cheese',
                    substeps: [
                        'Stir in Dijon mustard and cayenne pepper',
                        'Add grated cheddar cheese and stir until melted',
                        'Let cool slightly',
                        'Add egg yolks one at a time, stirring well after each addition',
                        'Season with salt, white pepper, and a pinch of nutmeg'
                    ]
                },
                {
                    text: 'Prepare egg whites',
                    substeps: [
                        'In a separate clean bowl, beat egg whites until stiff peaks form',
                        'Add a pinch of salt while beating'
                    ]
                },
                'Gently fold 1/3 of the egg whites into the cheese sauce',
                'Fold in the remaining egg whites in two additions',
                'Pour the mixture into the prepared soufflé dish',
                'Bake for 25-30 minutes until the soufflé is puffed and golden',
                'The center should still jiggle slightly when the dish is shaken gently',
                'Serve immediately while still puffed'
            ]
        },
        {
            id: 7,
            title: 'Stir-Fry Veggies',
            difficulty: 'medium',
            time: 18,
            description: 'Quick vegetable stir-fry.',
            ingredients: [
                '2 cups broccoli florets',
                '2 cups snap peas',
                '1 red bell pepper, sliced',
                '1 yellow bell pepper, sliced',
                '2 carrots, julienned',
                '4 cloves garlic, minced',
                '1 tbsp fresh ginger, minced',
                '3 tbsp soy sauce',
                '1 tbsp sesame oil',
                '1 tbsp rice vinegar',
                '2 tbsp peanut oil',
                'Sesame seeds for garnish',
                'Rice or noodles for serving'
            ],
            steps: [
                'Cook rice or noodles according to package directions and set aside',
                {
                    text: 'Prepare the stir-fry sauce',
                    substeps: [
                        'In a small bowl, combine soy sauce, sesame oil, and rice vinegar',
                        'Mix well and set aside'
                    ]
                },
                'Heat a wok or large skillet over high heat until very hot',
                'Add 1 tbsp peanut oil',
                'Add broccoli and carrots, stir-fry for 3-4 minutes until starting to soften',
                'Add snap peas and bell peppers, continue stir-frying for 2-3 minutes',
                'Push vegetables to the side of the wok',
                'Add remaining peanut oil, then add garlic and ginger',
                'Cook garlic and ginger for 30 seconds until fragrant',
                'Stir everything together and pour the sauce over the vegetables',
                'Toss everything together and cook for another 1-2 minutes',
                'Serve over rice or noodles',
                'Top with sesame seeds'
            ]
        },
        {
            id: 8,
            title: 'Oven Salmon',
            difficulty: 'medium',
            time: 30,
            description: 'Roasty salmon with lemon.',
            ingredients: [
                '4 salmon fillets (6 oz each)',
                'Olive oil',
                'Salt and pepper',
                '2 lemons',
                '4 cloves garlic, sliced',
                '1 onion, sliced',
                '8 asparagus spears',
                'Fresh dill',
                'Butter'
            ],
            steps: [
                'Preheat oven to 400°F (200°C)',
                'Line a baking sheet with parchment paper',
                {
                    text: 'Prepare the vegetables',
                    substeps: [
                        'Slice the onion into rings',
                        'Slice the lemons into thin rounds',
                        'Trim asparagus spears',
                        'Slice garlic cloves thinly'
                    ]
                },
                'Arrange sliced onion and lemon on the baking sheet',
                'Place salmon fillets on top of the onion and lemon',
                'Season salmon with salt, pepper, and sliced garlic',
                'Arrange asparagus spears around the salmon',
                'Drizzle everything with olive oil',
                'Place a small pat of butter on top of each salmon fillet',
                'Top salmon with fresh dill',
                'Bake for 12-15 minutes until salmon is cooked through and flakes easily',
                'The internal temperature should reach 145°F (63°C)',
                'Serve immediately with the roasted vegetables'
            ]
        }
    ];

    // ============================================
    // PRIVATE: STATE
    // ============================================
    let currentFilter = 'all';
    let currentSort = 'none';

    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');

    // ============================================
    // PRIVATE: RECURSIVE STEPS RENDERING
    // ============================================
    
    /**
     * Recursively render steps with support for nested substeps
     * @param {Array} steps - Array of steps (strings or objects with text and substeps)
     * @param {number} level - Current nesting level (0 = top level)
     * @returns {string} HTML string with rendered steps and substeps
     */
    const renderSteps = (steps, level = 0) => {
        const listClass = level === 0 ? 'steps-list' : 'substeps-list';
        let html = `<ol class="${listClass}">`;

        steps.forEach(step => {
            if (typeof step === 'string') {
                // Simple string step
                html += `<li>${step}</li>`;
            } else if (typeof step === 'object' && step.text) {
                // Complex step with substeps
                html += `<li>`;
                html += step.text;
                
                // Recursive call for nested substeps
                if (step.substeps && step.substeps.length > 0) {
                    html += renderSteps(step.substeps, level + 1);
                }
                
                html += `</li>`;
            }
        });

        html += `</ol>`;
        return html;
    };

    /**
     * Create complete steps HTML section
     * @param {Array} steps - Array of recipe steps
     * @returns {string} HTML string for the steps section
     */
    const createStepsHTML = (steps) => {
        if (!steps || steps.length === 0) {
            return '<p>No steps available</p>';
        }
        return renderSteps(steps);
    };

    // ============================================
    // PRIVATE: HELPER FUNCTIONS
    // ============================================

    const filterByDifficulty = (recipesArr, difficulty) => {
        return recipesArr.filter(r => r.difficulty === difficulty);
    };

    const filterByTime = (recipesArr, maxTime) => {
        return recipesArr.filter(r => r.time <= maxTime);
    };

    const applyFilter = (recipesArr, filterType) => {
        switch (filterType) {
            case 'easy':
                return filterByDifficulty(recipesArr, 'easy');
            case 'medium':
                return filterByDifficulty(recipesArr, 'medium');
            case 'hard':
                return filterByDifficulty(recipesArr, 'hard');
            case 'quick':
                return filterByTime(recipesArr, 30);
            case 'all':
            default:
                return recipesArr;
        }
    };

    const sortByName = (recipesArr) => {
        return [...recipesArr].sort((a, b) => a.title.localeCompare(b.title));
    };

    const sortByTime = (recipesArr) => {
        return [...recipesArr].sort((a, b) => a.time - b.time);
    };

    const applySort = (recipesArr, sortType) => {
        switch (sortType) {
            case 'name':
                return sortByName(recipesArr);
            case 'time':
                return sortByTime(recipesArr);
            case 'none':
            default:
                return recipesArr;
        }
    };

    // ============================================
    // PRIVATE: RENDER FUNCTIONS
    // ============================================

    /**
     * Create a recipe card with toggle buttons and hidden sections
     */
    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <p class="recipe-description">${recipe.description}</p>
                
                <!-- Toggle Buttons -->
                <div class="card-actions">
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                        📋 Show Steps
                    </button>
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                        🥗 Show Ingredients
                    </button>
                </div>
                
                <!-- Ingredients Section (hidden by default) -->
                <div class="ingredients-container" data-recipe-id="${recipe.id}">
                    <h4>Ingredients:</h4>
                    <ul>
                        ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>
                
                <!-- Steps Section (hidden by default) -->
                <div class="steps-container" data-recipe-id="${recipe.id}">
                    <h4>Cooking Steps:</h4>
                    ${createStepsHTML(recipe.steps)}
                </div>
            </div>
        `;
    };

    const renderRecipes = (recipesToRender) => {
        recipeContainer.innerHTML = '';
        if (!recipesToRender.length) {
            recipeContainer.textContent = 'No recipes match your filter.';
            return;
        }
        const html = recipesToRender.map(recipe => createRecipeCard(recipe)).join('');
        recipeContainer.innerHTML = html;
    };

    // ============================================
    // PRIVATE: MAIN UPDATE FUNCTION
    // ============================================

    const updateDisplay = () => {
        let recipesToDisplay = recipes;
        recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
        recipesToDisplay = applySort(recipesToDisplay, currentSort);
        renderRecipes(recipesToDisplay);
        console.log(
            `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
        );
    };

    // ============================================
    // PRIVATE: UI HELPER FUNCTIONS
    // ============================================

    const updateActiveButtons = () => {
        filterButtons.forEach(btn => {
            const filterType = btn.dataset.filter;
            if (filterType === currentFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        sortButtons.forEach(btn => {
            const sortType = btn.dataset.sort;
            if (sortType === currentSort) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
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

    /**
     * Handle toggle button clicks using event delegation
     * Toggles visibility of steps or ingredients based on data-toggle attribute
     */
    const handleToggleClick = (event) => {
        const toggleBtn = event.target.closest('.toggle-btn');
        if (!toggleBtn) return;

        const recipeId = toggleBtn.dataset.recipeId;
        const toggleType = toggleBtn.dataset.toggle;

        let containerSelector;
        if (toggleType === 'steps') {
            containerSelector = `.steps-container[data-recipe-id="${recipeId}"]`;
        } else if (toggleType === 'ingredients') {
            containerSelector = `.ingredients-container[data-recipe-id="${recipeId}"]`;
        }

        if (containerSelector) {
            const container = document.querySelector(containerSelector);
            if (container) {
                container.classList.toggle('visible');
                
                // Update button text
                if (container.classList.contains('visible')) {
                    toggleBtn.textContent = toggleType === 'steps' ? '📋 Hide Steps' : '🥗 Hide Ingredients';
                } else {
                    toggleBtn.textContent = toggleType === 'steps' ? '📋 Show Steps' : '🥗 Show Ingredients';
                }
            }
        }
    };

    // ============================================
    // PRIVATE: INITIALIZATION
    // ============================================

    const setupEventListeners = () => {
        // Filter buttons
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilterClick);
        });

        // Sort buttons
        sortButtons.forEach(btn => {
            btn.addEventListener('click', handleSortClick);
        });

        // Event delegation for toggle buttons
        recipeContainer.addEventListener('click', handleToggleClick);

        console.log('Event listeners attached!');
    };

    const init = () => {
        console.log('RecipeApp initializing...');
        setupEventListeners();
        updateDisplay();
        console.log('RecipeApp ready!');
    };

    // ============================================
    // PUBLIC API
    // ============================================

    return {
        init: init,
        updateDisplay: updateDisplay
    };

})();  // IIFE immediately invoked

// ============================================
// START THE APP
// ============================================
RecipeApp.init();
