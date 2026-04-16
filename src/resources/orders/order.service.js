import * as repo from './order.memory.repository.js';
import * as clientRepo from '../clients/client.memory.repository.js';
import * as productRepo from '../products/product.memory.repository.js';

export const getAll = () => repo.getAll();

export const getById = (id) => repo.getById(id);

export const create = (data) => {
  const client = clientRepo.getById(data.clientId);
  if (!client) return null;

  return repo.create(data);
};

export const update = (id, data) => repo.update(id, data);

export const remove = (id) => {
  const order = repo.remove(id);
  if (!order) return null;

  const products = productRepo.getAll().filter(p => p.orderId === id);
  products.forEach(p => productRepo.remove(p.id));

  return order;
};