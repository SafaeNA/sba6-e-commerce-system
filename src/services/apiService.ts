//Create API requests using async/await and Promises.
//Implement functions to fetch product data and handle errors using try/catch.

import * as handleError from "../utils/errorHandler.js";

const url = "https://dummyjson.com/products?limit=3";

export interface ProductData {
  title: string;
  price: number;
  discountPercentage: number;
  category: string;
}

export async function fetchProducts(): Promise<ProductData[]> {
  try {
    // Send the API request and handle network failures
    const response = await fetch(url).catch(() => {
      throw new handleError.NetworkError(
        "Unable to connect to the server. Please check your internet connection.",
      );
    });

    // Check if the API response is successful
    if (!response.ok) {
      throw new handleError.APIError(
        `API request failed. Status code: ${response.status}`,
      );
    }
    // Wait for the response to be converted to JSON
    const data = await response.json();

    // Access the products array
    const products: ProductData[] = data.products;

    // Create and return a new array
    return products.map((product) => {
      const title = product.title;
      const price = product.price;
      const discountPercentage = product.discountPercentage;
      const productCategory = product.category;

      console.log("Title: ", title);
      console.log("Price: ", price);
      console.log("discountPercentage: ", discountPercentage);
      console.log("Category: ", productCategory);

      return {
        title: title,
        price: price,
        discountPercentage: discountPercentage,
        category: productCategory,
      };
    });
  } catch (error) {
    throw error;
  }
}
