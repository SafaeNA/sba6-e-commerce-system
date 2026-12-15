import * as apiResponse from "../services/apiService.js";
import * as productDetails from "../models/Product.js";
import * as discountAmount from "../utils/discountCalculator.js";
import * as taxAmount from "../utils/taxCalculator.js";
import { handleError } from "../utils/errorHandler.js";

// Select DOM elements from index.html
const productContainer = document.getElementById("productContainer");
const message = document.getElementById("message");
const loadButton = document.getElementById("loadProducts");

async function loadProducts() {
  try {
    // Clear existing products to avoid duplicates
    if (productContainer) {
      productContainer.innerHTML = "";
    }

    // Display loading message
    if (message) {
      message.textContent = "Loading products...";
    }

    // Step 1: Fetch API data
    const products = await apiResponse.fetchProducts();

    // Step 2: Process each product
    products.forEach((product) => {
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

      // Step 5: Calculate discounted price and tax
      const priceWithDiscount = item.getPriceWithDiscount();

      const tax = taxAmount.calculateTax(
        product.price,
        savedPriceAmount,
        priceWithDiscount,
        product.category,
      );

      // Calculate the final price
      const totalPrice: number = priceWithDiscount + tax;

      // Step 6: Create a product card
      const productCard = document.createElement("div");
      productCard.classList.add("product-card");

      // Step 7: Create the product card layout
      productCard.innerHTML = `
        <div class="product-header">
          <div>
            <h2 class="product-title"></h2>
            <p class="category"></p>
          </div>
          <span class="discount"></span>
        </div>

        <hr>

        <div class="price-row">
          <span>Original price</span>
          <span>$${product.price.toFixed(2)}</span>
        </div>

        <div class="price-row">
          <span>Discount amount</span>
          <span>$${savedPriceAmount.toFixed(2)}</span>
        </div>

        <div class="price-row">
          <span>Price after discount</span>
          <span>$${priceWithDiscount.toFixed(2)}</span>
        </div>

        <div class="price-row">
          <span>Tax amount</span>
          <span>$${tax.toFixed(2)}</span>
        </div>

        <hr>

        <div class="price-row total-price">
          <span>Total price</span>
          <span>$${totalPrice.toFixed(2)}</span>
        </div>
      `;

      // Safely display product information from the API
      productCard.querySelector(".product-title")!.textContent = product.title;

      productCard.querySelector(".category")!.textContent = product.category;

      // Step 8: Append the product card to the container
      productContainer?.appendChild(productCard);
    });

    // Remove loading message after products are displayed
    if (message) {
      message.textContent = "";
    }
  } catch (error) {
    // Handle errors using the existing error handler
    handleError(error);

    // Display the error message in the UI
    if (message) {
      message.textContent =
        error instanceof Error ? error.message : "Something went wrong.";
    }
  }
}

// Refresh products when the user clicks the button
loadButton?.addEventListener("click", loadProducts);

// Automatically load products when the page loads
loadProducts();
