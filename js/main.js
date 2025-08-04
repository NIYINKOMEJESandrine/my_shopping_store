const sampleProducts = [
  { id: 1, name: "Red T-Shirt", price: 19.99, image: "images/product1.png", description: "it is a nice t-shirt." },
  { id: 2, name: "Blue Jeans", price: 49.99, image: "images/product2.png", description: "it is a feating jeans." },
  {id: 3, name:"Blue pants", price:50.00, image: "images/product22.png", description:"it is a best feating pants"}
];

// Render product list
if (document.getElementById('product-list')) {
  const list = document.getElementById('product-list');
  sampleProducts.forEach(p => {
    const item = document.createElement('div');
    item.innerHTML = `<a href="product.html?id=${p.id}"><img src="${p.image}" width="100"/><br/>${p.name} - $${p.price}</a>`;
    list.appendChild(item);
  });
}

// Render product details
if (document.getElementById('product-details')) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  const product = sampleProducts.find(p => p.id === id);
  if (product) {
    document.getElementById('product-details').innerHTML = `
      <h2>${product.name}</h2>
      <img src="${product.image}" width="200"/>
      <p>${product.description}</p>
      <p>Price: $${product.price}</p>
    `;
    document.getElementById('add-to-cart').addEventListener('click', () => {
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
      alert("Added to cart!");
    });
  }
}
