
const url = "https://dummyjson.com/products?limit=3";
export function fetchProducts() {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Something went wrong when connecting to this API!");
      }
      return response.json();
    })
    .then((data) => data.products)
    .then((products) => {
      return products.map((product) => {
        const title = product.title;
        const price = product.price;
        const discountPercentage = product.discountPercentage;

        console.log("Title: ", product.title);
        console.log("Price: ", product.price);
        console.log("discountPercentage: ", product.discountPercentage);
        return {
          title: title,
          price: price,
          discountPercentage: discountPercentage,
        };
      });
    })
    .catch((error) => {
      console.error("Error: ", error.message);
    });
}
fetchProducts()
