"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
let clients = [];
const getAll = () => clients;
exports.getAll = getAll;
const getById = (id) => clients.find(c => c.id === id);
exports.getById = getById;
const create = (client) => {
    clients.push(client);
    return client;
};
exports.create = create;
const update = (id, client) => {
    const index = clients.findIndex(c => c.id === id);
    if (index === -1)
        return null;
    clients[index] = client;
    return client;
};
exports.update = update;
const remove = (id) => {
    clients = clients.filter(c => c.id !== id);
};
exports.remove = remove;
