const express = require("express");
const {
  loginEmployee
} = require("../controllers/employee");

const {
  getEmployeeTasks
} = require("../controllers/task");

const router = express.Router();

// auth
router.post("/login", loginEmployee);

// tasks
router.get("/task", getEmployeeTasks);

module.exports = router;
