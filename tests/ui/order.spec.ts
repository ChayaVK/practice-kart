import { test, expect } from '../../fixtures/test';

test('a customer can place an order', { tag: '@smoke' }, async ({ shopPage }) => {
  await shopPage.placeOrder('Shirt', 2);
  await expect(shopPage.success).toContainText('Total: ₹1000');
});

test('SAVE10 gives a 10% discount at exactly ₹1000', async ({ shopPage }) => {
  await shopPage.placeOrder('Bag', 1, 'SAVE10');
  await expect(shopPage.success).toContainText('Total: ₹900');
});

test('a customer can cancel an order', async ({ api, ordersPage }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1 } });
  const { id } = await res.json();

  await ordersPage.open();
  await ordersPage.cancel(id, 'Changed my mind');
  await expect(ordersPage.row(id)).toContainText('CANCELLED');
});

test('without a reason, the customer sees a message', async ({ api, ordersPage, page }) => {
  const res = await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1 } });
  const { id } = await res.json();

  await ordersPage.open();
  await ordersPage.cancel(id, 'Select a reason');
  await expect(page.getByRole('alert')).toHaveText('Please select a reason');
  await expect(ordersPage.row(id)).toContainText('PLACED');
});
