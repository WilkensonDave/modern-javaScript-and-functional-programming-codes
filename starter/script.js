//Importing module
// import { addToCart, totalPrice, totalQuantity } from "./shoppingCart.js";
// addToCart("breads", 10);
// console.log(totalPrice);
// console.log(totalQuantity);

//this will import all the export of a module at the same time
// import * as shoppingCarts from "./shoppingCart.js";
// console.log("Importing modules");
// shoppingCarts.addToCart("breads", 10);
// console.log(shoppingCarts.totalPrice);
// console.log(shoppingCarts.totalQuantity);

//NB: Import are not just a copy of the export,
//they are the same value in memory and they point to the same address in memory
//The example of the cart proves that because when we log it to the console it will not be empty
//if it were a copy it will be empty

//##################################################################################
// export and import are instead a live connection.

// import add, {cart} from "./shoppingCart.js";
// add('pizza', 4);
// add('rice', 5);
// add('bread', 10);
// console.log(cart);

//###########################USE THE AWAIT KEYWORD OUTSIDE OF THE ASYNC FUNCTION #########
//This only works in module
//This is call top level await it works outside of an async function
//But, this await will block the execution of this module because it is outside of an async function
//###########################
// const result = await fetch("https://jsonplaceholder.typicode.com/posts")
// const data = await result.json()
// console.log("start fetching");
// console.log(data);
// console.log("dave is an amazing guy");

const getLastPost = async function () {
  const result = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await result.json();
  return { title: data.at(-1).title, text: data.at(-1).body };
};

const lastPost = getLastPost();
//this will return a promise because when we call an async function it returns a promise
//************** */
// console.log(lastPost);

//not very clean
//*********** */
// lastPost.then(data => console.log(data));

//top level await
// const lastPost2 = await getLastPost();
// console.log(lastPost2);

//#############THE MODULE PATTERN##################

const shop = (function () {
  const cart = [];
  const shippingCost = 10;
  const totalPrice = 237;
  const totalQuantity = 23;

  const addToCart = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(`${quantity} ${product} have been added to the cart.`);
  };

  const orderStock = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(`${quantity} ${product} have been ordered from supplier.`);
  };

  //with that we will make these variable available to the public API or
  //we can say we make them available to the outside because now they are private to the function
  return {
    addToCart,
    cart,
    totalPrice,
    totalQuantity,
  };
})();

//###################GOOD TO KNOW, EVERYTHING THAT
// IS INSIDE A MODULE  PRIVATE TO THAT MODULE##################
shop.addToCart('Apples', 8);
shop.addToCart('Orange', 12);

//## Export common js
//In common js one file is one module
// export.addToCart = function(product, quantity){
//     cart.push({product, quantity});
//     console.log(`${quantity} ${product} have been added to the cart.`);
// };

// #### import
// const { addToCart } = require("./shoppingCart.js");

//#################GOOD TO KNOW!!! WE CAN NOT USE COMMON JS MODULE WITHOUT A MADULE BUNDLER #############################
//WE CAN DELETE THE NODE_MODULE AND WE SHOULD NEVER COPY IT WITH OUT CODE BECAUSE IT WILL BE TOO HEAVY
// IF WE DELETE IT WE CAN USE (npm i) to get everything back.
// NPM will reach to our package .json file look for all the dependencies and install them back

// import cloneDeep from "../node_modules/lodash-es/cloneDeep.js"

//##########parcel will automatically find the path to this module and
// will import it like this without having us typing the entire path

//###################parcel is not compatible with top level await###############################

//or we can import like that
// import cloneDeep from "lodash";
import cloneDeep from 'lodash-es';

const state = {
  cart: [
    { product: 'bread', quantity: 5 },
    { product: 'pizza', quantity: 5 },
  ],
  user: { loggedIn: true },
};

const stateClone = Object.assign({}, state);
const stateDeepClone = cloneDeep(state);

console.log(stateClone);

state.user.loggedIn = false;
console.log(stateDeepClone);

if (typeof module !== 'undefined' && module.hot) {
  module.hot.accept();
}

class Person {
  greeting = 'Hey';
  constructor(name) {
    this.name = name;
    console.log(`${this.greeting}, ${this.name}`);
  }
}

const dave = new Person('Dave');
console.log('Dave' ?? null);

//********with that we polyfilling the our code
import 'core-js/stable';
// import 'core-js/stable/array/find';

//****  this is to polyfilling async functions */
import 'regenerator-runtime/runtime';
