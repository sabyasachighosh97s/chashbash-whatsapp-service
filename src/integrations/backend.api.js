const axios = require("axios");
const BACKEND_CONFIG = require("../config/backend.config");
const env = require("../config/env.config");

const backendAPI = axios.create({
  baseURL: env.BASE_URL,
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${env.BACKEND.TOKEN}`,
    "Content-Type": "application/json",
  },
});

const getStates = async () => {
  const response = await backendAPI.get(BACKEND_CONFIG.LOCATIONS.STATES, {
    params: {
      lang_id: 1,
    },
  });

  return response.data;
};

const getDistricts = async (state_id) => {
  const response = await backendAPI.get(BACKEND_CONFIG.LOCATIONS.DISTRICTS, {
    params: {
      state_id,
      lang_id: 1,
    },
  });

  return response.data;
};

const getSubdivisions = async (district_id) => {
  const response = await backendAPI.get(BACKEND_CONFIG.LOCATIONS.SUBDIVISIONS, {
    params: {
      district_id,
      lang_id: 1,
    },
  });

  return response.data;
};

const getFarmers = async (filters = {}) => {
  const response = await backendAPI.get(BACKEND_CONFIG.FARMERS.LIST, {
    params: filters,
  });

  return response.data;
};

module.exports = {
  getStates,
  getDistricts,
  getSubdivisions,
  getFarmers,
};
