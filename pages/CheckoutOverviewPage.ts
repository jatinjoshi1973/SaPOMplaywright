import type { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly backpackName: Locator;
  readonly paymentInformation: Locator;
  readonly paymentMethod: Locator;
  readonly shippingInformation: Locator;
  readonly shippingMethod: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.backpackName = page.getByText('Sauce Labs Backpack', { exact: true });
    this.paymentInformation = page.getByText('Payment Information:');
    this.paymentMethod = page.getByText('SauceCard #31337');
    this.shippingInformation = page.getByText('Shipping Information:');
    this.shippingMethod = page.getByText('Free Pony Express Delivery!');
    this.itemTotal = page.getByText('Item total: $29.99');
    this.tax = page.getByText('Tax: $2.40');
    this.total = page.getByText('Total: $32.39');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async finish() {
    await this.finishButton.click();
  }
}
