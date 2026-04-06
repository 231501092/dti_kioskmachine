import api from './api';

export async function fetchShops() {
  const { data } = await api.get('/shops');
  return data;
}

