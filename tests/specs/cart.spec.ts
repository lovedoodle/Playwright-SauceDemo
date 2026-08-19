import { test, expect } from '../fixtures/base';
import { products } from '../fixtures/test-data';

test.describe('Cart', () => {
  test('item added on inventory page appears in cart', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.cartLink.click();

    await expect(cartPage.itemRow(products.backpack)).toBeVisible();
  });

  test('cart persists item count across navigation', async ({ loggedInPage, page }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.addToCart(products.bikeLight);

    await loggedInPage.cartLink.click();
    await page.goBack();

    await expect(loggedInPage.cartBadge).toHaveText('2');
  });

  test('removing item from cart page updates it', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.cartLink.click();

    await cartPage.removeItem(products.backpack);

    await expect(cartPage.itemRow(products.backpack)).toHaveCount(0);
  });

  test('empty cart shows no checkout blockers and proceeds', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.cartLink.click();
    await cartPage.checkout();

    await expect(loggedInPage.page).toHaveURL(/checkout-step-one.html/);
  });
});
