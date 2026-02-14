// ===========================
// PRODUCT DATABASE
// ===========================
const allProducts = [
    {
        id: 1,
        name: "Red Apples",
        price: 4.99,
        category: "fruits",
        emoji: "🍎",
        description: "Fresh, crispy red apples per kg"
    },
    {
        id: 2,
        name: "Bananas",
        price: 2.99,
        category: "fruits",
        emoji: "🍌",
        description: "Sweet and ripe bananas per bunch"
    },
    {
        id: 3,
        name: "Oranges",
        price: 3.99,
        category: "fruits",
        emoji: "🍊",
        description: "Juicy oranges per kg"
    },
    {
        id: 4,
        name: "Grapes",
        price: 5.99,
        category: "fruits",
        emoji: "🍇",
        description: "Sweet purple grapes per bunch"
    },
    {
        id: 5,
        name: "Carrots",
        price: 1.99,
        category: "vegetables",
        emoji: "🥕",
        description: "Fresh carrots per kg"
    },
    {
        id: 6,
        name: "Broccoli",
        price: 3.49,
        category: "vegetables",
        emoji: "🥦",
        description: "Fresh green broccoli per piece"
    },
    {
        id: 7,
        name: "Tomatoes",
        price: 2.49,
        category: "vegetables",
        emoji: "🍅",
        description: "Ripe tomatoes per kg"
    },
    {
        id: 8,
        name: "Cucumbers",
        price: 1.49,
        category: "vegetables",
        emoji: "🥒",
        description: "Fresh cucumbers per piece"
    }
];

// ===========================
// SHOPPING CART
// ===========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count display
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Add to cart
function addToCart(productName, price) {
    cart.push({
        name: productName,
        price: price,
        id: Date.now()
    });

    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Show feedback
    alert(`${productName} added to cart! Total items: ${cart.length}`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Display cart
function displayCart() {
    const cartContainer = document.getElementById('cartContainer');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    let total = 0;
    cartContainer.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');

    cartContainer.innerHTML += `<div class="cart-total"><strong>Total: $${total.toFixed(2)}</strong></div>`;
}

// ===========================
// PRODUCTS DISPLAY
// ===========================
function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<p>No products found</p>';
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p class="description">${product.description}</p>
            <button class="btn btn-secondary" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
        </div>
    `).join('');
}

// Filter products
function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        const filtered = allProducts.filter(product => product.category === category);
        displayProducts(filtered);
    }
}

// ===========================
// LOGIN FUNCTIONALITY
// ===========================
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('loginMessage');

    // Simple validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    // Email validation
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    // Password length validation
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }

    // Simulate successful login
    const user = {
        email: email,
        loginTime: new Date().toLocaleString(),
        rememberMe: document.getElementById('remember').checked
    };

    localStorage.setItem('user', JSON.stringify(user));
    showMessage('Login successful! Redirecting...', 'success');

    // Redirect after 1.5 seconds
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message
function showMessage(message, type) {
    const messageDiv = document.getElementById('loginMessage');
    if (!messageDiv) return;

    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';

    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Check if user is logged in
function checkLogin() {
    const user = localStorage.getItem('user');
    const loginMessage = document.getElementById('loginMessage');

    if (user && loginMessage) {
        const userData = JSON.parse(user);
        showMessage(`Welcome back! Last login: ${userData.loginTime}`, 'success');
    }
}

// Logout
function logout() {
    localStorage.removeItem('user');
    alert('You have been logged out');
    window.location.href = 'index.html';
}

// ===========================
// INITIALIZATION
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count on page load
    updateCartCount();

    // Check login on page load
    checkLogin();

    // Display user info if logged in
    const user = localStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        console.log('User logged in:', userData.email);
    }
});

// ===========================
// SEARCH FUNCTIONALITY (OPTIONAL)
// ===========================
function searchProducts(query) {
    const searchQuery = query.toLowerCase();
    const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery)
    );
    displayProducts(filtered);
}

// ===========================
// SORT FUNCTIONALITY (OPTIONAL)
// ===========================
function sortProducts(sortBy) {
    let sorted = [...allProducts];

    if (sortBy === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(sorted);
}

// ===========================
// UTILITY FUNCTIONS
// ===========================
function calculateCartTotal() {
    return cart.reduce((total, item) => total + item.price, 0);
}

function getCartItemCount() {
    return cart.length;
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert('Cart cleared!');
    }
}

// Log cart info
function printCartInfo() {
    console.log('Cart Items:', cart);
    console.log('Cart Total:', calculateCartTotal());
    console.log('Item Count:', getCartItemCount());
}
