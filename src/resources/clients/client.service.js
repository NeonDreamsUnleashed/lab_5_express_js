const repo = require('./client.memory.repository');
const orderRepo = require('../orders/order.memory.repository');
const productRepo = require('../products/product.memory.repository');

const getAll = () => repo.getAll();

const getById = (id) => repo.getById(id);

const create = (data) => repo.create(data);

const update = (id, data) => repo.update(id, data);

const remove = (id) => {
  const client = repo.remove(id);
  if (!client) return null;

  // удалить заказы
  const orders = orderRepo.getAll().filter(o => o.clientId === id);

  orders.forEach(o => {
    // удалить продукты заказа
    const products = productRepo.getAll().filter(p => p.orderId === o.id);
    products.forEach(p => productRepo.remove(p.id));

    orderRepo.remove(o.id);
  });

  return client;
};

module.exports = { getAll, getById, create, update, remove };