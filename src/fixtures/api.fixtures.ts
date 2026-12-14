import { test as base, expect, type APIRequestContext, type Page } from '@playwright/test';
import { env } from '../config/env';
import { AuthApi } from '../api/AuthApi';
import { BrandsApi } from '../api/BrandsApi';
import { CartsApi } from '../api/CartsApi';
import { ProductsApi } from '../api/ProductsApi';

type ApiFixtures = {
  api: APIRequestContext;
  authApi: AuthApi;
  brandsApi: BrandsApi;
  productsApi: ProductsApi;
  cartsApi: CartsApi;
  customerToken: string;
};

type UiFixtures = {
  customerPage: Page;
};

export const test = base.extend<ApiFixtures & UiFixtures>({
  api: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: `${env.apiUrl}/`,
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    await use(context);
    await context.dispose();
  },

  authApi: async ({ api }, use) => use(new AuthApi(api)),
  brandsApi: async ({ api }, use) => use(new BrandsApi(api)),
  productsApi: async ({ api }, use) => use(new ProductsApi(api)),
  cartsApi: async ({ api }, use) => use(new CartsApi(api)),

  customerToken: async ({ authApi }, use) => {
    await use(await authApi.login(env.customer.email, env.customer.password));
  },

  customerPage: async ({ page, customerToken }, use) => {
    await page.addInitScript((token) => {
      window.localStorage.setItem('auth-token', token);
    }, customerToken);
    await use(page);
  },
});

export { expect };
