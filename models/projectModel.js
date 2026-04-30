const mongoose = require("mongoose");

const projectLinksSchema = new mongoose.Schema(
  {
    liveUrl: {
      type: String,
      validate: {
        validator: (v) => !v || /^https?:\/\/.+/.test(v),
        message: "Invalid live URL",
      },
    },

    githubUrl: {
      type: String,
      validate: {
        validator: (v) => !v || /^https?:\/\/.+/.test(v),
        message: "Invalid GitHub URL",
      },
    },

    demoVideoUrl: {
      type: String,
      validate: {
        validator: (v) => !v || /^https?:\/\/.+/.test(v),
        message: "Invalid demo video URL",
      },
    },
  },
  { _id: false },
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      unique: true,
      trim: true,
      minLength: [5, "Title too short"],
      maxLength: [100, "Title too long"],
    },

    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      minLength: [10, "Description too short"],
      maxLength: [1000, "Description too long"],
    },

    coverImage: {
      type: String,
      required: [true, "Cover image is required"],
    },

    galleryImages: {
      type: [String],
      default: [],
    },

    links: projectLinksSchema,

    tags: {
      type: [String],
      required: [true, "Please provide at least one tag"],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "Tags cannot be empty",
      },
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);


projectSchema.set('toJSON', { virtuals: true });
projectSchema.set('toObject', { virtuals: true });

projectSchema.virtual("coverImageUrl").get(function () {
  if (!this.coverImage) return null;

  return `http://localhost:3030/uploads/projects/${this.coverImage}`;
});


module.exports = mongoose.model("Project", projectSchema);
