import {test, expect} from '../../src/fixtures/api.fixtures';
import {Product} from "../../src/api/types";
import {APIResponse} from "@playwright/test";

test.describe('Products API', () => {
    test('first page has pagination metadata', async ({productsApi}) => {
        const page = await productsApi.list({page: 1});

        expect(page.current_page).toBe(1);
        expect(page.data).toHaveLength(page.per_page);
        expect(page.total).toBeGreaterThan(page.per_page);
        expect(page.last_page).toBe(Math.ceil(page.total / page.per_page));
    });

    test('second page has different products than the first', async ({productsApi}) => {
        const [page1, page2] = await Promise.all([
            productsApi.list({page: 1}),
            productsApi.list({page: 2}),
        ]);

        const ids1: string[] = page1.data.map((p) => p.id);
        for (const product of page2.data) expect(ids1).not.toContain(product.id);
    });

    test('sorts by price ascending', async ({productsApi}) => {
        const {data} = await productsApi.list({sort: 'price,asc'});
        const prices = data.map((p) => p.price);

        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    test('filters by brand', async ({productsApi, brandsApi}) => {
        const [brand] = await brandsApi.getAll();

        const {data} = await productsApi.list({by_brand: brand.id});

        expect(data.length).toBeGreaterThan(0);
        for (const product of data) expect(product.brand.id).toBe(brand.id);
    });

    for (const term of ['hammer', 'pliers', 'saw']) {
        test(`search "${term}" returns only matching products`, async ({productsApi}) => {
            const {data} = await productsApi.search(term);

            expect(data.length).toBeGreaterThan(0);
            for (const product of data) {
                expect(`${product.name} ${product.description}`.toLowerCase()).toContain(term);
            }
        });
    }

    test('product details match the list entry', async ({productsApi}) => {
        const listed: Product = await productsApi.findFirst();

        const details: Product = await productsApi.getById(listed.id);

        expect(details).toMatchObject({
            id: listed.id,
            name: listed.name,
            price: listed.price,
            brand: {id: listed.brand.id},
            category: {id: listed.category.id},
        });
    });

    test('returns 404 for an unknown product', async ({productsApi}) => {
        const response: APIResponse = await productsApi.getByIdRaw('does-not-exist');

        expect(response.status()).toBe(404);
        expect(await response.json()).toEqual({message: expect.any(String)});
    });
});
