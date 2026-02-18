const recipes = [
  { id: 1, title: "Spaghetti Carbonara", time: 25, difficulty: "easy", description: "A quick Italian pasta dish with eggs, cheese, pancetta, and pepper.", category: "pasta" },
  { id: 2, title: "Chicken Curry", time: 45, difficulty: "medium", description: "A flavorful curry with tender chicken simmered in spices and coconut milk.", category: "curry" },
  { id: 3, title: "Caesar Salad", time: 15, difficulty: "easy", description: "Crisp romaine lettuce with creamy Caesar dressing, croutons, and parmesan.", category: "salad" },
  { id: 4, title: "Beef Wellington", time: 90, difficulty: "hard", description: "A luxurious dish with beef tenderloin wrapped in puff pastry and mushroom duxelles.", category: "main course" },
  { id: 5, title: "Vegetable Stir-Fry", time: 20, difficulty: "easy", description: "Colorful vegetables sautéed with soy sauce and garlic for a quick meal.", category: "stir-fry" },
  { id: 6, title: "Lasagna", time: 75, difficulty: "medium", description: "Layered pasta with rich meat sauce, creamy béchamel, and melted cheese.", category: "pasta" },
  { id: 7, title: "Coq au Vin", time: 120, difficulty: "hard", description: "Classic French dish of chicken braised with wine, mushrooms, and bacon.", category: "curry" },
  { id: 8, title: "Grilled Salmon", time: 35, difficulty: "medium", description: "Perfectly grilled salmon fillet with lemon butter sauce.", category: "seafood" }
];

const recipeContainer = document.querySelector("#recipe-container");

// --- PURE FUNCTIONS ---
const createRecipeCard = recipe => `
  <div class="recipe-card" data-id="${recipe.id}">
    <h3>${recipe.title}</h3>
    <div class="recipe-meta">
      <span>⏱️ ${recipe.time} min</span>
      <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
    </div>
    <p>${recipe.description}</p>
  </div>
`;

const renderRecipes = recipesArray => {
  recipeContainer.innerHTML = recipesArray.map(createRecipeCard).join('');
};

// Filter functions
const filterFunctions = {
  all: list => list,
  easy: list => list.filter(r => r.difficulty === "easy"),
  medium: list => list.filter(r => r.difficulty === "medium"),
  hard: list => list.filter(r => r.difficulty === "hard"),
  quick: list => list.filter(r => r.time <= 30)
};

// Sort functions
const sortFunctions = {
  name: list => [...list].sort((a, b) => a.title.localeCompare(b.title)),
  time: list => [...list].sort((a, b) => a.time - b.time)
};

// --- STATE ---
let currentFilter = "all";
let currentSort = null;

// --- CENTRAL UPDATE FUNCTION ---
function updateDisplay() {
  let filtered = filterFunctions[currentFilter](recipes);
  let sorted = currentSort ? sortFunctions[currentSort](filtered) : filtered;
  renderRecipes(sorted);
}

// --- EVENT LISTENERS ---
document.querySelectorAll("#filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    updateDisplay();
  });
});

document.querySelectorAll("#sorting button").forEach(btn => {
  btn.addEventListener("click", () => {
    currentSort = btn.dataset.sort;
    updateDisplay();
  });
});

// Initial render
updateDisplay();