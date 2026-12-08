const productContainer = document.querySelector("#products");
const searchForm = document.querySelector('form[role="search"]');
const searchInput = document.querySelector('input[name="q"]');
let products = [];
const urlParams = new URLSearchParams(window.location.search);
const initialQuery = urlParams.get("q") || "";
searchInput.value = initialQuery;


function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingProduct = cart.find(item => item.name === product.name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    document.querySelector("#cart-count").textContent =
        `CART (${totalItems})`;
}

updateCartCount();

function showProducts(list) {
    productContainer.replaceChildren();

    list.forEach(product => {
        const card = document.createElement("article");
        card.className = "overflow-hidden rounded-lg bg-gray-100";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.className = "h-64 w-full bg-white object-contain p-6";

        const details = document.createElement("div");
        details.className = "p-4";

        const name = document.createElement("h2");
        name.className = "font-bebas-neue text-xl";
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "mt-2 text-sm text-gray-700";
        price.textContent = "€ " + product.price;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "cursor-pointer";
        button.textContent = "Add to cart";
        button.className = "cursor-pointer rounded border border-gray-300 px-3 py-1"
        let resetMessage;
        button.addEventListener("click", () => {
            addToCart(product);
            button.textContent = "Added to cart";

            clearTimeout(resetMessage);
            resetMessage = setTimeout(() => {
                button.textContent = "Add to cart";
            }, 1000);
        });

        details.append(name, price, button);
        card.append(image, details);
        productContainer.append(card);
    });
}

function searchProducts(query) {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = products.filter(product =>
        product.name.toLowerCase().includes(normalizedQuery)
    );

    showProducts(matches);
}

const savedProducts = localStorage.getItem("products");

if (savedProducts !== null) {
    products = JSON.parse(savedProducts);
    searchProducts(initialQuery);
} else {
    fetch("products.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Products could not be loaded.");
            }
            return response.json();
        })
        .then(data => {
            products = data;
            localStorage.setItem("products", JSON.stringify(products));
            searchProducts(initialQuery);
        })
        .catch(error => {
            console.error(error);
            productContainer.textContent = "Could not load products.";
        });
}

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    searchProducts(searchInput.value);
});