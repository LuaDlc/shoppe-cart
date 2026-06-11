//casos de uso dos itens

//criar item com subtototal certo
async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    subtotal: () => price * quantity, //funcao
  };
}

export default createItem;
