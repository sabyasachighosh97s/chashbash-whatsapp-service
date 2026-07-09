const whatsappService = require("../services/whatsapp.service");

class WhatsAppController {
  async send(req, res) {
    try {
      const { phone } = req.body;

      const response = await whatsappService.sendTemplateMessage(phone);

      return res.status(200).json({
        success: true,

        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,

        message: error.message,
      });
    }
  }
}

module.exports = new WhatsAppController();
