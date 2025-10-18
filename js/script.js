// Global array to store cart items
let cart = [];

// --- UTILITY FUNCTIONS ---

/**
 * Calculates and updates the cart totals (subtotal, tax, total).
 */
function updateCartTotals() {
    const TAX_RATE = 0.05; // 5% tax

    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    // Update the DOM elements
    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
    document.getElementById('final-order-total').textContent = total.toFixed(2);
    document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Enable/Disable Checkout Button
    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.disabled = cart.length === 0;
}

/**
 * Renders the items in the cart sidebar.
 */
function renderCart() {
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = ''; // Clear existing items

    cart.forEach(item => {
        const listItem = document.createElement('li');
        listItem.className = 'cart-item';
        listItem.innerHTML = `
            <span>${item.name} (${item.quantity}x)</span>
            <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
        `;
        cartList.appendChild(listItem);
    });

    updateCartTotals();

    // Add event listeners for removal
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.getAttribute('data-id'));
            removeItemFromCart(itemId);
        });
    });
}

// --- CORE CART LOGIC ---

/**
 * Adds an item to the cart or increments its quantity.
 * @param {object} itemDetails - Object with id, name, and price.
 */
function addItemToCart(itemDetails) {
    const existingItem = cart.find(item => item.id === itemDetails.id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...itemDetails, quantity: 1 });
    }

    renderCart();
    toggleCart(true); // Open the cart sidebar
}

/**
 * Decrements or removes an item from the cart.
 * @param {number} id - The ID of the item to remove.
 */
function removeItemFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        const item = cart[itemIndex];
        if (item.quantity > 1) {
            item.quantity--; // Decrement quantity
        } else {
            cart.splice(itemIndex, 1); // Remove item from array
        }
    }

    // Hide checkout details if cart becomes empty
    if (cart.length === 0) {
        document.getElementById('checkout-info').style.display = 'none';
    }

    renderCart();
}

// --- MENU AND CART INTERACTIVITY ---

/**
 * Initializes event listeners for all "Add to Cart" buttons.
 */
function initMenuListeners() {
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemElement = e.target.closest('.menu-item');
            const itemDetails = {
                id: parseInt(itemElement.getAttribute('data-id')),
                name: itemElement.getAttribute('data-name'),
                price: parseFloat(itemElement.getAttribute('data-price'))
            };
            addItemToCart(itemDetails);
        });
    });
}

/**
 * Toggles the visibility of the cart sidebar.
 * @param {boolean} [forceOpen] - Forces the cart to open if true.
 */
function toggleCart(forceOpen = false) {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    const isOpen = sidebar.classList.contains('open');

    if (forceOpen || !isOpen) {
        sidebar.classList.add('open');
        overlay.classList.add('open');
    } else {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
    }
}

// --- CHECKOUT LOGIC (Parts of Checkout) ---

/**
 * Shows the checkout form and hides the "Proceed to Checkout" button.
 */
function showCheckoutDetails() {
    document.getElementById('checkout-info').style.display = 'block';
    document.getElementById('checkout-btn').style.display = 'none';
}

/**
 * Handles the submission of the final order form.
 * @param {Event} e - The form submission event.
 */
function handleCheckout(e) {
    e.preventDefault();
    alert(`Order Placed Successfully! Total: $${document.getElementById('cart-total').textContent.replace('$', '')}. Your order will be ready soon.`);

    // Reset the cart and UI after successful 'checkout'
    cart = [];
    renderCart();
    toggleCart(false);
    document.getElementById('checkout-info').style.display = 'none';
    document.getElementById('checkout-btn').style.display = 'block';
}