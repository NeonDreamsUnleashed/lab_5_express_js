import express from 'express';

import clientRouter from './resources/clients/client.router.js';
import orderRouter from './resources/orders/order.router.js';
import productRouter from './resources/products/product.router.js';

const app = express();

app.use(express.json());

app.use('/client', clientRouter);
app.use('/order', orderRouter);
app.use('/products', productRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

export default app;