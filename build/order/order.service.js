"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderService = void 0;
const order_memory_repository_js_1 = require("./order.memory.repository.js");
const products_memory_repository_js_1 = require("../products/products.memory.repository.js");
exports.orderService = {
    getAll() { return order_memory_repository_js_1.orderRepository.findAll(); },
    getById(id) { return order_memory_repository_js_1.orderRepository.findById(id); },
    getProducts(orderId) {
        const order = order_memory_repository_js_1.orderRepository.findById(orderId);
        if (!order)
            return null;
        return products_memory_repository_js_1.productsRepository.findByOrderId(orderId);
    },
    create(data) { return order_memory_repository_js_1.orderRepository.create(data); },
    update(id, data) {
        return order_memory_repository_js_1.orderRepository.update(id, data);
    },
    delete(id) {
        const products = products_memory_repository_js_1.productsRepository.findByOrderId(id);
        products.forEach((p) => products_memory_repository_js_1.productsRepository.delete(p.id));
        return order_memory_repository_js_1.orderRepository.delete(id);
    },
};
