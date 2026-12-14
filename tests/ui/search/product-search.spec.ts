import { test, expect } from '../../../src/fixtures';

test.describe('Home page product search', () => {
  for (const term of ['hammer', 'pliers']) {
    test(`shows only products matching "${term}"`, async ({ homePage }) => {
      await homePage.search.searchFor(term);

      await expect(homePage.products.searchCaption).toBeVisible();
      await expect(homePage.products.searchTerm).toHaveText(term);

      await expect
        .poll(async () => {
          const names = await homePage.products.getProductNames();
          return names.length > 0 && names.every((name) => name.toLowerCase().includes(term));
        }, { message: `every product name should contain "${term}"` })
        .toBe(true);
    });
  }

  test('shows a message when nothing matches', async ({ homePage }) => {
    await homePage.search.searchFor('zzz-no-such-tool');

    await expect(homePage.products.noResultsMessage).toHaveText('There are no products found.');
    await expect(homePage.products.productNames).toHaveCount(0);
  });

  test('reset button clears the search', async ({ homePage }) => {
    await homePage.search.searchFor('hammer');
    await expect(homePage.products.searchCaption).toBeVisible();

    await homePage.search.resetButton.click();

    await expect(homePage.search.input).toHaveValue('');
    await expect(homePage.products.searchCaption).toBeHidden();
    await expect(homePage.products.productNames).not.toHaveCount(0);
  });
});
