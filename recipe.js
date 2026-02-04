// Recipe Detail Page JavaScript

// Sample recipe data
const sampleRecipeData = {
    "chocolate-chip-cookies": {
        title: "Classic Chocolate Chip Cookies",
        description: "Soft, chewy chocolate chip cookies that are perfect every time",
        image: "",
        prepTime: "15 minutes",
        cookTime: "12 minutes",
        servings: "24 cookies",
        ingredients: [
            "2 1/4 cups all-purpose flour",
            "1 tsp baking soda",
            "1 tsp salt",
            "1 cup (2 sticks) butter, softened",
            "3/4 cup granulated sugar",
            "3/4 cup packed brown sugar",
            "2 large eggs",
            "2 tsp vanilla extract",
            "2 cups chocolate chips"
        ],
        instructions: [
            "Preheat your oven to 375°F (190°C).",
            "In a small bowl, combine flour, baking soda, and salt. Set aside.",
            "In a large bowl, beat softened butter with both sugars until creamy and light.",
            "Add eggs and vanilla extract to the butter mixture. Beat well.",
            "Gradually blend in the flour mixture until just combined.",
            "Stir in chocolate chips.",
            "Drop rounded tablespoons of dough onto ungreased cookie sheets, spacing them about 2 inches apart.",
            "Bake for 9-12 minutes or until golden brown around the edges.",
            "Cool on baking sheets for 2 minutes, then transfer to wire racks."
        ],
        notes: "For extra chewy cookies, slightly underbake them and let them finish setting on the hot baking sheet. Store in an airtight container for up to 5 days."
    }
};

async function loadRecipeDetail() {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('id');
    const container = document.getElementById('recipe-detail-container');
    
    if (!recipeId) {
        container.innerHTML = '<p>Recipe not found.</p>';
        return;
    }
    
    // Get recipe from sample data
    const recipe = sampleRecipeData[recipeId];
    
    if (!recipe) {
        container.innerHTML = `
            <div class="loading">
                <p>Recipe not found. Once you add recipes through the admin panel, they will appear here!</p>
            </div>
        `;
        return;
    }
    
    document.title = `${recipe.title} - My Recipe Collection`;
    
    container.innerHTML = `
        <article class="recipe-detail">
            ${recipe.image ? `<img src="${recipe.image}" alt="${recipe.title}" class="recipe-detail-image">` : ''}
            
            <h1 class="recipe-detail-title">${recipe.title}</h1>
            
            ${recipe.description ? `<p style="font-size: 1.1rem; color: var(--charcoal); opacity: 0.8; margin-bottom: 2rem;">${recipe.description}</p>` : ''}
            
            <div class="recipe-detail-meta">
                ${recipe.prepTime ? `<div><strong>Prep Time:</strong> ${recipe.prepTime}</div>` : ''}
                ${recipe.cookTime ? `<div><strong>Cook Time:</strong> ${recipe.cookTime}</div>` : ''}
                ${recipe.servings ? `<div><strong>Servings:</strong> ${recipe.servings}</div>` : ''}
            </div>
            
            ${recipe.ingredients && recipe.ingredients.length > 0 ? `
                <section class="ingredients-section">
                    <h2 class="section-title">Ingredients</h2>
                    <ul class="ingredients-list">
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </section>
            ` : ''}
            
            ${recipe.instructions && recipe.instructions.length > 0 ? `
                <section class="instructions-section">
                    <h2 class="section-title">Instructions</h2>
                    <ol class="instructions-list">
                        ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </section>
            ` : ''}
            
            ${recipe.notes ? `
                <section class="instructions-section">
                    <h2 class="section-title">Notes</h2>
                    <p style="line-height: 1.8;">${recipe.notes}</p>
                </section>
            ` : ''}
        </article>
    `;
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadRecipeDetail);
} else {
    loadRecipeDetail();
}
