var items = [];
var myCart = [];

fetch("https://fakestoreapi.com/products")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    items = data;
    showProducts();
  })
  .catch(function(error) {
    console.log("Could not load products:", error);
    document.getElementById("products-grid").innerHTML = 
      '<div class="loading">Could not load products. Please refresh.</div>';
  });
function showProducts() {
  var grid = document.getElementById("products-grid");
  grid.innerHTML = "";
  
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    
    var box = document.createElement("div");
    box.className = "product-card";
    
    box.innerHTML = 
      '<img src="' + item.image + '" alt="' + item.title + '" class="product-image">' +
      '<div class="product-title">' + item.title + '</div>' +
      '<div class="product-price">$' + item.price.toFixed(2) + '</div>' +
      '<button class="add-to-cart-btn" onclick="addToCart(' + item.id + ')">Add to Cart</button>';
    
    grid.appendChild(box);
  }
}

function addToCart(id) {
  var found = false;
  
  for (var i = 0; i < myCart.length; i++) {
    if (myCart[i].id === id) {
      myCart[i].qty = myCart[i].qty + 1;
      found = true;
      break;
    }
  }
  
  if (!found) {
    myCart.push({ id: id, qty: 1 });
  }
  
  showCart();
}

function showCart() {
  var cartDiv = document.getElementById("cart-items");
  var summaryDiv = document.getElementById("cart-summary");
  
  if (myCart.length === 0) {
    cartDiv.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    summaryDiv.style.display = "none";
    return;
  }
  
  cartDiv.innerHTML = "";
  
  for (var i = 0; i < myCart.length; i++) {
    var cartItem = myCart[i];
    var item = findItem(cartItem.id);
    
    if (item) {
      var box = document.createElement("div");
      box.className = "cart-item";
      
      box.innerHTML = 
        '<div class="cart-item-info">' +
          '<div class="cart-item-title">' + item.title + '</div>' +
          '<div>$' + item.price.toFixed(2) + ' each</div>' +
        '</div>' +
        '<div class="cart-item-controls">' +
          '<button class="qty-btn" onclick="less(' + cartItem.id + ')">-</button>' +
          '<span class="qty-display">' + cartItem.qty + '</span>' +
          '<button class="qty-btn" onclick="more(' + cartItem.id + ')">+</button>' +
          '<button class="remove-btn" onclick="remove(' + cartItem.id + ')">Remove</button>' +
        '</div>';
      
      cartDiv.appendChild(box);
    }
  }
  
  calculateTotal();
  summaryDiv.style.display = "block";
}

function findItem(id) {
  for (var i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      return items[i];
    }
  }
  return null;
}

function more(id) {
  for (var i = 0; i < myCart.length; i++) {
    if (myCart[i].id === id) {
      myCart[i].qty = myCart[i].qty + 1;
      break;
    }
  }
  showCart();
}

function less(id) {
  for (var i = 0; i < myCart.length; i++) {
    if (myCart[i].id === id) {
      if (myCart[i].qty > 1) {
        myCart[i].qty = myCart[i].qty - 1;
      } else {
        myCart.splice(i, 1);
      }
      break;
    }
  }
  showCart();
}

function remove(id) {
  for (var i = 0; i < myCart.length; i++) {
    if (myCart[i].id === id) {
      myCart.splice(i, 1);
      break;
    }
  }
  showCart();
}

function calculateTotal() {
  var total = 0;
  var count = 0;
  
  for (var i = 0; i < myCart.length; i++) {
    var cartItem = myCart[i];
    var item = findItem(cartItem.id);
    
    if (item) {
      total = total + (item.price * cartItem.qty);
      count = count + cartItem.qty;
    }
  }
  
  var discount1 = 0;
  if (count > 10) {
    discount1 = total * 0.10;
  }
  
  var afterDiscount1 = total - discount1;
  var discount2 = 0;
  if (total > 500) {
    discount2 = afterDiscount1 * 0.05;
  }
  
  var finalPrice = afterDiscount1 - discount2;

  document.getElementById("subtotal").textContent = "$" + total.toFixed(2);
  document.getElementById("quantity-discount").textContent = "-$" + discount1.toFixed(2);
  document.getElementById("price-discount").textContent = "-$" + discount2.toFixed(2);
  document.getElementById("final-total").textContent = "$" + finalPrice.toFixed(2);
}