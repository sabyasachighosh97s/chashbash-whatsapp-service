require("dotenv").config();

module.exports = {
  apiVersion: process.env.META_API_VERSION,
  accessToken: process.env.WHATSAPP_ACCESS_TOKEN,
  phoneNumberId: process.env.PHONE_NUMBER_ID,
};
