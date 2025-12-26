const express = require("express");
const { protect } = require("../middlewares/auth");
const { authorize } = require("../middlewares/role");

const {
  createTask,
  updateTaskStatus
} = require("../controllers/task");

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("company"),
  createTask
);

router.patch(
  "/:id/status",
  protect,
  authorize("employee"),
  updateTaskStatus
);

module.exports = router;
