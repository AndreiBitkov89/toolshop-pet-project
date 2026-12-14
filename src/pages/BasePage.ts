import { type Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;

  protected constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }
}
