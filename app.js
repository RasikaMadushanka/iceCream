const products = [
  { name: "Gray colour Tshirt", Wool: "Cotton", Price: 1800, image: "asset/images/shirt1.jpeg" },
  { name: "Red colour Tshirt", Wool: "Cotton", Price: 2000, image: "asset/images/shirt2.jpeg" },
  { name: "Blue colour Tshirt", Wool: "Cotton", Price: 2900, image: "asset/images/shirt3.jpeg" },
  { name: "Light Black colour Tshirt", Wool: "Cotton", Price: 3050, image: "asset/images/shirt4.jpeg" },
  { name: "Light Blue colour Tshirt", Wool: "Cotton", Price: 4050, image: "asset/images/shirt5.jpeg" },
  { name: "Cross Line Tshirt", Wool: "Cotton", Price: 3560, image: "asset/images/shirt6.jpeg" },
  { name: "Dot Line Tshirt", Wool: "Cotton", Price: 3050, image: "asset/images/shirt7.jpeg" },
  { name: "Yellow Tshirt", Wool: "Cotton", Price: 2000, image: "asset/images/shirt8.jpeg" },
  { name: "Blue Tshirt", Wool: "Cotton", Price: 2800, image: "asset/images/shirt9.jpeg" }
];

let cart = [];

// -------------- Load products into the page----------------
function loadProduct() {
  const productList = document.getElementById("productList");
  products.forEach((product, index) => {
    const callDiv = document.createElement("div");
    callDiv.className = "col-12 col-sm-6 col-md-4 mb-4";

    callDiv.innerHTML = `
      <div class="card h-100">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${product.name}</h5>
          <p>${product.Wool}</p>
          <p>Rs ${product.Price}</p>
          <button class="btn btn-primary" onclick="addToCart(${index})">Add to Cart</button>
        </div>
      </div>
    `;
    productList.appendChild(callDiv);
  });
}

// ----------------------------- Add product to cart
function addToCart(index) {
  cart.push(products[index]);
  displayCart();
}

// ------------------------------------Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  displayCart();
}

// ----------------------------------------------Display cart in navbar dropdown with images
function displayCart() {
  const cartDropdownItems = document.getElementById("cartDropdownItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  cartDropdownItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "d-flex align-items-center justify-content-between mb-2";

    div.innerHTML = `
      <div class="d-flex align-items-center">
        <img src="${item.image}" alt="${item.name}" style="width:40px; height:40px; object-fit:cover; margin-right:10px;">
        <span>${item.name}</span>
      </div>
      <div class="d-flex align-items-center">
        <span class="me-2">Rs ${item.Price}</span>
        <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">x</button>
      </div>
    `;

    cartDropdownItems.appendChild(div);
    total += item.Price;
  });

  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}

// Initialize products on page load
loadProduct();
