const env = require("./env.config");

const BACKEND_CONFIG = {
  BASE_URL: env.BASE_URL,

  LOCATIONS: {
    STATES: "/api/v1/locations/states",

    DISTRICTS: "/api/v1/locations/districts",

    SUBDIVISIONS: "/api/v1/locations/subdivisions",
  },

  FARMERS: {
    LIST: "/api/v1/farmers",
  },
};

module.exports = BACKEND_CONFIG;
