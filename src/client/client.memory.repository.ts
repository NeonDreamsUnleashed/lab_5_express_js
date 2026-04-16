import { Client } from './client.model.js';

const clients: Client[] = [];

const getAll = (): Client[] => clients;

const getById = (id: string): Client | undefined =>
  clients.find((c) => c.id === id);

const create = (client: Client): Client => {
  clients.push(client);
  return client;
};

const update = (id: string, data: Client): Client | undefined => {
  const index = clients.findIndex((c) => c.id === id);

  if (index === -1) return undefined;

  clients[index] = { ...clients[index], ...data };
  return clients[index];
};

const remove = (id: string): boolean => {
  const index = clients.findIndex((c) => c.id === id);

  if (index === -1) return false;

  clients.splice(index, 1);
  return true;
};

export { getAll, getById, create, update, remove };