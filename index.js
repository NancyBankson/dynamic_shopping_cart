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

  if (!productNameInput.validity.valid) {
    alert('Please enter an item.');
    productNameInput.focus();
    return; // Stop further processing if invalid
  }


  let cartItem = productNameInput.value;
  let itemPrice = parseFloat(productPriceInput.value);
  if (isNaN(itemPrice)) {
    alert('Please enter the price of the item as a number.');
    productPriceInput.focus();
    return; // Stop further processing if invalid
  }
  let itemInfo = {};
  itemInfo.Name = cartItem;
  itemInfo.Price = itemPrice;
  itemInfo.Quantity = 1;
  fullCart.push(itemInfo);
  updateTotalPrice(itemPrice);
  let cartCell = document.createElement("li");
  cartCell.innerHTML = `${cartItem}  ${itemPrice} <button id="${itemId}" class="remove">Remove from Cart</button>`;
  itemId++;
  cart.appendChild(cartCell);
  productNameInput.value = "";
  productPriceInput.value = "";
})

cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    const itemToRemove = event.target.closest("li");
    let removalPriceId = parseFloat(event.target.closest("button").id);
    let removalPrice = fullCart[removalPriceId].Price;
    console.log(fullCart[removalPriceId]);
    console.log(removalPriceId);
    console.log(fullCart);
    updateTotalPrice(-removalPrice);
    itemToRemove.remove();
  }
})