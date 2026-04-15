const router = require('express').Router();
const controller = require('./order.controller');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.get('/:id/products', controller.getProducts);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;