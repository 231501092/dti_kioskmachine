import api from './api';

export async function generateUPIQR(amount) {
  const { data } = await api.post('/payment/upi', { amount });
  return data; // { qrString, transactionId }
}

export async function payWithSwift(rollNo, amount) {
  const { data } = await api.post('/payment/swift', { rollNo, amount });
  return data; // { success, transactionId, newBalance }
}

export async function fetchStudent(rollNo) {
  const { data } = await api.get(`/student/${rollNo}`);
  return data;
}

export async function sendOtp(rollNo) {
  const { data } = await api.post('/otp/send', { rollNo });
  return data;
}

export async function verifyOtp(rollNo, otp) {
  const { data } = await api.post('/otp/verify', { rollNo, otp });
  return data;
}

