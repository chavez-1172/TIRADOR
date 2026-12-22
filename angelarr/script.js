var DEFAULT_RECIPES = [
  {
    id: "rec-1",
    title: "Candied Orange Peel Strips",
    category: "snack",
    scrapTag: "peels",
    time: "45 mins",
    image: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=800&q=80",
    overview: "Turns leftover orange peels into sweet-tart snacks.",
    ingredients: [
      "Peels from 4 large washed oranges",
      "2 cups sugar (plus extra for coating)",
      "2 cups water for syrup",
      "Extra water for boiling"
    ],
    steps: [
      "Wash the oranges well, peel them, and cut the peels into thin strips.",
      "Boil the strips in water for 10 minutes, then drain.",
      "Repeat boiling once more to cut the bitter taste.",
      "Simmer the peels in sugar and water for 30 minutes until clear.",
      "Drain on a rack, toss in sugar, and let dry."
    ],
    safetyCare: "Wash peels before cutting to remove dirt or wax. Use tongs with hot syrup.",
    aftercare: "Keep dried strips in a sealed jar for up to 2 weeks. Compost bad trimmings.",
    sourceText: "BBC Good Food - Candied orange peel",
    sourceUrl: "https://www.bbcgoodfood.com/recipes/candied-orange-peel",
    reviews: [
      { user: "matt guirao", stars: 5, comment: "Sweet and easy to make." },
      { user: "sarah bengco", stars: 5, comment: "Boiling twice really helps." }
    ]
  },
  {
    id: "rec-2",
    title: "Stale Bread Skillet Croutons",
    category: "dish",
    scrapTag: "bread",
    time: "15 mins",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    overview: "Uses dry bread or crusts to make crunchy soup and salad toppings.",
    ingredients: [
      "3 cups cubed stale bread",
      "3 tbsp olive oil or butter",
      "1/2 tsp garlic powder",
      "1/2 tsp dried herbs",
      "1/4 tsp salt"
    ],
    steps: [
      "Cut the stale bread into small cubes.",
      "Mix cubes with oil, garlic powder, herbs, and salt.",
      "Toast in a pan over medium heat for 8 to 12 minutes until crisp."
    ],
    safetyCare: "Check for mold or sour smells first. Throw out moldy bread right away.",
    aftercare: "Cool before storing in a sealed container for up to 5 days.",
    sourceText: "Love Food Hate Waste",
    sourceUrl: "https://www.lovefoodhatewaste.com/",
    reviews: [
      { user: "princess satsatin", stars: 5, comment: "Great with leftover pandesal." }
    ]
  },
  {
    id: "rec-3",
    title: "Pineapple Core and Peel Tepache",
    category: "drink",
    scrapTag: "peels",
    time: "15 mins prep + ferment",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80",
    overview: "Fermented drink made from pineapple rinds and cores.",
    ingredients: [
      "Washed peel and core of 1 pineapple",
      "1/2 cup brown sugar",
      "1 cinnamon stick",
      "4 cups filtered water"
    ],
    steps: [
      "Scrub the pineapple skin clean, then cut off the rind and core.",
      "Put the scraps, sugar, and cinnamon in a clean glass jar.",
      "Add water, cover with a cloth, and leave out for 48 to 72 hours.",
      "Strain, chill in the fridge, and serve over ice."
    ],
    safetyCare: "Use glass jars, not metal. Discard if it smells bad or grows colored mold.",
    aftercare: "Keep in the fridge and drink within 4 days. Compost the used rinds.",
    sourceText: "Zero-Waste Chef - Pineapple Tepache",
    sourceUrl: "https://zerowastechef.com/2018/06/07/pineapple-tepache/",
    reviews: [
      { user: "david bravo", stars: 5, comment: "Cold and fizzy." }
    ]
  },
  {
    id: "rec-4",
    title: "Banana Peel Berry Smoothie",
    category: "drink",
    scrapTag: "peels",
    time: "5 mins",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&q=80",
    overview: "Blends ripe banana peels with fruit and milk for a thick smoothie.",
    ingredients: [
      "1/2 ripe yellow banana peel (washed and trimmed)",
      "1 frozen banana",
      "1/2 cup berries",
      "1 cup milk or plant milk"
    ],
    steps: [
      "Wash the banana peel well and trim off both ends.",
      "Add the peel, frozen banana, berries, and milk to a blender.",
      "Blend until smooth and pour into a glass."
    ],
    safetyCare: "Use thin, ripe yellow peels only. Unplug the blender before scraping.",
    aftercare: "Drink right away or keep chilled for up to 1 day. Compost any leftovers.",
    sourceText: "USDA MyPlate - Reduce Food Waste",
    sourceUrl: "https://www.myplate.gov/",
    reviews: [
      { user: "dorothy chavez", stars: 5, comment: "Could not tell the peel was in there." }
    ]
  },
  {
    id: "rec-5",
    title: "Spent Coffee Grounds Iced Latte",
    category: "drink",
    scrapTag: "coffee",
    time: "10 mins",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    overview: "Re-steeps fresh coffee grounds for a quick cold milk drink.",
    ingredients: [
      "1/2 cup freshly brewed coffee grounds",
      "1 cup cold water",
      "1/2 cup milk",
      "Ice and sweetener to taste"
    ],
    steps: [
      "Mix the coffee grounds and cold water in a jar.",
      "Let it sit for 10 minutes, then strain through a coffee filter.",
      "Pour over ice with milk and sweetener."
    ],
    safetyCare: "Only use grounds from the same day so they stay fresh.",
    aftercare: "Store strained coffee in the fridge for 2 days. Use dry grounds in garden soil.",
    sourceText: "EPA - Sustainable Management of Food",
    sourceUrl: "https://www.epa.gov/sustainable-management-food",
    reviews: [
      { user: "matt guirao", stars: 4, comment: "Good backup iced coffee." }
    ]
  },
  {
    id: "rec-6",
    title: "Broccoli Stem and Leaf Pesto",
    category: "dish",
    scrapTag: "stems",
    time: "15 mins",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    overview: "Blends broccoli stalks and leaves into a sauce for pasta or bread.",
    ingredients: [
      "2 cups peeled broccoli stems and leaves",
      "1/3 cup olive oil",
      "1/4 cup nuts or seeds",
      "1 garlic clove",
      "1 tbsp lemon juice and salt"
    ],
    steps: [
      "Peel the tough outer skin off the broccoli stems and chop.",
      "Boil for 2 to 3 minutes, then drain.",
      "Blend with oil, nuts, garlic, lemon juice, and salt until smooth."
    ],
    safetyCare: "Wash stems well to remove soil. Keep hands away from blender blades.",
    aftercare: "Keep in a sealed jar in the fridge for up to 5 days.",
    sourceText: "Stop Food Waste",
    sourceUrl: "https://stopfoodwaste.org/",
    reviews: [
      { user: "sarah bengco", stars: 4, comment: "Nice on toast." }
    ]
  }
];

