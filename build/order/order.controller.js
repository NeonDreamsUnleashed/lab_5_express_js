"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderController = void 0;
const order_service_js_1 = require("./order.service.js");
exports.orderController = {
    getAll(_req, res) {
        res.status(200).json(order_service_js_1.orderService.getAll());
    },
    getById(req, res) {
        const order = order_service_js_1.orderService.getById(req.params['orderId']);
        if (!order) {
            res.status(404).json({ message: 'Order not found' });
            return;
        }
        res.status(200).json(order);
    },
    getProducts(req, res) {
        const products = order_service_js_1.orderService.getProducts(req.params['orderId']);
        if (!products) {
            res.status(404).json({ message: 'Order not found' });
            return;
        }
        res.status(200).json(products);
    },
    create(req, res) {
        const body = req.body;
        const clientId = (body.clientId ?? req.query['clientId']);
        res.status(201).json(order_service_js_1.orderService.create({ ...body, clientId }));
    },
    update(req, res) {
        const order = order_service_js_1.orderService.update(req.params['orderId'], req.body);
        if (!order) {
            res.status(404).json({ message: 'Order not found' });
            return;
        }
        res.status(200).json(order);
    },
    delete(req, res) {
        const deleted = order_service_js_1.orderService.delete(req.params['orderId']);
        if (!deleted) {
            res.status(404).json({ message: 'Order not found' });
            return;
        }
        res.status(204).send();
    },
};
