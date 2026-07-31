module.exports = {
  NODE_ENV: process.env.NODE_ENV,

  PORT: process.env.PORT,

  BASE_URL: process.env.BACKEND_BASE_URL,

  API_PREFIX: "/api/v1",

  LOG_LEVEL: process.env.LOG_LEVEL,

  META: {
    VERSION: process.env.META_API_VERSION,
    TOKEN: process.env.WHATSAPP_ACCESS_TOKEN,
    PHONE_NUMBER_ID: process.env.PHONE_NUMBER_ID,
    VERIFY_TOKEN: process.env.WEBHOOK_VERIFY_TOKEN,
    BUSINESS_ACCOUNT_ID: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
  },

  BACKEND: {
    TOKEN: process.env.BACKEND_TOKEN,
  },
};
