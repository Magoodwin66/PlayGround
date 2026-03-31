import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';
import { HomePage } from '../pages/HomePage';
import { testConfig } from '../utils/testConfig';

async function captureArtifacts(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  const screenshotPath = testInfo.outputPath(`${name}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  await testInfo.attach(`${name}-screenshot`, {
    path: screenshotPath,
    contentType: 'image/png',
  });
}

async function startTrace(page: Page): Promise<void> {
  await page.context().tracing.start({ screenshots: true, snapshots: true });
}

async function stopTrace(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await page.context().tracing.stop({ path: testInfo.outputPath(`${name}.zip`) });
}

test.describe('Jupiter Toys contact form', () => {
  test('loads from navigation and shows the contact form fields', async ({ page }) => {
    const homePage = new HomePage(page);
    const contactPage = new ContactPage(page);

    await homePage.open();
    await homePage.clickNavLink('Contact');

    await contactPage.expectLoaded();
    await contactPage.expectAllFieldsVisible();
  });

  test('shows required validation errors and blocks submit when mandatory fields are empty', async ({
    page,
  }, testInfo) => {
    const contactPage = new ContactPage(page);

    await startTrace(page);
    await contactPage.open();
    await contactPage.submit();

    await contactPage.expectRequiredValidationErrors();
    await contactPage.expectSubmitBlocked();
    await captureArtifacts(page, testInfo, 'contact-required-validation');
    await stopTrace(page, testInfo, 'contact-required-validation-trace');
  });

  test('submits successfully with only required fields populated', async ({ page }, testInfo) => {
    const contactPage = new ContactPage(page);

    await startTrace(page);
    await contactPage.open();
    await contactPage.fillForm({
      forename: testConfig.contactDetails.forename,
      email: testConfig.contactDetails.email,
      message: testConfig.contactDetails.message,
    });
    await contactPage.submit();

    await contactPage.expectSuccessMessage(testConfig.contactDetails.forename);
    await captureArtifacts(page, testInfo, 'contact-success');
    await contactPage.clickBack();
    await contactPage.expectFormCleared();
    await stopTrace(page, testInfo, 'contact-success-trace');
  });

  test('shows validation when email is not in a valid format', async ({ page }) => {
    const contactPage = new ContactPage(page);

    await contactPage.open();
    await contactPage.fillForm({
      forename: testConfig.contactDetails.forename,
      email: 'not-an-email',
      message: testConfig.contactDetails.message,
    });
    await contactPage.submit();

    await contactPage.expectInvalidEmailValidation();
    await contactPage.expectSubmitBlocked();
  });

  test('accepts long forename and surname values without truncation', async ({ page }) => {
    const contactPage = new ContactPage(page);

    await contactPage.open();
    await contactPage.fillForm({
      forename: testConfig.longContactName,
      surname: testConfig.longContactName,
    });

    await expect(await contactPage.getInputValue('forename')).toHaveLength(300);
    await expect(await contactPage.getInputValue('surname')).toHaveLength(300);
  });

  test('flags telephone input when non-numeric characters are entered', async ({ page }) => {
    const contactPage = new ContactPage(page);

    await contactPage.open();
    await contactPage.fillForm({ telephone: 'abc-123-!@#' });
    await contactPage.forenameInput().click();

    await contactPage.expectInvalidTelephoneValidation();
  });

  test('accepts a large message body and still submits successfully', async ({ page }) => {
    const contactPage = new ContactPage(page);

    await contactPage.open();
    await contactPage.fillForm({
      forename: testConfig.contactDetails.forename,
      email: testConfig.contactDetails.email,
      message: testConfig.largeContactMessage,
    });

    await expect(await contactPage.getInputValue('message')).toHaveLength(5_000);
    await contactPage.submit();
    await contactPage.expectSuccessMessage(testConfig.contactDetails.forename);
  });

  test('exposes labels for every contact form field', async ({ page }) => {
    const contactPage = new ContactPage(page);

    await contactPage.open();
    await contactPage.expectLabelsAssociated();
  });

  test('handles duplicate submit attempts without leaving the form in a broken state', async ({ page }) => {
    const contactPage = new ContactPage(page);

    await contactPage.open();
    await contactPage.fillForm({
      forename: 'Auto',
      email: 'auto@example.com',
      message: 'Double submit check',
    });
    await contactPage.doubleSubmit();

    await contactPage.expectSuccessMessage('Auto');
  });

  test('documents that network-failure simulation is unsupported for this client-side submit flow', async () => {
    test.skip(
      true,
      'Contact submission is simulated client-side in the app controller, so there is no outbound request to intercept for a network-failure test.',
    );
  });
});
