
// Restaurant Menu and Billing System V2

const foodItems = [
    { id: 1, name: "Paneer Butter Masala", price: 200 },
    { id: 2, name: "Veg Biryani", price: 180 },
    { id: 3, name: "Masala Dosa", price: 120 },
    { id: 4, name: "Veg Fried Rice", price: 160 },
    { id: 5, name: "Chicken Curry", price: 250 },
    { id: 6, name: "Mutton Biryani", price: 300 },
    { id: 7, name: "Chicken Burger", price: 180 },
    { id: 8, name: "Chicken Fried Rice", price: 220 }
];

const GST_RATE = 0;

let cart = JSON.parse(localStorage.getItem("restaurantCart")) || [];

// Add item to cart
function addToCart(id) {
    const food = foodItems.find(item => item.id === id);

    if (!food) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
}

// Increase item quantity
function increaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    saveCart();
    displayCart();
}

// Decrease item quantity
function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(food => food.id !== id);
        }
    }

    saveCart();
    displayCart();
}

// Remove individual item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    displayCart();
}

// Clear entire cart
function clearCart() {
    cart = [];

    saveCart();
    displayCart();
}

// Save cart in Local Storage
function saveCart() {
    localStorage.setItem("restaurantCart", JSON.stringify(cart));
}

// Calculate totals
function calculateTotals() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const gst = subtotal * GST_RATE / 100;
    const grandTotal = subtotal + gst;

    return {
        subtotal,
        gst,
        grandTotal
    };
}

// Display shopping cart
function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        emptyCart.style.display = "block";
    } else {
        emptyCart.style.display = "none";
    }

    cart.forEach(item => {
        const cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        const itemDetails = document.createElement("div");

        const itemName = document.createElement("h4");
        itemName.textContent = item.name;

        const itemPrice = document.createElement("p");
        itemPrice.textContent =
            `₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`;

        itemDetails.append(itemName, itemPrice);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decreaseBtn = document.createElement("button");
        decreaseBtn.textContent = "−";
        decreaseBtn.addEventListener("click", () => decreaseQuantity(item.id));

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increaseBtn = document.createElement("button");
        increaseBtn.textContent = "+";
        increaseBtn.addEventListener("click", () => increaseQuantity(item.id));

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove-btn";
        removeBtn.addEventListener("click", () => removeItem(item.id));

        controls.append(
            decreaseBtn,
            quantity,
            increaseBtn,
            removeBtn
        );

        cartRow.append(itemDetails, controls);
        cartItems.appendChild(cartRow);
    });

    updateSummary();
}

// Update cart summary
function updateSummary() {
    const totals = calculateTotals();

    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("cartCount").textContent = count;
    document.getElementById("subtotal").textContent =
        totals.subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        totals.gst.toFixed(2);

    document.getElementById("grandTotal").textContent =
        totals.grandTotal.toFixed(2);

    document.getElementById("billLink").style.pointerEvents =
        cart.length === 0 ? "none" : "auto";

    document.getElementById("billLink").style.opacity =
        cart.length === 0 ? "0.5" : "1";
}

// Connect menu buttons
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
        const id = Number(button.dataset.id);
        addToCart(id);
    });
});

// Connect clear cart button
document.getElementById("clearCart").addEventListener(
    "click",
    clearCart
);

// Show saved cart when page loads
displayCart();
