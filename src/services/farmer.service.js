const backendAPI = require("../integrations/backend.api");

/**
 * Get farmers from Backend API
 */
const getFarmers = async (filters = {}) => {
  const response = await backendAPI.getFarmers({
    search: "",
    sort_order: "desc",
    page: 1,
    page_size: 10,
  });

  let result = response.items || [];

  // Normalize response
  result = result.map((farmer) => {
    const mobile = String(farmer.mobile || "").trim();

    return {
      id: farmer.id,
      name: farmer.name,
      phone: mobile.startsWith("91") ? mobile : `91${mobile}`,
      state_id: farmer.state_id,
      district_id: farmer.district_id,
      subdivision_id: farmer.subdivision_id,
    };
  });

  // Apply filters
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

  console.log(
    "Fetched Farmers:",
    result.map((f) => ({
      id: f.id,
      name: f.name,
      phone: f.phone,
    })),
  );

  return result;
};

/**
 * Get selected farmers
 */
const getFarmersByIds = async (farmerIds = []) => {
  const farmers = await getFarmers();

  return farmers.filter((farmer) => farmerIds.includes(farmer.id));
};

/**
 * Get farmers based on selection type
 */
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
