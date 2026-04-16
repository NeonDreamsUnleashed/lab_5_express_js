"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productsService = void 0;
const products_memory_repository_js_1 = require("./products.memory.repository.js");
exports.productsService = {
    getAll() { return products_memory_repository_js_1.productsRepository.findAll(); },
    getById(id) { return products_memory_repository_js_1.productsRepository.findById(id); },
    create(data) {
        return products_memory_repository_js_1.productsRepository.create({ ...data, orderId: data.orderId ?? null });
    },
    update(id, data) {
        return products_memory_repository_js_1.productsRepository.update(id, data);
    },
    delete(id) { return products_memory_repository_js_1.productsRepository.delete(id); },
};
