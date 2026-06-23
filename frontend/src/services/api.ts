import type { CheckoutResponse, Collection, Product } from "../types/product";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:3333/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    },
    ...options
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  listProducts() {
    return request<Product[]>("/products");
  },
  getProduct(id: string) {
    return request<Product>(`/products/${id}`);
  },
  listCollections() {
    return request<Collection[]>("/collections");
  },
  createCheckout(productId: string, quantity = 1) {
    return request<CheckoutResponse>("/checkout", {
      method: "POST",
      body: JSON.stringify({ productId, quantity })
    });
  }
};
