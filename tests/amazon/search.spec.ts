import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const SEARCH_QUERY = process.env.SEARCH_QUERY || 'iPhone 16 Pro';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.amazon.in');
});

test.describe('Amazon Search', () => {
  test('should allow me to search for iPhone 16 Pro', async ({ page }) => {
    // Fill in the search field
    await page.fill('input[name="field-keywords"]', 'iPhone 16 Pro');

    // Click on the search button
    await page.click('input[type="submit"]');

    // Check if search results contain 'iPhone 16 Pro'
    await expect(page.locator('body')).toContainText('iPhone 16 Pro');
  });
});
