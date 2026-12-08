import api from "./axios";

// Add a product to the cart
export const addToCart = (productId, quantity = 1) =>
  api.post("/cart/add", { productId, quantity });
