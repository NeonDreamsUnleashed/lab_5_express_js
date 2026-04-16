import * as repo from './client.memory.repository.js';
import * as orderRepo from '../orders/order.memory.repository.js';
import * as productRepo from '../products/product.memory.repository.js';

export const getAll = () => repo.getAll();

export const getById = (id) => repo.getById(id);

export const create = (data) => repo.create(data);

export const update = (id, data) => repo.update(id, data);

export const remove = (id) => {
  const client = repo.remove(id);
  if (!client) return null;

  const orders = orderRepo.getAll().filter(o => o.clientId === id);

  orders.forEach(o => {
    const products = productRepo.getAll().filter(p => p.orderId === o.id);
    products.forEach(p => productRepo.remove(p.id));
    orderRepo.remove(o.id);
  });

  return client;
};