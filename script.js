// 1. Product Data (12 Items)
const products = [
    { id: 1, name: "Chocolate Fudge Cake", price: 500, img: "🎂", description: "Decadent chocolate cake with rich fudge frosting.", ingredients: "Flour, Sugar, Cocoa, Butter, Eggs, Milk" },
    { id: 2, name: "Butter Croissant", price: 120, img: "🥐", description: "Flaky, buttery, golden-brown French pastry.", ingredients: "Flour, Butter, Sugar, Yeast, Salt, Milk" },
    { id: 3, name: "Sourdough Loaf", price: 150, img: "🍞", description: "Artisan bread with a crisp crust and tangy center.", ingredients: "Flour, Water, Salt, Sourdough Starter" },
    { id: 4, name: "Red Velvet Cupcake", price: 90, img: "🧁", description: "Soft red velvet cake topped with cream cheese frosting.", ingredients: "Flour, Sugar, Cocoa, Buttermilk, Cream Cheese" },
    { id: 5, name: "Macarons (Box of 6)", price: 350, img: "🍪", description: "Assorted almond meringue cookies with ganache.", ingredients: "Almond Flour, Sugar, Egg Whites, Cream, Fruit" },
    { id: 6, name: "Glazed Donut", price: 60, img: "🍩", description: "Classic fried dough ring with a sweet sugar glaze.", ingredients: "Flour, Sugar, Yeast, Milk, Butter, Oil" },
    { id: 7, name: "Blueberry Muffin", price: 80, img: "🧁", description: "Moist muffin packed with fresh blueberries.", ingredients: "Flour, Sugar, Blueberries, Butter, Eggs" },
    { id: 8, name: "Baguette", price: 100, img: "🥖", description: "Long, thin loaf of French bread with a crispy crust.", ingredients: "Flour, Water, Yeast, Salt" },
    { id: 9, name: "Pretzel", price: 70, img: "🥨", description: "Baked pastry knot with a salty, savory flavor.", ingredients: "Flour, Water, Yeast, Salt, Baking Soda" },
    { id: 10, name: "Cheesecake Slice", price: 180, img: "🍰", description: "Rich and creamy cheesecake on a graham crust.", ingredients: "Cream Cheese, Sugar, Eggs, Graham Crackers" },
    { id: 11, name: "Pancakes Stack", price: 200, img: "🥞", description: "Stack of fluffy pancakes served with maple syrup.", ingredients: "Flour, Milk, Eggs, Sugar, Baking Powder" },
    { id: 12, name: "Waffles", price: 190, img: "🧇", description: "Crispy Belgian waffles with deep pockets.", ingredients: "Flour, Milk, Eggs, Butter, Sugar" }
];