var BADGE_TIERS = [
  { min: 0, title: "recycling beginner", icon: "🌱" },
  { min: 5, title: "kitchen masters", icon: "♻️" },
  { min: 10, title: "ultimate scrap chef", icon: "🍲" },
  { min: 15, title: "eco-world megamind", icon: "🌍" }
];

var savedRecipes = localStorage.getItem("tirador_recipes_v5");
var recipes = savedRecipes ? JSON.parse(savedRecipes) : DEFAULT_RECIPES;
var completedDishesCount = Number(localStorage.getItem("tirador_completed_count")) || 0;

var currentSearch = "";
var currentCategory = "all";
var currentScrapTag = "all";
var topDishOnly = false;
var activeModalRecipeId = null;

var views = document.querySelectorAll(".view");
var navBtns = document.querySelectorAll(".nav-btn");
var recipeGrid = document.getElementById("recipe-grid");
var searchInput = document.getElementById("recipe-search");
var quickPills = document.querySelectorAll("#quick-category-filters .pill");

function switchView(targetId) {
  for (var i = 0; i < views.length; i++) {
    views[i].classList.remove("active");
  }
  for (var j = 0; j < navBtns.length; j++) {
    if (navBtns[j].getAttribute("data-target") === targetId) {
      navBtns[j].classList.add("active");
    } else {
      navBtns[j].classList.remove("active");
    }
  }
  document.getElementById(targetId).classList.add("active");
  window.scrollTo(0, 0);
}

