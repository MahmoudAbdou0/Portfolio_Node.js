const Contact = require("../models/contactModel");
const asyncHandler = require("../middlewares/asyncHandler");
const AppError = require("../utils/appError");

// @desc Create message (Public)
exports.createMessage = asyncHandler(async (req, res, next) => {
  const message = await Contact.create(req.body);

  res.status(201).json({
    status: "success",
    message: "Message sent successfully",
  });
});

// @desc Get all messages (Admin)
exports.getAllMessages = asyncHandler(async (req, res, next) => {
  const messages = await Contact.find().sort({ createdAt: -1 });

  res.json({
    status: "success",
    results: messages.length,
    data: messages,
  });
});

// @desc Get single message
exports.getMessage = asyncHandler(async (req, res, next) => {
  const message = await Contact.findById(req.params.id);

  if (!message) {
    throw new AppError("Message not found", 404);
  }

  res.json({ status: "success", data: message });
});

// @desc Mark as read
exports.markAsRead = asyncHandler(async (req, res, next) => {
  const message = await Contact.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { new: true },
  );

  if (!message) {
    throw new AppError("Message not found", 404);
  }

  res.json({ status: "success", data: message });
});

// @desc Delete message
exports.deleteMessage = asyncHandler(async (req, res, next) => {
  const message = await Contact.findByIdAndDelete(req.params.id);

  if (!message) {
    throw new AppError("Message not found", 404);
  }

  res
    .status(204)
    .json({ status: "success", message: "Message deleted successfully" });
});
