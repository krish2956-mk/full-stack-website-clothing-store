import fs from 'fs';
import path from 'path';

// Log levels
const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3
};

class Logger {
  constructor() {
    this.logLevel = process.env.LOG_LEVEL ? 
      LOG_LEVELS[process.env.LOG_LEVEL.toUpperCase()] : 
      (process.env.NODE_ENV === 'production' ? LOG_LEVELS.INFO : LOG_LEVELS.DEBUG);
    
    this.logDir = path.join(process.cwd(), 'logs');
    this.ensureLogDirectory();
  }

  ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  formatMessage(level, message, meta = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      ...meta
    };

    return JSON.stringify(logEntry);
  }

  writeToFile(level, message, meta = {}) {
    if (process.env.NODE_ENV === 'production') {
      try {
        const filename = `${level.toLowerCase()}-${new Date().toISOString().split('T')[0]}.log`;
        const filepath = path.join(this.logDir, filename);
        const logMessage = this.formatMessage(level, message, meta) + '\n';
        
        fs.appendFileSync(filepath, logMessage);
      } catch (error) {
        console.error('Failed to write to log file:', error);
      }
    }
  }

  log(level, message, meta = {}) {
    const levelValue = LOG_LEVELS[level];
    
    if (levelValue <= this.logLevel) {
      const formattedMessage = this.formatMessage(level, message, meta);
      
      // Console output with colors
      const colors = {
        ERROR: '\x1b[31m', // Red
        WARN: '\x1b[33m',  // Yellow
        INFO: '\x1b[36m',  // Cyan
        DEBUG: '\x1b[37m'  // White
      };
      
      console.log(`${colors[level]}[${level}]\x1b[0m ${formattedMessage}`);
      
      // Write to file in production
      this.writeToFile(level, message, meta);
    }
  }

  error(message, meta = {}) {
    this.log('ERROR', message, meta);
  }

  warn(message, meta = {}) {
    this.log('WARN', message, meta);
  }

  info(message, meta = {}) {
    this.log('INFO', message, meta);
  }

  debug(message, meta = {}) {
    this.log('DEBUG', message, meta);
  }

  // API request logging
  logRequest(request, response, duration) {
    const { method, url } = request;
    const { status } = response;
    
    this.info('API Request', {
      method,
      url,
      status,
      duration: `${duration}ms`,
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    });
  }

  // Database operation logging
  logDatabaseOperation(operation, collection, duration, error = null) {
    if (error) {
      this.error('Database Error', {
        operation,
        collection,
        duration: `${duration}ms`,
        error: error.message,
        stack: error.stack
      });
    } else {
      this.debug('Database Operation', {
        operation,
        collection,
        duration: `${duration}ms`
      });
    }
  }

  // Authentication logging
  logAuth(event, userId, details = {}) {
    this.info('Authentication Event', {
      event,
      userId,
      timestamp: new Date().toISOString(),
      ...details
    });
  }

  // Security event logging
  logSecurity(event, details = {}) {
    this.warn('Security Event', {
      event,
      timestamp: new Date().toISOString(),
      ...details
    });
  }
}

// Create singleton instance
const logger = new Logger();

export default logger;

// Request logging middleware
export function requestLogger() {
  return (request, response) => {
    const start = Date.now();
    
    // Log the request
    response.addEventListener('finish', () => {
      const duration = Date.now() - start;
      logger.logRequest(request, response, duration);
    });
  };
}

// Database operation wrapper with logging
export function loggedDbOperation(operation, collection) {
  return async (fn) => {
    const start = Date.now();
    try {
      const result = await fn();
      const duration = Date.now() - start;
      logger.logDatabaseOperation(operation, collection, duration);
      return result;
    } catch (error) {
      const duration = Date.now() - start;
      logger.logDatabaseOperation(operation, collection, duration, error);
      throw error;
    }
  };
}
