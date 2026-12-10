import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('should browse, sort, and inspect a product', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const productDetailsPage = new ProductDetailsPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(inventoryPage.productsHeading).toBeVisible();
  await expect(inventoryPage.productCards).toHaveCount(6);

  await inventoryPage.sortByPriceLowToHigh();
  const prices = (await inventoryPage.productPrices.allTextContents())
    .map((price) => Number(price.replace('$', '')));
  expect(prices).toEqual([...prices].sort((a, b) => a - b));

  await inventoryPage.openBackpackDetails();
  await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
  await expect(productDetailsPage.productName).toBeVisible();
  await expect(productDetailsPage.productDescription).toBeVisible();
  await expect(productDetailsPage.productPrice).toBeVisible();
  await expect(productDetailsPage.addToCartButton).toBeVisible();

  await productDetailsPage.backToProducts();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.productsHeading).toBeVisible();
});
