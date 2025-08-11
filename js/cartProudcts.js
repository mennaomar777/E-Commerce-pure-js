// Get elements and localStorage cart data
let cartItems = localStorage.getItem("proudectInCart")
  ? JSON.parse(localStorage.getItem("proudectInCart"))
  : [];
const allProducts = document.querySelector(".products");
const totalPrice = document.querySelector(".total .totalPrice");
let total = 0; // initialize total calculation

// If there are items in cart display them
if (cartItems.length > 0) {
  showCartItems(cartItems);
  recalculateTotal(); // Calculate and update total price
}

//  function to recalculate total based on current cart and quantities
function recalculateTotal() {
  total = 0;
  cartItems.forEach((item) => {
    const quantity = +localStorage.getItem(`quantity-${item.id}`) || 1;
    total += +item.salePrice * quantity;
  });
  totalPrice.innerHTML = `${total} EGP`;
  localStorage.setItem("totalPrice", JSON.stringify(total));
}

//Function to display cart items
function showCartItems(items) {
  const y = items.map((item) => {
    const quantity = +localStorage.getItem(`quantity-${item.id}`) || 1;

    return `
        <div id="product-${item.id}" class="product-item col-12 col-md-6 mb-4">
        <div class="card shadow-sm border-0 rounded-4">
          <div class="row g-0 align-items-center">
            <div class="col-md-4">
              <img class="product-item-img card-img-top ml-3 mt-4" src="${item.imageURL}" alt="Card image">
            </div>
            <div class="col-md-8">
              <div class="product-item-desc card-body py-2">
                <p class="card-title mb-1 fw-bold">Product: ${item.title}.</p>
                <p class="card-text text-muted">Category: ${item.category}.</p>
                <p class="color text-muted">Color: ${item.color}.</p>
                <p class="card-price mt-2 mb-1 text-muted">Price: <span><del class="text-danger ">${item.price} EGP</del> <span class="text-success ml-2"> ${item.salePrice} EGP</span></span></p>
              </div>

              <div class="product-item-action d-flex align-items-center justify-content-between px-3 pb-2">
                <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn mb-2 d-inline-block btn-outline-danger btn-sm rounded"" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                <span class="text-danger mins p-0 m-0 fw-bold" style="font-size : 30px;  cursor: pointer; " onClick="decreaseItemsQuantity(${item.id})">-</span>
                <div class="text-primary" style="font-size : 25px" id="quantity-${item.id}">${quantity}</div>
                <span class="text-success pls p-0 m-0" style="font-size : 30px;  cursor: pointer; " onClick="increaseItemsQuantity(${item.id})">+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  allProducts.innerHTML = y.join("");
}

// ---------------------------------------------------------------------------------------------

// Function to remove an item from the cart
function removeFromCart(id) {
  const itemIndex = cartItems.findIndex((item) => item.id === id);
  if (itemIndex !== -1) {
    cartItems.splice(itemIndex, 1);
    localStorage.setItem("proudectInCart", JSON.stringify(cartItems));
    const productItem = document.getElementById(`product-${id}`);
    if (productItem) {
      productItem.remove();
    }
    recalculateTotal(); // Use single function to update total
  }
}
// -----------------------------------------------

// ----------------------------------------------------
// Function to increase the quantity of a cart item
function increaseItemsQuantity(id) {
  const quantityElement = document.getElementById(`quantity-${id}`);
  let quantity = +quantityElement.innerHTML;

  quantity++;
  quantityElement.innerHTML = quantity;
  localStorage.setItem(`quantity-${id}`, quantity.toString());

  recalculateTotal();
}

// Function to decrease the quantity of a cart item
function decreaseItemsQuantity(id) {
  const quantityElement = document.getElementById(`quantity-${id}`);
  let quantity = +quantityElement.innerHTML;

  if (quantity > 1) {
    quantity--;
    quantityElement.innerHTML = quantity;
    localStorage.setItem(`quantity-${id}`, quantity.toString());
    recalculateTotal();
  } else {
    removeFromCart(id);
  }
}

// -----------------------------------------------------------
// const products = [
//   {
//     id: 1,
//     title: "oppo reno 7",
//     category: "phone",
//     color: "Black",
//     price: "1120",
//     salePrice: "1000",
//     imageURL: "images/Labtop1.jpg",
//   },
//   {
//     id: 2,
//     title: "Iphone 14",
//     category: "phone",
//     color: "gray",
//     price: "2120",
//     salePrice: "2000",
//     imageURL: "images/Labtop2.jpg",
//   },
//   {
//     id: 3,
//     title: "relme",
//     category: "phone",
//     color: "white",
//     price: "3120",
//     salePrice: "3000",
//     imageURL: "images/3.jpg",
//   },
//   {
//     id: 4,
//     title: "infinx",
//     category: "smart watch",
//     color: "Blue",
//     price: "4120",
//     salePrice: "4000",
//     imageURL: "images/4.jpg",
//   },
//   {
//     id: 5,
//     title: "oppo reno 7",
//     category: "smart watch",
//     color: "Black",
//     price: "1120",
//     salePrice: "1000",
//     imageURL: "images/1.jpg",
//   },
//   {
//     id: 6,
//     title: "Iphone 14",
//     category: "smart watch",
//     color: "gray",
//     price: "2120",
//     salePrice: "2000",
//     imageURL: "images/2.jpg",
//   },
//   {
//     id: 7,
//     title: "relme",
//     category: "Labtob",
//     color: "white",
//     price: "3120",
//     salePrice: "3000",
//     imageURL: "images/3.jpg",
//   },
//   {
//     id: 8,
//     title: "infinx",
//     category: "Labtob",
//     color: "Blue",
//     price: "4120",
//     salePrice: "4000",
//     imageURL: "images/4.jpg",
//   },
//   {
//     id: 9,
//     title: "oppo reno 7",
//     category: "Labtob",
//     color: "Black",
//     price: "1120",
//     salePrice: "1000",
//     imageURL: "images/1.jpg",
//   },
//   {
//     id: 10,
//     title: "Iphone 14",
//     category: "Air pods",
//     color: "gray",
//     price: "2120",
//     salePrice: "2000",
//     imageURL: "images/2.jpg",
//   },
//   {
//     id: 11,
//     title: "relme",
//     category: "Air pods",
//     color: "white",
//     price: "3120",
//     salePrice: "3000",
//     imageURL: "images/3.jpg",
//   },
//   {
//     id: 12,
//     title: "infinx",
//     category: "Air pods",
//     color: "Blue",
//     price: "4120",
//     salePrice: "4000",
//     imageURL: "images/4.jpg",
//   },
// ];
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

function drawFavData() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  console.log("Favorites IDs:", favorites);
  let pro = [];
  let indicators = "";
  let slideContent = "";
  const itemsPerSlide = 3;

  for (let i = 0; i < favorites.length; i++) {
    const favoriteId = favorites[i];

    const item = products.find((product) => product.id === favoriteId);
    console.log(item);

    if (item) {
      const heartIconClass = "fas";

      slideContent += `
  <div class="col-sm-6 col-md-4 col-lg-3 mb-4">
    <div class="card border border-info pt-3 px-3" style="height: 300px">
      <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height: 150px;">
      <div class="row">
        <div class="product-itm-desc card-body pb-2 pl-4 col-10">
          <p class="card-title text-muted">Product: ${item.title}.</p>
          <p class="card-text text-muted">Category: ${item.category}.</p>
        </div>
        <div class="product-item-action d-flex justify-content-between mt-4 pt-4 col-2">
          <i id="fav-${item.id}" class="${heartIconClass} fa-heart"  style="font-size:20px;" onClick="removeFromFavorites(${item.id})"></i>
        </div>
      </div>
    </div>
  </div>
`;

      if ((i + 1) % itemsPerSlide === 0 || i === favorites.length - 1) {
        pro.push(`
          <div class="carousel-item ${pro.length === 0 ? "active" : ""}">
            <div class="row g-3 justify-content-center">${slideContent}</div>
          </div>
        `);

        indicators += `<li data-target="#favoritesCarousel" data-slide-to="${
          pro.length - 1
        }" class="${pro.length - 1 === 0 ? "active" : ""}"></li>`;

        slideContent = "";
      }
    }
  }

  const carouselInner = document.querySelector(".carousel-inner");
  carouselInner.innerHTML = pro.join("");

  const carouselIndicators = document.querySelector(".carousel-indicators");
  if (carouselIndicators) {
    carouselIndicators.innerHTML = indicators;
  }
}

drawFavData();
// ------------------------------------------------------------

// Function to remove a product from the favorites list
function removeFromFavorites(id) {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const heartIcon = document.getElementById(`fav-${id}`);
  heartIcon.classList.remove("fas");
  heartIcon.classList.add("far");

  const index = favorites.indexOf(id);
  if (index !== -1) {
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    drawFavData();
  }
}
