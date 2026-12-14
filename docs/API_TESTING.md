# API tests and API-prepared UI tests

Target: the public Toolshop API at `https://api.practicesoftwaretesting.com`
(override with `API_URL`, and `WEB_URL` for the site).

```bash
npm run test:api                                        # API only, no browser, a few seconds
npx playwright test tests/ui/api-prepared-data.spec.ts --project=chromium
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/config/env.ts` | URLs and the demo customer, overridable by env vars |
| `src/api/BaseApi.ts` | Base class for API clients: status check + typed JSON |
| `src/api/*Api.ts` | One client per resource: `ProductsApi`, `BrandsApi`, `AuthApi`, `CartsApi` |
| `src/api/types.ts` | TypeScript shapes of the responses |
| `src/data/userFactory.ts` | Builds a unique user for registration tests |
| `src/fixtures/api.fixtures.ts` | Fixtures: `api`, `*Api` clients, `customerToken`, `customerPage` |
| `tests/api/*.spec.ts` | Pure API tests (`api` project in `playwright.config.ts`) |
| `tests/ui/api-prepared-data.spec.ts` | UI tests whose data is created through the API |

## The patterns, and why

**1. API client (service object).** Tests call `productsApi.search('hammer')`, not
`request.get('https://.../products/search?q=hammer')`. URLs, headers and parsing live
in one class, so an endpoint change is a one-line fix. It is the API twin of the
Page Object.

**2. Raw vs. happy-path methods.** `loginRaw()` returns the `APIResponse` so negative
tests can check `401`/`404`/`422`. `login()` asserts success and returns typed data,
which is what setup code wants. If setup fails, the error message includes the URL,
status and body (see `BaseApi.json`).

**3. Fixtures instead of `beforeEach`.** A test names what it needs
(`async ({ productsApi, customerToken }) => ...`) and Playwright builds only that,
then tears it down even on failure (`context.dispose()` after `use`). Fixtures can
depend on each other: `customerPage` → `customerToken` → `authApi` → `api`.

**4. Own API context.** The `api` fixture creates its own `APIRequestContext` with the
API `baseURL`, so the same API helpers work inside UI tests, where the project
`baseURL` is the website.

**5. Don't hard-code test data.** Tests read an id from the API first, then use it
(`brands.spec.ts` "returns one brand by id"). The public site is shared and its data
can change; ids from a list are always valid.

**6. Unique data per test.** `buildUser()` makes a new email every call, so parallel
runs and re-runs never fail with "email already taken". Override only what the test
is about: `buildUser({ first_name: '' })`.

**7. Contract checks without a library.** `expect.objectContaining({ id: expect.any(String) })`
checks the shape of every item. For bigger APIs you'd add a JSON-schema validator
(e.g. `ajv` or `zod`), but start with this.

**8. Data-driven tests.** A `for` loop around `test()` in `products.spec.ts` produces
one named test per search term, each reported separately.

**9. `test.step`.** Groups actions into readable chapters in the HTML report and trace
(`auth.spec.ts` "a newly registered user can log in").
