// Initialize data
let currentUser = null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = JSON.parse(localStorage.getItem('products')) || [];
let traderProducts = JSON.parse(localStorage.getItem('traderProducts')) || { seeds: [], samplings: [], bonsai: [], flowers: [] };
let equipmentProducts = JSON.parse(localStorage.getItem('equipmentProducts')) || { tractors: [], plows: [], irrigation: [] };
let landListings = JSON.parse(localStorage.getItem('landListings')) || { rent: [], lease: [], sale: [] };

// Sample data
if (products.length === 0) {
  products = [
    { id: 1, name: 'Apples', price: 2.5, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b27c91?w=400', owner: 'John Doe', released: '2024-10-10' },
    { id: 2, name: 'Bananas', price: 1.2, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', owner: 'Mary Lee', released: '2024-09-15' },
    { id: 3, name: 'Tomatoes', price: 3.0, image: 'https://images.unsplash.com/photo-1546470427-e26264be0b6a?w=400', owner: 'Raj Kumar', released: '2024-11-01' },
    { id: 4, name: 'Rice', price: 1.8, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', owner: 'Priya Sharma', released: '2024-08-25' },
    { id: 5, name: 'Milk', price: 2.2, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400', owner: 'Vikram Singh', released: '2024-11-05' }
  ];
  localStorage.setItem('products', JSON.stringify(products));
}

// Section Navigation
function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(sectionId).classList.add('active');
  
  if (sectionId === 'customer') {
    renderCustomerProducts();
    updateCartTotal();
  } else if (sectionId === 'trader') {
    renderTraderProducts();
  } else if (sectionId === 'equipment') {
    renderEquipmentProducts();
  } else if (sectionId === 'land') {
    renderLandListings();
  }
}

// Tab Switching
function switchTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
  event.target.classList.add('active');
  document.getElementById(tabId).classList.remove('hidden');
}

// Login/Signup
function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;
  
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    currentUser = user;
    alert('Login successful!');
    showSection('customer');
  } else {
    alert('Invalid credentials. Try signing up first!');
  }
}

function handleSignup(e) {
  e.preventDefault();
  const user = {
    username: document.getElementById('signup-username').value,
    email: document.getElementById('signup-email').value,
    password: document.getElementById('signup-password').value,
    role: document.getElementById('signup-role').value
  };
  
  let users = JSON.parse(localStorage.getItem('users')) || [];
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
  
  currentUser = user;
  alert('Sign up successful!');
  showSection('customer');
}

// Customer Products
function renderCustomerProducts() {
  const container = document.getElementById('customer-products');
  container.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300'">
      <h3>${product.name}</h3>
      <p class="price">$${product.price}</p>
      <p>Owner: ${product.owner}</p>
      <p>Released: ${product.released}</p>
      <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join('');
}

function searchProducts() {
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
  const container = document.getElementById('customer-products');
  container.innerHTML = filtered.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300'">
      <h3>${product.name}</h3>
      <p class="price">$${product.price}</p>
      <p>Owner: ${product.owner}</p>
      <p>Released: ${product.released}</p>
      <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join('');
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartTotal();
    alert(`${product.name} added to cart!`);
  }
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cart-total').textContent = total.toFixed(2);
}

function showCheckout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  showSection('checkout');
  renderCheckout();
}

function renderCheckout() {
  const container = document.getElementById('checkout-items');
  container.innerHTML = cart.map(item => `
    <div class="product-card">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/300'">
      <h3>${item.name}</h3>
      <p class="price">$${item.price}</p>
    </div>
  `).join('');
  
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const gst = subtotal * 0.1;
  const total = subtotal + gst + 5 + 10;
  
  document.getElementById('checkout-subtotal').textContent = subtotal.toFixed(2);
  document.getElementById('checkout-gst').textContent = gst.toFixed(2);
  document.getElementById('checkout-total').textContent = total.toFixed(2);
}

function selectPayment(method) {
  document.querySelectorAll('.payment-method').forEach(el => el.style.borderColor = 'transparent');
  event.target.closest('.payment-method').style.borderColor = '#667eea';
}

function confirmOrder() {
  alert('Order confirmed! Thank you for your purchase.');
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  showSection('customer');
}

// Trader Products
function switchTraderTab(category) {
  document.querySelectorAll('.trader-category').forEach(el => el.classList.add('hidden'));
  document.getElementById(category).classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
}

function renderTraderProducts() {
  ['seeds', 'samplings', 'bonsai', 'flowers'].forEach(category => {
    const container = document.getElementById(`${category}-list`);
    const items = traderProducts[category] || [];
    container.innerHTML = items.length > 0 ? items.map(item => `
      <div class="product-card">
        <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/300'">
        <h3>${item.title}</h3>
        <p class="price">₹${item.price}</p>
        <p>Location: ${item.location}</p>
      </div>
    `).join('') : '<p>No products yet. Add your first product!</p>';
  });
}

function showAddProductForm(type) {
  const modal = document.getElementById('add-product-modal');
  const title = document.getElementById('modal-title');
  const categorySelect = document.getElementById('product-category');
  
  title.textContent = type === 'trader' ? 'Add Trading Product' : 'Add Equipment';
  
  categorySelect.innerHTML = type === 'trader' 
    ? '<option value="seeds">Seeds</option><option value="samplings">Samplings</option><option value="bonsai">Bonsai Trees</option><option value="flowers">Flowers</option>'
    : '<option value="tractors">Tractors</option><option value="plows">Plows</option><option value="irrigation">Irrigation Systems</option>';
  
  modal.style.display = 'block';
  modal.dataset.type = type;
}

