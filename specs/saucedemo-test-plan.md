# SauceDemo Core E-commerce Operations Test Plan

## Application Overview

A browser-based functional test plan for the five core end-user operations observed on https://www.saucedemo.com: sign in, discover/select products, manage the shopping cart, provide checkout information, and complete an order. All scenarios assume a fresh browser context with no prior authenticated session or cart. Use the visible accepted account standard_user / secret_sauce; sign in as part of each scenario that requires authentication. The storefront shows six products, supports name and price sorting, product detail pages, cart add/remove, checkout field validation, order overview totals, and an order confirmation page.

## Test Scenarios

### 1. Signing in

**Seed:** `tests/seed.spec.ts`

#### 1.1. should sign in with an accepted standard account

**File:** `tests/sign-in/accepted-account.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com.
    - expect: The Swag Labs login form is visible with Username and Password fields and a Login button.
  2. Enter standard_user as the username and secret_sauce as the password, then select Login.
    - expect: The browser navigates to /inventory.html.
    - expect: The Products catalog is displayed with a Cart control.

#### 1.2. should show validation feedback for invalid credentials

**File:** `tests/sign-in/invalid-credentials.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com.
    - expect: The login form is displayed.
  2. Enter an invalid username and password, then select Login.
    - expect: The user remains on the login page.
    - expect: An authentication error is displayed and no catalog is shown.

### 2. Discovering and selecting products

**Seed:** `tests/seed.spec.ts`

#### 2.1. should browse, sort, and inspect a product

**File:** `tests/product-discovery/browse-and-sort.spec.ts`

**Steps:**
  1. Open the site and sign in with standard_user / secret_sauce.
    - expect: The Products catalog displays six products.
  2. Change the Sort products control to Price (low to high).
    - expect: Products are reordered from lowest to highest price.
  3. Open Sauce Labs Backpack from the catalog.
    - expect: The product detail page shows the backpack name, description, $29.99 price, and Add to cart control.
  4. Select Back to products.
    - expect: The Products catalog is displayed again.

### 3. Managing the shopping cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. should add and remove a product from the cart

**File:** `tests/cart-management/add-and-remove-product.spec.ts`

**Steps:**
  1. Open the site and sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed and the cart is empty.
  2. Add Sauce Labs Backpack to the cart.
    - expect: The cart badge shows one item.
  3. Open the cart.
    - expect: Your Cart lists Sauce Labs Backpack with quantity 1 and its $29.99 price.
  4. Remove the backpack.
    - expect: The cart no longer lists the backpack and the cart badge is empty.
  5. Select Continue Shopping.
    - expect: The Products catalog is displayed.

### 4. Providing checkout information

**Seed:** `tests/seed.spec.ts`

#### 4.1. should validate required checkout information

**File:** `tests/checkout-information/required-fields.spec.ts`

**Steps:**
  1. Open the site, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form shows First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: The user remains on the information step and sees the error First Name is required.
  3. Enter a first name but leave last name and postal code blank, then select Continue.
    - expect: The user remains on the information step and sees the error Last Name is required.
  4. Enter a first and last name but leave postal code blank, then select Continue.
    - expect: The user remains on the information step and sees the error Postal Code is required.

#### 4.2. should accept valid checkout information

**File:** `tests/checkout-information/valid-details.spec.ts`

**Steps:**
  1. Open the site, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The checkout information form is displayed.
  2. Enter Test as First Name, Customer as Last Name, and 10001 as Zip/Postal Code, then select Continue.
    - expect: The browser navigates to /checkout-step-two.html.
    - expect: The overview displays the backpack, payment information, and free shipping.
    - expect: The order summary shows item total $29.99, tax $2.40, and total $32.39.

### 5. Completing an order

**Seed:** `tests/seed.spec.ts`

#### 5.1. should finish checkout and display order confirmation

**File:** `tests/order-completion/complete-order.spec.ts`

**Steps:**
  1. Open the site and sign in with standard_user / secret_sauce.
    - expect: The Products catalog is displayed.
  2. Add Sauce Labs Backpack to the cart, open the cart, and select Checkout.
    - expect: The Checkout: Your Information step is displayed.
  3. Enter Test, Customer, and 10001 in the first name, last name, and postal code fields, then select Continue.
    - expect: The Checkout: Overview step displays the backpack and total $32.39.
  4. Select Finish.
    - expect: The browser navigates to /checkout-complete.html.
    - expect: The page displays Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty.
  5. Select Back Home.
    - expect: The Products catalog is displayed.
