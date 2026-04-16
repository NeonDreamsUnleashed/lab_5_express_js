import { Product } from './products.model.js';

let products: Product[] = [];

export const getAll = (): Product[] => products;

export const getById = (id: string): Product | undefined =>
  products.find(p => p.id === id);

export const create = (product: Product): Product => {
  products.push(product);
  return product;
};

export const update = (id: string, product: Product): Product | null => {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;

  products[index] = product;
  return product;
};

export const remove = (id: string): void => {
  products = products.filter(p => p.id !== id);
};