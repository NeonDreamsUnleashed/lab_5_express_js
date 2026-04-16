"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clientService = void 0;
const client_memory_repository_js_1 = require("./client.memory.repository.js");
const order_memory_repository_js_1 = require("../order/order.memory.repository.js");
exports.clientService = {
    getAll() {
        return client_memory_repository_js_1.clientRepository.findAll();
    },
    getById(id) {
        return client_memory_repository_js_1.clientRepository.findById(id);
    },
    getOrders(clientId) {
        return order_memory_repository_js_1.orderRepository.findByClientId(clientId);
    },
    create(data) {
        return client_memory_repository_js_1.clientRepository.create(data);
    },
    update(id, data) {
        return client_memory_repository_js_1.clientRepository.update(id, data);
    },
    // При удалении клиента удаляем все его заказы
    delete(id) {
        const orders = order_memory_repository_js_1.orderRepository.findByClientId(id);
        orders.forEach((order) => order_memory_repository_js_1.orderRepository.delete(order.id));
        return client_memory_repository_js_1.clientRepository.delete(id);
    },
};
