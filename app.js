// Recipe Blog JavaScript

// Sample recipes (these will be replaced by CMS content once you add recipes)
const sampleRecipes = [
    {
        slug: "chocolate-chip-cookies",
        title: "Classic Chocolate Chip Cookies",
        description: "Soft, chewy chocolate chip cookies that are perfect every time",
        image: "",
        prepTime: "15 minutes",
        cookTime: "12 minutes",
        servings: "24 cookies"
    }
];

// Load recipes
async function loadRecipes() {
    const recipesContainer = document.getElementById('recipes-container');
    
    if (!recipesContainer) return;
    
    // Use sample data for now
    const recipes = sampleRecipes;
    
    if (recipes.length === 0) {
        recipesContainer.innerHTML = `
            <div class="loading">
                <p>No recipes yet! Add your first recipe through the admin panel at /admin</p>
            </div>
        `;
        return;
    }
    
    // Display recipe cards
    recipesContainer.innerHTML = recipes.map(recipe => `
        <article class="recipe-card" onclick="window.location.href='recipe.html?id=${recipe.slug}'">
            <img src="${recipe.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23D4835C%22 width=%22400%22 height=%22300%22/%3E%3Ctext fill=%22white%22 x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22serif%22 font-size=%2224%22%3ERecipe Photo%3C/text%3E%3C/svg%3E'}" 
                 alt="${recipe.title}" 
                 class="recipe-image">
            <div class="recipe-content">
                <h2 class="recipe-title">${recipe.title}</h2>
                <p class="recipe-description">${recipe.description || ''}</p>
                <div class="recipe-meta">
                    ${recipe.prepTime ? `<span>${recipe.prepTime}</span>` : ''}
                    ${recipe.cookTime ? `<span>${recipe.cookTime}</span>` : ''}
                    ${recipe.servings ? `<span>${recipe.servings}</span>` : ''}
                </div>
            </div>
        </article>
    `).join('');
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadRecipes);
} else {
    loadRecipes();
}
