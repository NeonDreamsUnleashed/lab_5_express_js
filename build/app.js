"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const client_router_js_1 = __importDefault(require("./client/client.router.js"));
const order_router_js_1 = __importDefault(require("./order/order.router.js"));
const products_router_js_1 = __importDefault(require("./products/products.router.js"));
const requestLogger_js_1 = require("./middlewares/requestLogger.js");
const errorHandler_js_1 = require("./middlewares/errorHandler.js");
const logger_js_1 = require("./logger/logger.js");
const app = (0, express_1.default)();
const PORT = 4000;
app.use(express_1.default.json());
app.use(requestLogger_js_1.requestLogger);
// routes
app.use('/client', client_router_js_1.default);
app.use('/order', order_router_js_1.default);
app.use('/products', products_router_js_1.default);
// root
app.get('/', (_req, res) => {
    res.json({
        message: 'API работает'
    });
});
// test error
app.get('/error', () => {
    throw new Error('Oops!');
});
// 404
app.use((_req, res) => {
    res.status(404).json({
        message: 'Not found'
    });
});
// error middleware
app.use(errorHandler_js_1.errorHandler);
// uncaughtException
process.on('uncaughtException', (error) => {
    logger_js_1.logger.error(`Uncaught Exception: ${error.message}`);
});
// unhandledRejection
process.on('unhandledRejection', (reason) => {
    logger_js_1.logger.error(`Unhandled Rejection: ${String(reason)}`);
});
app.listen(PORT, () => {
    logger_js_1.logger.info(`Server started on http://localhost:${PORT}`);
});
