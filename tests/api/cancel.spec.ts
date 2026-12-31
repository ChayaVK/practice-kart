import { test, expect } from '../../fixtures/test';

test('a cancel request without a reason is refused', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1 } });
  const { id } = await res.json();

  const cancel = await api.post(`/api/orders/${id}/cancel`, { data: {} });
  expect(cancel.status()).toBe(400);

  const [order] = await (await api.get('/api/orders')).json();
  expect(order.status).toBe('PLACED');
});

test('a cancelled order cannot be cancelled again', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1 } });
  const { id } = await res.json();
  const data = { reason: 'Changed my mind' };

  expect((await api.post(`/api/orders/${id}/cancel`, { data })).status()).toBe(200);
  expect((await api.post(`/api/orders/${id}/cancel`, { data })).status()).toBe(409);
});

for (const reason of ['Changed my mind', 'Ordered by mistake', 'Found a better price']) {
  test(`an order can be cancelled with the reason: ${reason}`, async ({ api }) => {
    const res = await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1 } });
    const { id } = await res.json();
    const cancel = await api.post(`/api/orders/${id}/cancel`, { data: { reason } });
    expect(await cancel.json()).toEqual({ id, status: 'CANCELLED' });
  });
}
