import { Client, ClientCreateDto, IClient } from './client.model.js';

// Хранилище клиентов в памяти
const clients: IClient[] = [];

export const clientRepository = {
  findAll(): IClient[] {
    return clients;
  },

  findById(id: string): IClient | null {
    return clients.find((c) => c.id === id) ?? null;
  },

  create(data: ClientCreateDto): IClient {
    const client = new Client(data);
    clients.push(client);
    return client;
  },

  update(id: string, data: Partial<ClientCreateDto>): IClient | null {
    const index = clients.findIndex((c) => c.id === id);
    if (index === -1) return null;
    clients[index] = { ...clients[index] as IClient, ...data };
    return clients[index] as IClient;
  },

  delete(id: string): boolean {
    const index = clients.findIndex((c) => c.id === id);
    if (index === -1) return false;
    clients.splice(index, 1);
    return true;
  },
};
