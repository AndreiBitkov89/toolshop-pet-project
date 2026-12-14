import { BaseApi } from './BaseApi';
import type { Brand } from './types';

export class BrandsApi extends BaseApi {
  getAllRaw() {
    return this.request.get('brands');
  }

  async getAll(): Promise<Brand[]> {
    return this.json<Brand[]>(await this.getAllRaw());
  }

  getByIdRaw(id: string) {
    return this.request.get(`brands/${id}`);
  }

  async getById(id: string): Promise<Brand> {
    return this.json<Brand>(await this.getByIdRaw(id));
  }

  async search(query: string): Promise<Brand[]> {
    return this.json<Brand[]>(await this.request.get('brands/search', { params: { q: query } }));
  }
}
