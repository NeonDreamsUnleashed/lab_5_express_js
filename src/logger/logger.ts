import winston from 'winston';

const { combine, timestamp, printf } = winston.format;

const logFormat = printf((info) => {
  const level = String(info.level).toUpperCase();
  const message = String(info.message);
  const time = String(info.timestamp);

  return `${time} [${level}]: ${message}`;
});

export const logger = winston.createLogger({
  level: 'info',
  format: combine(timestamp(), logFormat),
  transports: [
    new winston.transports.File({
      filename: 'logs/all.log'
    }),
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error'
    }),
    new winston.transports.Console()
  ]
});