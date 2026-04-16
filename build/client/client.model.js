"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Client = void 0;
const crypto_1 = require("crypto");
// Класс клиента с автогенерацией id
class Client {
    id;
    fullName;
    address;
    numberPhone;
    bonusCard;
    constructor(data) {
        this.id = (0, crypto_1.randomUUID)();
        this.fullName = data.fullName;
        this.address = data.address;
        this.numberPhone = data.numberPhone;
        this.bonusCard = data.bonusCard ?? false;
    }
}
exports.Client = Client;
