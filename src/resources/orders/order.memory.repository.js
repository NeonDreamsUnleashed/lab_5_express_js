const orders = [];

export const getAll = () => orders;

export const getById = (id) =>
  orders.find(o => o.id === id);

export const create = (order) => {
  orders.push(order);
  return order;
};

export const update = (id, data) => {
  const index = orders.findIndex(o => o.id === id);
  if (index === -1) return null;

  orders[index] = { ...orders[index], ...data };
  return orders[index];
};

export const remove = (id) => {
  const index = orders.findIndex(o => o.id === id);
  if (index === -1) return null;

  return orders.splice(index, 1)[0];
};