const cartItems = document.querySelector("#cart-items");
const cart = JSON.parse(localStorage.getItem("cart") || "[]");
const clearCartButton = document.querySelector("#clear-cart");
const discountForm = document.querySelector("#discount-form");
const discountInput = document.querySelector("#discount-code");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutButton = checkoutForm.querySelector('button[type="submit"]');
const cartMessage = document.querySelector("#cart-message");
const currency = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR"
});
let discountRate = 0;

function showMessage(message) {
    cartMessage.textContent = message;
}

function saveCartAndShow() {
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function changeQuantity(item, amount) {
    item.quantity += amount;

    if (item.quantity <= 0) {
        cart.splice(cart.indexOf(item), 1);
    }

    saveCartAndShow();
}

function removeItem(item) {
    cart.splice(cart.indexOf(item), 1);
    saveCartAndShow();
}

function showCart() {
    cartItems.replaceChildren();

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    } else {
        cart.forEach(item => {
            const product = document.createElement("article");
            product.className = "rounded-lg bg-gray-100 p-4";

            const name = document.createElement("h2");
            name.className = "font-bebas-neue text-xl";
            name.textContent = item.name;

            const price = document.createElement("p");
            price.className = "mt-2 text-sm text-gray-700";
            price.textContent = currency.format(Number(item.price));

            const quantityControls = document.createElement("div");
            quantityControls.className = "mt-3 flex items-center gap-3";

            const decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.className = "cursor-pointer rounded border border-gray-300 px-3 py-1";
            decreaseButton.textContent = "-";
            decreaseButton.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
            decreaseButton.addEventListener("click", () => changeQuantity(item, -1));

            const quantity = document.createElement("span");
            quantity.textContent = String(item.quantity);

            const increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.className = "cursor-pointer rounded border border-gray-300 px-3 py-1";
            increaseButton.textContent = "+";
            increaseButton.setAttribute("aria-label", `Increase quantity of ${item.name}`);
            increaseButton.addEventListener("click", () => changeQuantity(item, 1));

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "cursor-pointer text-sm underline";
            removeButton.textContent = "Remove";
            removeButton.addEventListener("click", () => removeItem(item));

            quantityControls.append(decreaseButton, quantity, increaseButton, removeButton);
            product.append(name, price, quantityControls);
            cartItems.append(product);
        });
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0
    );
    const discount = subtotal * discountRate;
    const total = subtotal - discount;

    document.querySelector("#subtotal").textContent = currency.format(subtotal);
    document.querySelector("#discount-amount").textContent =
        discount > 0 ? `-${currency.format(discount)}` : currency.format(0);
    document.querySelector("#total").textContent = currency.format(total);
    clearCartButton.disabled = cart.length === 0;
    checkoutButton.disabled = cart.length === 0;
}

clearCartButton.addEventListener("click", () => {
    localStorage.removeItem("cart");
    cart.length = 0;
    discountRate = 0;
    showCart();
    showMessage("Your cart has been emptied.");
});

discountForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        showMessage("Add a product before applying a discount.");
        return;
    }

    if (discountInput.value.trim().toLowerCase() === "joost10") {
        discountRate = 0.1;
        showCart();
        showMessage("Discount applied: 10% off.");
    } else {
        discountRate = 0;
        showCart();
        showMessage("That discount code is not valid.");
    }
});

checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        showMessage("Add a product before placing an order.");
        return;
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0
    );
    const discount = subtotal * discountRate;
    const order = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        items: cart.map(item => ({ ...item })),
        subtotal,
        discount,
        total: subtotal - discount
    };
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");

    if (!Array.isArray(orders)) {
        throw new Error("Saved orders must be an array.");
    }

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    cart.length = 0;
    discountRate = 0;
    showCart();
    showMessage(`Order confirmed. Your order number is ${order.id}.`);
});

showCart();