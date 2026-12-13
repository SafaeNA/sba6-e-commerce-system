import * as apiResponse from '../services/apiService.js';

class Product {
  title: string;
  price: number;
  discountPercentage: number;

  // Constructor
  constructor(title: string, price: number, discountPercentage: number) {
    this.title = title;
    this.price = price;
    this.discountPercentage = discountPercentage;
  }

  // Display product details
  displayDetails(): string {
    return `${this.title} costs $${this.price} and has a ${this.discountPercentage}% discount.`;
  }

  // Calculate price after discount
  getPriceWithDiscount(): number {
    return this.price - (this.price * this.discountPercentage / 100);
  }
}

// Retrieve products from the API
apiResponse.fetchProducts()
  .then(products => {
    products.forEach(product => {

      const title = product.title;
      const price = product.price;
      const discountPercentage = product.discountPercentage;

      // Create an instance of the Product class
      const apiProduct = new Product(title, price, discountPercentage);

      // Invoke class methods
      console.log(apiProduct.displayDetails());
      console.log("Price with discount: $", apiProduct.getPriceWithDiscount().toFixed(2));
      console.log("-------------------------");

    });
  })
  .catch(error => {
    console.error("Error:", error.message);
  });