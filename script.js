const productsContainer = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    productsContainer.innerHTML = products.map(product => `
      <div class="card">
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>${product.description.slice(0, 100)}...</p>
        <p class="price">$${product.price}</p>
        <p>⭐ ${product.rating.rate} (${product.rating.count} в наличии)</p>
      </div>
    `).join("");
  })