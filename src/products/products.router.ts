import { Router } from 'express';
import { productsController } from './products.controller.js';

export const productsRouter = Router();

productsRouter.get('/', productsController.getAll);
productsRouter.get('/:productsId', productsController.getById);
productsRouter.post('/', productsController.create);
productsRouter.put('/:productsId', productsController.update);
productsRouter.delete('/:productsId', productsController.delete);
