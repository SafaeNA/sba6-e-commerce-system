//function returns the dollar amount saved.
export function calculateDiscount(
  price: number,
  discountPercentage: number,
): number {
  //get dicountedPercentage from API
  const discountAmount = discountPercentage / 100;

  // use that number * productPrice --> this will give us the dollar amount saved
  const amountSaved = discountAmount * price;

  // Round to two decimal places and return a number
  return Number(amountSaved.toFixed(2));
}
