const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// Directory paths
const recipesDir = path.join(__dirname, 'recipes');
const outputDir = path.join(__dirname, 'api');
const recipesOutputDir = path.join(outputDir, 'recipes');

// Ensure output directories exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}
if (!fs.existsSync(recipesOutputDir)) {
    fs.mkdirSync(recipesOutputDir, { recursive: true });
}

// Parse markdown with front matter
function parseMarkdown(content) {
    const frontMatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
    const match = content.match(frontMatterRegex);
    
    if (!match) {
        return null;
    }
    
    const frontMatter = yaml.load(match[1]);
    const body = match[2].trim();
    
    // Parse the body for ingredients, instructions, notes
    const bodyData = {};
    const sections = body.split('\n\n');
    
    sections.forEach(section => {
        const lines = section.split('\n');
        const key = lines[0].replace(':', '').trim();
        
        if (key === 'ingredients' || key === 'instructions') {
            bodyData[key] = lines.slice(1)
                .map(line => line.replace(/^[\s-]*"?/, '').replace(/"?$/, '').trim())
                .filter(line => line.length > 0);
        } else if (key === 'notes') {
            bodyData[key] = lines.slice(1).join(' ').replace(/^"?/, '').replace(/"?$/, '').trim();
        }
    });
    
    return { ...frontMatter, ...bodyData };
}

// Generate slug from filename
function generateSlug(filename) {
    return filename.replace('.md', '');
}

// Process all recipe files
function buildRecipes() {
    const recipes = [];
    
    // Read all markdown files from recipes directory
    const files = fs.readdirSync(recipesDir).filter(file => file.endsWith('.md'));
    
    files.forEach(file => {
        const filePath = path.join(recipesDir, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        const recipe = parseMarkdown(content);
        
        if (recipe) {
            const slug = generateSlug(file);
            recipe.slug = slug;
            
            // Save individual recipe JSON
            fs.writeFileSync(
                path.join(recipesOutputDir, `${slug}.json`),
                JSON.stringify(recipe, null, 2)
            );
            
            // Add to recipes list (summary only)
            recipes.push({
                slug: recipe.slug,
                title: recipe.title,
                description: recipe.description,
                image: recipe.image,
                prepTime: recipe.prepTime,
                cookTime: recipe.cookTime,
                servings: recipe.servings,
                category: recipe.category,
                tags: recipe.tags,
                date: recipe.date
            });
        }
    });
    
    // Save recipes index
    fs.writeFileSync(
        path.join(outputDir, 'recipes.json'),
        JSON.stringify(recipes, null, 2)
    );
    
    console.log(`✓ Built ${recipes.length} recipes`);
}

// Run the build
buildRecipes();
