const cart = [];

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
}

function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const container = document.getElementById("cart-list");
  const total = document.getElementById("cart-total");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.textContent = "El carrito está vacío.";
    total.textContent = "Total: $0";
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "item";
    row.textContent = `${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`;
    container.appendChild(row);
  });

  total.textContent = `Total: ${formatPrice(calculateTotal())}`;
}

function checkout() {
  const message = document.getElementById("message");

  if (cart.length === 0) {
    message.textContent = "El carrito está vacío.";
    return;
  }

  if (confirm(`Total: ${formatPrice(calculateTotal())}\n\n¿Confirmar compra?`)) {
    message.textContent = "Compra realizada correctamente.";
    cart.length = 0;
    renderCart();
  }
}