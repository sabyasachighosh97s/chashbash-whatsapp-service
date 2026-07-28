const farmerService = require("../services/farmer.service");

const getFarmers = async (req, res) => {
  try {
    const farmers = await farmerService.getFarmers(req.query);

    return res.status(200).json({
      success: true,
      message: "Farmer list fetched successfully",
      data: farmers,
    });
  } catch (error) {
    console.error("Error fetching farmers:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch farmers",
      error: error.message,
    });
  }
};

module.exports = {
  getFarmers,
};
