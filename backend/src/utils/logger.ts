import winston, {format} from 'winston';

export const logger = winston.createLogger({
  level: 'info',  // The default log level
  format: winston.format.combine(
    winston.format.timestamp(),  // Add timestamp
    winston.format.printf(      // Define log message format
      (info) => `${info.timestamp} ${info.level}: ${info.message}`
    )
  ),
  transports: [
    new winston.transports.Console({
      format: format.combine(
        format.colorize(), // Apply color only for console
        format.timestamp(),
        format.printf((info) => `${info.timestamp} ${info.level}: ${info.message}`)
      )
    }),
    new winston.transports.File({ filename: 'logs/app.log' })  // Log to a file
  ]
});

export const errorLogger = winston.createLogger({
  level: 'error', // Log only error messages (and higher severity)
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf((info) => `${info.timestamp} ${info.level}: ${info.message}`)
  ),
  transports: [
    new winston.transports.Console({
      format: format.combine(
        format.colorize(), // Apply color only for console
        format.timestamp(),
        format.printf((info) => `${info.timestamp} ${info.level}: ${info.message}`)
      )
    }),
    new winston.transports.File({ filename: 'logs/app.log' })  // Log to a separate error file
  ]
});