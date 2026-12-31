import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly message: Locator;

  constructor(private page: Page) {
    this.message = page.getByRole('alert');
  }

  async open() {
    await this.page.goto('/login.html');
  }

  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Log in' }).click();
  }
}
