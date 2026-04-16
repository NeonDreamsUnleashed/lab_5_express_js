const clients = [];

export const getAll = () => clients;

export const getById = (id) =>
  clients.find(c => c.id === id);

export const create = (client) => {
  clients.push(client);
  return client;
};

export const update = (id, data) => {
  const index = clients.findIndex(c => c.id === id);
  if (index === -1) return null;

  clients[index] = { ...clients[index], ...data };
  return clients[index];
};

export const remove = (id) => {
  const index = clients.findIndex(c => c.id === id);
  if (index === -1) return null;

  return clients.splice(index, 1)[0];
};