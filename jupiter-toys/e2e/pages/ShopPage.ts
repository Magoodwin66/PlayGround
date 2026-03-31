import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShopPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.gotoRoute('shop');
  }

  async addProductToCart(productName: string, quantity = 1): Promise<void> {
    const productCard = this.page.locator('li').filter({ hasText: productName });

    await expect(productCard).toHaveCount(1);

    for (let count = 0; count < quantity; count += 1) {
      await productCard.getByRole('link', { name: 'Buy' }).click();
    }
  }

  async openCart(): Promise<void> {
    await this.clickNavLink(/Cart \(\d+\)/);
  }

  async getCartCount(): Promise<number> {
    const cartText = await this.page.getByRole('link', { name: /Cart \(\d+\)/ }).innerText();
    const match = cartText.match(/\((\d+)\)/);

    return match ? Number(match[1]) : 0;
  }
}
