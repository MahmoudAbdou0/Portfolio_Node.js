// TODO: IMPLEMENT LATER

const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Please provide your email!"],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      maxLength: [20, "Password must be less than or equal 20"],
      minLength: [8, "Password must be greater than or equal 8"],
      select: false, // never show it in any output
    },
  },
  { timestamps: true },
);

const Auth = mongoose.model("Auth", authSchema);

module.exports = Auth;
