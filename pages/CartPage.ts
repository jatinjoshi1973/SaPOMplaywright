import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly cartHeading: Locator;
  readonly cartItems: Locator;
  readonly backpackName: Locator;
  readonly backpackQuantity: Locator;
  readonly backpackPrice: Locator;
  readonly removeBackpackButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly cartButton: Locator;

  constructor(private readonly page: Page) {
    this.cartHeading = page.getByText('Your Cart', { exact: true });
    this.cartItems = page.locator('.cart_item');
    this.backpackName = this.cartItems.getByText('Sauce Labs Backpack', { exact: true });
    this.backpackQuantity = this.cartItems.locator('.cart_quantity');
    this.backpackPrice = this.cartItems.getByText('$29.99', { exact: true });
    this.removeBackpackButton = this.cartItems.getByRole('button', { name: 'Remove' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  async removeBackpack() {
    await this.removeBackpackButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
