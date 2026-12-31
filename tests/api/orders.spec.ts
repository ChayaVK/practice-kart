import { test, expect } from '../../fixtures/test';

test('an order is created with the correct total', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shirt', quantity: 2 } });
  expect(res.status()).toBe(201);
  expect(await res.json()).toMatchObject({ product: 'Shirt', quantity: 2, total: 1000, status: 'PLACED' });
});

for (const quantity of [0, -1, 11, 1.5, 'two']) {
  test(`quantity ${quantity} is refused`, async ({ api }) => {
    const res = await api.post('/api/orders', { data: { product: 'Shirt', quantity } });
    expect(res.status()).toBe(400);
  });
}

test('an order needs a login', async ({ request }) => {
  const res = await request.post('/api/orders', { data: { product: 'Shirt', quantity: 1 } });
  expect(res.status()).toBe(401);
});
