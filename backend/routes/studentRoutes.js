// import express from "express";
// import Student from "../models/Student.js";
// import fs from "fs";
// import { spawn } from "child_process";
// const router = express.Router();
// router.get("/test", (req, res) => {
//   res.send("Student API working");
// });

// router.post("/register", async (req, res) => {
//   try {
//     const { fullName, email, password, rollNo, division, faceImage } = req.body;

//     if (!faceImage) {
//       return res.status(400).json({ msg: "Face image is required" });
//     }

//     const imgData = faceImage.replace(/^data:image\/\w+;base64,/, "");
//     const buffer = Buffer.from(imgData, "base64");
//     const tempPath = `./temp/${rollNo}.jpg`;

//     fs.writeFileSync(tempPath, buffer);

//     const python = spawn("py", ["./face_recognition/encode_face.py", tempPath]);

//     python.stdout.on("data", async (data) => {
//       const output = JSON.parse(data.toString());

//       if (output.error) {
//         fs.unlinkSync(tempPath);
//         return res.status(400).json({ msg: output.error });
//       }

//       const encoding = output.encoding;

//       await Student.create({
//         name: fullName,
//         email,
//         password,
//         rollNo,
//         division,
//         encoding,
//         faceImage     // optional
//       });

//       fs.unlinkSync(tempPath);

//       res.json({ msg: "Student Registered Successfully" });
//     });

//     python.stderr.on("data", (err) => {
//       console.log("Python Error:", err.toString());
//     });

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ msg: "Registration Failed" });
//   }
// });


// // router.post("/register", async (req, res) => {
// //   try {
// //     const { FullName, email, password, rollNo, division, faceImage } = req.body;

// //     if (!faceImage) {
// //       return res.status(400).json({ msg: "Face image is required" });
// //     }

// //     // -------------------------------
// //     // 1. Convert Base64 → Temp File
// //     // -------------------------------
// //     const imgData = faceImage.replace(/^data:image\/\w+;base64,/, "");
// //     const buffer = Buffer.from(imgData, "base64");
// //     const tempPath = `./temp/${rollNo}.jpg`;

// //     fs.writeFileSync(tempPath, buffer);

// //     // -------------------------------
// //     // 2. Call Python to Get Encoding
// //     // -------------------------------
// //     const python = spawn("python", ["./face_recognition/encode_face.py", tempPath]);

// //     python.stdout.on("data", async (data) => {
// //       const output = JSON.parse(data.toString());

// //       // Face detection failure
// //       if (output.error) {
// //         fs.unlinkSync(tempPath);
// //         return res.status(400).json({ msg: output.error });
// //       }

// //       const encoding = output.encoding; // This is 128-length array

// //       // -------------------------------
// //       // 3. Save Student in MongoDB
// //       // -------------------------------
// //       await Student.create({
// //         name: FullName,
// //         email,
// //         password,
// //         rollNo,
// //         division,
// //         encoding,
// //       });

// //       // cleanup
// //       fs.unlinkSync(tempPath);

// //       res.json({ msg: "Student Registered Successfully" });
// //     });

// //     python.stderr.on("data", (err) => {
// //       console.log("Python Error:", err.toString());
// //     });

// //   } catch (error) {
// //     console.log(error);
// //     res.status(500).json({ msg: "Registration Failed" });
// //   }
// // });


// // router.post("/register", async (req, res) => {
// //   try {
// //     const { fullName, email, password, rollNo, division, faceImage } = req.body;

// //     if (!fullName || !email || !password || !faceImage) {
// //       return res.status(400).json({ msg: "Missing required fields" });
// //     }

// //     const exist = await Student.findOne({ email });
// //     if (exist) {
// //       return res.status(400).json({ msg: "Email already registered" });
// //     }

// //     const student = new Student({
// //       fullName,
// //       email,
// //       password,
// //       rollNo,
// //       division,
// //       faceImage
// //     });

// //     await student.save();
// //     res.json({ msg: "Registration successful", studentId: student._id });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ msg: "Server error" });
// //   }
// // });

// export default router;

import express from "express";
import Student from "../models/Student.js";
import fs from "fs";

const router = express.Router();

/* =========================
   STUDENT REGISTRATION
   ========================= */
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, password, rollNo, division, faceImage } = req.body;

    if (!faceImage) {
      return res.status(400).json({ msg: "Face image is required" });
    }

    // Save face image
    const imgData = faceImage.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(imgData, "base64");

    const imagePath = `./known_faces/${rollNo}.jpg`;
    fs.writeFileSync(imagePath, buffer);

    // Save student
    await Student.create({
      name: fullName,
      email,
      password,
      rollNo,
      division,
      faceImage: imagePath,
    });

    res.json({ msg: "Student Registered Successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Registration Failed" });
  }
});

router.get("/", async (req, res) => {
  const students = await Student.find();
  console.log("STUDENTS FROM DB:", students);
  res.json(students);
});

export default router;
