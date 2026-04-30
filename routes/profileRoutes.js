const express = require("express");
const { uploadProfile } = require("../utils/upload");
const router = express.Router();

const {
  getProfile,
  upsertProfile,
} = require("../controllers/profileController");

router.get("/", getProfile);
router.post("/", uploadProfile.single("avatar"), upsertProfile); // create or update

module.exports = router;
