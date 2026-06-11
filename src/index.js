import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const cart = [];
const myWishList = [];

const item1 = await createItem("teclado ajazz", 350.0, 7);
const item2 = await createItem("mouse ajazz", 98.0, 3);

await cartService.addItem(cart, item1);
await cartService.addItem(cart, item2);

await cartService.deleteItem(cart, item1.name);

await cartService.removeItem(cart, item2);

await cartService.displayCart(cart);

console.log("shoppee cart total is");

await cartService.calculateTotalItems(cart);

//continuar em removeItem
