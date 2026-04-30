const mongoose = require("mongoose");

const socialLinksSchema = new mongoose.Schema(
  {
    github: {
      type: String,
      trim: true,
      match: [/^[a-zA-Z0-9-]+$/, "Invalid GitHub username"],
    },
    linkedin: {
      type: String,
      trim: true,
      match: [/^[a-zA-Z0-9-]+$/, "Invalid LinkedIn username"],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    whatsapp: {
      type: String,
      trim: true,
      match: [/^\+?\d{10,15}$/, "Invalid WhatsApp number"],
    },
  },
  { _id: false, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

const statsSchema = new mongoose.Schema(
  {
    yearsExperience: { type: Number, default: 2 },
    projectsCount: { type: Number, default: 10 },
    primaryStack: { type: String, default: "React" },
    openToRemote: { type: Boolean, default: true },
  },
  { _id: false },
);

const ctaButtonSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      maxLength: 20,
    },
    url: {
      type: String,
      required: true,
      trim: true,
      match: [/^https?:\/\/.+/, "Invalid URL"],
    },
    style: { type: String, enum: ["primary", "secondary"], default: "primary" },
  },
  { _id: false },
);

const profileSchema = new mongoose.Schema(
  {
    welcomeMsg: {
      type: String,
      required: [true, "Please provide your welcome msg!"],
      trim: true,
      maxLength: [30, "welcome msg must be less than or equal 30"],
      minLength: [5, "welcome msg must be greater than or equal 5"],
    },

    name: {
      type: String,
      required: [true, "Please provide your name!"],
      trim: true,
      maxLength: [30, "name must be less than or equal 30"],
      minLength: [5, "name must be greater than or equal 5"],
    },

    title: {
      type: String,
      required: [true, "Please provide your title!"],
      trim: true,
      maxLength: [30, "title must be less than or equal 30"],
      minLength: [5, "title must be greater than or equal 5"],
    },

    tagLine: {
      type: String,
      required: [true, "Please provide tagline!"],
      maxLength: [1000, "Tagline is too long"],
    },

    aboutParagraphs: {
      type: [String],
      required: [
        true,
        "Please provide at least one paragraph for about section",
      ],
      validate: {
        validator: (arr) => arr.length > 0,
        message: "About section must contain at least one paragraph",
      },
    },

    location: {
      type: String,
      trim: true,
      default: "Egypt",
    },

    avatar: {
      type: String,
      required: [true, "Please provide avatar!"],
    },

    socialLinks: socialLinksSchema,
    stats: statsSchema,

    skillsHighlight: [String], // ["React", "Angular", "Node.js"]

    ctas: [ctaButtonSchema],
  },
  {
    timestamps: true,
  },
);

// GitHub
socialLinksSchema.virtual("githubUrl").get(function () {
  if (!this.github) return null;
  return `https://github.com/${this.github}`;
});

// LinkedIn
socialLinksSchema.virtual("linkedinUrl").get(function () {
  if (!this.linkedin) return null;
  return `https://www.linkedin.com/in/${this.linkedin}/`;
});

// Email
socialLinksSchema.virtual("emailUrl").get(function () {
  if (!this.email) return null;
  return `mailto:${this.email}`;
});

// WhatsApp
socialLinksSchema.virtual("whatsappUrl").get(function () {
  if (!this.whatsapp) return null;
  return `https://wa.me/2${this.whatsapp}`;
});

const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;
