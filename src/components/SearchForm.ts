import {type Locator, type Page} from '@playwright/test';

export class SearchForm {
    readonly input: Locator;
    readonly submitButton: Locator;
    readonly resetButton: Locator;

    constructor(page: Page) {
        this.input = page.getByRole('textbox', {name: 'Search'});
        this.submitButton = page.getByRole('button', {name: 'Search', exact: true});
        this.resetButton = page.getByRole('button', {name: 'X', exact: true});
    }

    async searchFor(query: string): Promise<void> {
        await this.input.fill(query);
        await this.submitButton.click();
    }
}
