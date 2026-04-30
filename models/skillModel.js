const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide skill name!"],
      unique: true,
      trim: true,
      // set: (value) =>
      //   value.charAt(0).toUpperCase() + value.slice(1).toLowerCase(),
      maxLength: [15, "Skill name must be less than or equal 15"],
      minLength: [2, "Skill name must be greater than or equal 2"],
    },

    icon: {
      type: String,
      required: [true, "Please provide skill icon!"],
    },

    category: {
      type: String,
      enum: ["frontend", "backend", "tools"],
      required: true,
    },

    stage: {
      type: String,
      enum: ["known", "learning"],
      default: "known",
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

skillSchema.set('toJSON', { virtuals: true });
skillSchema.set('toObject', { virtuals: true });

skillSchema.virtual("iconUrl").get(function () {
  if (!this.icon) return null;

  return `http://localhost:3030/uploads/skills/${this.icon}`;
});

const Skill = mongoose.model("Skill", skillSchema);

module.exports = Skill;
