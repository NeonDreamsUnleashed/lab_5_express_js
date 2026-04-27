"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
let products = [];
const getAll = () => products;
exports.getAll = getAll;
const getById = (id) => products.find(p => p.id === id);
exports.getById = getById;
const create = (product) => {
    products.push(product);
    return product;
};
exports.create = create;
const update = (id, product) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1)
        return null;
    products[index] = product;
    return product;
};
exports.update = update;
const remove = (id) => {
    products = products.filter(p => p.id !== id);
};
exports.remove = remove;
