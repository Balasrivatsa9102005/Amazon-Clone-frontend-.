document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    renderCart();
    
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    document.getElementById('cart-items').addEventListener('click', handleCartClick);
    
    const modal = document.getElementById('order-modal');
    if (modal) {
        document.querySelector('.close-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        document.getElementById('continue-shopping-btn').addEventListener('click', () => {
            modal.style.display = 'none';
            window.location.href = 'index.html';
        });
    }
});

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : {};
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

function getAllProducts() {
    if (typeof products !== 'undefined') {
        let allProducts = [];
        Object.values(products).forEach(category => {
            allProducts = allProducts.concat(category);
        });
        return allProducts;
    }
    return [];
}

function renderCart() {
    const cart = getCart();
    const cartItemsDiv = document.getElementById('cart-items');
    const allProducts = getAllProducts();
    
    const cartItems = allProducts
        .filter(product => cart[product.pid] && cart[product.pid] > 0)
        .map(product => ({
            ...product,
            quantity: cart[product.pid]
        }));

    if (cartItems.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any items to your cart yet.</p>
                <a href="index.html" class="shop-btn">Start Shopping</a>
            </div>
        `;
        
        updateSummary(0, 0);
        document.getElementById('checkout-btn').disabled = true;
        return;
    }

    let subtotal = 0;
    let shipping = 0;
    
    cartItemsDiv.innerHTML = `
        <h2>${cartItems.length} ${cartItems.length === 1 ? 'item' : 'items'} in your cart</h2>
        ${cartItems.map(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            if (item.price < 1000) {
                shipping += 50 * item.quantity;
            }
            
            return `
                <div class="cart-item" data-pid="${item.pid}">
                    <img src="${item.image}" alt="${item.name}" class="item-image">
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        <div class="item-brand">${item.brand}</div>
                        <div class="item-price">₹${item.price.toLocaleString()}</div>
                        <div class="quantity-control">
                            <button class="qty-btn decrease" data-pid="${item.pid}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="qty-btn increase" data-pid="${item.pid}">+</button>
                        </div>
                        <button class="remove-btn" data-pid="${item.pid}">Remove</button>
                    </div>
                    <div class="item-total">
                        ₹${itemTotal.toLocaleString()}
                    </div>
                </div>
            `;
        }).join('')}
    `;

    updateSummary(subtotal, shipping);
}

function updateSummary(subtotal, shipping) {
    const total = subtotal + shipping;
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('shipping').textContent = `₹${shipping.toLocaleString()}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString()}`;
    document.getElementById('checkout-btn').disabled = total === 0;
}

function handleCartClick(e) {
    const target = e.target;
    const pid = target.dataset.pid;
    
    if (!pid) return;
    
    const cart = getCart();
    
    if (target.classList.contains('decrease')) {
        if (cart[pid] > 1) {
            cart[pid]--;
        } else {
            delete cart[pid];
        }
    } else if (target.classList.contains('increase')) {
        cart[pid] = (cart[pid] || 0) + 1;
    } else if (target.classList.contains('remove-btn')) {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            delete cart[pid];
        }
    }
    
    saveCart(cart);
}

function checkout() {
    const cart = getCart();
    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    
    if (totalItems === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const allProducts = getAllProducts();
    let totalAmount = 0;
    let items = [];
    let shipping = 0;
    
    allProducts.forEach(product => {
        if (cart[product.pid]) {
            const itemTotal = product.price * cart[product.pid];
            totalAmount += itemTotal;
            if (product.price < 1000) {
                shipping += 50 * cart[product.pid];
            }
            items.push({
                name: product.name,
                quantity: cart[product.pid],
                price: product.price,
                total: itemTotal,
                image: product.image
            });
        }
    });
    
    const finalTotal = totalAmount + shipping;
    
    const orderId = 'ORD' + Date.now();
    const orderDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
    
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('order-date').textContent = orderDate;
    document.getElementById('order-total').textContent = `₹${finalTotal.toLocaleString()}`;
    
    const orderItemsDiv = document.getElementById('order-items');
    orderItemsDiv.innerHTML = items.map(item => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}" class="order-item-image">
            <div class="order-item-details">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-qty">Quantity: ${item.quantity}</div>
                <div class="order-item-price">₹${item.total.toLocaleString()}</div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('order-modal').style.display = 'block';
    
    localStorage.removeItem('cart');
    updateCartCount();
    renderCart();
}