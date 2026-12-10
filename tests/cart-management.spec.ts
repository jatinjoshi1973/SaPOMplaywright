import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test('should add and remove a product from the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');

  await inventoryPage.openCart();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(cartPage.cartHeading).toBeVisible();
  await expect(cartPage.cartItems).toHaveCount(1);
  await expect(cartPage.backpackName).toBeVisible();
  await expect(cartPage.backpackQuantity).toHaveText('1');
  await expect(cartPage.backpackPrice).toBeVisible();

  await cartPage.removeBackpack();
  await expect(cartPage.cartItems).toHaveCount(0);
  await expect(cartPage.cartButton).toHaveAccessibleName('Cart, empty');

  await cartPage.continueShopping();
  await expect(page).toHaveURL(/\/inventory\.html$/);
});
