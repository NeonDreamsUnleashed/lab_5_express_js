"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clientController = void 0;
const client_service_js_1 = require("./client.service.js");
exports.clientController = {
    getAll(_req, res) {
        res.status(200).json(client_service_js_1.clientService.getAll());
    },
    getById(req, res) {
        const client = client_service_js_1.clientService.getById(req.params['clientId']);
        if (!client) {
            res.status(404).json({ message: 'Client not found' });
            return;
        }
        res.status(200).json(client);
    },
    getOrders(req, res) {
        const client = client_service_js_1.clientService.getById(req.params['clientId']);
        if (!client) {
            res.status(404).json({ message: 'Client not found' });
            return;
        }
        res.status(200).json(client_service_js_1.clientService.getOrders(req.params['clientId']));
    },
    create(req, res) {
        res.status(201).json(client_service_js_1.clientService.create(req.body));
    },
    update(req, res) {
        const client = client_service_js_1.clientService.update(req.params['clientId'], req.body);
        if (!client) {
            res.status(404).json({ message: 'Client not found' });
            return;
        }
        res.status(200).json(client);
    },
    delete(req, res) {
        const deleted = client_service_js_1.clientService.delete(req.params['clientId']);
        if (!deleted) {
            res.status(404).json({ message: 'Client not found' });
            return;
        }
        res.status(204).send();
    },
};
