import { Router } from 'express';
import { clientController } from './client.controller.js';

export const clientRouter = Router();

clientRouter.get('/', clientController.getAll);
clientRouter.get('/:clientId', clientController.getById);
clientRouter.get('/:clientId/order', clientController.getOrders);
clientRouter.post('/', clientController.create);
clientRouter.put('/:clientId', clientController.update);
clientRouter.delete('/:clientId', clientController.delete);
