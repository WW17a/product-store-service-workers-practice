const API_BASE_URL = "https://dummyjson.com";

async function request(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  return response.json();
}

export function getProducts() {
  return request(`${API_BASE_URL}/products?limit=8`);
}

export function getProductById(id) {
  return request(`${API_BASE_URL}/products/${encodeURIComponent(id)}`);
}
