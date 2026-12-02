// Foodie Website JavaScript

// Login Function
function login() {
    alert("Welcome to Foodie Login!");
}

// Signup Function
function signup() {
    alert("Welcome! Your signup process will begin.");
}

// Order Now Function
function orderNow() {
    document.getElementById("restaurants").scrollIntoView({
        behavior: "smooth"
    });
}

// Search Food Function
function searchFood() {
    let location = document.getElementById("location").value.trim();
    let category = document.getElementById("category").value;

    if (location === "") {
        alert("Please enter your location!");
        return;
    }

    filterRestaurants(category);

    alert("Searching food in " + location);
}

// Filter Restaurants
function filterRestaurants(category) {
    let cards = document.querySelectorAll(".restaurant-card");
    let count = 0;

    cards.forEach(function(card) {
        if (category === "all" ||
            card.dataset.category === category) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";
}

// Category Selection
function selectCategory(category) {
    document.getElementById("category").value = category;

    filterRestaurants(category);

    document.getElementById("restaurants").scrollIntoView({
        behavior: "smooth"
    });
}

// Download App Function
function downloadApp() {
    alert("Foodie App coming soon!");
}

console.log("Welcome to Foodie Website!");