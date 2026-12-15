import * as discountAmount from "./discountCalculator.js";

// function returns the tax amount in dollars
//Apply a default standard tax rate of 4.75% to each product;
// however, products with a category of “groceries” should only be taxed at 3%
let taxAmount;
export function calculateTax(
  price: number,
  discountAmount: number,
  priceWithDiscount: number,
  productCategory: string,
): number {
  if (productCategory == "groceries") {
    taxAmount = 3 / 100;
  } else {
    taxAmount = 4.75 / 100;
  }
  //price and discountAmount parameters are not necessary, I just want to use them to calculate discounted price in 2 different ways
  console.log(
    `My tax dollar amount is $${((price - discountAmount) * taxAmount).toFixed(2)}`,
  );
  return Number((priceWithDiscount * taxAmount).toFixed(2));
}
