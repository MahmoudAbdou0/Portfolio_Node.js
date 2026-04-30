const Profile = require("../models/profileModel");
const asyncHandler = require("../middlewares/asyncHandler");

// @desc Get profile
exports.getProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne();
  res.json({ status: "success", data: profile });
});

// @desc Create or Update profile
exports.upsertProfile = asyncHandler(async (req, res, next) => {
  const avatar = req?.file?.filename;
  const data = { ...req.body, ...(avatar && { avatar }) };

  let profile = await Profile.findOne();

  if (profile) {
    profile = await Profile.findByIdAndUpdate(profile._id, data, {
      new: true,
      runValidators: true,
    });
  } else {
    profile = await Profile.create(data);
  }

  res.json({ status: "success", data: profile });
});
