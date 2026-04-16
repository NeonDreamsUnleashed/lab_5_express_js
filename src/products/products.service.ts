import { productsRepository } from './products.memory.repository.js';
import { ProductCreateDto, IProduct } from './products.model.js';

export const productsService = {
  getAll(): IProduct[] { return productsRepository.findAll(); },
  getById(id: string): IProduct | null { return productsRepository.findById(id); },

  create(data: ProductCreateDto): IProduct {
    return productsRepository.create({ ...data, orderId: data.orderId ?? null });
  },

  update(id: string, data: Partial<ProductCreateDto>): IProduct | null {
    return productsRepository.update(id, data);
  },

  delete(id: string): boolean { return productsRepository.delete(id); },
};
