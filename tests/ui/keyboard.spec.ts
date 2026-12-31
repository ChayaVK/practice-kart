import { test, expect } from '../../fixtures/test';
test('an order can be placed with the keyboard only', async ({ page, shopPage }) => {
  await page.getByRole('button', { name: 'Select Bag' }).focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Quantity')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.type('SAVE10');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(shopPage.success).toContainText('Total: ₹900');
});
