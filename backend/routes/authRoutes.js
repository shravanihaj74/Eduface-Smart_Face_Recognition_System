import express from "express";
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// ------------------------------
// STUDENT LOGIN
// ------------------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check email exists
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ msg: "Student not found" });
    }

    // 2️⃣ Check password
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid password" });
    }

    // 3️⃣ Create token
    const token = jwt.sign(
      { id: student._id, email: student.email },
      "secretKey123",
      { expiresIn: "2h" }
    );

    // 4️⃣ Send full student data
    res.json({
      msg: "Login successful",
      token,
      student: {
        name: student.name,        // ⭐ IMPORTANT
        email: student.email,
        rollNo: student.rollNo,
        division: student.division,
        _id: student._id
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Login error" });
  }
});


export default router;
