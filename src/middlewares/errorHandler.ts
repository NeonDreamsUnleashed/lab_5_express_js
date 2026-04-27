import { Request, Response, NextFunction } from 'express';
import { logger } from '../logger/logger.js';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.error(err.message);
  logger.error(err.stack ?? '');

  res.status(500).json({
    message: 'Internal Server Error'
  });

  next();
};