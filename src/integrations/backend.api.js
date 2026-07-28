const axios = require("axios");
const BACKEND_CONFIG = require("../config/backend.config");

const backendAPI = axios.create({
  baseURL: process.env.BACKEND_BASE_URL,
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${process.env.BACKEND_TOKEN}`,
    "Content-Type": "application/json",
  },
});

module.exports = backendAPI;
