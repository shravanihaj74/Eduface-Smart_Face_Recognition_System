import express from "express";
import mongoose from "mongoose";
import cors from "cors";


import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import dashboardRoutes from "./routes/studentDashboard.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";

const app = express();

// Middlewares
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cors());


// Routes
app.use("/api/auth", authRoutes);        // login only
app.use("/api/student", studentRoutes);  // register here
app.use("/api/student", dashboardRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/teachers", teacherRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/eduface")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

app.get("/", (req, res) => {
  res.send("Backend running...");
});

app.listen(5000, "0.0.0.0", () => {console.log("Server running on port 5000")});
