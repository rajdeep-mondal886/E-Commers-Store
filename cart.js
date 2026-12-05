const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSummary = document.getElementById("cartSummary");
const checkoutBtn = document.getElementById("checkoutBtn");

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
    const cart = getCart();
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty!</h2>
                <p>Explore our store and add some products.</p>
                <a href="./index.html">Continue Shopping</a>
            </div>
        `;
        cartSummary.style.display = "none";
        return;
    }

    cartSummary.style.display = "flex";

    cart.forEach((item) => {
        cartItems.innerHTML += `
            <article class="cart-item">
                <img src="${item.thumbnail}" alt="${item.title}">
                <div class="item-info">
                    <h3>${item.title}</h3>
                    <p>₹${Number(item.price).toFixed(2)}</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" data-id="${item.id}" data-change="-1">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" data-id="${item.id}" data-change="1">+</button>
                </div>
                <strong>₹${(item.price * item.quantity).toFixed(2)}</strong>
                <button class="remove-btn" data-id="${item.id}">Remove</button>
            </article>
        `;
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `₹${total.toFixed(2)}`;
}

cartItems.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    if (!id) return;

    let cart = getCart();
    const item = cart.find((product) => product.id === id);
    if (!item) return;

    if (e.target.classList.contains("quantity-btn")) {
        item.quantity += Number(e.target.dataset.change);
        if (item.quantity <= 0) {
            cart = cart.filter((product) => product.id !== id);
        }
    }

    if (e.target.classList.contains("remove-btn")) {
        cart = cart.filter((product) => product.id !== id);
    }

    saveCart(cart);
    renderCart();
});

checkoutBtn.addEventListener("click", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        alert("Please login before checkout.");
        location.href = "./login.html";
        return;
    }

    alert("Checkout demo only. No real payment has been processed.");
});

renderCart();
