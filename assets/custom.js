document.addEventListener("click", function (e) {

  const qtyEl = document.getElementById("qty");
  const priceEl = document.getElementById("price");

  if (!qtyEl || !priceEl) return;

  let quantity = Number(qtyEl.textContent) || 1;

  // 👇 Shopify price dynamically lo
  let basePrice = Number(priceEl.getAttribute("data-price")) || 0;

  if (e.target.id === "plus") {
    quantity++;
  }

  if (e.target.id === "minus" && quantity > 1) {
    quantity--;
  }

  qtyEl.textContent = quantity;

  // 👇 total calculate
  let total = basePrice * quantity;

  priceEl.textContent = total.toFixed(2);

});