import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',  // The default log level
  format: winston.format.combine(
    winston.format.colorize(),  // Add colors to logs
    winston.format.timestamp(),  // Add timestamp
    winston.format.printf(      // Define log message format
      (info) => `${info.timestamp} ${info.level}: ${info.message}`
    )
  ),
  transports: [
    new winston.transports.Console(),  // Log to console
    new winston.transports.File({ filename: 'logs/app.log' })  // Log to a file
  ]
});

logger.info("hello this is me");