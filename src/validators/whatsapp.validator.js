const validateBroadcastRequest = (req) => {
  const {
    selection_type,
    farmer_ids,
    state_id,
    district_id,
    subdivision_id,
    template_name,
  } = req.body;

  if (!selection_type) {
    return "selection_type is required.";
  }

  const validSelectionTypes = [
    "ALL",
    "STATE",
    "DISTRICT",
    "SUBDIVISION",
    "CUSTOM",
  ];

  if (!validSelectionTypes.includes(selection_type)) {
    return "Invalid selection_type.";
  }

  if (!template_name) {
    return "template_name is required.";
  }

  switch (selection_type) {
    case "ALL":
      break;

    case "STATE":
      if (!state_id) {
        return "state_id is required for STATE selection.";
      }
      break;

    case "DISTRICT":
      if (!state_id) {
        return "state_id is required for DISTRICT selection.";
      }

      if (!district_id) {
        return "district_id is required for DISTRICT selection.";
      }
      break;

    case "SUBDIVISION":
      if (!state_id) {
        return "state_id is required for SUBDIVISION selection.";
      }

      if (!district_id) {
        return "district_id is required for SUBDIVISION selection.";
      }

      if (!subdivision_id) {
        return "subdivision_id is required for SUBDIVISION selection.";
      }
      break;

    case "CUSTOM":
      if (!Array.isArray(farmer_ids) || farmer_ids.length === 0) {
        return "farmer_ids is required for CUSTOM selection.";
      }
      break;
  }

  return null;
};

module.exports = {
  validateBroadcastRequest,
};
