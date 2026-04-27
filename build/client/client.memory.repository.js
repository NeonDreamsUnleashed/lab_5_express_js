"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
const clients = [];
const getAll = () => clients;
exports.getAll = getAll;
const getById = (id) => clients.find((c) => c.id === id);
exports.getById = getById;
const create = (client) => {
    clients.push(client);
    return client;
};
exports.create = create;
const update = (id, data) => {
    const index = clients.findIndex((c) => c.id === id);
    if (index === -1)
        return undefined;
    clients[index] = { ...clients[index], ...data };
    return clients[index];
};
exports.update = update;
const remove = (id) => {
    const index = clients.findIndex((c) => c.id === id);
    if (index === -1)
        return false;
    clients.splice(index, 1);
    return true;
};
exports.remove = remove;
