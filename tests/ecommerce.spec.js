const { test, expect } = require('@playwright/test');

test('E-commerce flow - login and purchase', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Login
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('learning');
  await page.locator('#signInBtn').click();

  // Wait for navigation to shop page
  await page.waitForURL('**/angularpractice/shop');

  // Find and add iPhoneX to cart
  const products = await page.locator('.card-title');
  const addToCartButtons = await page.locator('.card-footer button');
  
  for (let i = 0; i < await products.count(); i++) {
    const productName = await products.nth(i).textContent();
    if (productName.includes('iphone X')) {
      await addToCartButtons.nth(i).click();
      break;
    }
  }

  // Scroll to the top of the page
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });

  // Wait for a moment to let the scroll complete
  await page.waitForTimeout(1000);

  // Click the cart link
  const cartLink = page.locator('.nav-link.btn.btn-primary');
  await cartLink.waitFor({ state: 'visible' });
  await cartLink.click();

  // Wait for checkout button to be visible after clicking cart
  await page.locator('.btn.btn-success').waitFor({ state: 'visible' });

  // Verify product in cart
  const cartProducts = await page.locator('h4.media-heading').allTextContents();
  expect(cartProducts.some(name => name.includes('iphone X'))).toBeTruthy();

  // Proceed to checkout
  await page.locator('button:has-text("Checkout")').click();

  // Verify successful checkout
  const successMessage = await page.locator('.alert-success').textContent();
  expect(successMessage).toContain('Success');
});
