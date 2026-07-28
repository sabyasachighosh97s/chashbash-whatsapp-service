const backendAPI = require("../integrations/backend.api");

const getStates = async () => {
  try {
    const response = await backendAPI.get("/api/v1/locations/states", {
      params: {
        lang_id: 1,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

const getDistricts = async (stateId) => {
  try {
    const response = await backendAPI.get("/api/v1/locations/districts", {
      params: {
        state_id: stateId,
        lang_id: 1,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

const getSubdivisions = async (districtId) => {
  try {
    const response = await backendAPI.get("/api/v1/locations/subdivisions", {
      params: {
        district_id: districtId,
        lang_id: 1,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getStates,
  getDistricts,
  getSubdivisions,
};
