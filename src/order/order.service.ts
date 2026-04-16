import { Order } from './order.model.js';

let orders: Order[] = [];

// Получить все заказы
export const getAll = (): Order[] => {
  return orders;
};

// Получить заказ по id
export const getById = (id: string): Order | undefined => {
  return orders.find(order => order.id === id);
};

// Получить продукты заказа (по productsId)
export const getProducts = (id: string): string[] => {
  const order = orders.find(order => order.id === id);
  return order?.productsId || [];
};

// Создать заказ
export const create = (order: Order): Order => {
  orders.push(order);
  return order;
};

// Обновить заказ
export const update = (id: string, updatedOrder: Order): Order | null => {
  const index = orders.findIndex(order => order.id === id);

  if (index === -1) {
    return null;
  }

  orders[index] = updatedOrder;
  return updatedOrder;
};

// Удалить заказ
export const remove = (id: string): void => {
  orders = orders.filter(order => order.id !== id);
};