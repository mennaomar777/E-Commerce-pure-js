//Select DOM elements (const instead of let and var)
const noInternet = document.querySelector(".noInternet");

// Function to toggle the "No Internet" message
function toggleInternetMessage(isOnline) {
  noInternet.style.display = isOnline ? "none" : "block";
}
window.onload = function () {
  toggleInternetMessage(navigator.onLine); //use the function: toggleInternetMessage()
};

// Event listeners for online/offline status
window.addEventListener("online", () => toggleInternetMessage(true)); //use the function: toggleInternetMessage()
window.addEventListener("offline", () => toggleInternetMessage(false)); //use the function: toggleInternetMessage()

// -------------------------------------------------------------------------------------------------------------------
// window.addEventListener('DOMContentLoaded', function () {
//     drawData();
//     search.focus();
// });

//Select DOM elements (const instead of let and var)
const allProducts = document.querySelector(".products");
const badge = document.querySelector(".badge");
const buyProudect = document.querySelector(".buyProudect");
const totalPrice = document.querySelector(".total .totalPrice");
const shoppingCartIcon = document.querySelector(".shoppingCart");
const cartsProudect = document.querySelector(".cartsProudect");

// 1. Fixed duplicated IDs (two items had id: 8)
// 2. Corrected "Gold" key to "color" in Oppo Reno 8T
// 3. corrected salePrice for Oppo Reno 8T (removed the dot in "12.445")
const products = [
  {
    id: 1,
    title: "Dell G15-5520",
    category: "Labtop",
    color: "Black",
    price: "36870",
    salePrice: "36270",
    imageURL: "images/Labtop1.jpg",
  },
  {
    id: 2,
    title: "Lenovo V15",
    category: "Labtop",
    color: "gray",
    price: "13333",
    salePrice: "13011",
    imageURL: "images/Labtop2.jpg",
  },
  {
    id: 3,
    title: "HP Victus",
    category: "Labtop",
    color: "Black",
    price: "47699",
    salePrice: "47438",
    imageURL: "images/Labtop3.jpg",
  },
  {
    id: 4,
    title: "Dell Vostro",
    category: "Labtop",
    color: "Black",
    price: "29660",
    salePrice: "29320",
    imageURL: "images/Labtop4.jpg",
  },
  {
    id: 5,
    title: "R50i",
    category: "Earbuds",
    color: "Black",
    price: "1699",
    salePrice: "1399",
    imageURL: "images/Earbuds1.jpg",
  },
  {
    id: 6,
    title: "R100",
    category: "Earbuds",
    color: "White",
    price: "1600",
    salePrice: "1499",
    imageURL: "images/Earbuds.jpg",
  },
  {
    id: 7,
    title: "Life P2",
    category: "Earbuds",
    color: "Black",
    price: "2899",
    salePrice: "2699",
    imageURL: "images/Earbuds3.jpg",
  },
  {
    id: 8,
    title: "Life Note E",
    category: "Earbuds",
    color: "Black",
    price: "2485",
    salePrice: "1600",
    imageURL: "images/Earbuds4.jpg",
  },
  {
    id: 9,
    title: "Generic",
    category: "Over Ear",
    color: "Blue",
    price: "215",
    salePrice: "185",
    imageURL: "images/Over Ear1.jpg",
  },
  {
    id: 10,
    title: "Panduo",
    category: "smart watch",
    color: "Green",
    price: "450",
    salePrice: "375",
    imageURL: "images/smartwatch1.jpg",
  },
  {
    id: 11,
    title: "Muktrics",
    category: "smart watch",
    color: "Black",
    price: "400",
    salePrice: "350",
    imageURL: "images/smartwatch2.jpg",
  },
  {
    id: 12,
    title: "BigPlayer",
    category: "smart watch",
    color: "Brown",
    price: "730",
    salePrice: "650",
    imageURL: "images/smartwatch3.jpg",
  },
  {
    id: 13,
    title: "Samsung Galaxy A34",
    category: "phone",
    color: "Awesome Silver",
    price: "11286",
    salePrice: "10400",
    imageURL: "images/phone1.jpg",
  },
  {
    id: 14,
    title: "A24",
    category: "phone",
    color: "Black",
    price: "49900",
    salePrice: "38090",
    imageURL: "images/phone2.jpg",
  },
  {
    id: 15,
    title: "Oppo Reno 8T",
    category: "phone",
    color: "gray",
    price: "12793",
    salePrice: "12445",
    imageURL: "images/phone3.jpg",
  },
  {
    id: 16,
    title: "Galaxy S22",
    category: "phone",
    color: "Green",
    price: "24299",
    salePrice: "24899",
    imageURL: "images/phone4.jpg",
  },
  {
    id: 17,
    title: "Galaxy S22 Ultra",
    category: "phone",
    color: "Phantom Black",
    price: "32800",
    salePrice: "33400",
    imageURL: "images/phone5.jpg",
  },
  {
    id: 18,
    title: "Galaxy S21",
    category: "phone",
    color: "Light Green",
    price: "21990",
    salePrice: "19299",
    imageURL: "images/phone6.jpg",
  },
  {
    id: 19,
    title: "Galaxy Z Fold5",
    category: "phone",
    color: "	Light blue",
    price: "73930",
    salePrice: "66000",
    imageURL: "images/phone7.jpg",
  },
];

