"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productsRepository = void 0;
const products_model_js_1 = require("./products.model.js");
const products = [];
exports.productsRepository = {
    findAll() { return products; },
    findById(id) {
        return products.find((p) => p.id === id) ?? null;
    },
    findByOrderId(orderId) {
        return products.filter((p) => p.orderId === orderId);
    },
    create(data) {
        const product = new products_model_js_1.Product(data);
        products.push(product);
        return product;
    },
    update(id, data) {
        const index = products.findIndex((p) => p.id === id);
        if (index === -1)
            return null;
        products[index] = { ...products[index], ...data };
        return products[index];
    },
    delete(id) {
        const index = products.findIndex((p) => p.id === id);
        if (index === -1)
            return false;
        products.splice(index, 1);
        return true;
    },
};
