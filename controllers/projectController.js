const Project = require("../models/projectModel");
const asyncHandler = require("../middlewares/asyncHandler");

// @desc Get all projects
exports.getAllProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ order: -1 });
  res.json({ status: "success", results: projects.length, data: projects });
});

// @desc Get featured projects
exports.getFeaturedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ isFeatured: true }).sort({ order: -1 });
  res.json({ status: "success", data: projects });
});

// @desc Get single project
exports.getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw new Error("Project not found");

  res.json({ status: "success", data: project });
});

// @desc Create project
exports.createProject = asyncHandler(async (req, res) => {
  const coverImage = req.files?.coverImage?.[0]?.filename;

  const galleryImages =
    req.files?.galleryImages?.map((file) => file.filename) || [];

  const data = {
    ...req.body,
    coverImage,
    galleryImages,
  };

  const project = await Project.create(data);
  res.status(201).json({ status: "success", data: project });
});

// @desc Update project
exports.updateProject = asyncHandler(async (req, res) => {
  // 1. Handle files
  const coverImage = req.files?.coverImage?.[0]?.filename;

  const galleryImages = req.files?.galleryImages?.map((file) => file.filename);

  // 2. Build update object
  const data = {
    ...req.body,
    ...(coverImage && { coverImage }),
    ...(galleryImages && galleryImages.length > 0 && { galleryImages }),
  };

  // 3. Update
  const project = await Project.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });

  if (!project) throw new Error("Project not found");

  res.json({
    status: "success",
    data: project,
  });
});

// @desc Delete project
exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) throw new Error("Project not found");

  res.status(204).json({ status: "success", data: project });
});
