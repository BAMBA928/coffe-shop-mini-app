import { createLogger } from '../logger';

const logger = createLogger('storage');
const storageApi = () => {
  if (typeof wx === 'undefined') throw new Error('TCMPP_STORAGE_UNAVAILABLE');
  return wx;
};

const get = (key, defaultValue = null) => {
  try {
    const value = storageApi().getStorageSync(key);
    return value === '' || value === undefined ? defaultValue : value;
  } catch (error) {
    logger.warn('STORAGE_READ_FAILED', { key, message: error.message });
    return defaultValue;
  }
};

const set = (key, value) => {
  try { storageApi().setStorageSync(key, value); return true; }
  catch (error) {
    logger.error('STORAGE_WRITE_FAILED', { key, message: error.message });
    return false;
  }
};

const remove = (key) => {
  try { storageApi().removeStorageSync(key); return true; }
  catch (error) {
    logger.warn('STORAGE_REMOVE_FAILED', { key, message: error.message });
    return false;
  }
};

export const StorageService = Object.freeze({ get, set, remove });
