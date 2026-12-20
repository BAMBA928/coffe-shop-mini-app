import { createLogger } from './utils/logger';

const logger = createLogger('app');

App({
  globalData: { hostIdentity: null, isReady: false },
  onLaunch() { logger.info('APPLICATION_LAUNCHED'); },
  onError(error) { logger.error('UNCAUGHT_APP_ERROR', { message: String(error || 'Erreur inconnue') }); },
  setHostIdentity(identity) { this.globalData.hostIdentity = identity || null; }
});
