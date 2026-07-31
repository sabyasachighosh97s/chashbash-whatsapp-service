const farmerService = require("./farmer.service");
const whatsappService = require("./whatsapp.service");

class BroadcastService {
  async sendBroadcast({
    selection_type = "CUSTOM",
    farmer_ids = [],
    state_id,
    district_id,
    subdivision_id,

    message_type = "TEMPLATE",

    message,

    template_name,
    language_code = "en_US",
    parameters = [],

    media_url,
    caption,
    filename,
  }) {
    const farmers = await farmerService.getFarmersForBroadcast({
      selection_type,
      farmer_ids,
      state_id,
      district_id,
      subdivision_id,
    });

    let success = 0;
    let failed = 0;

    const results = [];

    for (const farmer of farmers) {
      try {
        const options = {
          type: message_type,
          phone: farmer.phone,
        };

        switch (message_type) {
          case "TEXT":
            options.message = message;
            break;

          case "TEMPLATE":
            options.templateName = template_name;
            options.languageCode = language_code;
            options.parameters = parameters;
            break;

          case "IMAGE":
            options.imageUrl = media_url;
            options.caption = caption;
            break;

          case "DOCUMENT":
            options.documentUrl = media_url;
            options.filename = filename;
            options.caption = caption;
            break;

          default:
            throw new Error(`Unsupported message type: ${message_type}`);
        }

        const response = await whatsappService.sendMessage(options);

        success++;

        results.push({
          farmerId: farmer.id,
          farmerName: farmer.name,
          phone: farmer.phone,
          status: "SUCCESS",
          messageId: response.messages?.[0]?.id,
        });
      } catch (error) {
        failed++;

        results.push({
          farmerId: farmer.id,
          farmerName: farmer.name,
          phone: farmer.phone,
          status: "FAILED",
          error: error.response?.data?.error?.message || error.message,
        });
      }
    }

    return {
      selection_type,
      total: farmers.length,
      success,
      failed,
      results,
    };
  }
}

module.exports = new BroadcastService();
