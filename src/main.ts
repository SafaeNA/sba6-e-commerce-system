// Main Entry File (index.ts):
// Import the product classes, tax calculator, and API service.
// Create instances of Product by fetching product data from the API.
// Use asynchronous functions to fetch product data and display it.
// Demonstrate error handling and OOP principles in action.

import  * as apiResponse from './services/apiService.js';
import * as productDetails from './models/Product.js';
import * as discountAmount from './utils/discountCalculator.js';
import * as taxAmount from './utils/taxCalculator.js';
import { handleError } from "./utils/errorHandler.js";

async function main() {

    // Step 1: Fetch the API data and wait for the response
    const products = await apiResponse.fetchProducts();

    // Step 2: Process each product
    products.forEach(product => {

        // Step 3: Create an instance of the Product class
        const item = new productDetails.Product(
            product.title,
            product.price,
            product.discountPercentage,
            product.category,
        );
 console.log("did I reach here 1:")
        // Step 4: Calculate the dollar amount saved
        const savedPriceAmount = discountAmount.calculateDiscount(product.price,product.discountPercentage );


        // Step 5: Calculate dollar amount for tax
        const priceWithDiscount = item.getPriceWithDiscount()
        const tax = taxAmount.calculateTax(product.price, savedPriceAmount,priceWithDiscount, product.category );

        // Step 6: Display the results
        // console.log("what is my title",  product.title)
        // console.log("what is my price",product.price )
        // console.log("what is my discount", product.discountPercentage)
        // console.log("what is my category", product.category)
        console.log(item.displayDetails());
        console.log("how much I saved in $:", savedPriceAmount)
        console.log("How much tax I paid in $:", tax);
    });
}

// Start the application
main().catch(error => handleError(error));