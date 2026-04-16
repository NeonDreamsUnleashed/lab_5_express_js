import express, { Application, Request, Response } from 'express';

import clientRouter from './client/client.router.js';
import orderRouter from './order/order.router.js';
import productsRouter from './products/products.router.js';

const app: Application = express();

// middleware
app.use(express.json());

// routes
app.use('/client', clientRouter);
app.use('/order', orderRouter);
app.use('/products', productsRouter);

// root
app.get('/', (_req: Request, res: Response): void => {
  res.json({
    message: 'API работает',
  });
});

// 404
app.use((_req: Request, res: Response): void => {
  res.status(404).json({ message: 'Not found' });
});

export default app;