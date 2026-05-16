import React, { useEffect, useState } from "react";
import "./TeacherDashboard.css";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [month, setMonth] = useState("All");

  useEffect(() => {
    const storedTeacher = JSON.parse(localStorage.getItem("teacher"));

    if (!storedTeacher) {
      navigate("/teacher-login");
    } else {
      setTeacher(storedTeacher);
    }

    // 🔹 Fetch registered students
    fetch("http://localhost:5000/api/student")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error(err));
  }, [navigate]);

  const fetchAttendance = async (student) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/attendance/student/${student.rollNo}`
      );
      const data = await res.json();

      setSelectedStudent({
        ...student,
        attendance: data
      });
    } catch (err) {
      console.error(err);
    }
  };

 const filteredAttendance = selectedStudent?.attendance?.filter((a) => {
  if (month === "All") return true;
  if (!a.start) return false;

  const recordMonth = a.start.split("-")[1]; // MM from YYYY-MM-DD
  return recordMonth === month;
});

//   const downloadAllAttendance = async () => {
//   try {
//     const res = await fetch("http://localhost:5000/api/attendance/download-all");
//     const blob = await res.blob();

//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "All_Students_Attendance.csv";
//     a.click();
//   } catch (err) {
//     console.error("Download failed", err);
//   }
// };


  const handleLogout = () => {
    localStorage.removeItem("teacher");
    navigate("/teacher-login");
  };

  return (
    <div className="teacher-dashboard">
      {/* TOP HEADER */}
      <div className="dashboard-header">
        <div>
          <h2>Welcome, {teacher?.name} 👋</h2>
          <p className="teacher-info">
            <b>Employee ID:</b> {teacher?.employeeId} |{" "}
            <b>Subject:</b> {teacher?.subject}
          </p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-body">
        {/* STUDENT LIST */}
        <div className="student-list">
          <h3>Students</h3>

          {students.map((student) => (
            <div
              key={student.rollNo}
              className={`student-card ${
                selectedStudent?.rollNo === student.rollNo ? "active" : ""
              }`}
              onClick={() => fetchAttendance(student)}
            >
              {student.name}
            </div>
          ))}
        </div>

        {/* ATTENDANCE SECTION */}
        <div className="attendance-section">
          {selectedStudent ? (
            <>
              <div className="attendance-header">
                <h3>{selectedStudent.name}'s Attendance</h3>

                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                >
                  <option value="All">All</option>
                  <option value="01">January</option>
                  <option value="02">February</option>
                  <option value="03">March</option>
                  <option value="04">April</option>
                  <option value="05">May</option>
                  <option value="06">June</option>
                  <option value="07">July</option>
                  <option value="08">August</option>
                  <option value="09">September</option>
                  <option value="10">October</option>
                  <option value="11">November</option>
                  <option value="12">December</option>
                </select>

                {/* <button
                  className="download-all-btn"
                  onClick={downloadAllAttendance}
                > */}
                  {/* Download All Attendance
                </button> */}

                <button
                  className="download-btn"
                  onClick={() =>
                    window.open(
                      `http://localhost:5000/api/attendance/download/${selectedStudent.rollNo}`,
                      "_blank"
                    )
                  }
                >
                  Download Attendance
                </button>
              </div>

              <div className="attendance-list">
                {filteredAttendance?.length > 0 ? (
                  filteredAttendance.map((item, index) => (
                    <div key={index} className="attendance-row">
                      <span>{item.start}</span>
                      <span
                        className={
                          item.title === "Present" ? "present" : "absent"
                        }
                      >
                        {item.title}
                      </span>
                    </div>
                  ))
                ) : (
                  <p>No attendance records</p>
                )}
              </div>
            </>
          ) : (
            <p className="select-msg">Select a student to view attendance</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
