const express = require("express");
const cors = require("cors");
const healthRoutes = require("./routes/health.routes");
const whatsappRoutes = require("./routes/whatsapp.routes");
const app = express();
const webhookRoutes = require("./routes/webhook.routes");
const locationRoutes = require("./routes/location.routes");
const farmerRoutes = require("./routes/farmer.routes");
const uploadRoutes = require("./routes/upload.routes");
const path = require("path");

app.use(cors());
app.use(express.json());

app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/whatsapp", whatsappRoutes);
app.use("/webhook", webhookRoutes);
app.use("/api/v1/locations", locationRoutes);
app.use("/api/v1/farmers", farmerRoutes);
app.use("/api/v1/upload", uploadRoutes);

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

module.exports = app;
