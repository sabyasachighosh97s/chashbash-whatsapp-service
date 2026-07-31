require("dotenv").config();

const app = require("./src/app");
const env = require("./src/config/env.config");

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log("\n========================================");
  console.log("🚀 ChashBash WhatsApp Service Started");
  console.log("========================================");
  console.log(`Environment : ${env.NODE_ENV}`);
  console.log(`Port        : ${env.PORT}`);
  console.log(`Base URL    : ${env.BASE_URL}`);
  console.log(`Meta API    : ${env.META.VERSION}`);
  console.log(`Started At  : ${new Date().toISOString()}`);
  console.log("========================================\n");
});
