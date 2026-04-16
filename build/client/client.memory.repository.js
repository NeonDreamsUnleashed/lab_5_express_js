"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clientRepository = void 0;
const client_model_js_1 = require("./client.model.js");
// Хранилище клиентов в памяти
const clients = [];
exports.clientRepository = {
    findAll() {
        return clients;
    },
    findById(id) {
        return clients.find((c) => c.id === id) ?? null;
    },
    create(data) {
        const client = new client_model_js_1.Client(data);
        clients.push(client);
        return client;
    },
    update(id, data) {
        const index = clients.findIndex((c) => c.id === id);
        if (index === -1)
            return null;
        clients[index] = { ...clients[index], ...data };
        return clients[index];
    },
    delete(id) {
        const index = clients.findIndex((c) => c.id === id);
        if (index === -1)
            return false;
        clients.splice(index, 1);
        return true;
    },
};
