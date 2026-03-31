import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type CheckoutDetails = {
  forename: string;
  surname?: string;
  email: string;
  telephone?: string;
  address: string;
  cardType: 'Visa' | 'Mastercard';
  cardNumber: string;
};

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.gotoRoute('checkout');
  }

  async submit(): Promise<void> {
    await this.page.locator('#checkout-submit-btn').evaluate((button: HTMLButtonElement) => button.click());
  }

  async fillRequiredDetails(details: CheckoutDetails): Promise<void> {
    await this.page.locator('#forename').fill(details.forename, { force: true });
    await this.page.locator('#email').fill(details.email, { force: true });
    await this.page.locator('#address').fill(details.address, { force: true });
    await this.page.locator('#cardType').selectOption(details.cardType);
    await this.page.locator('#card').fill(details.cardNumber, { force: true });

    if (details.surname) {
      await this.page.locator('#surname').fill(details.surname, { force: true });
    }

    if (details.telephone) {
      await this.page.locator('#telephone').fill(details.telephone, { force: true });
    }
  }

  async expectRequiredFieldsInvalid(): Promise<void> {
    await expect(this.page.locator('#forename')).toHaveClass(/ng-invalid-required/);
    await expect(this.page.locator('#email')).toHaveClass(/ng-invalid-required/);
    await expect(this.page.locator('#address')).toHaveClass(/ng-invalid-required/);
    await expect(this.page.locator('#cardType')).toHaveClass(/ng-invalid-required/);
    await expect(this.page.locator('#card')).toHaveClass(/ng-invalid-required/);
  }

  async expectOrderAccepted(forename: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Processing Order' })).toBeHidden({ timeout: 20_000 });
    await expect(this.page.getByText(`Thanks ${forename}, your order has been accepted.`)).toBeVisible({
      timeout: 20_000,
    });
    await expect(this.page.getByText(/Your order nuumber is JT\d+/)).toBeVisible({ timeout: 20_000 });
  }
}
