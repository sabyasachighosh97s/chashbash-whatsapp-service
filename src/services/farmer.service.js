const farmers = require("../data/farmers");

const getFarmers = async (filters = {}) => {
  let result = [...farmers];

  if (filters.state_id) {
    result = result.filter((farmer) => farmer.state_id === filters.state_id);
  }

  if (filters.district_id) {
    result = result.filter(
      (farmer) => farmer.district_id === filters.district_id,
    );
  }

  if (filters.subdivision_id) {
    result = result.filter(
      (farmer) => farmer.subdivision_id === filters.subdivision_id,
    );
  }

  return result;
};

const getFarmersByIds = async (farmerIds = []) => {
  return farmers.filter((farmer) => farmerIds.includes(farmer.id));
};

const getFarmersForBroadcast = async ({
  selection_type,
  farmer_ids = [],
  state_id,
  district_id,
  subdivision_id,
}) => {
  switch (selection_type) {
    case "ALL":
      return getFarmers();

    case "STATE":
      return getFarmers({
        state_id,
      });

    case "DISTRICT":
      return getFarmers({
        state_id,
        district_id,
      });

    case "SUBDIVISION":
      return getFarmers({
        state_id,
        district_id,
        subdivision_id,
      });

    case "CUSTOM":
    default:
      return getFarmersByIds(farmer_ids);
  }
};

module.exports = {
  getFarmers,
  getFarmersByIds,
  getFarmersForBroadcast,
};
