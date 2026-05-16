import express from "express";
import fs from "fs";
import path from "path";
import Attendance from "../models/Attendance.js";
import { spawn } from "child_process";
import Student from "../models/Student.js";

const router = express.Router();

/* ===============================
   ✅ MARK ATTENDANCE
================================ */
router.post("/mark", async (req, res) => {
  try {
    const { faceImage } = req.body;

    if (!faceImage) {
      return res.status(400).json({ message: "No face image received!" });
    }

    // ----------------------------
    // Save captured image
    // ----------------------------
    const imgData = faceImage.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(imgData, "base64");

    if (!fs.existsSync("temp")) fs.mkdirSync("temp");

    const liveImagePath = path.join("temp", "live.jpg");
    fs.writeFileSync(liveImagePath, buffer);

    // ----------------------------
    // Call Python face recognition
    // ----------------------------
    const python = spawn("python", [
      "./face_recognition/recognize_from_folder.py",
      liveImagePath,
      "./known_faces"
    ]);

    let pythonOutput = "";

    python.stdout.on("data", (data) => {
      pythonOutput += data.toString();
    });

    python.stdout.on("close", async () => {
      let output;

      try {
        output = JSON.parse(pythonOutput.trim());
      } catch (err) {
        return res.status(500).json({
          message: "Invalid response from face recognition"
        });
      }

      // ⬇️ NOW SAFE TO USE output.rollNo


      // ----------------------------
      // STRICT VALIDATION
      // ----------------------------
      if (!output.rollNo || output.rollNo === "Unknown") {
        return res.status(400).json({
          message: "Roll number not detected from face recognition"
        });
      }
      const rollNo = Number(output.rollNo);
      // ----------------------------
      // DATE AS STRING (YYYY-MM-DD)
      // ----------------------------
      const today = new Date().toLocaleDateString("en-CA"); 
      // example: "2025-12-27"

      // ----------------------------
      // SAVE ATTENDANCE (PRESENT ONLY)
      // ----------------------------
      const existing = await Attendance.findOne({
        rollNo,
        date: today
      });

      if (existing) {
        return res.status(400).json({
          message: "Attendance already marked"
        });
      }

      await Attendance.create({
        rollNo,
        date: today,
        status: "Present"
      });

      res.json({ message: "Attendance marked successfully" });

    });

    python.stderr.on("data", (err) => {
      console.error("Python error:", err.toString());
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Attendance failed" });
  }
});

// ===============================
// ✅ AUTO MARK ABSENT
// ===============================
router.post("/auto-absent", async (req, res) => {
  try {
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

    // 1️⃣ Get all students
    const students = await Student.find({}, "rollNo");

    // 2️⃣ Get present students for today
    const presentRecords = await Attendance.find({
      date: today,
      status: "Present"
    });

    const presentRollNos = presentRecords.map(r => r.rollNo);

    // 3️⃣ Find absent students
    const absentStudents = students.filter(
      s => !presentRollNos.includes(s.rollNo)
    );

    // 4️⃣ Prepare absent entries
    const absentEntries = absentStudents.map(s => ({
      rollNo: s.rollNo,
      date: today,
      status: "Absent"
    }));

    // 5️⃣ Insert absentees
    if (absentEntries.length > 0) {
      await Attendance.insertMany(absentEntries, { ordered: false });
    }

    res.json({
      message: "Absent students marked successfully",
      absentCount: absentEntries.length
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Auto absent failed" });
  }
});

router.post("/finalize-absent", async (req, res) => {
  try {
    const students = await Student.find({}, "rollNo");

    for (let s of students) {
      const exists = await Attendance.findOne({ rollNo: s.rollNo });
      if (!exists) {
        await Attendance.create({
          rollNo: s.rollNo,
          status: "Absent",
          date: new Date()
        });
      }
    }

    res.json({ message: "All absentees finalized" });
  } catch (err) {
    res.status(500).json({ message: "Finalize failed" });
  }
});




/* ===============================
   ✅ GET ATTENDANCE FOR DASHBOARD
================================ */
router.get("/student/:rollNo", async (req, res) => {
  try {
    const records = await Attendance.find({ rollNo: req.params.rollNo });

    const events = records.map(r => ({
      title: r.status,     // "Present"
      start: r.date        // "YYYY-MM-DD"
    }));

    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance" });
  }
});

/* ===============================
   ✅ DOWNLOAD ATTENDANCE (CSV)
================================ */
router.get("/download/:rollNo", async (req, res) => {
  try {
    const { rollNo } = req.params;

    const records = await Attendance.find({ rollNo });

    let csv = "Date,Status\n";
    records.forEach(r => {
      csv += `${r.date},${r.status}\n`;
    });

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=attendance_${rollNo}.csv`
    );

    res.send(csv);

  } catch (err) {
    console.error("❌ DOWNLOAD ERROR:", err);
    res.status(500).json({ message: "Download failed" });
  }
});




// // ✅ DOWNLOAD ALL STUDENTS ATTENDANCE
// router.get("/download-all", async (req, res) => {
//   try {
//     const records = await Attendance.find().populate("studentId");

//     let csv = "Student Name,Roll No,Date,Status\n";

//     records.forEach(r => {
//       csv += `${r.studentId?.name || "N/A"},${r.rollNo},${r.date},${r.status}\n`;
//     });

//     res.setHeader("Content-Type", "text/csv");
//     res.setHeader(
//       "Content-Disposition",
//       "attachment; filename=All_Students_Attendance.csv"
//     );

//     res.send(csv);
//   } catch (err) {
//     res.status(500).json({ message: "Download failed" });
//   }
// });
export default router;
