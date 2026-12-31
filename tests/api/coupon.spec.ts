import { test, expect } from '../../fixtures/test';

test('SAVE10 gives a 10% discount at exactly ₹1000', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shirt', quantity: 2, coupon: 'SAVE10' } });
  expect(res.status()).toBe(201);
  expect((await res.json()).total).toBe(900);
});

test('SAVE10 is refused below ₹1000', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1, coupon: 'SAVE10' } });
  expect(res.status()).toBe(400);
});
