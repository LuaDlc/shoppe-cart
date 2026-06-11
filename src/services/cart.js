//casos de uso

//☑️adicionar um item
async function addItem(userCart, item) {
  userCart.push(item);
}
//remover um item
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}
//exibir valor do item
async function showItemValue() {}
//remover um item
async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound == -1) {
    console.log("item nao encontrado");
    return;
  }

  //item > 1 subtrair u mitem,
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }

  //item = 1 deletar o item
  if (userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);
    return;
  }
  console.log(indexFound);
}
//mostrar quantidade de itens
//calcular total de itens
async function calculateTotalItems(userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(result);
}

async function displayCart(cart) {
  console.log("shoppe Cart List");
  cart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity} | Subtotal ${item.subtotal()} `,
    );
  });
}

export {
  addItem,
  calculateTotalItems,
  removeItem,
  deleteItem,
  showItemValue,
  displayCart,
};
