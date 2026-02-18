const recipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    time: 25,
    difficulty: "easy",
    description: "A quick Italian pasta dish with eggs, cheese, pancetta, and pepper.",
    category: "pasta",
    ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black Pepper"],
    steps: [
      "Boil pasta until al dente",
      { step: "Prepare sauce", substeps: ["Whisk eggs with parmesan", "Cook pancetta until crispy"] },
      "Combine pasta with sauce and pancetta"
    ]
  },
  {
    id: 2,
    title: "Chicken Curry",
    time: 45,
    difficulty: "medium",
    description: "A flavorful curry with tender chicken simmered in spices and coconut milk.",
    category: "curry",
    ingredients: ["Chicken", "Onion", "Garlic", "Spices", "Coconut Milk"],
    steps: [
      "Sauté onion and garlic",
      { step: "Add spices", substeps: ["Turmeric", "Cumin", "Coriander"] },
      "Add chicken and simmer in coconut milk"
    ]
  },
  // ... other recipes unchanged
];

const RecipeApp = (() => {
  const recipeContainer = document.querySelector("#recipe-container");
  const counterDisplay = document.querySelector("#recipe-counter");
  const searchInput = document.querySelector("#search-bar");

  let currentFilter = "all";
  let currentSort = null;
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let searchTerm = "";

  const renderSteps = steps =>
    `<ul>${steps.map(s =>
      typeof s === "string" ? `<li>${s}</li>` : `<li>${s.step}${renderSteps(s.substeps)}</li>`
    ).join("")}</ul>`;

  const createRecipeCard = recipe => `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
      </div>
      <p>${recipe.description}</p>
      <button class="toggle-btn" data-action="ingredients">Show Ingredients</button>
      <div class="ingredients hidden"><ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}</ul></div>
      <button class="toggle-btn" data-action="steps">Show Steps</button>
      <div class="steps hidden">${renderSteps(recipe.steps)}</div>
      <button class="fav-btn ${favorites.includes(recipe.id) ? "favorited" : ""}" data-action="favorite">❤️</button>
    </div>
  `;

  const renderRecipes = arr => {
    recipeContainer.innerHTML = arr.map(createRecipeCard).join('');
    counterDisplay.textContent = `Showing ${arr.length} of ${recipes.length} recipes`;
  };

  const filterFunctions = {
    all: list => list,
    easy: list => list.filter(r => r.difficulty === "easy"),
    medium: list => list.filter(r => r.difficulty === "medium"),
    hard: list => list.filter(r => r.difficulty === "hard"),
    quick: list => list.filter(r => r.time <= 30),
    favorites: list => list.filter(r => favorites.includes(r.id))
  };

  const sortFunctions = {
    name: list => [...list].sort((a, b) => a.title.localeCompare(b.title)),
    time: list => [...list].sort((a, b) => a.time - b.time)
  };

  const searchFilter = list =>
    list.filter(r =>
      r.title.toLowerCase().includes(searchTerm) ||
      r.ingredients.some(i => i.toLowerCase().includes(searchTerm))
    );

  const updateDisplay = () => {
    let filtered = filterFunctions[currentFilter](recipes);
    let searched = searchTerm ? searchFilter(filtered) : filtered;
    let sorted = currentSort ? sortFunctions[currentSort](searched) : searched;
    renderRecipes(sorted);
  };

  const debounce = (fn, delay) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), delay);
    };
  };

  const init = () => {
    document.querySelectorAll("#filters button").forEach(btn =>
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        updateDisplay();
      })
    );

    document.querySelectorAll("#sorting button").forEach(btn =>
      btn.addEventListener("click", () => {
        currentSort = btn.dataset.sort;
        updateDisplay();
      })
    );

    recipeContainer.addEventListener("click", e => {
      if (e.target.classList.contains("toggle-btn")) {
        const card = e.target.closest(".recipe-card");
        const section = card.querySelector(`.${e.target.dataset.action}`);
        section.classList.toggle("hidden");
        e.target.textContent = section.classList.contains("hidden")
          ? `Show ${e.target.dataset.action.charAt(0).toUpperCase() + e.target.dataset.action.slice(1)}`
          : `Hide ${e.target.dataset.action.charAt(0).toUpperCase() + e.target.dataset.action.slice(1)}`;
      }
      if (e.target.classList.contains("fav-btn")) {
        const id = parseInt(e.target.closest(".recipe-card").dataset.id);
        favorites = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
        localStorage.setItem("favorites", JSON.stringify(favorites));
        updateDisplay();
      }
    });

    searchInput.addEventListener("input", debounce(e => {
      searchTerm = e.target.value.toLowerCase();
      updateDisplay();
    }, 300));

    updateDisplay();
  };

  return { init };
})();

RecipeApp.init();