const axios = require("axios");
const META_CONFIG = require("../config/meta.config");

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
   * Send WhatsApp Image Message
   */
  async sendImageMessage(phoneNumber, imageUrl, caption = "") {
    const payload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: phoneNumber,
      type: "image",
      image: {
        link: imageUrl,
      },
    };

    if (caption) {
      payload.image.caption = caption;
    }

    return this.sendRequest(payload);
  }

  /**
   * Send WhatsApp Document Message
   */
  async sendDocumentMessage(
    phoneNumber,
    documentUrl,
    filename = "",
    caption = "",
  ) {
    const payload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: phoneNumber,
      type: "document",
      document: {
        link: documentUrl,
      },
    };

    if (filename) {
      payload.document.filename = filename;
    }

    if (caption) {
      payload.document.caption = caption;
    }

    return this.sendRequest(payload);
  }

  /**
   * Universal Message Dispatcher
   * Decides which WhatsApp message method to use.
   */
  async sendMessage(options) {
    const {
      type,
      phone,
      message,
      templateName,
      languageCode = "en_US",
      parameters = [],
      imageUrl,
      documentUrl,
      caption,
      filename,
    } = options;

    switch (type) {
      case "TEXT":
        return this.sendTextMessage(phone, message);

      case "TEMPLATE":
        return this.sendTemplateMessage(
          phone,
          templateName,
          languageCode,
          parameters,
        );

      case "IMAGE":
        return this.sendImageMessage(phone, imageUrl, caption);

      case "DOCUMENT":
        return this.sendDocumentMessage(phone, documentUrl, filename, caption);

      default:
        throw new Error(`Unsupported message type: ${type}`);
    }
  }
  /**
   * Common Meta API request method
   * Every outgoing message will use this method.
   */
  async sendRequest(payload) {
    try {
      const url = `https://graph.facebook.com/${META_CONFIG.API_VERSION}/${META_CONFIG.PHONE_NUMBER_ID}/messages`;
      console.log("========== REQUEST ==========");
      console.log(JSON.stringify(payload, null, 2));
      console.log("=============================");
      console.log("URL:", url);
      console.log("PHONE_NUMBER_ID:", META_CONFIG.PHONE_NUMBER_ID);
      console.log("PHONE_NUMBER_ID =", process.env.PHONE_NUMBER_ID);
      console.log(
        "TOKEN =",
        process.env.WHATSAPP_ACCESS_TOKEN.substring(0, 20),
      );
      console.log("META_API_VERSION:", META_CONFIG.API_VERSION);
      const response = await axios.post(url, payload, {
        headers: {
          Authorization: `Bearer ${META_CONFIG.ACCESS_TOKEN}`,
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
