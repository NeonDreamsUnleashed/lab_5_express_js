import { Request, Response } from 'express';
import { Order } from './order.model.js';
import * as service from './order.service.js';

export const getAll = (_req: Request, res: Response): void => {
  res.json(service.getAll());
};

export const getById = (
  req: Request<{ orderId: string }>,
  res: Response
): void => {
  res.json(service.getById(req.params.orderId));
};

export const getProducts = (
  req: Request<{ orderId: string }>,
  res: Response
): void => {
  res.json(service.getProducts(req.params.orderId));
};

export const create = (
  req: Request<Record<string, never>, Record<string, never>, Order>,
  res: Response
): void => {
  const order: Order = req.body;
  res.status(201).json(service.create(order));
};

export const update = (
  req: Request<{ orderId: string }, Record<string, never>, Order>,
  res: Response
): void => {
  const order: Order = req.body;
  res.json(service.update(req.params.orderId, order));
};

export const remove = (
  req: Request<{ orderId: string }>,
  res: Response
): void => {
  service.remove(req.params.orderId);
  res.status(204).send();
};