import {test, expect} from '../../src/fixtures/api.fixtures';

test.describe('UI with API-prepared data', () => {
    test('customer is signed in without using the login form', async ({customerPage: page}) => {
        await page.goto('/account');

        await expect(page.getByTestId('page-title')).toHaveText('My account');
        await expect(page.getByTestId('nav-menu')).toContainText('Jane Doe');
    });

    test('cart created through the API is shown at checkout', async ({page, productsApi, cartsApi}) => {
        const quantity = 3;

        const product = await productsApi.findFirst((p) => p.in_stock && !p.is_rental);
        const cartId = await cartsApi.create();
        await cartsApi.addItem(cartId, product.id, quantity);

        await page.addInitScript(
            ({id, qty}) => {
                window.sessionStorage.setItem('cart_id', id);
                window.sessionStorage.setItem('cart_quantity', String(qty));
            },
            {id: cartId, qty: quantity},
        );

        await page.goto('/checkout');

        await expect(page.getByTestId('product-title')).toHaveText(product.name);
        await expect(page.getByTestId('product-quantity')).toHaveValue(String(quantity));
        await expect(page.getByTestId('cart-total')).toHaveText(`$${(product.price * quantity).toFixed(2)}`);
    });

    test('product page shows the same data as the API', async ({page, productsApi}) => {
        const product = await productsApi.findFirst();

        await page.goto(`/product/${product.id}`);

        await expect(page.getByTestId('product-name')).toHaveText(product.name);
        await expect(page.getByTestId('unit-price')).toHaveText(product.price.toFixed(2));
    });
});
