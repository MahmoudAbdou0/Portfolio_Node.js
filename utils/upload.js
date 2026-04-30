const multer = require("multer");

const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/profile");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const projectsStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/projects");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const skillsStorage = multer.diskStorage({
  destination: "uploads/skills",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const uploadProfile = multer({ storage: profileStorage });
const uploadProject = multer({ storage: projectsStorage });
const uploadSkill = multer({ storage: skillsStorage });

module.exports = {
  uploadProfile,
  uploadProject,
  uploadSkill,
};
