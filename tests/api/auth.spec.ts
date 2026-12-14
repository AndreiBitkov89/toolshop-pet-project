import { test, expect } from '../../src/fixtures/api.fixtures';
import { env } from '../../src/config/env';
import { buildUser } from '../../src/data/userFactory';
import {User} from "../../src/api/types";
import {APIResponse} from "@playwright/test";

test.describe('Auth API', () => {
  test('login returns a bearer token', async ({ authApi }) => {
    const response = await authApi.loginRaw(env.customer.email, env.customer.password);

    await expect(response).toBeOK();
    const body = await response.json();
    expect(body).toEqual({
      access_token: expect.stringMatching(/^[\w-]+\.[\w-]+\.[\w-]+$/),
      token_type: 'bearer',
      expires_in: expect.any(Number),
    });
  });

  test('login with a wrong password is rejected', async ({ authApi }) => {
    const response = await authApi.loginRaw(env.customer.email, 'wrong-password');

    expect(response.status()).toBe(401);
    expect(await response.json()).toEqual({ error: 'Unauthorized' });
  });

  test('/users/me returns the logged-in customer', async ({ authApi, customerToken }) => {
    const me = await authApi.me(customerToken);

    expect(me.email).toBe(env.customer.email);
  });

  test('/users/me without a token is unauthorized', async ({ authApi }) => {
    const response: APIResponse = await authApi.meRaw();

    expect(response.status()).toBe(401);
  });

  test('a newly registered user can log in', async ({ authApi }) => {
    const user = buildUser();

    // test.step groups actions in the report and trace, like chapters.
    const created: User = await test.step('register through the API', () => authApi.register(user));
    expect(created).toMatchObject({ email: user.email, first_name: user.first_name });

    const token: string = await test.step('log in with the new credentials', () =>
      authApi.login(user.email, user.password),
    );
    const me: User = await authApi.me(token);
    expect(me.id).toBe(created.id);
  });

  test('registration validates required fields', async ({ authApi }) => {
    const response = await authApi.registerRaw({ email: buildUser().email });

    expect(response.status()).toBe(422);
    const errors = await response.json();
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(['first_name', 'last_name', 'password']));
  });
});
