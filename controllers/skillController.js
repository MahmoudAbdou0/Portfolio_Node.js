const Skill = require("../models/skillModel");
const asyncHandler = require("../middlewares/asyncHandler");

// Get all skills
exports.getAllSkills = asyncHandler(async (req, res, next) => {
  const skills = await Skill.find().sort({ order: -1 });
  res.json({ status: "success", data: skills });
});

// Get featured skills
exports.getFeaturedSkills = asyncHandler(async (req, res, next) => {
  const skills = await Skill.find({ isFeatured: true });
  res.json({ status: "success", data: skills });
});

// Get by category
exports.getSkillsByCategory = asyncHandler(async (req, res, next) => {
  const skills = await Skill.find({ category: req.params.category });
  res.json({ status: "success", data: skills });
});

// Create
exports.createSkill = asyncHandler(async (req, res, next) => {
  const icon = req?.file?.filename;
  const data = { ...req.body, icon };
  const skill = await Skill.create(data);
  res.status(201).json({ status: "success", data: skill });
});

// Update
exports.updateSkill = asyncHandler(async (req, res, next) => {
  const icon = req?.file?.filename;
  const data = { ...req.body, icon };
  const skill = await Skill.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });

  if (!skill) throw new Error("Skill not found");

  res.json({ status: "success", data: skill });
});

// Delete
exports.deleteSkill = asyncHandler(async (req, res, next) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) throw new Error("Skill not found");

  res.status(204).json({ status: "success", data: skill });
});
