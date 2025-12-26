const express = require("express");
const {
  addComment,
  getTaskComments
} = require("../controllers/comment");

const router = express.Router();

// comments
router.post("/:taskId", addComment);
router.get("/:taskId", getTaskComments);

module.exports = router;
