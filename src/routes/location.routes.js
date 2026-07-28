const express = require("express");
const router = express.Router();

const locationController = require("../controllers/location.controller");

router.get("/states", locationController.getStates);
router.get("/districts", locationController.getDistricts);
router.get("/subdivisions", locationController.getSubdivisions);

module.exports = router;
