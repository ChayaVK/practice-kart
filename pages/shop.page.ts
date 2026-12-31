import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  readonly success: Locator;
  readonly error: Locator;

  constructor(private page: Page) {
    this.success = page.getByRole('status');
    this.error = page.getByRole('alert');
  }

  async placeOrder(product: string, quantity = 1, coupon = '') {
    await this.page.getByRole('button', { name: `Select ${product}` }).click();
    await this.page.getByLabel('Quantity').fill(String(quantity));
    await this.page.getByLabel('Coupon code').fill(coupon);
    await this.page.getByRole('button', { name: 'Place order' }).click();
  }
}
