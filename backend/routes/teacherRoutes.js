import express from "express";
import Teacher from "../models/Teacher.js";

const router = express.Router();

// TEST ROUTE (IMPORTANT)
router.get("/test", (req, res) => {
  res.send("Teacher route working");
});

// REGISTER TEACHER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, employeeId, subject } = req.body;

    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({ message: "Teacher already exists" });
    }

    const newTeacher = new Teacher({
      name,
      email,
      password,
      employeeId,
      subject
    });

    await newTeacher.save();

    res.status(201).json({ message: "Teacher registered successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN TEACHER
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const teacher = await Teacher.findOne({ email });

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    if (teacher.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.status(200).json({
      message: "Login successful",
      teacher: {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        subject: teacher.subject
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
