const backendAPI = require("../integrations/backend.api");

const getStates = async () => {
  return await backendAPI.getStates();
};

const getDistricts = async (stateId) => {
  return await backendAPI.getDistricts(stateId);
};

const getSubdivisions = async (districtId) => {
  return await backendAPI.getSubdivisions(districtId);
};

module.exports = {
  getStates,
  getDistricts,
  getSubdivisions,
};
