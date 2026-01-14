const API_URL = 'http://localhost:5000/api';

// DOM Elements
const productGrid = document.querySelector('.product-grid');
const cartCount = document.querySelector('.cart-count');

// Fetch Products
const fetchProducts = async () => {
    try {
        const res = await fetch(`${API_URL}/products`);
        const products = await res.json();
        return products;
    } catch (err) {
        console.error('Error fetching products:', err);
    }
};

// Render Products (Generic)
const renderProducts = (products, container) => {
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toLocaleString()}</p>
                <div class="rating">
                    <i class="fas fa-star"></i> ${product.rating} (${product.numReviews})
                </div>
                <button class="btn btn-primary add-to-cart" onclick="addToCart('${product._id}')">Add to Cart</button>
            </div>
        </div>
    `).join('');
};

// Add to Cart Logic (Local Storage for now)
const addToCart = (id) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(x => x.product === id);
    if (item) {
        item.qty++;
    } else {
        cart.push({ product: id, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Product added to cart');
};

const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    // Assuming there's a cart count badge
    // document.querySelector('.cart-badge').innerText = count;
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // Check if on shop page
    if (document.querySelector('.shop-page .product-grid')) {
        fetchProducts().then(products => {
            renderProducts(products, document.querySelector('.shop-page .product-grid'));
        });
    }
});
