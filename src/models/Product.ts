// Product Base Class (Product.ts):
// Define a Product class that includes the appropriate properties based on data provided in the API response.
// Include methods displayDetails() and getPriceWithDiscount(), and implement them appropriately based on the provided data.

export class Product {
  title: string;
  price: number;
  discountPercentage: number;
  category: string;

  // Constructor
  constructor(title: string, price: number, discountPercentage: number, category:string) {
    this.title = title;
    this.price = price;
    this.discountPercentage = discountPercentage;
    this.category = category;

  }

  displayDetails(): string {
    return `This is ${this.title} in ${this.category} category, costs $${this.price}, and it has ${this.discountPercentage}% discount.`;
  }
//getDiscountPercentage(): number
//discountedPercentage
  getPriceWithDiscount(): number{
    const discountedPrice = this.price - (this.price * this.discountPercentage / 100) 
    return Number(discountedPrice.toFixed(2))
  }
 
}


