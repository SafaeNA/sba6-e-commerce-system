//Create API requests using async/await and Promises.
//Implement functions to fetch product data and handle errors using try/catch.


const url = "https://dummyjson.com/products?limit=3";

export async function fetchProducts() {
  try {

    // Send the API request and wait for the response
    const response = await fetch(url);

    // Check if the response is successful
    if (!response.ok) {
      throw new Error("Something went wrong when connecting to this API!");
    }

    // Wait for the response to be converted to JSON
    const data = await response.json();

    // Access the products array
    const products = data.products;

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
        category: productCategory
      };
    });

  } catch (error) {
    console.error("Error: ", error);
    throw error;
  }
}