for (var i = 0; i < navBtns.length; i++) {
  navBtns[i].addEventListener("click", function () {
    switchView(this.getAttribute("data-target"));
  });
}

document.getElementById("hero-browse-btn").addEventListener("click", function () {
  switchView("recipes-view");
});

function initCarousel() {
  var slides = document.querySelectorAll(".carousel-slide");
  var dotsContainer = document.getElementById("carousel-dots");
  var index = 0;

  for (var i = 0; i < slides.length; i++) {
    var dot = document.createElement("span");
    dot.className = i === 0 ? "carousel-dot active" : "carousel-dot";
    dot.setAttribute("data-index", i);
    dot.addEventListener("click", function () {
      goToSlide(Number(this.getAttribute("data-index")));
    });
    dotsContainer.appendChild(dot);
  }

  function goToSlide(newIndex) {
    slides[index].classList.remove("active");
    dotsContainer.children[index].classList.remove("active");
    index = newIndex;
    slides[index].classList.add("active");
    dotsContainer.children[index].classList.add("active");
  }

  setInterval(function () {
    var next = (index + 1) % slides.length;
    goToSlide(next);
  }, 4500);
}

function getRecipeStats(recipe) {
  if (!recipe.reviews || recipe.reviews.length === 0) {
    return { avg: 0, count: 0, isTopDish: false };
  }
  var total = 0;
  for (var i = 0; i < recipe.reviews.length; i++) {
    total += Number(recipe.reviews[i].stars);
  }
  var avg = total / recipe.reviews.length;
  return {
    avg: avg.toFixed(1),
    count: recipe.reviews.length,
    isTopDish: avg >= 4.5
  };
}

function renderRecipes() {
  var banner = document.getElementById("active-filter-banner");
  if (currentScrapTag !== "all" || topDishOnly) {
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }

  recipeGrid.innerHTML = "";
  var found = 0;

  for (var i = 0; i < recipes.length; i++) {
    var recipe = recipes[i];
    var stats = getRecipeStats(recipe);
    var query = currentSearch.toLowerCase().trim();

    var matchText =
      query === "" ||
      recipe.title.toLowerCase().indexOf(query) !== -1 ||
      recipe.overview.toLowerCase().indexOf(query) !== -1 ||
      recipe.ingredients.join(" ").toLowerCase().indexOf(query) !== -1;

    var matchCategory = currentCategory === "all" || recipe.category === currentCategory;
    var matchScrap = currentScrapTag === "all" || recipe.scrapTag === currentScrapTag;
    var matchTop = !topDishOnly || stats.isTopDish;

    if (matchText && matchCategory && matchScrap && matchTop) {
      found++;
      var card = document.createElement("article");
      card.className = "recipe-card";

      var topBadgeHtml = stats.isTopDish
        ? '<span class="top-dish-heart">Top dish</span>'
        : "";
      var ratingText = stats.count > 0 ? stats.avg + " (" + stats.count + ")" : "New";

      card.innerHTML =
        '<div class="card-img-wrap">' +
          '<img src="' + recipe.image + '" alt="' + recipe.title + '" />' +
          '<span class="card-category-badge">' + recipe.category + "</span>" +
          topBadgeHtml +
        "</div>" +
        '<div class="card-body">' +
          '<div class="card-meta-row">' +
            "<span>" + recipe.time + "</span>" +
            "<span>" + ratingText + "</span>" +
          "</div>" +
          '<h3 class="card-title">' + recipe.title + "</h3>" +
          '<p class="card-overview">' + recipe.overview + "</p>" +
          '<button class="primary-btn start-recipe-btn" data-id="' + recipe.id + '">Start making!</button>' +
        "</div>";

      card.querySelector(".start-recipe-btn").addEventListener("click", function () {
        openRecipeModal(this.getAttribute("data-id"));
      });

      recipeGrid.appendChild(card);
    }
  }

  if (found === 0) {
    recipeGrid.innerHTML = "<p>No recipes matched your filters.</p>";
  }
}

