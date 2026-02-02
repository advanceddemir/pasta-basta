function getCategoryHTML(cat, idx) {
  return `
        <section id="${cat.category}">
            <img src="${cat.categoryImg}" class="category-banner">
            <h2>${cat.category}</h2>
            <div id="cat-${idx}"></div>
        </section>`;
}

function getDishHTML(dish) {
  return `
        <div class="dish-card" style="display:flex; justify-content:space-between; padding:20px; border:1px solid #ddd; border-radius:12px; margin-bottom:15px; background:white">
            <div><h3>${dish.name}</h3><p>${dish.description}</p><strong>${dish.price.toFixed(2).replace(".", ",")} €</strong></div>
            <button class="add-btn" onclick="addToBasket(${dish.id})" style="width:40px; height:40px; border-radius:50%; background:#e76c1f; color:white; border:none; font-size:20px">+</button>
        </div>`;
}

function getBasketItemHTML(item) {
  const itemTotal = (item.price * item.amount).toFixed(2).replace(".", ",");
  const leftControl =
    item.amount === 1
      ? `<img src="./assets/img/trash.png" class="basket-icon-btn" onclick="changeAmount(${item.id}, -1)">`
      : `<span class="cursor" onclick="changeAmount(${item.id}, -1)">-</span>`;
  const topDelete =
    item.amount > 1
      ? `<img src="./assets/img/trash.png" class="top-delete-icon" onclick="changeAmount(${item.id}, -${item.amount})">`
      : "";

  return `
        <div class="basket-item">
            ${topDelete}
            <div><strong>${item.amount}x ${item.name}</strong></div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px">
                <div>${leftControl} <span style="margin:0 10px">${item.amount}</span> <span class="cursor" onclick="changeAmount(${item.id}, 1)">+</span></div>
                <span>${itemTotal} €</span>
            </div>
        </div>`;
}

function getSummaryHTML(subtotal, total) {
  return `
        <div class="summary">
            <p>Zwischensumme: ${subtotal.toFixed(2).replace(".", ",")} €</p>
            <p><strong>Gesamt: ${total.toFixed(2).replace(".", ",")} €</strong></p>
            <button class="order-btn" onclick="placeOrder()">Bestellen</button>
        </div>`;
}

function getEmptyBasketHTML() {
  return `<p>Dein Warenkorb ist leer.</p>`;
}

function getMobileBtnHTML(total) {
  return `<div class="mobile-basket-overlay"><button class="mobile-btn" style="width:100%; background:#e76c1f; color:white; border:none; padding:15px; border-radius:8px; font-weight:bold" onclick="openMobileBasket()"><img src="./assets/img/basket.png" style="width:20px; filter:brightness(0) invert(1); margin-right:10px; vertical-align:middle">Warenkorb (${total.toFixed(2).replace(".", ",")} €)</button></div>`;
}

function getOrderSuccessHTML() {
  return `<h2>Bestellung erfolgreich!</h2><p>Vielen Dank.</p><button onclick="location.reload()">Schließen</button>`;
}
