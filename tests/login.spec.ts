import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test('should sign in with an accepted standard account', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.open();
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();

  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.productsHeading).toBeVisible();
  await expect(inventoryPage.cartButton).toBeVisible();
});

test('should show validation feedback for invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.open();
  await loginPage.login('invalid_user', 'wrong_password');

  await expect(page).toHaveURL(/\/$/);
  await expect(loginPage.errorMessage).toContainText(/Username and password do not match/);
  await expect(inventoryPage.productsHeading).toHaveCount(0);
});