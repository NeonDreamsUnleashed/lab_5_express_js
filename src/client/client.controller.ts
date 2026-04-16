import { Request, Response } from 'express';
import { Client } from './client.model.js';
import * as service from './client.service.js';

export const getAll = (_req: Request, res: Response): void => {
  res.json(service.getAll());
};

export const getById = (
  req: Request<{ id: string }>,
  res: Response
): void => {
  res.json(service.getById(req.params.id));
};

export const create = (
  req: Request<Record<string, never>, Record<string, never>, Client>,
  res: Response
): void => {
  const client: Client = req.body;
  res.status(201).json(service.create(client));
};

export const update = (
  req: Request<{ id: string }, Record<string, never>, Client>,
  res: Response
): void => {
  const client: Client = req.body;
  res.json(service.update(req.params.id, client));
};

export const remove = (
  req: Request<{ id: string }>,
  res: Response
): void => {
  service.remove(req.params.id);
  res.status(204).send();
};