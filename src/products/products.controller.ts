import { Request, Response } from 'express';
import { productsService } from './products.service.js';
import { ProductCreateDto } from './products.model.js';

export const productsController = {
  getAll(_req: Request, res: Response): void {
    res.status(200).json(productsService.getAll());
  },

  getById(req: Request, res: Response): void {
    const product = productsService.getById(req.params['productsId'] as string);
    if (!product) { res.status(404).json({ message: 'Product not found' }); return; }
    res.status(200).json(product);
  },

  create(req: Request, res: Response): void {
    const body = req.body as ProductCreateDto;
    const orderId = (body.orderId ?? req.query['orderId'] ?? null) as string | null;
    res.status(201).json(productsService.create({ ...body, orderId }));
  },

  update(req: Request, res: Response): void {
    const product = productsService.update(req.params['productsId'] as string, req.body as Partial<ProductCreateDto>);
    if (!product) { res.status(404).json({ message: 'Product not found' }); return; }
    res.status(200).json(product);
  },

  delete(req: Request, res: Response): void {
    const deleted = productsService.delete(req.params['productsId'] as string);
    if (!deleted) { res.status(404).json({ message: 'Product not found' }); return; }
    res.status(204).send();
  },
};
