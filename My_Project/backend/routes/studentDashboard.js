
import express from "express";
import auth from "../middleware/authMiddleware.js";
const router = express.Router();


router.get("/dashboard", auth, (req, res) => {
  res.json({ msg: "Welcome to Student Dashboard", studentId: req.student.id });
});

export default router;
