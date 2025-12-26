const Company = require("../models/company");
const generateToken = require("../utils/generateToken");

exports.registerCompany = async (req, res) => {
  const { name, email, password } = req.body;

  const existingCompany = await Company.findOne({ email });
  if (existingCompany) {
    return res.status(400).json({ message: "Company already exists" });
  }

  const company = await Company.create({
    name,
    email,
    password
  });

  res.status(201).json({
    message: "Company registered",
    companyId: company._id
  });
};


exports.loginCompany = async (req, res) => {
  const { email, password } = req.body;

  const company = await Company.findOne({ email });
  if (!company || !(await company.matchPassword(password))) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials"
    });
  }

  const token = generateToken({
    id: company._id,
    role: "company",
    companyId: company._id
  });

  res.json({
    success: true,
    token
  });
};



