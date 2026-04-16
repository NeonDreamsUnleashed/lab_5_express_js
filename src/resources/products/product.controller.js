import * as service from './product.service.js';

export const getAll = (req, res) => {
  res.json(service.getAll());
};

export const getById = (req, res) => {
  const product = service.getById(req.params.id);
  if (!product) return res.status(404).send('Not found');
  res.json(product);
};

export const create = (req, res) => {
  const product = service.create(req.body);
  if (!product) return res.status(400).send('Invalid orderId');
  res.status(201).json(product);
};

export const update = (req, res) => {
  const product = service.update(req.params.id, req.body);
  if (!product) return res.status(404).send('Not found');
  res.json(product);
};

export const remove = (req, res) => {
  const product = service.remove(req.params.id);
  if (!product) return res.status(404).send('Not found');
  res.json(product);
};