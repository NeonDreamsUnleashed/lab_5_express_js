"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getProducts = exports.getById = exports.getAll = void 0;
let orders = [];
// Получить все заказы
const getAll = () => {
    return orders;
};
exports.getAll = getAll;
// Получить заказ по id
const getById = (id) => {
    return orders.find(order => order.id === id);
};
exports.getById = getById;
// Получить продукты заказа (по productsId)
const getProducts = (id) => {
    const order = orders.find(order => order.id === id);
    return order?.productsId || [];
};
exports.getProducts = getProducts;
// Создать заказ
const create = (order) => {
    orders.push(order);
    return order;
};
exports.create = create;
// Обновить заказ
const update = (id, updatedOrder) => {
    const index = orders.findIndex(order => order.id === id);
    if (index === -1) {
        return null;
    }
    orders[index] = updatedOrder;
    return updatedOrder;
};
exports.update = update;
// Удалить заказ
const remove = (id) => {
    orders = orders.filter(order => order.id !== id);
};
exports.remove = remove;
