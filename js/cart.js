const cartItemsContainer = document.getElementById('cart-items');
const cartTotalContainer = document.getElementById('cart-total');
let cart = JSON.parse(localStorage.getItem('cart')) || [];

if (cart.length === 0) {
  cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
} else {
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement('div');
    div.innerHTML = `${item.name} - $${item.price.toFixed(2)}`;
    cartItemsContainer.appendChild(div);
  });
  cartTotalContainer.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
}
