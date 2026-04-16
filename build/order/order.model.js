"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const crypto_1 = require("crypto");
class Order {
    id;
    orderNumber;
    numbers;
    clientId;
    productsId;
    constructor(data) {
        this.id = (0, crypto_1.randomUUID)();
        this.orderNumber = data.orderNumber;
        this.numbers = data.numbers;
        this.clientId = data.clientId;
        this.productsId = data.productsId ?? [];
    }
}
exports.Order = Order;
