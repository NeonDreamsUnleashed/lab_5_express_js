import { Router } from 'express';
import {
  getAll,
  getById,
  getProducts,
  create,
  update,
  remove,
} from './order.controller.js';

const router = Router();

router.get('/', getAll);
router.get('/:orderId', getById);
router.get('/:orderId/products', getProducts);
router.post('/', create);
router.put('/:orderId', update);
router.delete('/:orderId', remove);

export default router;