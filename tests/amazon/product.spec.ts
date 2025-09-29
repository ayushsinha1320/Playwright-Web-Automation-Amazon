import dotenv from 'dotenv';
dotenv.config();
import { test, expect } from '@playwright/test';
import { SearchLocators } from './locators/search.locators';
import { ProductLocators } from './locators/product.locators';

const PRODUCT_NAME: string = 'iPhone';
const SEARCH_QUERY: string = process.env.SEARCH_QUERY || PRODUCT_NAME;

test.describe('Amazon Product Details Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.amazon.in');
  });

  test('should display product details correctly when clicking on a product', async ({ page }) => {
    // Search for product
    await page.fill(SearchLocators.searchBox, SEARCH_QUERY);
    await page.click(SearchLocators.searchButton);
    
    // Wait for search results to load
    await page.waitForSelector(SearchLocators.searchResults, { state: 'visible' });
    
    // Wait for at least one product link to be visible (try multiple selectors)
    let firstProductLink;
    const selectors = [
      ProductLocators.productLinks,
      ProductLocators.productLinksAlt1,
      ProductLocators.productLinksAlt2,
      ProductLocators.productLinksAlt3,
      ProductLocators.productLinksAlt4
    ];

    for (const selector of selectors) {
      try {
        await page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
        firstProductLink = page.locator(selector).first();
        if (await firstProductLink.count() > 0) {
          break;
        }
      } catch (error) {
        console.log(`Selector ${selector} not found, trying next...`);
      }
    }

    if (!firstProductLink || await firstProductLink.count() === 0) {
      throw new Error('No product links found with any selector');
    }

    // Get first product title for verification
    const firstProductTitle = await firstProductLink.textContent();
    
    // Click on first product
    await firstProductLink.click();
    
    // Wait for product page to load
    await page.waitForSelector(ProductLocators.productTitle, { state: 'visible' });
    
    // Verify essential elements are visible
    await expect(page.locator(ProductLocators.productTitle)).toBeVisible();
    await expect(page.locator(ProductLocators.productPrice)).toBeVisible();
    await expect(page.locator(ProductLocators.addToCartButton)).toBeVisible();
    
    // Verify correct product page opened
    const detailPageTitle = await page.locator(ProductLocators.productTitle).textContent();
    expect(detailPageTitle?.trim()).toBe(firstProductTitle?.trim());
  });
});
