const Employee = require("../models/employee");
const generateToken = require("../utils/generateToken");

exports.createEmployee = async (req, res) => {
  const { name, email, password } = req.body;
  const companyId  = req.companyId; // from auth later

  const existingEmployee = await Employee.findOne({
    email,
    company: companyId
  });

  if (existingEmployee) {
    return res.status(400).json({ message: "Employee already exists" });
  }

  const employee = await Employee.create({
    name,
    email,
    password,
    company: companyId
  });

  res.status(201).json({
    message: "Employee created",
    employeeId: employee._id
  });
};


exports.loginEmployee = async (req, res) => {
  const { email, password } = req.body;

  const employee = await Employee.findOne({ email });
  if (!employee || !(await employee.matchPassword(password))) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials"
    });
  }

  const token = generateToken({
    id: employee._id,
    role: "employee",
    companyId: employee.company
  });

  res.json({
    success: true,
    token
  });
};





