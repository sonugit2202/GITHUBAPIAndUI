/*
You have an array called productPrices with various product prices.

Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.

Use the filter method to create a new array called affordableProducts containing only products priced below $50

Calculate the total cost of all items in the affordableProducts array using the reduce method.
*/

const productPrices = [1200, 1500, 1000, 500, 800,400, 320, 200, 299, 399];

let  discountedPrices = [];

discountedPrices = productPrices.map(productPrices  =>  productPrices * 0.9 );
console.log(discountedPrices);

let productPriceLessThan50 = discountedPrices.filter(a  => a <500 );
console.log(productPriceLessThan50);
let affordableProducts = productPriceLessThan50.reduce((sum, val)  => sum+val , 0);
console.log(affordableProducts);