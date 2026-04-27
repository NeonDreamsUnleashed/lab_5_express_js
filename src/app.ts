import express, { Application, Request, Response } from 'express';

import clientRouter from './client/client.router.js';
import orderRouter from './order/order.router.js';
import productsRouter from './products/products.router.js';

import { requestLogger } from './middlewares/requestLogger.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { logger } from './logger/logger.js';

const app: Application = express();
const PORT = 4000;

app.use(express.json());

app.use(requestLogger);

// routes
app.use('/client', clientRouter);
app.use('/order', orderRouter);
app.use('/products', productsRouter);

// root
app.get('/', (_req: Request, res: Response): void => {
  res.json({
    message: 'API работает'
  });
});

// test error
app.get('/error', (): void => {
  throw new Error('Oops!');
});

// 404
app.use((_req: Request, res: Response): void => {
  res.status(404).json({
    message: 'Not found'
  });
});

// error middleware
app.use(errorHandler);

// uncaughtException
process.on('uncaughtException', (error: Error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
});

// unhandledRejection
process.on('unhandledRejection', (reason) => {
  logger.error(`Unhandled Rejection: ${String(reason)}`);
});

app.listen(PORT, () => {
  logger.info(`Server started on http://localhost:${PORT}`);
});