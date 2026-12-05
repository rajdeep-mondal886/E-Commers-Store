const container = document.getElementById("container");
const searchInput = document.getElementById("productSearch");
const searchBtn = document.getElementById("searchBtn");
const cartCount = document.getElementById("cartCount");
const navLinks = document.getElementById("navLinks");

let allProducts = [];

// Update navbar according to login status
function updateNavbar() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (currentUser) {
        navLinks.innerHTML = `
            <a href="./profile.html">My Profile</a>
            <button class="logout-nav-btn" id="logoutBtn">Logout</button>
        `;
    } else {
        navLinks.innerHTML = `
            <a href="./login.html">Login</a>
            <a href="./registration.html" class="register-btn">Registration</a>
        `;
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Fetch Products
async function getApi() {
    try {
        const result = await fetch("https://dummyjson.com/products");
        const res = await result.json();
        allProducts = res.products;
        displayProducts(allProducts);
    } catch (error) {
        container.innerHTML = `<h2 class="no-result">Unable to load products. Please try again.</h2>`;
        console.error(error);
    }
}

// Display Products
function displayProducts(products) {
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = `<h2 class="no-result">No Products Found!</h2>`;
        return;
    }

    products.forEach((items) => {
        container.innerHTML += `
            <div class="card">
                <img src="${items.thumbnail}" alt="${items.title}">
                <h2>${items.title}</h2>
                <h3>${items.category}</h3>
                <p>₹${items.price}</p>
                <div class="product-actions">
                    <button class="add-cart-btn" data-id="${items.id}">Add to Cart</button>
                    <button class="buy-btn" data-id="${items.id}">Buy Now</button>
                </div>
            </div>
        `;
    });
}

// Search by product name or category
function searchProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const filteredProducts = allProducts.filter((items) =>
        items.title.toLowerCase().includes(searchValue) ||
        items.category.toLowerCase().includes(searchValue)
    );
    displayProducts(filteredProducts);
}

searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("input", searchProducts);

// Add product to cart
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Handle product buttons and navbar logout
container.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;

    const productId = Number(button.dataset.id);
    const product = allProducts.find((item) => item.id === productId);
    if (!product) return;

    if (button.classList.contains("add-cart-btn")) {
        addToCart(product);
        alert(`${product.title} added to cart!`);
    }

    if (button.classList.contains("buy-btn")) {
        addToCart(product);
        location.href = "./cart.html";
    }
});

navLinks.addEventListener("click", (e) => {
    if (e.target.id === "logoutBtn") {
        localStorage.removeItem("currentUser");
        updateNavbar();
        alert("You have been logged out.");
    }
});

updateNavbar();
updateCartCount();
getApi();
