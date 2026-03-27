
//Exporting module
///In ES6 there are two types of exports, we have name export and default export
///Exports always need to happen in top level code



console.log("Exporting Module");

// console.log("Start fetching users");
// await fetch("https://jsonplaceholder.typicode.com/users")

// console.log("Finish fetching");

const shippingCost = 10;
export const cart = [];

//this is a naming export
export const addToCart = function(product, quantity){
    cart.push({product, quantity});
    console.log(`${quantity} ${product} have been added to the cart.`);
}

const totalPrice = 237
const totalQuantity = 23;

//Named Export
export {totalPrice, totalQuantity}

//default export
//we need default export only when we want to export one thing per    
//EXAMPLE
export default function(product, quantity){ 
    cart.push({product, quantity});
    console.log(`${quantity} ${product} have been added to the cart.`);
}
