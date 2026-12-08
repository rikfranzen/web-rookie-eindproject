const productList = document.querySelector("#admin-products");
const productForm = document.querySelector("#product-form");
const nameInput = document.querySelector("#product-name");
const priceInput = document.querySelector("#product-price");
const imageInput = document.querySelector("#product-image");
const resetButton = document.querySelector("#reset-products");
const orderList = document.querySelector("#admin-orders");
const submitButton = productForm.querySelector('button[type="submit"]');
let editingProduct = null;
let products = [];

async function loadProducts() {
    const savedProducts = localStorage.getItem("products");

    if (savedProducts !== null) {
        return JSON.parse(savedProducts);
    }

    const response = await fetch("products.json");

    if (!response.ok) {
        throw new Error("Products could not be loaded.");
    }

    const data = await response.json();
    localStorage.setItem("products", JSON.stringify(data));

    return data;
}

loadProducts()
    .then(data => {
        products = data;
        showProducts(products);
    })
    .catch(error => console.error(error));

function showProducts(list) {
    productList.replaceChildren();

    list.forEach(product => {
        const card = document.createElement("article");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "€ " + product.price;

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.className = "cursor-pointer rounded border border-gray-300 px-3 py-1";

        editButton.addEventListener("click", () => {
            editingProduct = product;
            nameInput.value = product.name;
            priceInput.value = product.price;
            imageInput.value = product.image;
            submitButton.textContent = "Save changes";
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "delete";
        deleteButton.className = "cursor-pointer rounded border border-gray-300 px-3 py-1";

        deleteButton.addEventListener("click", () => {
            products = products.filter(savedProduct => savedProduct !== product);
            localStorage.setItem("products", JSON.stringify(products));
            showProducts(products);
        });

        card.append(name, price, editButton, deleteButton);
        productList.append(card);
    });
}

function showOrders() {
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orderList.replaceChildren();

    if (orders.length === 0) {
        orderList.textContent = "No orders yet.";
        return;
    }

    orders.forEach(order => {
        const card = document.createElement("article");

        const title = document.createElement("h3");
        title.textContent = "Order #" + order.id;

        const date = document.createElement("p");
        date.textContent = new Date(order.createdAt).toLocaleString("nl-NL");

        const items = document.createElement("p");
        items.textContent = order.items
            .map(item => item.name + " x " + item.quantity)
            .join(", ");

        const total = document.createElement("p");
        total.textContent = "total €" + order.total;

        card.append(title, date, items, total);
        orderList.append(card);
    });
}

showOrders();

productForm.addEventListener("submit", event => {
    event.preventDefault();

    const productData = {
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
        image: imageInput.value.trim()
    };

    if (editingProduct) {
        editingProduct.name = productData.name;
        editingProduct.price = productData.price;
        editingProduct.image = productData.image;
    } else {
        products.push(productData);
    }

    localStorage.setItem("products", JSON.stringify(products));
    showProducts(products);
    productForm.reset();

    editingProduct = null;
    submitButton.textContent = "Add product";
});

resetButton.addEventListener("click", async () => {
    const response = await fetch("products.json");
    if (!response.ok) {
        throw new Error("Original products could not be loaded.");
    }

    products = await response.json();
    localStorage.setItem("products", JSON.stringify(products));
    showProducts(products);
});