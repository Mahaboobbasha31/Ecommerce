// ===== PRODUCTS =====
const products = [
  { id: 1, name: "Shoes", price: 2000, image: "Images/shoes.jpeg" },
  { id: 2, name: "Watch", price: 1500, image: "Images/watch.jpeg" },
  { id: 3, name: "Headphones", price: 3000, image: "Images/headphones.jpeg" },
  { id: 4, name: "Iphone 17", price: 82000, image: "Images/Iphone17.jpeg" },
  { id: 5, name: "Laptop", price: 49990, image: "Images/laptop.jpeg" },
  {
    id: 6,
    name: "Samsung S25 Ultra",
    price: 145000,
    image: "Images/SamsungS25Ultra.jpeg",
  },
  { id: 7, name: "Sofa", price: 35000, image: "Images/Sofa.jpeg" },
  {
    id: 8,
    name: "Dining Table",
    price: 25000,
    image: "Images/DiningTable.jpeg",
  },
];

// ===== MOBILE MENU =====
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// ===== CART COUNT =====
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.innerText = count;
}

// ===== PRODUCT PAGE =====
const productList = document.getElementById("productList");

function renderProducts(data) {
  productList.innerHTML = "";

  data.forEach((product) => {
    productList.innerHTML += `
      <div class="card">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

if (productList) {
  renderProducts(products);
}

// ===== SEARCH =====
function searchProducts() {
  const value = document.getElementById("searchInput").value.toLowerCase();

  const filtered = products.filter((p) => p.name.toLowerCase().includes(value));

  renderProducts(filtered);
}

// ===== ADD TO CART =====
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find((p) => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    let product = products.find((p) => p.id === id);
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to Cart ✅");
}

// ===== CART PAGE =====
const cartItems = document.getElementById("cartItems");

if (cartItems) displayCart();

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <p>
          <button onclick="changeQty(${item.id}, -1)">-</button>
          ${item.quantity}
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </p>
        <button onclick="removeItem(${item.id})">❌ Remove</button>
      </div>
    `;
  });

  document.getElementById("totalPrice").innerText = "Total: ₹" + total;
}

// ===== REMOVE ITEM =====
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.filter((item) => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

// ===== CHANGE QTY =====
function changeQty(id, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart
    .map((item) => {
      if (item.id === id) item.quantity += change;
      return item;
    })
    .filter((item) => item.quantity > 0);

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

// ===== PAYMENT =====
const payBtn = document.querySelector(".payButton");

if (payBtn) {
  payBtn.onclick = () => {
    alert("Payment Successful 🎉");
    localStorage.removeItem("cart");
    displayCart();
    updateCartCount();
  };
}

// ===== INIT =====
updateCartCount();
