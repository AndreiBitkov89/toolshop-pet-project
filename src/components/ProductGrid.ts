import { type Locator, type Page } from '@playwright/test';

export class ProductGrid {
  readonly productNames: Locator;
  readonly searchCaption: Locator;
  readonly searchTerm: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.productNames = page.getByTestId('product-name');
    this.searchCaption = page.getByTestId('search-caption');
    this.searchTerm = page.getByTestId('search-term');
    this.noResultsMessage = page.getByTestId('no-results');
  }

  async getProductNames(): Promise<string[]> {
    const names = await this.productNames.allInnerTexts();
    return names.map((name) => name.trim());
  }
}
