const getFarmers = async (filters = {}) => {
  const farmers = [
    {
      id: "F001",
      name: "Rahul Das",
      phone: "919876543210",
      state_id: "WB",
      district_id: "KOL",
      subdivision_id: "B1",
    },
    {
      id: "F002",
      name: "Suman Roy",
      phone: "919812345678",
      state_id: "WB",
      district_id: "HWH",
      subdivision_id: "B2",
    },
    {
      id: "F003",
      name: "Amit Das",
      phone: "919845612378",
      state_id: "OD",
      district_id: "BBS",
      subdivision_id: "B3",
    },
    {
      id: "F004",
      name: "Rakesh Roy",
      phone: "919888888888",
      state_id: "WB",
      district_id: "KOL",
      subdivision_id: "B1",
    },
  ];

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
  const farmers = [
    {
      id: "F001",
      name: "Rahul Das",
      phone: "919876543210",
      state_id: "WB",
      district_id: "KOL",
      subdivision_id: "B1",
    },
    {
      id: "F002",
      name: "Suman Roy",
      phone: "919812345678",
      state_id: "WB",
      district_id: "HWH",
      subdivision_id: "B2",
    },
    {
      id: "F003",
      name: "Amit Das",
      phone: "919845612378",
      state_id: "OD",
      district_id: "BBS",
      subdivision_id: "B3",
    },
    {
      id: "F004",
      name: "Rakesh Roy",
      phone: "919888888888",
      state_id: "WB",
      district_id: "KOL",
      subdivision_id: "B1",
    },
  ];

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
