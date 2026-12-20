import { config } from '../config';
import { ApiError } from './api-error';

const buildUrl = (path, query = {}) => {
  const queryString = Object.entries(query)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');

  return `${config.API_BASE_URL}${path}${queryString ? `?${queryString}` : ''}`;
};

const request = ({ path, method = 'GET', data, query, headers = {} }) =>
  new Promise((resolve, reject) => {
    if (typeof wx === 'undefined' || typeof wx.request !== 'function') {
      reject(new ApiError('Le réseau TCMPP est indisponible.', { code: 'RUNTIME_UNAVAILABLE' }));
      return;
    }

    wx.request({
      url: buildUrl(path, query),
      method,
      data,
      timeout: config.REQUEST_TIMEOUT,
      header: { Accept: 'application/json', 'Content-Type': 'application/json', ...headers },
      success(response) {
        const body = response.data;
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve(body);
          return;
        }

        reject(new ApiError(
          typeof body?.message === 'string' ? body.message : 'La requête n’a pas abouti.',
          {
            status: response.statusCode,
            code: body?.error || 'API_ERROR',
            details: body?.details || null
          }
        ));
      },
      fail(error) {
        reject(new ApiError('Impossible de joindre le serveur. Vérifie ta connexion.', {
          code: 'NETWORK_ERROR',
          details: error?.errMsg || null
        }));
      }
    });
  });

export const httpClient = Object.freeze({
  get: (path, query) => request({ path, query }),
  post: (path, data, headers) => request({ path, method: 'POST', data, headers })
});
