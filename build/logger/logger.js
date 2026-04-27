"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const winston_1 = __importDefault(require("winston"));
const { combine, timestamp, printf } = winston_1.default.format;
const logFormat = printf((info) => {
    const level = String(info.level).toUpperCase();
    const message = String(info.message);
    const time = String(info.timestamp);
    return `${time} [${level}]: ${message}`;
});
exports.logger = winston_1.default.createLogger({
    level: 'info',
    format: combine(timestamp(), logFormat),
    transports: [
        new winston_1.default.transports.File({
            filename: 'logs/all.log'
        }),
        new winston_1.default.transports.File({
            filename: 'logs/error.log',
            level: 'error'
        }),
        new winston_1.default.transports.Console()
    ]
});
