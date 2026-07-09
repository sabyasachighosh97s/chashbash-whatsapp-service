const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    service: "ChashBash WhatsApp Service",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  healthCheck,
};
