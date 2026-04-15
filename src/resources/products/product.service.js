const repo = require('./product.memory.repository');
const orderRepo = require('../orders/order.memory.repository');

const getAll = () => repo.getAll();

const getById = (id) => repo.getById(id);

const create = (data) => {
  const order = orderRepo.getById(data.orderId);
  if (!order) return null;

  return repo.create(data);
};

const update = (id, data) => repo.update(id, data);

const remove = (id) => repo.remove(id);

module.exports = { getAll, getById, create, update, remove };