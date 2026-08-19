document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();

  document.getElementById("checkout-btn")
    .addEventListener("click", checkout);
});