import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/#/');
  }

  async verifyTitle(): Promise<void> {
    await this.expectTitle('Jupiter Toys');
  }
}
