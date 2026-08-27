const express = require("express");

const router = express.Router();

const whatsappController = require("../controllers/whatsapp.controller");

router.post("/send", whatsappController.send);

router.post("/broadcast", whatsappController.broadcast);

router.post(
  "/registration-success",
  whatsappController.registrationSuccess.bind(whatsappController),
);

module.exports = router;