searchInput.addEventListener("input", function () {
  currentSearch = this.value;
  renderRecipes();
});

for (var i = 0; i < quickPills.length; i++) {
  quickPills[i].addEventListener("click", function () {
    for (var j = 0; j < quickPills.length; j++) {
      quickPills[j].classList.remove("active");
    }
    this.classList.add("active");
    currentCategory = this.getAttribute("data-category");
    renderRecipes();
  });
}

document.getElementById("apply-adv-filter-btn").addEventListener("click", function () {
  var checkedRadio = document.querySelector('input[name="advCategory"]:checked');
  currentCategory = checkedRadio.value;
  currentScrapTag = document.getElementById("adv-scrap-select").value;
  topDishOnly = document.getElementById("adv-top-dish-only").checked;

  for (var i = 0; i < quickPills.length; i++) {
    if (quickPills[i].getAttribute("data-category") === currentCategory) {
      quickPills[i].classList.add("active");
    } else {
      quickPills[i].classList.remove("active");
    }
  }

  renderRecipes();
  switchView("recipes-view");
});

function resetAllFilters() {
  currentSearch = "";
  currentCategory = "all";
  currentScrapTag = "all";
  topDishOnly = false;
  searchInput.value = "";
  document.querySelector('input[name="advCategory"][value="all"]').checked = true;
  document.getElementById("adv-scrap-select").value = "all";
  document.getElementById("adv-top-dish-only").checked = false;

  for (var i = 0; i < quickPills.length; i++) {
    if (quickPills[i].getAttribute("data-category") === "all") {
      quickPills[i].classList.add("active");
    } else {
      quickPills[i].classList.remove("active");
    }
  }

  renderRecipes();
}

document.getElementById("reset-adv-filter-btn").addEventListener("click", resetAllFilters);
document.getElementById("clear-all-filters-btn").addEventListener("click", resetAllFilters);

var modal = document.getElementById("recipe-modal");
var finishBtn = document.getElementById("finish-recipe-btn");
var finishHint = document.getElementById("finish-hint");

