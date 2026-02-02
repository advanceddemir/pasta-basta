function init() {
  renderMenu();
  updateBasket();
}

function renderMenu() {
  const container = document.getElementById("menu-container");
  container.innerHTML = "";
  menu.forEach((cat, idx) => {
    container.innerHTML += getCategoryHTML(cat, idx);
    cat.items.forEach((dish) => {
      const catDiv = document.getElementById(`cat-${idx}`);
      if (catDiv) catDiv.innerHTML += getDishHTML(dish);
    });
  });
}

function addToBasket(id) {
  const dish = menu.flatMap((c) => c.items).find((d) => d.id === id);
  const existing = basket.find((i) => i.id === id);
  existing ? existing.amount++ : basket.push({ ...dish, amount: 1 });
  updateBasket();
}

function changeAmount(id, delta) {
  const item = basket.find((i) => i.id === id);
  if (!item) return;
  item.amount += delta;
  if (item.amount <= 0) basket = basket.filter((i) => i.id !== id);
  updateBasket();
}


function updateBasket() {
  renderDesktopBasket();
  renderMobileBtn();
  updateBadges(); 

  const diag = document.getElementById("orderDialog");
  if (diag.open) {
    renderMobileDialogContent();
  }
}


function updateBadges() {
  const totalAmount = basket.reduce((sum, item) => sum + item.amount, 0);
  const badge = document.getElementById("basket-badge-mobile");
  if (totalAmount > 0) {
    badge.innerText = totalAmount;
    badge.classList.remove("d-none");
  } else {
    badge.classList.add("d-none");
  }
}

function renderDesktopBasket() {
  const container = document.getElementById("basket-container");
  if (basket.length === 0) return (container.innerHTML = getEmptyBasketHTML());
  let subtotal = calculateTotal();
  container.innerHTML =
    '<h2>Warenkorb</h2><div class="basket-items-scrollarea" id="scroll-area"></div>';
  basket.forEach((i) => {
    const area = document.getElementById("scroll-area");
    if (area) area.innerHTML += getBasketItemHTML(i);
  });
  container.innerHTML += getSummaryHTML(subtotal, subtotal + DELIVERY_FEE);
}

function calculateTotal() {
  return basket.reduce((s, i) => s + i.price * i.amount, 0);
}

function renderMobileBtn() {
  const trigger = document.getElementById("mobile-basket-btn-container");
  if (basket.length === 0) return (trigger.innerHTML = "");
  trigger.innerHTML = getMobileBtnHTML(calculateTotal() + DELIVERY_FEE);
}

function openMobileBasket() {
  renderMobileDialogContent();
  document.getElementById("orderDialog").showModal();
}

function renderMobileDialogContent() {
  const diag = document.getElementById("orderDialog");
  let subtotal = calculateTotal();
  if (basket.length === 0) {
    diag.innerHTML = `<h2>Warenkorb</h2>${getEmptyBasketHTML()}<button onclick="document.getElementById('orderDialog').close()" style="margin-top:15px; width:100%; padding:10px">Schließen</button>`;
  } else {
    let html =
      '<h2>Warenkorb</h2><div style="max-height:60vh; overflow-y:auto">';
    basket.forEach((i) => (html += getBasketItemHTML(i)));
    html += getSummaryHTML(subtotal, subtotal + DELIVERY_FEE);
    html +=
      '</div><button onclick="document.getElementById(\'orderDialog\').close()" style="margin-top:15px; width:100%; padding:10px">Schließen</button>';
    diag.innerHTML = html;
  }
}

function placeOrder() {
  const diag = document.getElementById("orderDialog");
  diag.innerHTML = getOrderSuccessHTML();
  if (!diag.open) diag.showModal();
}
