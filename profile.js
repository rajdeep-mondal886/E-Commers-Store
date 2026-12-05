const profileEmail = document.getElementById("profileEmail");
const profileCartCount = document.getElementById("profileCartCount");
const avatar = document.getElementById("avatar");
const logoutBtn = document.getElementById("logoutBtn");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    alert("Please login to view your profile.");
    location.href = "./login.html";
} else {
    profileEmail.textContent = currentUser.emailvalue;
    avatar.textContent = currentUser.emailvalue.charAt(0).toUpperCase();

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    profileCartCount.textContent = itemCount;
}

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    alert("You have been logged out.");
    location.href = "./index.html";
});
