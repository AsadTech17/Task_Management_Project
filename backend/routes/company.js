const express = require("express");
const { protect } = require("../middlewares/auth");
const { authorize } = require("../middlewares/role");

const {
  registerCompany,
  loginCompany
} = require("../controllers/company");

const {
  createEmployee
} = require("../controllers/employee");

const {
  getAllCompanyTasks
} = require("../controllers/task");

const router = express.Router();

// auth
router.post("/register", registerCompany);
router.post("/login", loginCompany);

// employee management
router.post(
  "/employees",
  protect,
  authorize("company"),
  createEmployee
);

// tasks
router.get("/task", getAllCompanyTasks);

module.exports = router;
