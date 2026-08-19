import { test, expect } from '../fixtures/base';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { users } from '../fixtures/test-data';

/**
 * visual_user is Saucedemo's built-in "broken UI" persona — product images
 * render mismatched/scrambled. This spec demonstrates catching that kind of
 * regression with Playwright's screenshot comparison.
 *
 * First run generates baseline snapshots:
 *   npx playwright test visual.spec.ts --update-snapshots
 */
test.describe('Visual regression', () => {
  test('standard user inventory page matches baseline', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);

    const inventory = new InventoryPage(page);
    await expect(inventory.inventoryList.first()).toBeVisible();

    await expect(page).toHaveScreenshot('inventory-standard.png', {
      maxDiffPixelRatio: 0.02,
    });
  });

  test(
    'visual_user inventory page diverges from baseline',
    async ({ page }) => {
      // Expected to fail on purpose: visual_user renders scrambled product
      // images by design, so comparing against the standard-user baseline
      // should surface a diff. This demonstrates the check actually catches
      // regressions rather than passing silently.
      test.fail();

      const login = new LoginPage(page);
      await login.goto();
      await login.login(users.visual.username, users.visual.password);

      const inventory = new InventoryPage(page);
      await expect(inventory.inventoryList.first()).toBeVisible();

      await expect(page).toHaveScreenshot('inventory-standard.png', {
        maxDiffPixelRatio: 0.02,
      });
    }
  );
});
