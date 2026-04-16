import express, { Application, Request, Response } from 'express';
import { clientRouter } from './client/client.router.js';
import { orderRouter } from './order/order.router.js';
import { productsRouter } from './products/products.router.js';

const app: Application = express();
const PORT = 4000;

// Middleware
app.use(express.json());

// Маршруты API
app.use('/client', clientRouter);
app.use('/order', orderRouter);
app.use('/products', productsRouter);

// Корневой маршрут
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'API работает успешно!',
    version: '1.0.0',
    endpoints: {
      client: {
        base: '/client',
        description: 'Управление клиентами'
      },
      order: {
        base: '/order',
        description: 'Управление заказами'
      },
      products: {
        base: '/products',
        description: 'Управление продуктами'
      }
    },
    documentation: 'http://localhost:4000/api-docs' // если есть документация
  });
});

// Обработчик 404 - для несуществующих маршрутов
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'Запрашиваемый маршрут не существует'
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📋 Доступные эндпоинты:`);
  console.log(`   - http://localhost:${PORT}/client`);
  console.log(`   - http://localhost:${PORT}/order`);
  console.log(`   - http://localhost:${PORT}/products`);
});