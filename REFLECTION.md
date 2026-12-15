# Project Reflection

## TypeScript and OOP Implementation

Throughout this project, I applied TypeScript features and object-oriented programming principles to build an E-commerce Product Management System. I created a Product class with properties, a constructor, and methods to display product details and calculate discounted prices. I also practiced inheritance by creating custom error classes that extend the built-in Error class. I organized my code into separate modules to follow the separation of concerns principle and make my code reusable and maintainable.

## Challenges and Solutions

One challenge I encountered was declaring the tax rate variable inside an if statement, which prevented me from accessing it in the return statement. This helped me better understand block scope and function scope.

Initially, I called the API inside the Product file. However, I realized that other functions also needed the API data. To avoid redundant API calls, I moved the responsibility of fetching data to the API service and used main.ts to pass the required values to each function.

Another issue was that the product category was returning undefined. By adding console.log statements, I discovered that I was accessing an incorrect property name.

I also realized that tax should be calculated after applying the discount. I updated my tax calculator to use the value returned by the getPriceWithDiscount() method.

Additionally, I encountered TypeScript compilation errors related to implicit any types, which I addressed by defining an interface and specifying appropriate data types.

## Asynchronous Operations and Error Management

I used async/await, Promises, and try/catch to manage API requests. I created custom APIError and NetworkError classes and a centralized error-handling function.

While testing with my Wi-Fi disconnected, I noticed that a network failure was incorrectly reported as an API error. I resolved this by handling network failures separately and rethrowing the original error.

Overall, this project strengthened my understanding of TypeScript, OOP, asynchronous programming, debugging, and code organization.
