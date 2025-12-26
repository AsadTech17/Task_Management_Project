const Task = require("../models/task");

exports.createTask = async (req, res) => {
  const { title, description, assignedTo } = req.body;

  const task = await Task.create({
    title,
    description,
    assignedTo,
    company: req.user.companyId,
  });

  res.status(201).json({
    success: true,
    task,
  });
};

exports.getEmployeeTasks = async (req, res) => {
  const employeeId = req.employeeId;

  const tasks = await Task.find({ assignedTo: employeeId });
  res.json(tasks);
};

exports.updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const taskId = req.params.id;

  const task = await Task.findByIdAndUpdate(taskId, { status }, { new: true });

  res.json(task);
};

exports.getAllCompanyTasks = async (req, res) => {
  const companyId = req.companyId;

  const tasks = await Task.find({ company: companyId });
  res.json(tasks);
};
