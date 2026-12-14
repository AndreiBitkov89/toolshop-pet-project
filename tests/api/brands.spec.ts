import { test, expect } from '../../src/fixtures/api.fixtures';

test.describe('Brands API', () => {
  test('lists brands with the expected shape', async ({ brandsApi }) => {
    const brands = await brandsApi.getAll();

    expect(brands.length).toBeGreaterThan(0);
    // "Contract" check without extra libraries: every item has these typed fields.
    for (const brand of brands) {
      expect(brand).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          slug: expect.any(String),
        }),
      );
    }
  });

  test('returns one brand by id', async ({ brandsApi }) => {
    // Don't hard-code ids: read one from the API, then use it. Seed data can change.
    const [first] = await brandsApi.getAll();

    const brand = await brandsApi.getById(first.id);

    expect(brand).toEqual(first);
  });

  test('search finds a brand by part of its name', async ({ brandsApi }) => {
    const [first] = await brandsApi.getAll();
    const part = first.name.slice(0, 4).toLowerCase();

    const found = await brandsApi.search(part);

    expect(found.map((b) => b.id)).toContain(first.id);
    for (const brand of found) expect(brand.name.toLowerCase()).toContain(part);
  });

  test('returns 404 for an unknown brand', async ({ brandsApi }) => {
    // Negative test: use the "raw" method to get the response, not the parsed body.
    const response = await brandsApi.getByIdRaw('does-not-exist');

    expect(response.status()).toBe(404);
  });
});
