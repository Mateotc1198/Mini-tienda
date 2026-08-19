const products = [
  { id: 1, name: "Mouse", price: 50000 },
  { id: 2, name: "Teclado", price: 80000 },
  { id: 3, name: "Audífonos", price: 60000 },
];

function findProduct(id) {
  return products.find((product) => product.id === id);
}

function renderProducts() {
  const container = document.getElementById("products-list");
  container.innerHTML = "";

  products.forEach((product) => {
    const row = document.createElement("div");
    row.className = "item";

    const info = document.createElement("span");
    info.textContent = `${product.name} — ${formatPrice(product.price)}`;

    const button = document.createElement("button");
    button.textContent = "Agregar al carrito";
    button.addEventListener("click", () => {
      addToCart(product);
      renderCart();
    });

    row.append(info, button);
    container.appendChild(row);
  });
}