import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.gotoRoute('cart');
  }

  async expectItemDetails(
    productName: string,
    expected: {
      price: string;
      quantity: number;
      subtotal: string;
    },
  ): Promise<void> {
    const row = this.cartRow(productName);

    await expect(row).toBeVisible();
    await expect(row.locator('td').nth(1)).toHaveText(expected.price);
    await expect(row.locator('input[name="quantity"]')).toHaveValue(String(expected.quantity));
    await expect(row.locator('td').nth(3)).toHaveText(expected.subtotal);
  }

  async expectTotal(expectedTotal: string): Promise<void> {
    await expect(this.page.locator('strong.total')).toHaveText(`Total: ${expectedTotal}`);
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Check Out' }).click();
  }

  private cartRow(productName: string): Locator {
    return this.page.locator('tr.cart-item').filter({ hasText: productName });
  }
}
