/** Host identity adapter. Connect to the validated TCMPP SDK later; never fabricate a test MSISDN. */
export const IdentityService = Object.freeze({ getMsisdn() { const app = typeof getApp === 'function' ? getApp() : null; return app?.globalData?.hostIdentity?.msisdn || null; } });
