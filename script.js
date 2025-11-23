// Load products from localStorage or initialize with JSON
"use strict" 
let products = JSON.parse(localStorage.getItem('products')) || [];

if (products.length === 0) {
    // Load initial products from JSON
    fetch('products.json')
        .then(response => response.json())
        .then(data => {
            products = data;
            localStorage.setItem('products', JSON.stringify(products));
        })
        .catch(error => console.error('Error loading products:', error));
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Load header and footer
document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    loadFooter();
    updateCartCount();
    
    // Load featured products on index page
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }
});

function loadHeader() {
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header').innerHTML = data;
        });
}

function loadFooter() {
    fetch('footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        });
}

function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    const featuredProducts = products.slice(0, 4); // Show first 4 products
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        featuredContainer.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">₦${product.price}</p>
            <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
    return card;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Product added to cart!');
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Function to save new product
function saveProduct(product) {
    // Generate new ID
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    product.id = newId;
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
}
