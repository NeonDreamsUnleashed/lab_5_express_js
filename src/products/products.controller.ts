import { Request, Response } from 'express';
import { Product } from './products.model.js';
import * as service from './products.service.js';

export const getAll = (_req: Request, res: Response): void => {
  res.json(service.getAll());
};

export const getById = (
  req: Request<{ productsId: string }>,
  res: Response
): void => {
  res.json(service.getById(req.params.productsId));
};

export const create = (
  req: Request<Record<string, never>, Record<string, never>, Product>,
  res: Response
): void => {
  const product: Product = req.body;
  res.status(201).json(service.create(product));
};

export const update = (
  req: Request<{ productsId: string }, Record<string, never>, Product>,
  res: Response
): void => {
  const product: Product = req.body;
  res.json(service.update(req.params.productsId, product));
};

export const remove = (
  req: Request<{ productsId: string }>,
  res: Response
): void => {
  service.remove(req.params.productsId);
  res.status(204).send();
};