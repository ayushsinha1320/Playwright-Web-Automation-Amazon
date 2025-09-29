import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const EMAIL = process.env.EMAIL || 'default@example.com';
const PASSWORD = process.env.PASSWORD || 'default-password';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.amazon.in');
});

test.describe('Amazon Login', () => {
  test('should allow me to login', async ({ page }) => {
    // Click on the sign in button
    await page.click('a[data-nav-role="signin"]');

    // Fill in the email field
    await page.fill('input[type="email"]', EMAIL);

    // Pause for a moment before proceeding
    await page.pause();

    // Click on continue button
    await page.click('//*[@class="a-button-input"]');

    // Fill in the password field
    await page.fill('input[type="password"]', 'your-password');

    // Click on sign in button
    await page.click('input[id="signInSubmit"]');

    // Check if user is logged in by verifying the presence of user's name in the page
    await expect(page.locator('body')).toContainText('Hello, Your Name');
  });
});
