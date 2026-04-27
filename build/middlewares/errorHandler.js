"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const logger_js_1 = require("../logger/logger.js");
const errorHandler = (err, _req, res, next) => {
    logger_js_1.logger.error(err.message);
    logger_js_1.logger.error(err.stack ?? '');
    res.status(500).json({
        message: 'Internal Server Error'
    });
    next();
};
exports.errorHandler = errorHandler;
