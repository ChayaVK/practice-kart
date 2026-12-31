import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/test';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

test('login page has no automatic accessibility problem', async ({ page, loginPage }) => {
  await loginPage.open();
  await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(violations).toEqual([]);
});

test('shop page has no automatic accessibility problem', async ({ page, shopPage }) => {
  await expect(page.getByRole('button', { name: 'Select Bag' })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(violations).toEqual([]);
});

test('orders page has no automatic accessibility problem', async ({ page, api, ordersPage }) => {
  await api.post('/api/orders', { data: { product: 'Shoes', quantity: 1 } });
  await ordersPage.open();
  await expect(page.getByRole('cell', { name: 'Shoes' })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(violations).toEqual([]);
});
