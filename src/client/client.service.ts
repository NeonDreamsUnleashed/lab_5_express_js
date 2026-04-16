import { clientRepository } from './client.memory.repository.js';
import { orderRepository } from '../order/order.memory.repository.js';
import { ClientCreateDto, IClient } from './client.model.js';
import { IOrder } from '../order/order.model.js';

export const clientService = {
  getAll(): IClient[] {
    return clientRepository.findAll();
  },

  getById(id: string): IClient | null {
    return clientRepository.findById(id);
  },

  getOrders(clientId: string): IOrder[] {
    return orderRepository.findByClientId(clientId);
  },

  create(data: ClientCreateDto): IClient {
    return clientRepository.create(data);
  },

  update(id: string, data: Partial<ClientCreateDto>): IClient | null {
    return clientRepository.update(id, data);
  },

  // При удалении клиента удаляем все его заказы
  delete(id: string): boolean {
    const orders = orderRepository.findByClientId(id);
    orders.forEach((order) => orderRepository.delete(order.id));
    return clientRepository.delete(id);
  },
};
