// Implement a custom error class and functions to handle different types of errors gracefully.

export class APIError extends Error {
  constructor(message: string) {
    // Call the constructor of the parent Error class
    super(message);

    // Assign a custom name to the error
    this.name = "APIError";
  }
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

export function handleError(error: unknown): void {
  if (error instanceof NetworkError) {
    console.error("Network Error:", error.message);
  } else if (error instanceof APIError) {
    console.error("API Error:", error.message);
  } else if (error instanceof TypeError) {
    console.error("Type Error:", error.message);
  } else if (error instanceof Error) {
    console.error("General Error:", error.message);
  } else {
    console.error("An unknown error occurred:", error);
  }
}
