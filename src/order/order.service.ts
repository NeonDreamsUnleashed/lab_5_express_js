import { orderRepository } from './order.memory.repository.js';
import { productsRepository } from '../products/products.memory.repository.js';
import { OrderCreateDto, IOrder } from './order.model.js';
import { IProduct } from '../products/products.model.js';

export const orderService = {
  getAll(): IOrder[] { return orderRepository.findAll(); },
  getById(id: string): IOrder | null { return orderRepository.findById(id); },

  getProducts(orderId: string): IProduct[] | null {
    const order = orderRepository.findById(orderId);
    if (!order) return null;
    return productsRepository.findByOrderId(orderId);
  },

  create(data: OrderCreateDto): IOrder { return orderRepository.create(data); },
  update(id: string, data: Partial<OrderCreateDto>): IOrder | null {
    return orderRepository.update(id, data);
  },

  delete(id: string): boolean {
    const products = productsRepository.findByOrderId(id);
    products.forEach((p) => productsRepository.delete(p.id));
    return orderRepository.delete(id);
  },
};
