const express = require('express');

const clientRouter = require('./resources/clients/client.router');
const orderRouter = require('./resources/orders/order.router');
const productRouter = require('./resources/products/product.router');

const app = express();

// парсинг JSON
app.use(express.json());

// роуты
app.use('/client', clientRouter);
app.use('/order', orderRouter);
app.use('/products', productRouter);

// обработка несуществующих маршрутов
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

module.exports = app;