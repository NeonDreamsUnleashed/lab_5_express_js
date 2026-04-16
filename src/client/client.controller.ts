import { Request, Response } from 'express';
import { clientService } from './client.service.js';

export const clientController = {
  getAll(_req: Request, res: Response): void {
    res.status(200).json(clientService.getAll());
  },

  getById(req: Request, res: Response): void {
    const client = clientService.getById(req.params['clientId'] as string);
    if (!client) { res.status(404).json({ message: 'Client not found' }); return; }
    res.status(200).json(client);
  },

  getOrders(req: Request, res: Response): void {
    const client = clientService.getById(req.params['clientId'] as string);
    if (!client) { res.status(404).json({ message: 'Client not found' }); return; }
    res.status(200).json(clientService.getOrders(req.params['clientId'] as string));
  },

  create(req: Request, res: Response): void {
    res.status(201).json(clientService.create(req.body as never));
  },

  update(req: Request, res: Response): void {
    const client = clientService.update(req.params['clientId'] as string, req.body as never);
    if (!client) { res.status(404).json({ message: 'Client not found' }); return; }
    res.status(200).json(client);
  },

  delete(req: Request, res: Response): void {
    const deleted = clientService.delete(req.params['clientId'] as string);
    if (!deleted) { res.status(404).json({ message: 'Client not found' }); return; }
    res.status(204).send();
  },
};
