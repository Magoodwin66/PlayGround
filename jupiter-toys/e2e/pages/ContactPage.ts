import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type ContactFormDetails = {
  forename?: string;
  surname?: string;
  email?: string;
  telephone?: string;
  message?: string;
};

export class ContactPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.gotoRoute('contact');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page.getByText('We welcome your feedback')).toBeVisible();
    await expect(this.form()).toBeVisible();
  }

  async expectAllFieldsVisible(): Promise<void> {
    for (const field of this.requiredAndOptionalFields()) {
      await expect(field).toBeVisible();
    }
  }

  async fillForm(details: ContactFormDetails): Promise<void> {
    if (details.forename !== undefined) {
      await this.forenameInput().fill(details.forename, { force: true });
    }

    if (details.surname !== undefined) {
      await this.surnameInput().fill(details.surname, { force: true });
    }

    if (details.email !== undefined) {
      await this.emailInput().fill(details.email, { force: true });
    }

    if (details.telephone !== undefined) {
      await this.telephoneInput().fill(details.telephone, { force: true });
    }

    if (details.message !== undefined) {
      await this.messageInput().fill(details.message, { force: true });
    }
  }

  async submit(): Promise<void> {
    await this.submitLink().click({ force: true });
  }

  async doubleSubmit(): Promise<void> {
    await this.submitLink().dblclick({ force: true });
  }

  async expectRequiredValidationErrors(): Promise<void> {
    await expect(this.page.getByText('Forename is required')).toBeVisible();
    await expect(this.page.getByText('Email is required')).toBeVisible();
    await expect(this.page.getByText('Message is required')).toBeVisible();
    await expect(this.forenameInput()).toHaveClass(/ng-invalid-required/);
    await expect(this.emailInput()).toHaveClass(/ng-invalid-required/);
    await expect(this.messageInput()).toHaveClass(/ng-invalid-required/);
  }

  async expectSubmitBlocked(): Promise<void> {
    await expect(this.form()).toBeVisible();
    await expect(this.page.getByText(/Thanks .*we appreciate your feedback\./)).toHaveCount(0);
  }

  async expectInvalidEmailValidation(): Promise<void> {
    await expect(this.page.getByText('Please enter a valid email')).toBeVisible();
    await expect(this.emailInput()).toHaveClass(/ng-invalid-email/);
  }

  async expectInvalidTelephoneValidation(): Promise<void> {
    await expect(this.page.getByText('Please enter a valid telephone number')).toBeVisible();
    await expect(this.telephoneInput()).toHaveClass(/ng-invalid-tel/);
  }

  async expectSuccessMessage(forename: string): Promise<void> {
    await expect(this.page.getByText(`Thanks ${forename}, we appreciate your feedback.`)).toBeVisible({
      timeout: 20_000,
    });
  }

  async clickBack(): Promise<void> {
    await this.page.getByRole('link', { name: /Back/ }).evaluate((link: HTMLAnchorElement) => link.click());
  }

  async expectFormCleared(): Promise<void> {
    await expect(this.form()).toBeVisible();
    await expect(this.forenameInput()).toHaveValue('');
    await expect(this.emailInput()).toHaveValue('');
    await expect(this.messageInput()).toHaveValue('');
  }

  async expectLabelsAssociated(): Promise<void> {
    await this.expectLabelAssociation('forename', /Forename/);
    await this.expectLabelAssociation('surname', /Surname/);
    await this.expectLabelAssociation('email', /Email/);
    await this.expectLabelAssociation('telephone', /Telephone/);
    await this.expectLabelAssociation('message', /Message/);
  }

  async getInputValue(field: 'forename' | 'surname' | 'email' | 'telephone' | 'message'): Promise<string> {
    return this.inputByField(field).inputValue();
  }

  form(): Locator {
    return this.page.locator('form');
  }

  forenameInput(): Locator {
    return this.page.getByLabel(/Forename/);
  }

  surnameInput(): Locator {
    return this.page.getByLabel(/Surname/);
  }

  emailInput(): Locator {
    return this.page.getByLabel(/^Email/);
  }

  telephoneInput(): Locator {
    return this.page.getByLabel(/Telephone/);
  }

  messageInput(): Locator {
    return this.page.getByLabel(/Message/);
  }

  submitLink(): Locator {
    return this.page.getByRole('link', { name: 'Submit' });
  }

  private inputByField(field: 'forename' | 'surname' | 'email' | 'telephone' | 'message'): Locator {
    switch (field) {
      case 'forename':
        return this.forenameInput();
      case 'surname':
        return this.surnameInput();
      case 'email':
        return this.emailInput();
      case 'telephone':
        return this.telephoneInput();
      case 'message':
        return this.messageInput();
    }
  }

  private requiredAndOptionalFields(): Locator[] {
    return [
      this.forenameInput(),
      this.surnameInput(),
      this.emailInput(),
      this.telephoneInput(),
      this.messageInput(),
    ];
  }

  private async expectLabelAssociation(fieldId: string, labelText: RegExp): Promise<void> {
    const label = this.page.locator(`label[for="${fieldId}"]`);
    await expect(label).toBeVisible();
    await expect(label).toHaveText(labelText);
  }
}