// Function to draw products on the page
function drawData() {
  const pro = products.map((item) => {
    let isFavorite = checkFavorite(item.id);

    let heartIconClass = isFavorite ? "fas" : "far";
    let heightImage = "200px"; // if-else instead of switch case
    if (item.category === "phone") heightImage = "330px";
    else if (item.category === "smart watch") heightImage = "240px";

    return `
            <div class="product-item col-sm-6 col-md-4 col-lg-3 mb-4">
                <div class="card border-0 shadow-sm rounded h-100">
                    <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height:${heightImage};">
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title fw-bold">Product: ${item.title}.</p>
                        <p class="card-text mb-1">Category :${item.category}.</p>
                        <p class="color mb-1">Color: ${item.color}.</p>
                        <p class="card-price fw-bold">Price: <span> <del class="text-danger" style="font-size: 12px;">${item.price} EGP</del> <span class="text-success ml-2">${item.salePrice} EGP</span></span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between pr-4 pl-4 card-footer bg-white border-0 align-items-center">
                    <button id="add-btn-${item.id}" class="btn btn-sm btn-outline-primary" onClick="addTOCartEvent(${item.id})">Add To Cart</button>
                    <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-sm btn-outline-danger" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                        <i id="fav-${item.id}" class="${heartIconClass} fa-heart"  style="font-size:20px;"  onClick="addFav(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;
  });

  allProducts.innerHTML = pro.join("");
}
drawData();

// -------------------------------------------------------------------------------------------------------------

// Cart management
let total = 0; // Start total price from 0
let quantity = 1;
const addItemStorage = localStorage.getItem("proudectInCart")
  ? JSON.parse(localStorage.getItem("proudectInCart"))
  : [];
if (addItemStorage.length > 0) {
  addItemStorage.map((item) => {
    drawBuyProudect(item);
    document.getElementById(`add-btn-${item.id}`).style.display = "none";
    document.getElementById(`remove-btn-${item.id}`).style.display =
      "inline-block";
    total += +item.salePrice * +localStorage.getItem(`quantity-${item.id}`);
  });
  totalPrice.innerHTML = total + " EGP";
  badge.style.display = "block";
  badge.innerHTML = addItemStorage.length;
} else {
  badge.style.display = "none";
}

// Function to recalculate total
function recalculateTotal() {
  total = 0;
  addItemStorage.forEach((item) => {
    let itemQuantity = +localStorage.getItem(`quantity-${item.id}`) || 1;
    total += +item.salePrice * itemQuantity;
  });

  totalPrice.innerHTML = total + " EGP";
  localStorage.setItem("totalPrice", JSON.stringify(total));
}

// Function to increase the quantity of a cart item and update the total
function increaseQuantity(id, salePrice) {
  const quantityElement = document.getElementById(`quantity-${id}`);
  let quantity = +quantityElement.innerHTML + 1;
  quantityElement.innerHTML = quantity;

  localStorage.setItem(`quantity-${id}`, quantity.toString());

  // Recalculate total
  recalculateTotal();

  openCart();
}

// Function to decrease the quantity of a cart item and update the total
function decreaseQuantity(id, salePrice) {
  let quantityElement = document.getElementById(`quantity-${id}`);
  let quantity = +quantityElement.innerHTML;

  if (quantity > 1) {
    quantity--;
    quantityElement.innerHTML = quantity;

    localStorage.setItem(`quantity-${id}`, quantity.toString());

    // Recalculate total
    recalculateTotal();
  } else {
    removeFromCart(id);
  }

  openCart();
}

// Function to remove an item from the cart
function removeFromCart(id) {
  const itemIndex = addItemStorage.findIndex((item) => item.id === id);

  if (itemIndex !== -1) {
    addItemStorage.splice(itemIndex, 1);
    localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

    document.getElementById(`add-btn-${id}`).style.display = "inline-block";
    document.getElementById(`remove-btn-${id}`).style.display = "none";

    const buyProudectItem = document.getElementById(`buyProudectItem-${id}`);
    if (buyProudectItem) buyProudectItem.remove();

    // Redraw cart
    cartsProudect.innerHTML = "";
    addItemStorage.forEach(drawBuyProudect);

    // Recalculate total
    recalculateTotal();

    badge.style.display = addItemStorage.length > 0 ? "block" : "none";
    badge.innerHTML = addItemStorage.length;
  }
}

// Function to add a product to the cart
function addTOCartEvent(id) {
  if (!localStorage.getItem("userName")) {
    window.location = "login.html";
    return;
  }

  const choosenItem = products.find((item) => item.id === id);
  const itemIndex = addItemStorage.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    drawBuyProudect(choosenItem);

    addItemStorage.push(choosenItem);
    localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

    const quantity = +localStorage.getItem(`quantity-${choosenItem.id}`) || 1;

    // Recalculate total
    recalculateTotal();

    document.getElementById(`add-btn-${id}`).style.display = "none";
    document.getElementById(`remove-btn-${id}`).style.display = "inline-block";

    badge.style.display = "block";
    badge.innerHTML = addItemStorage.length;
  } else {
    badge.style.display = "none";
  }
}

// Function to draw a single item in the cart dropdown
function drawBuyProudect(item) {
  if (!document.getElementById(`buyProudectItem-${item.id}`)) {
    const quantity = +localStorage.getItem(`quantity-${item.id}`) || 1;

    buyProudect.innerHTML += `
      <div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
        <span class="col-6">${item.title}</span>
        <span class="col-2" id="quantity-${item.id}">${quantity}</span>
        <span class="text-danger mins col-2" onClick="decreaseQuantity(${item.id},${item.salePrice})">-</span>
        <span class="text-success pls col-2" onClick="increaseQuantity(${item.id},${item.salePrice})">+</span>
      </div>`;
  }
}

// --------------------------------------------------------------------------

// Get favorites list from localStorage
function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

// Save favorites list to localStorage
function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// Function to check if a product ID is in the favorites list
function checkFavorite(itemId) {
  const favorites = getFavorites();
  // console.log(favorites);
  let isFavorite = favorites.includes(itemId);
  // console.log(isFavorite);
  return isFavorite;
  // return false;
}

// Function to toggle a product as favorite
function addFav(id) {
  if (localStorage.getItem("userName")) {
    const heartIcon = document.getElementById(`fav-${id}`);
    const isFav = checkFavorite(id);
    if (!isFav) {
      heartIcon.classList.remove("far");
      heartIcon.classList.add("fas");
      addToFavorites(id);
    } else {
      heartIcon.classList.remove("fas");
      heartIcon.classList.add("far");
      removeFromFavorites(id);
    }
  } else {
    window.location = "login.html";
  }
}

// Function to add a product to the favorites
function addToFavorites(itemId) {
  const favorites = getFavorites();
  if (!favorites.includes(itemId)) {
    favorites.push(itemId);
    saveFavorites(favorites);
  }
  // console.log(favorites);
}

// Function to remove a product from the favorites
function removeFromFavorites(itemId) {
  const favorites = getFavorites();
  // console.log(favorites);
  let index = favorites.indexOf(itemId);
  if (index !== -1) {
    favorites.splice(index, 1);
  }
  // console.log(favorites);
  saveFavorites(favorites);
}
// -------------------------------------------------------------------

shoppingCartIcon.addEventListener("click", openCart);

// Function to toggle the visibility of the cart dropdown
function openCart() {
  if (buyProudect.children.length > 0) {
    cartsProudect.style.display =
      cartsProudect.style.display === "block" ? "none" : "block"; // ternary operator instead of if-else
  }
}

// --------------------------------------------------------------------------------------

// search
let search = document.getElementById("search");
let searchOption = document.getElementById("searchOption");
// let searchCategory = document.getElementById('title');
let modeSearch = "title";

searchOption.addEventListener("change", function () {
  const selectedValue = this.value;

  if (selectedValue === "searchTitle") {
    modeSearch = "title";
  } else if (selectedValue === "searchCategory") {
    modeSearch = "category";
  }
  // console.log(searchOption.value);

  search.placeholder = `search by ${modeSearch}`;
  search.focus();
  search.value = "";
  drawData();
});

// -----

// Function to filter and redraw products based on search value
function searchData(value) {
  const filteredProducts = products.filter((item) => {
    return item[modeSearch].toLowerCase().includes(value.toLowerCase());
    // if (modeSearch === "title") {
    //   return item.title.toLowerCase().includes(value.toLowerCase());
    // } else if (modeSearch === "category") {
    //   return item.category.toLowerCase().includes(value.toLowerCase());
    // }
  });
  const pro = filteredProducts.map((item) => {
    const isFavorite = checkFavorite(item.id);

    const heartIconClass = isFavorite ? "fas" : "far";
    let heightImage = "200px";

    if (item.category === "phone") {
      heightImage = "330px";
    } else if (item.category === "smart watch") {
      heightImage = "240px";
    }

    return `
            <div class="product-item col-4 mb-4 p-4">
                <div class="card border border-info pt-3">
                    <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height:${heightImage};">
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${item.title}.</p>
                        <p class="card-text">Category :${item.category}.</p>
                        <p class="color">Color: ${item.color}.</p>
                        <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
                    <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})">Add To Cart</button>
                    <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                        <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="addFav(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;
  });

  allProducts.innerHTML = pro.join("");
}
