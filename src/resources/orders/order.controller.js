const service = require('./order.service');
const productRepo = require('../products/product.memory.repository');

const getAll = (req, res) => res.json(service.getAll());

const getById = (req, res) => {
  const order = service.getById(req.params.id);
  if (!order) return res.status(404).send('Not found');
  res.json(order);
};

const getProducts = (req, res) => {
  const products = productRepo.getAll().filter(p => p.orderId === req.params.id);
  res.json(products);
};

const create = (req, res) => {
  const order = service.create(req.body);
  if (!order) return res.status(400).send('Invalid clientId');

  res.status(201).json(order);
};

const update = (req, res) => {
  const order = service.update(req.params.id, req.body);
  if (!order) return res.status(404).send('Not found');
  res.json(order);
};

const remove = (req, res) => {
  const order = service.remove(req.params.id);
  if (!order) return res.status(404).send('Not found');
  res.json(order);
};

module.exports = { getAll, getById, getProducts, create, update, remove };