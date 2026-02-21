import { test, expect } from '@fixtures/saucedemo.fixture';
import { sauceItems } from '@test-data/sauce.items';
import { standardUser } from '@test-data/sauce.users';

test.describe('saucedemo', () => {
  test.use({ baseURL: 'https://www.saucedemo.com' });

  test('@smoke @regression standard_user can buy 1 item (POM + fixtures)', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const { username, password } = standardUser();

    // With globalSetup + storageState we should already be authenticated,
    // but this keeps the test resilient if storageState expires.
    await loginPage.goto();
    if (!page.url().includes('inventory.html')) {
      await loginPage.login(username, password);
    }

    await expect(page).toHaveURL(/.*\/inventory\.html/);
    await expect(inventoryPage.title).toHaveText(/products/i);

    await inventoryPage.addItemToCart(sauceItems.backpack);
    await inventoryPage.goToCart();

    await expect(page).toHaveURL(/.*\/cart\.html/);
    await expect(cartPage.cartItem(sauceItems.backpack)).toBeVisible();

    await cartPage.checkout();
    await expect(page).toHaveURL(/.*\/checkout-step-one\.html/);

    await checkoutPage.fillInformation('Test', 'User', '12345');
    await expect(page).toHaveURL(/.*\/checkout-step-two\.html/);

    await checkoutPage.finish();
    await expect(page).toHaveURL(/.*\/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toContainText(/thank you/i);
  });
});
