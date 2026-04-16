import * as service from './client.service.js';
import * as orderRepo from '../orders/order.memory.repository.js';

export const getAll = (req, res) => {
  res.json(service.getAll());
};

export const getById = (req, res) => {
  const client = service.getById(req.params.id);
  if (!client) return res.status(404).send('Not found');
  res.json(client);
};

export const getOrders = (req, res) => {
  const orders = orderRepo.getAll().filter(o => o.clientId === req.params.id);
  res.json(orders);
};

export const create = (req, res) => {
  const client = service.create(req.body);
  res.status(201).json(client);
};

export const update = (req, res) => {
  const client = service.update(req.params.id, req.body);
  if (!client) return res.status(404).send('Not found');
  res.json(client);
};

export const remove = (req, res) => {
  const client = service.remove(req.params.id);
  if (!client) return res.status(404).send('Not found');
  res.json(client);
};