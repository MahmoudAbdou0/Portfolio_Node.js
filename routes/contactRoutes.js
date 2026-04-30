const express = require("express");
const router = express.Router();

const {
  createMessage,
  getAllMessages,
  getMessage,
  markAsRead,
  deleteMessage,
} = require("../controllers/contactController");

//  Public Route For Any User
router.post("/", createMessage);

//  Dashboard Routes
router.get("/", getAllMessages);
router.get("/:id", getMessage);

router.patch("/:id/read", markAsRead);
router.delete("/:id", deleteMessage);

module.exports = router;
