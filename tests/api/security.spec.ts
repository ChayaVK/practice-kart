import { test, expect } from '../../fixtures/test';
import { newUser } from '../../data/user';

test('a customer cannot cancel the order of another customer', async ({ api, playwright, baseURL }) => {
  const res = await api.post('/api/orders', { data: { product: 'Bag', quantity: 1 } });
  const { id } = await res.json();

  const guest = await playwright.request.newContext({ baseURL });
  const other = newUser();
  await guest.post('/api/users', { data: other });
  const { token } = await (await guest.post('/api/login', { data: other })).json();

  const attempt = await guest.post(`/api/orders/${id}/cancel`, {
    headers: { Authorization: `Bearer ${token}` },
    data: { reason: 'Changed my mind' },
  });
  expect(attempt.status()).toBe(404);

  const [order] = await (await api.get('/api/orders')).json();
  expect(order.status).toBe('PLACED');
  await guest.dispose();
});

test('a wrong token is refused', async ({ request }) => {
  const res = await request.get('/api/orders', { headers: { Authorization: 'Bearer wrong' } });
  expect(res.status()).toBe(401);
});

test('SQL text in the email is treated as a value', async ({ request }) => {
  const res = await request.post('/api/login', { data: { email: "asha@example.com' --", password: 'x' } });
  expect(res.status()).toBe(401);
});

test('an unknown email and a wrong password give the same message', async ({ request, user }) => {
  const a = await request.post('/api/login', { data: { email: user.email, password: 'Wrong@123' } });
  const b = await request.post('/api/login', { data: { email: 'nobody@example.com', password: 'Wrong@123' } });
  expect(await a.json()).toEqual(await b.json());
});
