import * as service from './order.service.js';
import * as productRepo from '../products/product.memory.repository.js';

export const getAll = (req, res) => {
  res.json(service.getAll());
};

export const getById = (req, res) => {
  const order = service.getById(req.params.id);
  if (!order) return res.status(404).send('Not found');
  res.json(order);
};

export const getProducts = (req, res) => {
  const products = productRepo.getAll().filter(p => p.orderId === req.params.id);
  res.json(products);
};

export const create = (req, res) => {
  const order = service.create(req.body);
  if (!order) return res.status(400).send('Invalid clientId');
  res.status(201).json(order);
};

export const update = (req, res) => {
  const order = service.update(req.params.id, req.body);
  if (!order) return res.status(404).send('Not found');
  res.json(order);
};

export const remove = (req, res) => {
  const order = service.remove(req.params.id);
  if (!order) return res.status(404).send('Not found');
  res.json(order);
};