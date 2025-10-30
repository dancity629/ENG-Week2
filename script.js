// Products data
const products = [{
        id: 1,
        name: "Adidas Sneakers",
        price: 35000
    },
    {
        id: 2,
        name: "Nike Sneakers",
        price: 42500
    },
    {
        id: 3,
        name: "Nike Airforce",
        price: 38000
    },
    {
        id: 4,
        name: "Air Jordan",
        price: 48000
    },
    {
        id: 5,
        name: "Skate Shoes",
        price: 32000
    },
    {
        id: 6,
        name: "Nike Sneakers",
        price: 42500
    },
];

// Add to cart
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const productElement = button.closest(".product");
        const id = parseInt(productElement.dataset.id);
        addToCart(id);
    });
});

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find((p) => p.id === id);
    const existing = cart.find((item) => item.id === id);

    if (existing) {
        existing.quantity++;
        showToast(`${product.name} quantity updated 🛍️`, "info");
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
        showToast(`${product.name} added to cart 🛒`, "success");
    }

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Display cart
const cartContainer = document.getElementById("cart-items");
if (cartContainer) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty 🛍️</p>";
    } else {
        cart.forEach((item) => {
            total += item.price * item.quantity;
            const div = document.createElement("div");
            div.innerHTML = `
        <h3>${item.name}</h3>
        <p>₦${item.price} x ${item.quantity}</p>
      `;
            cartContainer.appendChild(div);
        });
    }

    document.getElementById("total").textContent = `Total: ₦${total}`;
}

// Clear cart
const clearCart = document.getElementById("clear-cart");
if (clearCart) {
    clearCart.addEventListener("click", () => {
        localStorage.removeItem("cart");
        location.reload();
    });
}

// ----- PRODUCT DETAILS PAGE -----
const productDetailsContainer = document.getElementById("product-details");

if (productDetailsContainer) {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get("id"));

    const product = products.find((p) => p.id === productId);

    if (product) {
        productDetailsContainer.innerHTML = `
      <div class="product-details">
        <img src="images/shoe${product.id}.png" alt="${product.name}">
        <div class="product-details-content">
          <h2>${product.name}</h2>
          <p class="price">₦${product.price}</p>
          <p>
            ${product.name} are high-quality, comfortable shoes perfect for both casual and athletic use. 
            Designed to last and keep you stylish every step of the way!
          </p>
          <button id="details-add-cart">Add to Cart</button>
          <br>
          <a href="index.html">⬅ Back to Home</a>
        </div>
      </div>
    `;

        document
            .getElementById("details-add-cart")
            .addEventListener("click", () => addToCart(product.id));
    } else {
        productDetailsContainer.innerHTML = "<p>Product not found 😢</p>";
    }
}

// Toast notification
// Toast notification function
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = `show ${type}`;

    setTimeout(() => {
        toast.className = toast.className.replace("show", "");
    }, 2500);
}

function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = `show ${type}`;

    setTimeout(() => {
        toast.className = toast.className.replace("show", "");
    }, 2500);
}