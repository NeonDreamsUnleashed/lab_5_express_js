import { Router } from 'express';
import { orderController } from './order.controller.js';

export const orderRouter = Router();

orderRouter.get('/', orderController.getAll);
orderRouter.get('/:orderId', orderController.getById);
orderRouter.get('/:orderId/products', orderController.getProducts);
orderRouter.post('/', orderController.create);
orderRouter.put('/:orderId', orderController.update);
orderRouter.delete('/:orderId', orderController.delete);
