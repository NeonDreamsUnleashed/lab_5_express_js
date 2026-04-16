import { Router } from 'express';
import {
  getAll,
  getById,
  create,
  update,
  remove,
} from './products.controller.js';

const router = Router();

router.get('/', getAll);
router.get('/:productsId', getById);
router.post('/', create);
router.put('/:productsId', update);
router.delete('/:productsId', remove);

export default router;