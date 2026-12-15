import * as apiResponse from "../services/apiService.js";
import * as productDetails from "../models/Product.js";
import * as discountAmount from "../utils/discountCalculator.js";
import * as taxAmount from "../utils/taxCalculator.js";
import * as main from "../main.js";
import { handleError } from "../utils/errorHandler.js";

// Select DOM elements from index.html
const productContainer = document.getElementById("productContainer");
const message = document.getElementById("message");

async function loadProducts() {
  // Step 1: Fetch the API data and wait for the response
  const products = await apiResponse.fetchProducts();

  // Step 2: Process each product
  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    // Step 3: Create an instance of the Product class
    const item = new productDetails.Product(
      product.title,
      product.price,
      product.discountPercentage,
      product.category,
    );
    // Step 4: Calculate the dollar amount saved
    const savedPriceAmount = discountAmount.calculateDiscount(
      product.price,
      product.discountPercentage,
    );

    // Step 5: Calculate dollar amount for tax
    const priceWithDiscount = item.getPriceWithDiscount();
    const tax = taxAmount.calculateTax(
      product.price,
      savedPriceAmount,
      priceWithDiscount,
      product.category,
    );

    // Step 6: Display the results
    console.log(item.displayDetails());
    console.log("how much I saved in $:", savedPriceAmount);
    console.log("How much tax I paid in $:", tax);
    productCard.textContent = product.title;
    productContainer?.appendChild(productCard);
  });
}

loadProducts();

// Add a click event listeners
