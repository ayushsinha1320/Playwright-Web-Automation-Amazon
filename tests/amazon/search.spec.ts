import dotenv from 'dotenv';
dotenv.config();
import { test, expect } from '@playwright/test';
import { SearchLocators } from './locators/search.locators';

const PRODUCT_NAME: string = 'iPhone';
const SEARCH_QUERY: string = process.env.SEARCH_QUERY || PRODUCT_NAME;

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.amazon.in');
});

test.describe('Amazon Product Search Functionality', () => {
  test('should search for a product and verify search results page', async ({ page }) => {
    await page.fill(SearchLocators.searchBox, SEARCH_QUERY);
    await page.click(SearchLocators.searchButton);
    await expect(page.locator(SearchLocators.searchResults)).toBeVisible();
    const searchResults = page.locator(SearchLocators.searchedProductText);
    await expect(searchResults).toContainText(PRODUCT_NAME, { ignoreCase: true });
  });

  test('Should sort products by price low to high', async ({ page }) => {
    await page.fill(SearchLocators.searchBox, SEARCH_QUERY);
    await page.click(SearchLocators.searchButton);
    await page.selectOption(SearchLocators.sortDropdown, 'price-asc-rank');
    await page.waitForSelector(SearchLocators.productPrices, { state: 'visible' });

    // Get first 5 product prices
    const prices = await page.locator(SearchLocators.productPrices).first().all();
    const firstFivePrices = await Promise.all(
      prices.slice(0, 5).map(async price => parseInt((await price.innerText()).replace(/,/g, '')))
    );
    
    // Verify first 5 prices are sorted
    const sortedPrices = [...firstFivePrices].sort((a, b) => a - b);
    expect(firstFivePrices).toEqual(sortedPrices);
  });
});