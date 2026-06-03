import loglevel from 'loglevel';
import { formatDateTime } from '../../../shared/src/utils';

// Custom formatting for loglevel
const originalFactory = loglevel.methodFactory;

loglevel.methodFactory = function (methodName, logLevel, loggerName) {
  const rawMethod = originalFactory(methodName, logLevel, loggerName);
  const includeSource = process.env.LOG_INCLUDE_SOURCE === 'true';

  return function (...args) {
    // Use shared date utility with Australian timezone
    const timestamp = formatDateTime(new Date());
    const level = methodName.toUpperCase().padEnd(5);

    // Get source location if enabled (for debugging)
    let prefix = `${timestamp} [${level}]`;
    if (includeSource) {
      const error = new Error();
      const stack = error.stack?.split('\n')[3];
      const location = stack?.match(/\((.+):(\d+):(\d+)\)/)?.[1]?.split('/').pop();
      if (location) {
        prefix += ` (${location})`;
      }
    }

    rawMethod(prefix, ...args);
  };
};

// Set default log level from environment variable
const logLevel = (process.env.LOG_LEVEL || 'info').toLowerCase();
loglevel.setLevel(logLevel as loglevel.LogLevelDesc);

export const logger = loglevel; 