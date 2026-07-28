const whatsappService = require("../services/whatsapp.service");

exports.verifyWebhook = (req, res) => {
  console.log("===== VERIFY WEBHOOK HIT =====");
  console.log(req.query);

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.WEBHOOK_VERIFY_TOKEN) {
    console.log("Webhook Verified Successfully");
    return res.status(200).send(challenge);
  }

  console.log("Verification Failed");
  return res.sendStatus(403);
};

exports.receiveWebhook = (req, res) => {
  console.log("========== WEBHOOK HIT ==========");
  console.log(JSON.stringify(req.body, null, 2));
  const body = req.body;

  if (body.object !== "whatsapp_business_account") {
    return res.sendStatus(404);
  }

  const change = body.entry?.[0]?.changes?.[0];

  if (!change || change.field !== "messages") {
    return res.sendStatus(200);
  }

  const value = change.value;

  // Incoming User Message
  if (value.messages) {
    console.log("Incoming Message Event");

    const message = value.messages[0];

    whatsappService.processIncomingMessage(message);

    return res.sendStatus(200);
  }

  // Message Status (sent, delivered, read)
  if (value.statuses) {
    console.log("Message Status Event");

    console.log(JSON.stringify(value.statuses, null, 2));

    return res.sendStatus(200);
  }

  console.log("Unknown Event");

  return res.sendStatus(200);
};
