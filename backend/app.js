const express = require("express");
const ErrorHandler = require("./middlewares/error");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const path = require("path");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

//import routes
const companyRoutes = require("./routes/company");
const employeeRoutes = require("./routes/employee");
const taskRoutes = require("./routes/task");
const commentRoutes = require("./routes/comment");

//using routes
app.use("/api/v2/company", companyRoutes);
app.use("/api/v2/employee", employeeRoutes);
app.use("/api/v2/task", taskRoutes);
app.use("/api/v2/comment", commentRoutes);

// app.use("/", express.static(path.join(__dirname, "./uploads")));
app.use("/test", (req, res) => {
  res.send("Hello world!");
});

//it's for error handling
app.use(ErrorHandler);

module.exports = app;
