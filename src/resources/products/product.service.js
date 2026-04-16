import * as repo from './product.memory.repository.js';
import * as orderRepo from '../orders/order.memory.repository.js';

export const getAll = () => repo.getAll();

export const getById = (id) => repo.getById(id);

export const create = (data) => {
  const order = orderRepo.getById(data.orderId);
  if (!order) return null;

  return repo.create(data);
};

export const update = (id, data) => repo.update(id, data);

export const remove = (id) => repo.remove(id);