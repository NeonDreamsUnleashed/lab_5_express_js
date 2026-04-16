"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productsController = void 0;
const products_service_js_1 = require("./products.service.js");
exports.productsController = {
    getAll(_req, res) {
        res.status(200).json(products_service_js_1.productsService.getAll());
    },
    getById(req, res) {
        const product = products_service_js_1.productsService.getById(req.params['productsId']);
        if (!product) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        res.status(200).json(product);
    },
    create(req, res) {
        const body = req.body;
        const orderId = (body.orderId ?? req.query['orderId'] ?? null);
        res.status(201).json(products_service_js_1.productsService.create({ ...body, orderId }));
    },
    update(req, res) {
        const product = products_service_js_1.productsService.update(req.params['productsId'], req.body);
        if (!product) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        res.status(200).json(product);
    },
    delete(req, res) {
        const deleted = products_service_js_1.productsService.delete(req.params['productsId']);
        if (!deleted) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        res.status(204).send();
    },
};
