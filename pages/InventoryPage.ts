import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly productsHeading: Locator;
  readonly productCards: Locator;
  readonly productPrices: Locator;
  readonly sortProducts: Locator;
  readonly backpackDetailsButton: Locator;
  readonly backpackAddButton: Locator;
  readonly cartButton: Locator;

  constructor(private readonly page: Page) {
    this.productsHeading = page.getByText('Products', { exact: true });
    this.productCards = page.locator('.inventory_item');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortProducts = page.getByRole('combobox', { name: 'Sort products' });
    this.backpackDetailsButton = page
      .getByRole('button', { name: 'View details for Sauce Labs Backpack' })
      .first();
    this.backpackAddButton = this.productCards
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  async sortByPriceLowToHigh() {
    await this.sortProducts.selectOption('lohi');
  }

  async openBackpackDetails() {
    await this.backpackDetailsButton.click();
  }

  async addBackpackToCart() {
    await this.backpackAddButton.click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}
