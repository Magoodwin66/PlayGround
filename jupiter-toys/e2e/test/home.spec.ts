import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { testConfig } from '../utils/testConfig';

test.describe('Jupiter Toys home page', () => {
  test('verifies the home page title', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.verifyTitle();
    await homePage.expectTitle(testConfig.expectedHomePageTitle);
  });
});
