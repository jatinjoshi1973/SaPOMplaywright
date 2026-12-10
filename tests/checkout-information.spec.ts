import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test('should validate required checkout information', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutInformationPage = new CheckoutInformationPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();
  await cartPage.checkout();

  await expect(checkoutInformationPage.firstNameInput).toBeVisible();
  await expect(checkoutInformationPage.lastNameInput).toBeVisible();
  await expect(checkoutInformationPage.postalCodeInput).toBeVisible();

  await checkoutInformationPage.continue();
  await expect(checkoutInformationPage.errorMessage).toHaveText('Error: First Name is required');
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

  await checkoutInformationPage.firstNameInput.fill('Test');
  await checkoutInformationPage.continue();
  await expect(checkoutInformationPage.errorMessage).toHaveText('Error: Last Name is required');

  await checkoutInformationPage.lastNameInput.fill('Customer');
  await checkoutInformationPage.continue();
  await expect(checkoutInformationPage.errorMessage).toHaveText('Error: Postal Code is required');
});

test('should accept valid checkout information', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutInformationPage = new CheckoutInformationPage(page);
  const checkoutOverviewPage = new CheckoutOverviewPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();
  await cartPage.checkout();

  await checkoutInformationPage.fillInformation('Test', 'Customer', '10001');
  await checkoutInformationPage.continue();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(checkoutOverviewPage.backpackName).toBeVisible();
  await expect(checkoutOverviewPage.paymentInformation).toBeVisible();
  await expect(checkoutOverviewPage.paymentMethod).toBeVisible();
  await expect(checkoutOverviewPage.shippingInformation).toBeVisible();
  await expect(checkoutOverviewPage.shippingMethod).toBeVisible();
  await expect(checkoutOverviewPage.itemTotal).toBeVisible();
  await expect(checkoutOverviewPage.tax).toBeVisible();
  await expect(checkoutOverviewPage.total).toBeVisible();
});
