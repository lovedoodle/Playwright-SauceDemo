import { test, expect } from '../fixtures/base';
import { products } from '../fixtures/test-data';

test.describe('Inventory', () => {
  test('adding an item updates the cart badge', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await expect(loggedInPage.cartBadge).toHaveText('1');
  });

  test('adding multiple items accumulates the badge count', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.addToCart(products.bikeLight);
    await loggedInPage.addToCart(products.boltTshirt);

    await expect(loggedInPage.cartBadge).toHaveText('3');
  });

  test('removing an item clears the cart badge', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.removeFromCart(products.backpack);

    await expect(loggedInPage.cartBadge).toHaveCount(0);
  });

  test('sorting by price low to high orders products correctly', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('lohi');
    const prices = await loggedInPage.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sorted);
  });

  test('sorting by name Z to A orders products correctly', async ({ loggedInPage, page }) => {
    await loggedInPage.sortBy('za');
    const names = await page.locator('.inventory_item_name').allTextContents();
    const sorted = [...names].sort().reverse();

    expect(names).toEqual(sorted);
  });
});
