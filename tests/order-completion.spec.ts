import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test('should finish checkout and display order confirmation', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutInformationPage = new CheckoutInformationPage(page);
  const checkoutOverviewPage = new CheckoutOverviewPage(page);
  const checkoutCompletePage = new CheckoutCompletePage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutInformationPage.fillInformation('Test', 'Customer', '10001');
  await checkoutInformationPage.continue();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(checkoutOverviewPage.backpackName).toBeVisible();
  await expect(checkoutOverviewPage.total).toBeVisible();

  await checkoutOverviewPage.finish();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(checkoutCompletePage.confirmationHeading).toBeVisible();
  await expect(checkoutCompletePage.dispatchMessage).toBeVisible();
  await expect(checkoutCompletePage.cartButton).toBeVisible();

  await checkoutCompletePage.backHome();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.productsHeading).toBeVisible();
});
