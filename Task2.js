const cart = [
  { name: "Laptop", price: 56000, quantity: 5 },
  { name: "Mouse", price: 250, quantity: 5},
  { name: "Keyboard", price: 500, quantity: 5}
];

let subtotal = 0;
let totalQuantity = 0;

for (let i = 0; i < cart.length; i++) {
  let itemTotal = cart[i].price * cart[i].quantity;
  subtotal = subtotal + itemTotal;
  totalQuantity = totalQuantity + cart[i].quantity;
}

let quantityDiscount = 0;

if (totalQuantity > 10) {
  quantityDiscount = subtotal * 0.10;
}

let newSubtotal = subtotal - quantityDiscount;
let priceDiscount = 0;

if (subtotal > 500) {
  priceDiscount = newSubtotal * 0.05;
}

let finalTotal = newSubtotal - priceDiscount;

subtotal = subtotal.toFixed(2);
quantityDiscount = quantityDiscount.toFixed(2);
priceDiscount = priceDiscount.toFixed(2);
finalTotal = finalTotal.toFixed(2);

console.log("Subtotal: $" + subtotal);
console.log("Quantity Discount (10%): -$" + quantityDiscount);
console.log("Price Discount (5%): -$" + priceDiscount);
console.log("Final Total: $" + finalTotal);

