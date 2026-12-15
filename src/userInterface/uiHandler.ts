import * as apiResponse from "../services/apiService.js";
import * as productDetails from "../models/Product.js";
import * as discountAmount from "../utils/discountCalculator.js";
import * as taxAmount from "../utils/taxCalculator.js";
import * as main from "../main.js";
import { handleError } from "../utils/errorHandler.js";

// Select DOM elements from index.html
const productContainer = document.getElementById("productContainer");
const message = document.getElementById("message");

async function loadProducts(): Promise<void> {
  //Testing that API is loading in the console
  main.main();
}
loadProducts();

// Add a click event listeners
