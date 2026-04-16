import { Order, OrderCreateDto, IOrder } from './order.model.js';

const orders: IOrder[] = [];

export const orderRepository = {
  findAll(): IOrder[] { return orders; },

  findById(id: string): IOrder | null {
    return orders.find((o) => o.id === id) ?? null;
  },

  findByClientId(clientId: string): IOrder[] {
    return orders.filter((o) => o.clientId === clientId);
  },

  create(data: OrderCreateDto): IOrder {
    const order = new Order(data);
    orders.push(order);
    return order;
  },

  update(id: string, data: Partial<OrderCreateDto>): IOrder | null {
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return null;
    orders[index] = { ...orders[index] as IOrder, ...data };
    return orders[index] as IOrder;
  },

  delete(id: string): boolean {
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return false;
    orders.splice(index, 1);
    return true;
  },
};
