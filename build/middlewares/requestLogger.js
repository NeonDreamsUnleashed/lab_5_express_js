"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLogger = void 0;
const morgan_1 = __importDefault(require("morgan"));
const logger_js_1 = require("../logger/logger.js");
exports.requestLogger = (0, morgan_1.default)((tokens, req, res) => {
    const request = req;
    const message = `${tokens.method(req, res)} ` +
        `${tokens.url(req, res)} ` +
        `status=${tokens.status(req, res)} ` +
        `query=${JSON.stringify(request.query)} ` +
        `body=${JSON.stringify(request.body)}`;
    logger_js_1.logger.info(message);
    return message;
});
