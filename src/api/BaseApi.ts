import { APIRequestContext, APIResponse, expect } from '@playwright/test';

export abstract class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  protected async json<T>(response: APIResponse): Promise<T> {
    await expect(response, `${response.url()} -> ${response.status()}: ${await response.text()}`).toBeOK();
    return (await response.json()) as T;
  }

  protected bearer(token: string) {
    return { Authorization: `Bearer ${token}` };
  }
}
