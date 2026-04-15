const service = require('./product.service');

const getAll = (req, res) => res.json(service.getAll());

const getById = (req, res) => {
  const product = service.getById(req.params.id);
  if (!product) return res.status(404).send('Not found');
  res.json(product);
};

const create = (req, res) => {
  const product = service.create(req.body);
  if (!product) return res.status(400).send('Invalid orderId');

  res.status(201).json(product);
};

const update = (req, res) => {
  const product = service.update(req.params.id, req.body);
  if (!product) return res.status(404).send('Not found');
  res.json(product);
};

const remove = (req, res) => {
  const product = service.remove(req.params.id);
  if (!product) return res.status(404).send('Not found');
  res.json(product);
};

module.exports = { getAll, getById, create, update, remove };