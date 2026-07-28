const farmerService = require("./farmer.service");
const whatsappService = require("./whatsapp.service");

class BroadcastService {
  async sendBroadcast({
    selection_type = "CUSTOM",
    farmer_ids = [],
    state_id,
    district_id,
    subdivision_id,
    template_name,
    language_code = "en_US",
    parameters = [],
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
        const response = await whatsappService.sendTemplateMessage(
          farmer.phone,
          template_name,
          language_code,
          parameters,
        );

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
