import { Request, Response } from 'express';
import { orderService } from './order.service.js';
import { OrderCreateDto } from './order.model.js';

export const orderController = {
  getAll(_req: Request, res: Response): void {
    res.status(200).json(orderService.getAll());
  },

  getById(req: Request, res: Response): void {
    const order = orderService.getById(req.params['orderId'] as string);
    if (!order) { res.status(404).json({ message: 'Order not found' }); return; }
    res.status(200).json(order);
  },

  getProducts(req: Request, res: Response): void {
    const products = orderService.getProducts(req.params['orderId'] as string);
    if (!products) { res.status(404).json({ message: 'Order not found' }); return; }
    res.status(200).json(products);
  },

  create(req: Request, res: Response): void {
    const body = req.body as OrderCreateDto;
    const clientId = (body.clientId ?? req.query['clientId']) as string;
    res.status(201).json(orderService.create({ ...body, clientId }));
  },

  update(req: Request, res: Response): void {
    const order = orderService.update(req.params['orderId'] as string, req.body as Partial<OrderCreateDto>);
    if (!order) { res.status(404).json({ message: 'Order not found' }); return; }
    res.status(200).json(order);
  },

  delete(req: Request, res: Response): void {
    const deleted = orderService.delete(req.params['orderId'] as string);
    if (!deleted) { res.status(404).json({ message: 'Order not found' }); return; }
    res.status(204).send();
  },
};