function openRecipeModal(recipeId) {
  var recipe = null;
  for (var i = 0; i < recipes.length; i++) {
    if (recipes[i].id === recipeId) {
      recipe = recipes[i];
      break;
    }
  }
  if (!recipe) return;

  activeModalRecipeId = recipeId;
  var stats = getRecipeStats(recipe);

  document.getElementById("modal-img").src = recipe.image;
  document.getElementById("modal-category").textContent = recipe.category;
  document.getElementById("modal-time").textContent = recipe.time;
  document.getElementById("modal-title").textContent = recipe.title;
  document.getElementById("modal-overview").textContent = recipe.overview;
  document.getElementById("modal-safety").textContent = recipe.safetyCare;
  document.getElementById("modal-aftercare").textContent = recipe.aftercare;

  var topBadge = document.getElementById("modal-top-badge");
  if (stats.isTopDish) {
    topBadge.classList.remove("hidden");
  } else {
    topBadge.classList.add("hidden");
  }

  document.getElementById("modal-rating-summary").textContent =
    stats.count > 0 ? stats.avg + " / 5.0 (" + stats.count + " reviews)" : "No reviews yet";

  var ingHtml = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingHtml += "<li>" + recipe.ingredients[i] + "</li>";
  }
  document.getElementById("modal-ingredients").innerHTML = ingHtml;

  var sourceBar = document.getElementById("modal-source-bar");
  var sourceLink = document.getElementById("modal-source-link");
  if (recipe.sourceText) {
    sourceLink.textContent = recipe.sourceText;
    if (recipe.sourceUrl) {
      sourceLink.href = recipe.sourceUrl;
    } else {
      sourceLink.removeAttribute("href");
    }
    sourceBar.classList.remove("hidden");
  } else {
    sourceBar.classList.add("hidden");
  }

  var stepsList = document.getElementById("modal-steps-list");
  stepsList.innerHTML = "";

  for (var i = 0; i < recipe.steps.length; i++) {
    var label = document.createElement("label");
    label.className = "step-item";
    label.innerHTML =
      '<input type="checkbox" class="step-checkbox" />' +
      "<span><strong>Step " + (i + 1) + ":</strong> " + recipe.steps[i] + "</span>";

    label.querySelector(".step-checkbox").addEventListener("change", function () {
      if (this.checked) {
        this.parentElement.classList.add("completed");
      } else {
        this.parentElement.classList.remove("completed");
      }
      updateStepProgress(recipe.steps.length);
    });

    stepsList.appendChild(label);
  }

  updateStepProgress(recipe.steps.length);
  renderModalReviews(recipe);
  modal.classList.remove("hidden");
}

function updateStepProgress(totalSteps) {
  var checkboxes = document.querySelectorAll("#modal-steps-list .step-checkbox");
  var checkedCount = 0;

  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) checkedCount++;
  }

  var pct = totalSteps > 0 ? Math.round((checkedCount / totalSteps) * 100) : 0;
  document.getElementById("step-progress-text").textContent =
    checkedCount + " / " + totalSteps + " Steps Completed";
  document.getElementById("step-progress-fill").style.width = pct + "%";

  if (checkedCount === totalSteps && totalSteps > 0) {
    finishBtn.disabled = false;
    finishHint.textContent = "All steps done. Click Finish! to count this dish.";
  } else {
    finishBtn.disabled = true;
    finishHint.textContent = "Check off all steps above to enable Finish!";
  }
}

document.getElementById("close-modal-btn").addEventListener("click", function () {
  modal.classList.add("hidden");
  activeModalRecipeId = null;
});

function getCurrentBadge(count) {
  var current = BADGE_TIERS[0];
  for (var i = 0; i < BADGE_TIERS.length; i++) {
    if (count >= BADGE_TIERS[i].min) {
      current = BADGE_TIERS[i];
    }
  }
  return current;
}

function updateBadgeUI() {
  var current = getCurrentBadge(completedDishesCount);
  document.getElementById("badge-icon").textContent = current.icon;
  document.getElementById("badge-title").textContent = current.title;

  var progressInCycle = completedDishesCount % 5;
  var nextMilestone = Math.floor(completedDishesCount / 5) * 5 + 5;
  var fillPct = (progressInCycle / 5) * 100;

  document.getElementById("badge-progress-fill").style.width = fillPct + "%";
  document.getElementById("badge-meta").textContent =
    completedDishesCount + " dishes done - " + (nextMilestone - completedDishesCount) + " more to next badge";
}

finishBtn.addEventListener("click", function () {
  var prevBadge = getCurrentBadge(completedDishesCount);
  completedDishesCount += 1;
  localStorage.setItem("tirador_completed_count", completedDishesCount);

  var newBadge = getCurrentBadge(completedDishesCount);
  updateBadgeUI();

  if (newBadge.title !== prevBadge.title) {
    showToast("Badge upgraded to " + newBadge.title + "!");
  } else {
    showToast("Dish finished! Total dishes: " + completedDishesCount);
  }

  modal.classList.add("hidden");
});

