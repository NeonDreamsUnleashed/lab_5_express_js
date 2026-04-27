"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getProducts = exports.getById = exports.getAll = void 0;
const service = __importStar(require("./order.service.js"));
const getAll = (_req, res) => {
    res.json(service.getAll());
};
exports.getAll = getAll;
const getById = (req, res) => {
    res.json(service.getById(req.params.orderId));
};
exports.getById = getById;
const getProducts = (req, res) => {
    res.json(service.getProducts(req.params.orderId));
};
exports.getProducts = getProducts;
const create = (req, res) => {
    const order = req.body;
    res.status(201).json(service.create(order));
};
exports.create = create;
const update = (req, res) => {
    const order = req.body;
    res.json(service.update(req.params.orderId, order));
};
exports.update = update;
const remove = (req, res) => {
    service.remove(req.params.orderId);
    res.status(204).send();
};
exports.remove = remove;
