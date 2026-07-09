const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const whatsappRoutes = require("./routes/whatsapp.routes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/", healthRoutes);
app.use("/api/v1/whatsapp", whatsappRoutes);

module.exports = app;
