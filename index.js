const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let fullCart = [];
let itemId = 0;
let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

addProductButton.addEventListener("click", function () {
  // item name validation
  if (!productNameInput.validity.valid) {
    alert('Please enter an item.');
    productNameInput.focus();
    return; // Stop further processing if invalid
  }
  let cartItem = productNameInput.value;
  let itemPrice = parseFloat(productPriceInput.value);
  let itemQuantity = 1;
  if (isNaN(itemPrice)) {
    alert('Please enter the price of the item as a number.');
    productPriceInput.focus();
    return; // Stop further processing if invalid
  }
  let itemInfo = {};
  itemInfo.Name = cartItem;
  itemInfo.Price = itemPrice;
  itemInfo.Quantity = itemQuantity;
  fullCart.push(itemInfo);
  updateTotalPrice(itemPrice);
  let cartCell = document.createElement("li");
  cartCell.id = `cell${itemId}`;
  cartCell.innerHTML = `${cartItem}  $ ${itemPrice.toFixed(2)}  Quantity: ${itemQuantity} <button id="add${itemId}" class="add">+</button><button id="sub${itemId}" class="subtract">-</button><button id="rem${itemId}" class="remove">Remove from Cart</button>`;
  itemId++;
  cart.appendChild(cartCell);
  productNameInput.value = "";
  productPriceInput.value = "";
})

cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    const itemToRemove = event.target.closest("li");
    let removalPriceId = event.target.closest("button").id;
    let itemId = parseInt(removalPriceId.slice(3));
    let removalPrice = fullCart[itemId].Price;
    updateTotalPrice(-removalPrice);
    itemToRemove.remove();
  }

if (event.target.classList.contains("add")) {
    // const itemToRemove = event.target.closest("li");
    let addQuantityId = event.target.closest("button").id;
    let itemId = parseInt(addQuantityId.slice(3));
    let addQuantityPrice = fullCart[itemId].Price;
    updateTotalPrice(addQuantityPrice);
    fullCart[itemId].Quantity++;
    let content = document.getElementById(`cell${itemId}`);
    let cellContents = event.target.closest("li");
    cellContents.innerHTML = `${fullCart[itemId].Name}  $ ${fullCart[itemId].Price.toFixed(2)}  Quantity: ${fullCart[itemId].Quantity} <button id="add${itemId}" class="add">+</button><button id="sub${itemId}" class="subtract">-</button><button id="rem${itemId}" class="remove">Remove from Cart</button>`;
    content.replaceWith(cellContents);

  }
  if (event.target.classList.contains("subtract")) {
    // const itemToRemove = event.target.closest("li");
    let subtractQuantityId = event.target.closest("button").id;
    let itemId = parseInt(subtractQuantityId.slice(3));
    let subtractQuantityPrice = fullCart[itemId].Price;
    updateTotalPrice(-subtractQuantityPrice);
    fullCart[itemId].Quantity--;
    let content = document.getElementById(`cell${itemId}`);
    let cellContents = event.target.closest("li");
    cellContents.innerHTML = `${fullCart[itemId].Name}  $ ${fullCart[itemId].Price.toFixed(2)}  Quantity: ${fullCart[itemId].Quantity} <button id="add${itemId}" class="add">+</button><button id="sub${itemId}" class="subtract">-</button><button id="rem${itemId}" class="remove">Remove from Cart</button>`;
    content.replaceWith(cellContents);
  }

})