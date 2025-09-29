export const ProductLocators = {
    // Primary locators for product links
    firstProductLink: '[data-component-type="s-search-result"] h2 a',
    firstProductTitle: '[data-component-type="s-search-result"] h2 a span',
    productLinks: '[data-component-type="s-search-result"] h2 a',
    
    // Alternative locators (try these if primary ones fail)
    productLinksAlt1: '.s-result-item h2 a',
    productLinksAlt2: '[data-asin] h2 a',
    productLinksAlt3: '.s-search-results h2 a',
    productLinksAlt4: '.s-result-item .a-link-normal',
    
    // Product detail page locators
    productTitle: '#productTitle',
    productPrice: '.a-price-whole',
    addToCartButton: '#add-to-cart-button',
    
    // Alternative selectors for better reliability
    productTitleAlt: '[data-automation-id="product-title"]',
    productPriceAlt: '.a-price .a-offscreen',
    addToCartButtonAlt: '[data-automation-id="add-to-cart-button"]'
};
