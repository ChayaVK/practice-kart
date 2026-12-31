import { test, expect } from '../../fixtures/test';
import { findOrder } from '../../utils/db';

test('a placed order is saved in the database', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Bag', quantity: 2, coupon: 'SAVE10' } });
  const { id } = await res.json();
  expect({ ...findOrder(id) }).toMatchObject({ product: 'Bag', quantity: 2, total: 1800, status: 'PLACED' });
});

test('the cancel reason is saved in the database', async ({ api }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shirt', quantity: 1 } });
  const { id } = await res.json();
  await api.post(`/api/orders/${id}/cancel`, { data: { reason: 'Ordered by mistake' } });
  expect(findOrder(id)).toMatchObject({ status: 'CANCELLED', cancel_reason: 'Ordered by mistake' });
});
