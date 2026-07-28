const axios = require("axios");

class WhatsAppService {
  /**
   * Process incoming webhook message
   */
  async processIncomingMessage(message) {
    switch (message.type) {
      case "text":
        await this.handleTextMessage(message);
        break;

      default:
        console.log(`Unsupported message type: ${message.type}`);
    }
  }

  /**
   * Handle incoming text message
   */
  async handleTextMessage(message) {
    console.log("\n========== TEXT MESSAGE ==========");

    console.log("From      :", message.from);
    console.log("Message   :", message.text?.body);
    console.log("Type      :", message.type);
    console.log("Message ID:", message.id);
    console.log("Timestamp :", message.timestamp);

    console.log("==================================\n");

    // Auto Reply later
    // await this.sendTextMessage(message.from, "Thank you for contacting ChashBash.");
  }

  /**
   * Send normal text message
   */
  async sendTextMessage(phoneNumber, message) {
    const payload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: phoneNumber,
      type: "text",
      text: {
        body: message,
      },
    };

    return this.sendRequest(payload);
  }

  /**
   * Send WhatsApp Template Message
   */
  async sendTemplateMessage(
    phoneNumber,
    templateName,
    languageCode = "en",
    parameters = [],
  ) {
    const payload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: phoneNumber,
      type: "template",
      template: {
        name: templateName,
        language: {
          code: languageCode,
        },
      },
    };

    // Template variables
    if (parameters.length > 0) {
      payload.template.components = [
        {
          type: "body",
          parameters: parameters.map((value) => ({
            type: "text",
            text: value,
          })),
        },
      ];
    }

    return this.sendRequest(payload);
  }

  /**
   * Common Meta API request method
   * Every outgoing message will use this method.
   */
  async sendRequest(payload) {
    try {
      const url = `https://graph.facebook.com/${process.env.META_API_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`;
      console.log("========== REQUEST ==========");
      console.log(JSON.stringify(payload, null, 2));
      console.log("=============================");
      console.log("URL:", url);
      console.log("PHONE_NUMBER_ID:", process.env.PHONE_NUMBER_ID);
      console.log("META_API_VERSION:", process.env.META_API_VERSION);
      const response = await axios.post(url, payload, {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      });

      console.log("==================================");
      console.log("Message Sent Successfully");
      console.log("Message ID:", response.data.messages?.[0]?.id);
      console.log("==================================");

      return response.data;
    } catch (error) {
      console.error("\n========== META API ERROR ==========");

      if (error.response) {
        console.error(JSON.stringify(error.response.data, null, 2));
      } else {
        console.error(error.message);
      }

      console.error("====================================\n");

      throw error;
    }
  }
}

module.exports = new WhatsAppService();
