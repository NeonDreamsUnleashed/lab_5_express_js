import { Client } from './client.model.js';

let clients: Client[] = [];

export const getAll = (): Client[] => clients;

export const getById = (id: string): Client | undefined =>
  clients.find(c => c.id === id);

export const create = (client: Client): Client => {
  clients.push(client);
  return client;
};

export const update = (id: string, client: Client): Client | null => {
  const index = clients.findIndex(c => c.id === id);
  if (index === -1) return null;

  clients[index] = client;
  return client;
};

export const remove = (id: string): void => {
  clients = clients.filter(c => c.id !== id);
};