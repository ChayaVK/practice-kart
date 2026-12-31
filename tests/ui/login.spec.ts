import { test, expect } from '../../fixtures/test';

test('login works with the correct password', { tag: '@smoke' }, async ({ page, loginPage, user }) => {
  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});

test('login is refused with a wrong password', async ({ loginPage, user }) => {
  await loginPage.open();
  await loginPage.login(user.email, 'Wrong@123');
  await expect(loginPage.message).toHaveText('Email or password is incorrect');
});
