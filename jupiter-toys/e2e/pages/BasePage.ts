import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path = ''): Promise<void> {
    await this.page.goto(path);
  }

  async gotoRoute(route: string): Promise<void> {
    await this.page.goto(`/#/${route}`);
  }

  async expectTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  async clickNavLink(name: RegExp | string): Promise<void> {
    await this.page.getByRole('link', { name }).click();
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
