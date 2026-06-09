
// -------------------products-----------------------------

const products = [
    { 
        id: 1, 
        name: "Handmade Flower Pot", 
        subtitle: "Pink Colour",
        price: 99, 
        image: "images/1.jpeg" 
    },
    { 
        id: 2, 
        name: "Handmade Curtains Holder", 
        subtitle: "Handmade item",
        price: 59, 
        image: "images/2.jpeg" 
    },
    { 
        id: 3, 
        name: "Pink Flower Keychain", 
        subtitle: "Handmade item",
        price: 29,  
        image: "images/3.jpeg" 
    },
    { 
        id: 4, 
        name: "Sun Flower Keychain", 
        subtitle: "Handmade item",
        price: 20, 
        image: "images/4.jpeg" 
    },
    { 
        id: 5, 
        name: "Keychain", 
        subtitle: "Handmade item",
        price: 20, 
        image: "images/5.jpeg" 
    },
    { 
        id: 6, 
        name: "Cherry Keychain", 
        subtitle: "Handmade item",
        price: 20, 
        image: "images/6.jpeg" 
    },
    {
        id: 7,
        name: "Strawberry Keychain",
        subtitle: "Handmade item",
        price: 20,
        image: "images/7.jpeg"
    },
    {
        id: 8,
        name: "Flower Keychain",
        subtitle: "Handmade item",
        price: 20,
        image: "images/8.jpeg"
    },
    {
        id: 9,
        name: "Sun Flower Port",
        subtitle: "Handmade item",
        price: 99,
        image: "images/9.jpeg"
    }
];

// -------------------end-------------------------------
// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartIcon = document.getElementById('cartIcon');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotalValue = document.getElementById('cartTotalValue');
const checkoutBtn = document.getElementById('checkoutBtn');

const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const closeModal = document.getElementById('closeModal');
const checkoutForm = document.getElementById('checkoutForm');
const shopNowBtn = document.getElementById('shopNowBtn');

// State
let cart = [];
const WHATSAPP_NUMBER = "916351443046"; // Without +

// Initialize
function init() {
    renderProducts();
    loadCartFromStorage();
    updateCartUI();
    setupEventListeners();
}

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="title-row">
                    <div class="product-title">${product.name}</div>
                    <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
                </div>
                <div class="product-subtitle">${product.subtitle}</div>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Bag</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        saveCartToStorage();
        updateCartUI();
        
        // Visual feedback
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
    }
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage();
    updateCartUI();
}

// Update UI
function updateCartUI() {
    // Update count
    cartCount.textContent = cart.length;

    // Update items
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty-msg">Your cart is empty.</p>';
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        cart.forEach((item, index) => {
            total += item.price;
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                    <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    // Update total
    cartTotalValue.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Storage
function saveCartToStorage() {
    localStorage.setItem('madhavCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('madhavCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Add to cart buttons
    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            addToCart(id);
        }
    });

    // Toggle Cart
    cartIcon.addEventListener('click', () => {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('active');
    });

    closeCart.addEventListener('click', closeCartPanel);
    cartOverlay.addEventListener('click', closeCartPanel);

    function closeCartPanel() {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('active');
    }

    // Checkout Modal
    checkoutBtn.addEventListener('click', () => {
        closeCartPanel();
        checkoutModalOverlay.classList.add('active');
    });

    closeModal.addEventListener('click', closeCheckoutModal);
    checkoutModalOverlay.addEventListener('click', (e) => {
        if (e.target === checkoutModalOverlay) closeCheckoutModal();
    });

    function closeCheckoutModal() {
        checkoutModalOverlay.classList.remove('active');
    }

    // Handle Form Submit & WhatsApp Redirect
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value.trim();
        const mobileNo = document.getElementById('mobileNo').value.trim();
        const street = document.getElementById('street').value.trim();
        const city = document.getElementById('city').value.trim();
        const district = document.getElementById('district').value.trim();
        const state = document.getElementById('state').value.trim();
        const pincode = document.getElementById('pincode').value.trim();
        
        if (!fullName || !mobileNo || !street || !city || !district || !state || !pincode) return;

        let total = 0;
        let message = `*New Order to Madhav Creation* 🛍️\n\n`;
        message += `*Customer Details:*\n`;
        message += `Name: ${fullName}\n`;
        message += `Mobile: ${mobileNo}\n`;
        message += `Address: ${street}, ${city}, ${district}, ${state} - ${pincode}\n\n`;
        message += `*Order Details:*\n`;

        // Group items to count quantities
        const itemCounts = {};
        cart.forEach(item => {
            total += item.price;
            if (itemCounts[item.id]) {
                itemCounts[item.id].qty += 1;
            } else {
                itemCounts[item.id] = { ...item, qty: 1 };
            }
        });

        Object.values(itemCounts).forEach(item => {
            message += `- ${item.name} (ID: ${item.id}) x ${item.qty} = ₹${(item.price * item.qty).toLocaleString('en-IN')}\n`;
        });

        message += `\n*Total Amount: ₹${total.toLocaleString('en-IN')}*`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        // Clear cart after order placement intent
        cart = [];
        saveCartToStorage();
        updateCartUI();
        closeCheckoutModal();
        checkoutForm.reset();

        // Redirect
        window.open(whatsappUrl, '_blank');
    });

    // Shop Now Scroll
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', () => {
            document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Upcoming Links
    const upcomingLinks = document.querySelectorAll('.upcoming-link');
    upcomingLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('This page is upcoming! Stay tuned.');
        });
    });
}

// Run
init();



