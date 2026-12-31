import type { Page } from '@playwright/test';

export class OrdersPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/orders.html');
  }

  row(orderId: number) {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('cell', { name: String(orderId), exact: true }),
    });
  }

  async cancel(orderId: number, reason: string) {
    await this.page.getByLabel(`Reason for order ${orderId}`, { exact: true }).selectOption(reason);
    await this.page.getByRole('button', { name: `Cancel order ${orderId}`, exact: true }).click();
  }
}
