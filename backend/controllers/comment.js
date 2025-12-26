const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const taskId = req.params.taskId;
    const employeeId = req.employeeId;

    if (!text) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const comment = await Comment.create({
      text,
      task: taskId,
      employee: employeeId
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: "Failed to add comment" });
  }
};

exports.getTaskComments = async (req, res) => {
  try {
    const taskId = req.params.taskId;

    const comments = await Comment.find({ task: taskId })
      .populate("employee", "name email")
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch comments" });
  }
};
