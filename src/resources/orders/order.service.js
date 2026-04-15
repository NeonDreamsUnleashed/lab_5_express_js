const repo = require('./order.memory.repository');
const clientRepo = require('../clients/client.memory.repository');
const productRepo = require('../products/product.memory.repository');

const getAll = () => repo.getAll();

const getById = (id) => repo.getById(id);

const create = (data) => {
  const client = clientRepo.getById(data.clientId);
  if (!client) return null;

  return repo.create(data);
};

const update = (id, data) => repo.update(id, data);

const remove = (id) => {
  const order = repo.remove(id);
  if (!order) return null;

  const products = productRepo.getAll().filter(p => p.orderId === id);
  products.forEach(p => productRepo.remove(p.id));

  return order;
};

module.exports = { getAll, getById, create, update, remove };