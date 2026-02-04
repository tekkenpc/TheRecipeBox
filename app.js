// Recipe Blog JavaScript

// Load recipes from markdown files
async function loadRecipes() {
    const recipesContainer = document.getElementById('recipes-container');
    
    try {
        // Fetch the list of recipes from the recipes directory
        const response = await fetch('/api/recipes');
        const recipes = await response.json();
        
        if (recipes.length === 0) {
            recipesContainer.innerHTML = `
                <div class="loading">
                    <p>No recipes yet! Add your first recipe through the admin panel.</p>
                </div>
            `;
            return;
        }
        
        // Display each recipe as a card
        recipesContainer.innerHTML = recipes.map(recipe => `
            <article class="recipe-card" onclick="window.location.href='recipe.html?id=${recipe.slug}'">
                <img src="${recipe.image || '/images/placeholder-recipe.jpg'}" 
                     alt="${recipe.title}" 
                     class="recipe-image">
                <div class="recipe-content">
                    <h2 class="recipe-title">${recipe.title}</h2>
                    <p class="recipe-description">${recipe.description || ''}</p>
                    <div class="recipe-meta">
                        ${recipe.prepTime ? `<span>${recipe.prepTime}</span>` : ''}
                        ${recipe.cookTime ? `<span>${recipe.cookTime}</span>` : ''}
                        ${recipe.servings ? `<span>${recipe.servings} servings</span>` : ''}
                    </div>
                </div>
            </article>
        `).join('');
        
    } catch (error) {
        console.error('Error loading recipes:', error);
        recipesContainer.innerHTML = `
            <div class="loading">
                <p>Loading recipes...</p>
                <p style="font-size: 0.9rem; margin-top: 1rem;">
                    (This site uses Decap CMS. Once deployed, recipes will appear here!)
                </p>
            </div>
        `;
    }
}

// Initialize
if (document.getElementById('recipes-container')) {
    loadRecipes();
}