// 2. Render Products
function renderProducts() {
    const grid = document.getElementById('product-list');
    if (!grid) return;

    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-img" style="font-size: 50px; cursor: pointer;" onclick="showProductDetails(${p.id})" title="Click for details">${p.img}</div>
            <h3>${p.name}</h3>
            <p>₹${p.price.toFixed(2)}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="buyNow(${p.id})" style="background-color: #4caf50;">Buy Now</button>
        </div>
    `).join('');
}

function showProductDetails(id) {
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    document.getElementById('modal-title').innerText = p.name;
    document.getElementById('modal-desc').innerText = p.description;
    document.getElementById('modal-ing').innerText = "Ingredients: " + p.ingredients;
    document.getElementById('product-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

// 3. Cart Logic
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('bakeryCart')) || [];
    cart.push(id);
    localStorage.setItem('bakeryCart', JSON.stringify(cart));
    updateCartCount();
    alert("Added to cart!");
}

function updateCartCount() {
    const countSpan = document.getElementById('cart-count');
    if (countSpan) {
        let cart = JSON.parse(localStorage.getItem('bakeryCart')) || [];
        countSpan.innerText = cart.length;
    }
}

function buyNow(id) {
    addToCart(id);
    // Set order start time for the progress bar
    localStorage.setItem('orderStartTime', Date.now());
    window.location.href = 'order.html';
}

// 4. Chatbot Logic
function toggleChat() {
    const body = document.getElementById('chat-body');
    body.classList.toggle('hidden');
}

function handleChatKey(e) {
    if (e.key === 'Enter') sendMessage();
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim().toLowerCase();
    if (!text) return;

    // Add user message
    addMessage(input.value, 'user-msg');
    input.value = '';

    // AI Logic
    setTimeout(() => {
        let response = "I'm not sure about that one, but our Chocolate Cake is always a winner!";
        
        if (text.includes('birthday')) {
            response = "Happy Birthday! 🎂 For birthdays, I highly recommend our **Chocolate Fudge Cake** or a box of **Macarons**.";
        } else if (text.includes('anniversary')) {
            response = "Happy Anniversary! ❤️ Nothing says love like our **Red Velvet Cupcakes** or a fancy **Cheesecake Slice**.";
        } else if (text.includes('promotion')) {
            response = "Congrats on the promotion! 🚀 Celebrate with a **Glazed Donut** party or a stack of **Pancakes**!";
        } else if (text.includes('sorry')) {
            response = "Oh no. To say sorry, sweeten the deal with **Macarons** or a warm **Butter Croissant**. 🥐";
        } else if (text.includes('baby shower')) {
            response = "Aww! 👶 For a baby shower, our **Blueberry Muffins** and **Waffles** are crowd favorites.";
        } else if (text.includes('valentine')) {
            response = "Love is in the air! 💘 Grab some **Red Velvet Cupcakes** or share a **Pretzel** (it's shaped like a heart-ish)!";
        } else if (text.includes('marriage')) {
            response = "Wedding bells! 💍 We can cater with **Sourdough Loaves** for the table or a massive **Chocolate Fudge Cake**.";
        }

        addMessage(response, 'bot-msg');
    }, 500);
}

function addMessage(text, className) {
    const body = document.getElementById('chat-body');
    const div = document.createElement('div');
    div.className = `message ${className}`;
    div.innerHTML = text; // innerHTML to allow bold tags
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

// 5. Progress Bar Logic (1 Hour Duration)
function startNewOrder() {
    localStorage.setItem('orderStartTime', Date.now());
    location.reload();
}

function initProgressBar() {
    const bar = document.getElementById('delivery-bar');
    const timeText = document.getElementById('time-remaining');
    
    if (!bar) return;

    const duration = 60 * 60 * 1000; // 1 hour in milliseconds
    
    // Update every second
    setInterval(() => {
        const startTime = parseInt(localStorage.getItem('orderStartTime'));
        
        if (!startTime) {
            bar.style.width = "0%";
            bar.innerText = "No active order";
            timeText.innerText = "";
            return;
        }

        const now = Date.now();
        const elapsed = now - startTime;
        
        if (elapsed >= duration) {
            bar.style.width = "100%";
            bar.innerText = "Delivered!";
            bar.style.backgroundColor = "#2e7d32";
            timeText.innerText = "Enjoy your food!";
        } else {
            const percentage = (elapsed / duration) * 100;
            const remainingMs = duration - elapsed;
            const remainingMins = Math.ceil(remainingMs / 60000);
            
            bar.style.width = percentage + "%";
            bar.innerText = Math.floor(percentage) + "%";
            timeText.innerText = `Arriving in approximately ${remainingMins} minutes`;
        }
    }, 1000);
}

// 6. Cart Page Logic
function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (!container) return;

    const cart = JSON.parse(localStorage.getItem('bakeryCart')) || [];
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
        if (totalEl) totalEl.innerHTML = 'Total: ₹0';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map((id, index) => {
        const product = products.find(p => p.id === id);
        if (!product) return '';
        total += product.price;
        return `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #ccc; padding: 10px 0;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 30px;">${product.img}</div>
                    <div>
                        <strong>${product.name}</strong><br>
                        ₹${product.price}
                    </div>
                </div>
                <button onclick="removeFromCart(${index})" style="background-color: #e53935; margin: 0;">Remove</button>
            </div>
        `;
    }).join('');

    if (totalEl) totalEl.innerHTML = `Total: ₹${total.toFixed(2)}`;
}

function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('bakeryCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('bakeryCart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('bakeryCart')) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    // Calculate total for confirmation
    const total = cart.reduce((acc, id) => {
        const p = products.find(prod => prod.id === id);
        return acc + (p ? p.price : 0);
    }, 0);

    if (confirm(`Proceed to checkout for ₹${total}?`)) {
        localStorage.removeItem('bakeryCart');
        localStorage.setItem('orderStartTime', Date.now());
        window.location.href = 'order.html';
    }
}

// 7. User Auth & Profile Logic
function handleLogin(e) {
    e.preventDefault();
    const name = document.getElementById('u-name').value;
    const email = document.getElementById('u-email').value;
    const address = document.getElementById('u-address').value;

    if (name && email && address) {
        const user = { name, email, address };
        localStorage.setItem('bakeryUser', JSON.stringify(user));
        alert('Logged in successfully!');
        window.location.href = 'profile.html';
    }
}

function renderProfile() {
    const user = JSON.parse(localStorage.getItem('bakeryUser'));
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    const nameEl = document.getElementById('p-name');
    if (nameEl) nameEl.innerText = user.name;
    
    const emailEl = document.getElementById('p-email');
    if (emailEl) emailEl.innerText = user.email;
    
    const addrEl = document.getElementById('p-address');
    if (addrEl) addrEl.innerText = user.address;
}

function logout() {
    localStorage.removeItem('bakeryUser');
    window.location.href = 'login.html';
}

function checkLoginRedirect() {
    const user = JSON.parse(localStorage.getItem('bakeryUser'));
    if (user) {
        window.location.href = 'profile.html';
    }
}

function updateNav() {
    const user = JSON.parse(localStorage.getItem('bakeryUser'));
    const loginLink = document.querySelector('nav a[href="login.html"]');
    if (user && loginLink) {
        loginLink.innerText = "Profile";
        loginLink.href = "profile.html";
    }
}

updateNav();

function copyEmail(e) {
    e.preventDefault();
    const email = "contact@sweetdelights.com";
    navigator.clipboard.writeText(email).then(() => {
        alert("Email copied to clipboard: " + email);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}