
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    price: 14500000,
    oldPrice: 16000000,
    category: "telefon",
    rating: "⭐ 4.9",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 9500000,
    oldPrice: 11000000,
    category: "telefon",
    rating: "⭐ 4.8",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
  },
  {
    id: 3,
    name: "Simsiz quloqchin",
    price: 250000,
    oldPrice: 350000,
    category: "texnika",
    rating: "⭐ 4.7",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 4,
    name: "Sport oyoq kiyimi",
    price: 320000,
    oldPrice: 450000,
    category: "kiyim",
    rating: "⭐ 4.6",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 5,
    name: "Ayollar sumkasi",
    price: 280000,
    oldPrice: 400000,
    category: "kiyim",
    rating: "⭐ 4.8",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 6,
    name: "Qo'l soati",
    price: 190000,
    oldPrice: 250000,
    category: "texnika",
    rating: "⭐ 4.5",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 7,
    name: "Quyosh ko'zoynagi",
    price: 120000,
    oldPrice: 180000,
    category: "kiyim",
    rating: "⭐ 4.7",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 8,
    name: "Uy uchun chiroq",
    price: 150000,
    oldPrice: 200000,
    category: "uy",
    rating: "⭐ 4.6",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
  },
  {
    id: 9,
    name: "Noutbuk",
    price: 7500000,
    oldPrice: 8500000,
    category: "texnika",
    rating: "⭐ 4.9",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 10,
    name: "Uy uchun kreslo",
    price: 1200000,
    oldPrice: 1500000,
    category: "uy",
    rating: "⭐ 4.8",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
  }
];

let cart = [];

function formatPrice(price) {
  return price.toLocaleString("uz-UZ");
}

function renderProducts(list = products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  list.forEach(product => {
    const discount = Math.round(
      (1 - product.price / product.oldPrice) * 100
    );

    container.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <p class="discount">-${discount}% chegirma</p>
        <h3>${product.name}</h3>
        <p class="rating">${product.rating}</p>
        <p class="price">${formatPrice(product.price)} so'm</p>
        <p class="old-price">${formatPrice(product.oldPrice)} so'm</p>
        <button onclick="addToCart(${product.id})">
          Savatchaga qo'shish
        </button>
        <button class="buy" onclick="buyNow(${product.id})">
          Sotib olish
        </button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const found = cart.find(p => p.id === id);

  if (found) {
    found.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }

  updateCart();
  alert("Mahsulot savatchaga qo'shildi!");
}

function updateCart() {
  document.getElementById("cartCount").textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);

  const items = document.getElementById("cartItems");
  items.innerHTML = "";

  cart.forEach(item => {
    items.innerHTML += `
      <div class="cart-item">
        <div>
          <b>${item.name}</b>
          <p>${formatPrice(item.price)} so'm</p>
          <p>Soni: ${item.quantity}</p>
        </div>
        <button onclick="removeItem(${item.id})">🗑</button>
      </div>
    `;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("total").textContent = formatPrice(total);
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function showCart() {
  document.getElementById("cart").classList.add("active");
}

function closeCart() {
  document.getElementById("cart").classList.remove("active");
}

function buyNow(id) {
  addToCart(id);
  showCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Savatchangiz bo'sh!");
    return;
  }

  alert("Buyurtmangiz qabul qilindi! (Demo versiya)");
  cart = [];
  updateCart();
  closeCart();
}

function filterCategory(category) {
  const filtered = category === "all"
    ? products
    : products.filter(p => p.category === category);

  renderProducts(filtered);
}

document.getElementById("search").addEventListener("input", function() {
  const value = this.value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  renderProducts(filtered);
});

renderProducts();
updateCart();
