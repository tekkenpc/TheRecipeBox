// Recipe Detail Page JavaScript

async function loadRecipeDetail() {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('id');
    const container = document.getElementById('recipe-detail-container');
    
    if (!recipeId) {
        container.innerHTML = '<p>Recipe not found.</p>';
        return;
    }
    
    try {
        // Fetch the specific recipe
        const response = await fetch(`/api/recipes/${recipeId}`);
        const recipe = await response.json();
        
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
        
    } catch (error) {
        console.error('Error loading recipe:', error);
        container.innerHTML = `
            <div class="loading">
                <p>Could not load recipe details.</p>
            </div>
        `;
    }
}

// Initialize
loadRecipeDetail();
