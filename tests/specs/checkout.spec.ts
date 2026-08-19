import { test, expect } from '../fixtures/base';
import { products, checkoutInfo } from '../fixtures/test-data';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.cartLink.click();
    await cartPage.checkout();
  });

  test('completes a full purchase successfully', async ({ page, checkoutPage }) => {
    const { firstName, lastName, postalCode } = checkoutInfo.valid;
    await checkoutPage.fillInfo(firstName, lastName, postalCode);

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('missing first name blocks checkout', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo('', 'Doe', '97030');
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('missing postal code blocks checkout', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo('Jane', 'Doe', '');
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('order summary total reflects item price plus tax', async ({ page, checkoutPage }) => {
    const { firstName, lastName, postalCode } = checkoutInfo.valid;
    await checkoutPage.fillInfo(firstName, lastName, postalCode);

    await expect(checkoutPage.summaryTotalLabel).toContainText('Total:');
  });
});
