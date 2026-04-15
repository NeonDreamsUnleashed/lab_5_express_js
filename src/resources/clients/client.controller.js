const service = require('./client.service');
const orderRepo = require('../orders/order.memory.repository');

const getAll = (req, res) => res.json(service.getAll());

const getById = (req, res) => {
  const client = service.getById(req.params.id);
  if (!client) return res.status(404).send('Not found');
  res.json(client);
};

const getOrders = (req, res) => {
  const orders = orderRepo.getAll().filter(o => o.clientId === req.params.id);
  res.json(orders);
};

const create = (req, res) => {
  const client = service.create(req.body);
  res.status(201).json(client);
};

const update = (req, res) => {
  const client = service.update(req.params.id, req.body);
  if (!client) return res.status(404).send('Not found');
  res.json(client);
};

const remove = (req, res) => {
  const client = service.remove(req.params.id);
  if (!client) return res.status(404).send('Not found');
  res.json(client);
};

module.exports = { getAll, getById, getOrders, create, update, remove };