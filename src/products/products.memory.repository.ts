import { Product, ProductCreateDto, IProduct } from './products.model.js';

const products: IProduct[] = [];

export const productsRepository = {
  findAll(): IProduct[] { return products; },

  findById(id: string): IProduct | null {
    return products.find((p) => p.id === id) ?? null;
  },

  findByOrderId(orderId: string): IProduct[] {
    return products.filter((p) => p.orderId === orderId);
  },

  create(data: ProductCreateDto): IProduct {
    const product = new Product(data);
    products.push(product);
    return product;
  },

  update(id: string, data: Partial<ProductCreateDto>): IProduct | null {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index] as IProduct, ...data };
    return products[index] as IProduct;
  },

  delete(id: string): boolean {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },
};
