const locationService = require("../services/location.service");

const getStates = async (req, res) => {
  try {
    const states = await locationService.getStates();

    return res.status(200).json({
      success: true,
      message: "State list fetched successfully",
      data: states,
    });
  } catch (error) {
    console.error("Error fetching states:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch state list",
      error: error.message,
    });
  }
};

const getDistricts = async (req, res) => {
  try {
    const { state_id } = req.query;

    const districts = await locationService.getDistricts(state_id);

    return res.status(200).json({
      success: true,
      message: "District list fetched successfully",
      data: districts,
    });
  } catch (error) {
    console.error("Error fetching districts:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch district list",
      error: error.message,
    });
  }
};

const getSubdivisions = async (req, res) => {
  try {
    const { district_id } = req.query;

    const subdivisions = await locationService.getSubdivisions(district_id);

    return res.status(200).json({
      success: true,
      message: "Subdivision list fetched successfully",
      data: subdivisions,
    });
  } catch (error) {
    console.error("Error fetching subdivisions:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch subdivision list",
      error: error.message,
    });
  }
};

module.exports = {
  getStates,
  getDistricts,
  getSubdivisions,
};
