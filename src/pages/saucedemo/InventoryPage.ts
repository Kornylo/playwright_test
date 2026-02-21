import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.shoppingCartLink = page.getByTestId('shopping-cart-link');
  }

  itemAddButton(itemName: string): Locator {
    // Inventory item names are stable; using "hasText" keeps it readable.
    return this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: itemName })
      .getByRole('button', { name: /add to cart/i });
  }

  async addItemToCart(itemName: string) {
    await this.itemAddButton(itemName).click();
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }
}
