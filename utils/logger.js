import { config } from './config';

const write = (level, event, context = {}) => {
  if (!config.DEV && level === 'debug') return;
  const entry = { timestamp: new Date().toISOString(), level, event, context };
  if (level === 'error') console.error('[CoffeeShop]', entry);
  else if (level === 'warn') console.warn('[CoffeeShop]', entry);
  else console.log('[CoffeeShop]', entry);
};

export const createLogger = (scope) => ({
  debug: (event, context) => write('debug', event, { scope, ...context }),
  info: (event, context) => write('info', event, { scope, ...context }),
  warn: (event, context) => write('warn', event, { scope, ...context }),
  error: (event, context) => write('error', event, { scope, ...context })
});