function renderModalReviews(recipe) {
  var list = document.getElementById("modal-reviews-list");
  if (!recipe.reviews || recipe.reviews.length === 0) {
    list.innerHTML = "<p>No reviews yet.</p>";
    return;
  }

  var html = "";
  for (var i = 0; i < recipe.reviews.length; i++) {
    var rev = recipe.reviews[i];
    html +=
      '<div class="review-card">' +
        '<div class="review-card-top">' +
          "<strong>" + rev.user + "</strong>" +
          '<span class="review-stars-display">' + rev.stars + " / 5 stars</span>" +
        "</div>" +
        "<p>" + rev.comment + "</p>" +
      "</div>";
  }
  list.innerHTML = html;
}

document.getElementById("review-form").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!activeModalRecipeId) return;

  var recipe = null;
  for (var i = 0; i < recipes.length; i++) {
    if (recipes[i].id === activeModalRecipeId) {
      recipe = recipes[i];
      break;
    }
  }
  if (!recipe) return;

  var user = document.getElementById("reviewer-name").value.trim();
  var stars = Number(document.getElementById("review-stars").value);
  var comment = document.getElementById("review-comment").value.trim();

  recipe.reviews.unshift({ user: user, stars: stars, comment: comment });
  localStorage.setItem("tirador_recipes_v5", JSON.stringify(recipes));

  var stats = getRecipeStats(recipe);
  var topBadge = document.getElementById("modal-top-badge");
  if (stats.isTopDish) {
    topBadge.classList.remove("hidden");
  } else {
    topBadge.classList.add("hidden");
  }

  document.getElementById("modal-rating-summary").textContent =
    stats.avg + " / 5.0 (" + stats.count + " reviews)";
  renderModalReviews(recipe);
  renderRecipes();

  this.reset();
  showToast("Review posted!");
});

document.getElementById("create-recipe-form").addEventListener("submit", function (e) {
  e.preventDefault();

  var title = document.getElementById("new-title").value.trim();
  var category = document.getElementById("new-category").value;
  var scrapTag = document.getElementById("new-scrap-tag").value;
  var time = document.getElementById("new-time").value.trim();
  var imageInput = document.getElementById("new-image").value.trim();
  var overview = document.getElementById("new-overview").value.trim();
  var ingredientsRaw = document.getElementById("new-ingredients").value.split("\n");
  var stepsRaw = document.getElementById("new-steps").value.split("\n");
  var safetyCare = document.getElementById("new-safety").value.trim();
  var aftercare = document.getElementById("new-aftercare").value.trim();
  var sourceInput = document.getElementById("new-source").value.trim();

  var ingredients = [];
  for (var i = 0; i < ingredientsRaw.length; i++) {
    var item = ingredientsRaw[i].trim();
    if (item) ingredients.push(item);
  }

  var steps = [];
  for (var j = 0; j < stepsRaw.length; j++) {
    var step = stepsRaw[j].trim();
    if (step) steps.push(step);
  }

  var newRecipe = {
    id: "rec-" + Date.now(),
    title: title,
    category: category,
    scrapTag: scrapTag,
    time: time,
    image: imageInput || "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    overview: overview,
    ingredients: ingredients,
    steps: steps,
    safetyCare: safetyCare,
    aftercare: aftercare,
    sourceText: sourceInput || "Community Submission",
    sourceUrl: sourceInput.indexOf("http") === 0 ? sourceInput : "",
    reviews: []
  };

  recipes.unshift(newRecipe);
  localStorage.setItem("tirador_recipes_v5", JSON.stringify(recipes));
  renderRecipes();

  this.reset();
  showToast("Recipe published!");
  switchView("recipes-view");
});

function showToast(message) {
  var toast = document.getElementById("toast-notification");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(function () {
    toast.classList.add("hidden");
  }, 3500);
}

initCarousel();
updateBadgeUI();
renderRecipes();
