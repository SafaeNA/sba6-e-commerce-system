import * as apiResponse from "../services/apiService.js";

// Discount Calculator Module (discountCalculator.ts):
// Create a calculateDiscount() function to handle discount calculations for products.
// This function should return the dollar amount that a product is discounted by.
// For example, if a product costs $100 and has a 10% discount, the function should return $10.

//function returns the dollar amount saved.
export function calculateDiscount(price: number, discountPercentage: number): number {
  //get dicountedPercentage from API
  const discountAmount = discountPercentage / 100;
  //convert % to $ amount
  //1- % --> number/100
  //2-

  // use that number * productPrice --> this will give us the dollar amount saved
  const amountSaved = discountAmount * price;

  // Round to two decimal places and return a number
  return Number(amountSaved.toFixed(2));
}
