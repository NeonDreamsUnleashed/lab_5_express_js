"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const crypto_1 = require("crypto");
class Product {
    id;
    name;
    price;
    ageOfIssue;
    lifeTime;
    orderId;
    constructor(data) {
        this.id = (0, crypto_1.randomUUID)();
        this.name = data.name;
        this.price = data.price;
        this.ageOfIssue = data.ageOfIssue;
        this.lifeTime = data.lifeTime;
        this.orderId = data.orderId ?? null;
    }
}
exports.Product = Product;
