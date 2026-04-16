"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const client_router_js_1 = require("./client/client.router.js");
const order_router_js_1 = require("./order/order.router.js");
const products_router_js_1 = require("./products/products.router.js");
const app = (0, express_1.default)();
const PORT = 4000;
// Middleware
app.use(express_1.default.json());
// Маршруты API
app.use('/client', client_router_js_1.clientRouter);
app.use('/order', order_router_js_1.orderRouter);
app.use('/products', products_router_js_1.productsRouter);
// Корневой маршрут
app.get('/', (_req, res) => {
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
app.use((_req, res) => {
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
