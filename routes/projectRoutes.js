const express = require("express");
const { uploadProject } = require("../utils/upload");
const router = express.Router();

const {
  getAllProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getFeaturedProjects,
} = require("../controllers/projectController");

const upload = uploadProject.fields([
  { name: "coverImage", maxCount: 1 },
  { name: "galleryImages", maxCount: 5 },
]);

router.get("/", getAllProjects);
router.get("/featured", getFeaturedProjects);
router.get("/:id", getProject);

router.post("/", upload, createProject);
router.patch("/:id", upload, updateProject);
router.delete("/:id", deleteProject);

module.exports = router;
