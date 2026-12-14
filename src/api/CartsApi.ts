import { BaseApi } from './BaseApi';
import type { Cart } from './types';

export class CartsApi extends BaseApi {
  async create(): Promise<string> {
    const { id } = await this.json<{ id: string }>(await this.request.post('carts'));
    return id;
  }

  async addItem(cartId: string, productId: string, quantity = 1): Promise<void> {
    await this.json(await this.request.post(`carts/${cartId}`, { data: { product_id: productId, quantity } }));
  }

  async get(cartId: string): Promise<Cart> {
    return this.json<Cart>(await this.request.get(`carts/${cartId}`));
  }
}
