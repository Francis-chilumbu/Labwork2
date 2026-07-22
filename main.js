import { Product, gradeOf } from './product.js';

// ====== PART 01 & 02: Fetch Users ======
async function fetchUsers() {
    const loadingEl = document.getElementById('loading-message');
    const errorEl = document.getElementById('error-message');
    const usersContainer = document.getElementById('users-container');
    
    try {
        loadingEl.style.display = 'block';
        errorEl.classList.add('hidden');
        usersContainer.innerHTML = '';

        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        
        loadingEl.style.display = 'none';
        renderUsers(users);
        
    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.classList.remove('hidden');
        errorEl.textContent = `❌ ${error.message}. Please try again later.`;
        console.error('Fetch error:', error);
    }
}

function renderUsers(users) {
    const container = document.getElementById('users-container');
    container.innerHTML = users.map(user => `
        <div class="user-card">
            <h3>${user.name}</h3>
            <p>📧 ${user.email}</p>
            <p>🏢 ${user.company.name}</p>
        </div>
    `).join('');
}

// ====== PART 03 & 04: Products ======
function createProducts() {
    return [
        new Product('Wireless Headphones', 89.99),
        new Product('Stainless Steel Water Bottle', 24.50),
        new Product('Premium Coffee Beans', 15.75),
        new Product('Bluetooth Speaker', 129.99),
        new Product('USB-C Cable', 8.99)
    ];
}

function renderProducts(products) {
    const container = document.getElementById('products-container');
    
    container.innerHTML = products.map((product, index) => {
        const priceWithTax = product.withTax();
        const grade = gradeOf(product);
        
        return `
            <div class="product-card" data-index="${index}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <p class="tax-info">+ 16% Tax: $${product.getTaxAmount().toFixed(2)}</p>
                <p class="total-price"><strong>Total: $${priceWithTax.toFixed(2)}</strong></p>
                <p class="grade-badge">${grade}</p>
                <button class="add-to-cart" data-product-index="${index}">
                    🛒 Add to Cart
                </button>
            </div>
        `;
    }).join('');

    // Add event listeners to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}

// ====== PART 05 & 06: Cart with localStorage ======
let cart = [];

function loadCart() {
    const saved = localStorage.getItem('cart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch {
            cart = [];
        }
    }
    renderCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function handleAddToCart(event) {
    const button = event.currentTarget;
    const productIndex = parseInt(button.dataset.productIndex);
    const products = createProducts();
    const product = products[productIndex];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.name === product.name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    saveCart();
    // Visual feedback
    button.textContent = '✅ Added!';
    setTimeout(() => {
        button.textContent = '🛒 Add to Cart';
    }, 1500);
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const totalLargeEl = document.getElementById('cart-total-large');
    
    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-cart">🛒 Your cart is empty</p>`;
        totalEl.textContent = 'Cart Total: $0.00';
        totalLargeEl.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    container.innerHTML = cart.map((item, index) => {
        const subtotal = item.price * item.quantity;
        const tax = subtotal * 0.16;
        const totalWithTax = subtotal + tax;
        total += totalWithTax;
        
        return `
            <div class="cart-item">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-quantity">
                    <button class="quantity-btn" data-action="decrease" data-index="${index}">−</button>
                    ${item.quantity}
                    <button class="quantity-btn" data-action="increase" data-index="${index}">+</button>
                </span>
                <span class="cart-item-price">$${totalWithTax.toFixed(2)} (incl. tax)</span>
                <button class="remove-btn" data-index="${index}">✕</button>
            </div>
        `;
    }).join('');
    
    // Add event listeners for cart controls
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });
    
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', handleRemoveItem);
    });
    
    // Update totals
    totalEl.textContent = `Cart Total: $${total.toFixed(2)}`;
    totalLargeEl.textContent = `$${total.toFixed(2)}`;
}

function handleQuantityChange(event) {
    const button = event.currentTarget;
    const index = parseInt(button.dataset.index);
    const action = button.dataset.action;
    
    if (action === 'increase') {
        cart[index].quantity += 1;
    } else if (action === 'decrease') {
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            cart.splice(index, 1);
        }
    }
    
    saveCart();
}

function handleRemoveItem(event) {
    const index = parseInt(event.currentTarget.dataset.index);
    cart.splice(index, 1);
    saveCart();
}

// Clear cart functionality
document.getElementById('clear-cart')?.addEventListener('click', () => {
    if (confirm('Clear all items from cart?')) {
        cart = [];
        saveCart();
    }
});

// ====== Initialize App ======
async function init() {
    // Load cart from localStorage
    loadCart();
    
    // Fetch and display users
    await fetchUsers();
    
    // Create and display products
    const products = createProducts();
    renderProducts(products);
}

// Start the app
init();