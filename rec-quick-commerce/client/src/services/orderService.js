import api from './api';

export async function createOrder(payload) {
  const { data } = await api.post('/orders', payload);
  return data;
}

export async function fetchOrder(orderId) {
  const { data } = await api.get(`/orders/${orderId}`);
  return data;
}

export function billDownloadUrl(orderId) {
  return `${import.meta.env.VITE_API_URL}/api/orders/${orderId}/bill`;
}