function addProduct(e) {
  e.preventDefault();
  const modal = document.getElementById('add-product-modal');
  const type = modal.dataset.type;
  const category = document.getElementById('product-category').value;
  const product = {
    title: document.getElementById('product-title').value,
    price: document.getElementById('product-price').value,
    location: document.getElementById('product-location').value,
    image: document.getElementById('product-image').value
  };
  
  if (type === 'trader') {
    if (!traderProducts[category]) traderProducts[category] = [];
    traderProducts[category].push(product);
    localStorage.setItem('traderProducts', JSON.stringify(traderProducts));
    renderTraderProducts();
  } else if (type === 'equipment') {
    if (!equipmentProducts[category]) equipmentProducts[category] = [];
    equipmentProducts[category].push(product);
    localStorage.setItem('equipmentProducts', JSON.stringify(equipmentProducts));
    renderEquipmentProducts();
  } else if (type === 'land') {
    product.area = document.getElementById('product-area').value;
    if (!landListings[category]) landListings[category] = [];
    landListings[category].push(product);
    localStorage.setItem('landListings', JSON.stringify(landListings));
    renderLandListings();
  }
  
  closeModal();
  alert('Added successfully!');
}

function closeModal() {
  document.getElementById('add-product-modal').style.display = 'none';
  document.getElementById('add-product-form').reset();
}

// Equipment Products
function switchEquipmentTab(category) {
  document.querySelectorAll('.equipment-category').forEach(el => el.classList.add('hidden'));
  document.getElementById(category).classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
}

function renderEquipmentProducts() {
  ['tractors', 'plows', 'irrigation'].forEach(category => {
    const container = document.getElementById(`${category}-list`);
    const items = equipmentProducts[category] || [];
    container.innerHTML = items.length > 0 ? items.map(item => `
      <div class="product-card">
        <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/300'">
        <h3>${item.title}</h3>
        <p class="price">₹${item.price}</p>
        <p>Location: ${item.location}</p>
      </div>
    `).join('') : '<p>No equipment yet. Add your first equipment!</p>';
  });
}

// Land Listings
function switchLandTab(category) {
  document.querySelectorAll('.land-category').forEach(el => el.classList.add('hidden'));
  document.getElementById(category).classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
}

function renderLandListings() {
  ['rent', 'lease', 'sale'].forEach(category => {
    const container = document.getElementById(`${category}-lands`);
    const items = landListings[category] || [];
    container.innerHTML = items.length > 0 ? items.map(item => `
      <div class="product-card">
        <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/300'">
        <h3>${item.title}</h3>
        <p class="price">₹${item.price}</p>
        <p>Location: ${item.location}</p>
        <p>Area: ${item.area} sq km</p>
      </div>
    `).join('') : '<p>No listings yet. Add your first listing!</p>';
  });
}

function showAddLandForm() {
  const modal = document.getElementById('add-product-modal');
  const title = document.getElementById('modal-title');
  const categorySelect = document.getElementById('product-category');
  
  title.textContent = 'Add Land Listing';
  categorySelect.innerHTML = '<option value="rent">For Rent</option><option value="lease">For Lease</option><option value="sale">For Sale</option>';
  
  const form = document.getElementById('add-product-form');
  let areaField = document.getElementById('product-area');
  if (!areaField) {
    const areaGroup = document.createElement('div');
    areaGroup.className = 'form-group';
    areaGroup.innerHTML = '<label>Area (sq km)</label><input type="number" id="product-area" required>';
    const submitBtn = form.querySelector('button[type="submit"]');
    form.insertBefore(areaGroup, submitBtn);
  }
  
  modal.style.display = 'block';
  modal.dataset.type = 'land';
}

// Calculator
let calcValue = null;
let calcCurrentOperator = null;
let calcWaitingForOperand = false;

function calcNumber(num) {
  const display = document.getElementById('calc-display');
  if (calcWaitingForOperand) {
    display.value = num;
    calcWaitingForOperand = false;
  } else {
    display.value = display.value === '0' ? num : display.value + num;
  }
}

function calcOperator(op) {
  const display = document.getElementById('calc-display');
  const inputValue = parseFloat(display.value);
  
  if (calcValue === null) {
    calcValue = inputValue;
  } else if (calcCurrentOperator) {
    const result = calcCalculate();
    display.value = String(result);
    calcValue = result;
  }
  
  calcWaitingForOperand = true;
  calcCurrentOperator = op;
}

function calcCalculate() {
  const display = document.getElementById('calc-display');
  const inputValue = parseFloat(display.value);
  
  if (calcCurrentOperator === '+') {
    return calcValue + inputValue;
  } else if (calcCurrentOperator === '-') {
    return calcValue - inputValue;
  } else if (calcCurrentOperator === '*') {
    return calcValue * inputValue;
  } else if (calcCurrentOperator === '/') {
    return calcValue / inputValue;
  } else if (calcCurrentOperator === '%') {
    return calcValue % inputValue;
  }
  
  return inputValue;
}

function calcEquals() {
  const display = document.getElementById('calc-display');
  const inputValue = parseFloat(display.value);
  
  if (calcValue === null) {
    return;
  }
  
  if (calcCurrentOperator) {
    const result = calcCalculate();
    display.value = String(result);
    calcValue = null;
    calcCurrentOperator = null;
    calcWaitingForOperand = true;
  }
}

function calcClear() {
  document.getElementById('calc-display').value = '0';
  calcValue = null;
  calcCurrentOperator = null;
  calcWaitingForOperand = false;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderCustomerProducts();
  renderTraderProducts();
  renderEquipmentProducts();
  renderLandListings();
  updateCartTotal();
});

