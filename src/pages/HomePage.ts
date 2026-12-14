import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SearchForm } from '../components/SearchForm';
import { ProductGrid } from '../components/ProductGrid';

export class HomePage extends BasePage {
  protected readonly path = '/';

  readonly search: SearchForm;
  readonly products: ProductGrid;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.search = new SearchForm(page);
    this.products = new ProductGrid(page);
    this.heading = page.getByRole('heading', { name: 'Practice Software Testing - Toolshop' });
  }
}
