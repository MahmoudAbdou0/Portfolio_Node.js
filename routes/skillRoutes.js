const express = require("express");
const { uploadSkill } = require("../utils/upload");
const router = express.Router();

const {
  getAllSkills,
  getFeaturedSkills,
  getSkillsByCategory,
  createSkill,
  updateSkill,
  deleteSkill,
} = require("../controllers/skillController");

router.get("/", getAllSkills);
router.get("/featured", getFeaturedSkills);
router.get("/:category", getSkillsByCategory);

router.post("/", uploadSkill.single("icon"), createSkill);
router.patch("/:id", uploadSkill.single("icon"), updateSkill);
router.delete("/:id", deleteSkill);

module.exports = router;
