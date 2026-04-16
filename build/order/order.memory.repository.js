"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderRepository = void 0;
const order_model_js_1 = require("./order.model.js");
const orders = [];
exports.orderRepository = {
    findAll() { return orders; },
    findById(id) {
        return orders.find((o) => o.id === id) ?? null;
    },
    findByClientId(clientId) {
        return orders.filter((o) => o.clientId === clientId);
    },
    create(data) {
        const order = new order_model_js_1.Order(data);
        orders.push(order);
        return order;
    },
    update(id, data) {
        const index = orders.findIndex((o) => o.id === id);
        if (index === -1)
            return null;
        orders[index] = { ...orders[index], ...data };
        return orders[index];
    },
    delete(id) {
        const index = orders.findIndex((o) => o.id === id);
        if (index === -1)
            return false;
        orders.splice(index, 1);
        return true;
    },
};
