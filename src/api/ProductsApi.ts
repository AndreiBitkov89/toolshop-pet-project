import {BaseApi} from './BaseApi';
import type {Paginated, Product} from './types';

export interface ProductQuery {
    page?: number;
    sort?: string;
    by_brand?: string;
    by_category?: string;
}

export class ProductsApi extends BaseApi {
    listRaw(query: ProductQuery = {}) {
        return this.request.get('products', {params: {...query}});
    }

    async list(query: ProductQuery = {}): Promise<Paginated<Product>> {
        return this.json<Paginated<Product>>(await this.listRaw(query));
    }

    getByIdRaw(id: string) {
        return this.request.get(`products/${id}`);
    }

    async getById(id: string): Promise<Product> {
        return this.json<Product>(await this.getByIdRaw(id));
    }

    async search(query: string, page = 1): Promise<Paginated<Product>> {
        return this.json<Paginated<Product>>(
            await this.request.get('products/search', {params: {q: query, page}}),
        );
    }

    async findFirst(predicate: (p: Product) => boolean = () => true): Promise<Product> {
        const {data} = await this.list();
        const product = data.find(predicate);
        if (!product) throw new Error('No product on page 1 matches the condition');
        return product;
    }
}
