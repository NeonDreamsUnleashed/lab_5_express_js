import morgan from 'morgan';
import { Request } from 'express';
import { logger } from '../logger/logger.js';

export const requestLogger = morgan((tokens, req, res) => {
  const request = req as Request;

  const message =
    `${tokens.method(req, res)} ` +
    `${tokens.url(req, res)} ` +
    `status=${tokens.status(req, res)} ` +
    `query=${JSON.stringify(request.query)} ` +
    `body=${JSON.stringify(request.body)}`;

  logger.info(message);

  return message;
});