import { test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ShopPage } from '../pages/ShopPage';
import { testConfig } from '../utils/testConfig';

test.describe('Jupiter Toys purchase workflows', () => {
  test('calculates cart subtotals and total for a multi-item purchase', async ({ page }) => {
    const shopPage = new ShopPage(page);
    const cartPage = new CartPage(page);

    await shopPage.open();

    for (const item of testConfig.purchaseItems) {
      await shopPage.addProductToCart(item.productName, item.quantity);
    }

    await shopPage.openCart();

    for (const item of testConfig.purchaseItems) {
      await cartPage.expectItemDetails(item.productName, {
        price: item.price,
        quantity: item.quantity,
        subtotal: item.subtotal,
      });
    }

    await cartPage.expectTotal(testConfig.purchaseTotal);
  });

  test('shows required field validation on checkout before submitting an order', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.open();
    await checkoutPage.submit();
    await checkoutPage.expectRequiredFieldsInvalid();
  });

  test('submits a successful order for items added to the cart', async ({ page }) => {
    const shopPage = new ShopPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await shopPage.open();
    await shopPage.addProductToCart('Stuffed Frog');
    await shopPage.addProductToCart('Fluffy Bunny');
    await shopPage.openCart();

    await cartPage.expectTotal('20.98');
    await cartPage.proceedToCheckout();

    await checkoutPage.fillRequiredDetails(testConfig.checkoutDetails);
    await checkoutPage.submit();
    await checkoutPage.expectOrderAccepted(testConfig.checkoutDetails.forename);
  });
});
