import { test as base, expect, type APIRequestContext, type Page } from '@playwright/test';
import { newUser, type User } from '../data/user';
import { LoginPage } from '../pages/login.page';
import { OrdersPage } from '../pages/orders.page';
import { ShopPage } from '../pages/shop.page';

type Fixtures = {
  user: User;
  api: APIRequestContext;
  loginPage: LoginPage;
  shopPage: ShopPage;
  ordersPage: OrdersPage;
};

export const test = base.extend<Fixtures>({
  // a new user for every test
  user: async ({ request }, use) => {
    const user = newUser();
    const res = await request.post('/api/users', { data: user });
    expect(res.status()).toBe(201);
    await use(user);
  },

  // an API client that is logged in as that user
  api: async ({ playwright, request, user, baseURL }, use) => {
    const res = await request.post('/api/login', { data: user });
    const { token } = await res.json();
    const api = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { Authorization: `Bearer ${token}` },
    });
    await use(api);
    await api.dispose();
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // these two pages open with a user who is already logged in
  shopPage: async ({ page, user }, use) => {
    await logIn(page, user);
    await use(new ShopPage(page));
  },
  ordersPage: async ({ page, user }, use) => {
    await logIn(page, user);
    await use(new OrdersPage(page));
  },
});

async function logIn(page: Page, user: User) {
  const login = new LoginPage(page);
  await login.open();
  await login.login(user.email, user.password);
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
}

export { expect };
