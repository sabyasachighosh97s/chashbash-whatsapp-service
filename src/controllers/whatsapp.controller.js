const broadcastService = require("../services/broadcast.service");
const whatsappService = require("../services/whatsapp.service");
const {
  validateBroadcastRequest,
} = require("../validators/whatsapp.validator");
const { successResponse, errorResponse } = require("../utils/response.util");

class WhatsAppController {
  async broadcast(req, res) {
    try {
      const validationError = validateBroadcastRequest(req);

      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const result = await broadcastService.sendBroadcast(req.body);

      return successResponse(res, "Broadcast completed successfully", result);
    } catch (error) {
      console.error(error);

      return errorResponse(res, error.message, 500);
    }
  }

  async send(req, res) {
    try {
      const { phoneNumber, message } = req.body;

      if (!phoneNumber || !message) {
        return res.status(400).json({
          success: false,
          message: "phoneNumber and message are required.",
        });
      }

      const response = await whatsappService.sendTextMessage(
        phoneNumber,
        message,
      );

      return res.status(200).json({
        success: true,
        message: "Message sent successfully",
        data: response,
      });
    } catch (error) {
      console.error("Send Error:", error);

      return res.status(500).json({
        success: false,
        message: error.response?.data || error.message,
      });
    }
  }

 async registrationSuccess(req, res) {
  try {
    const { phoneNumber, farmerName } = req.body;

    // ========================================
    // DEBUG - REGISTRATION WHATSAPP API
    // ========================================
    console.log("========================================");
    console.log("REGISTRATION WHATSAPP API HIT");
    console.log(
      "Request Body:",
      JSON.stringify(req.body, null, 2),
    );
    console.log("Phone Number:", phoneNumber);
    console.log("Farmer Name:", farmerName);
    console.log("========================================");

    if (!phoneNumber || !farmerName) {
      return res.status(400).json({
        success: false,
        message: "phoneNumber and farmerName are required.",
      });
    }

    const response =
      await whatsappService.sendRegistrationSuccessMessage(
        phoneNumber,
        farmerName,
      );

    // ========================================
    // DEBUG - WHATSAPP RESPONSE
    // ========================================
    console.log("========================================");
    console.log("REGISTRATION WHATSAPP SEND SUCCESS");
    console.log(
      "WhatsApp Response:",
      JSON.stringify(response, null, 2),
    );
    console.log("========================================");

    return res.status(200).json({
      success: true,
      message:
        "Registration success WhatsApp message sent successfully",
      data: response,
    });
  } catch (error) {
    console.error("========================================");
    console.error("Registration WhatsApp Error:");
    console.error(error.response?.data || error.message);
    console.error("========================================");

    return res.status(500).json({
      success: false,
      message:
        error.response?.data?.error?.message ||
        error.message,
    });
  }
}
}

module.exports = new WhatsAppController();
