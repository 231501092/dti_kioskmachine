import api from './api';

export async function fetchProducts(shopId, category) {
  const url = category ? `/products/${shopId}?category=${encodeURIComponent(category)}` : `/products/${shopId}`;
  const { data } = await api.get(url);
  return data;
}

