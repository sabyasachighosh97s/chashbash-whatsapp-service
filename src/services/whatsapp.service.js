const axios = require("axios");
const metaConfig = require("../config/meta.config");
const whatsappConstants = require("../constants/whatsapp.constants");

class WhatsAppService {
  async sendTemplateMessage(recipient) {
    try {
      const url = `https://graph.facebook.com/${metaConfig.apiVersion}/${metaConfig.phoneNumberId}/messages`;

      const payload = {
        messaging_product: whatsappConstants.PRODUCT,

        to: recipient,

        type: whatsappConstants.MESSAGE_TYPES.TEMPLATE,

        template: {
          name: whatsappConstants.TEMPLATE_NAMES.ORDER_CONFIRMATION,

          language: {
            code: "en_US",
          },

          components: [
            {
              type: "body",

              parameters: [
                {
                  type: "text",

                  text: "John Doe",
                },

                {
                  type: "text",

                  text: "123456",
                },

                {
                  type: "text",

                  text: "Jul 9, 2026",
                },
              ],
            },
          ],
        },
      };
      console.log("API Version:", metaConfig.apiVersion);
      console.log("Phone Number ID:", metaConfig.phoneNumberId);
      console.log("Access Token Exists:", !!metaConfig.accessToken);
      const response = await axios.post(url, payload, {
        headers: {
          Authorization: `Bearer ${metaConfig.accessToken}`,
          "Content-Type": "application/json",
        },
      });

      return response.data;
    } catch (error) {
      console.log("Meta Error Response:");

      console.log(error.response?.data);

      throw error;
    }
  }
}

module.exports = new WhatsAppService();
