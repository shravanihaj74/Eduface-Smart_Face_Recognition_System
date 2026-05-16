import "./StudentDashboard.css";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import StudDB from "../Assets/StudDB.jpg";
import Logo from "../Assets/Logo.png";
import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate} from "react-router-dom";
import { useLocation } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ----------------------------
  // STATE
  // ----------------------------
  const [student, setStudent] = useState(null);
  const [events, setEvents] = useState([]);

  // ----------------------------
  // PROTECT ROUTE
  // ----------------------------
  useEffect(() => {
    const token = localStorage.getItem("studentToken");
    const user = localStorage.getItem("student");

    if (!token || !user) {
      navigate("/student-login");
      return;
    }

    setStudent(JSON.parse(user));
  }, [navigate]);

  // ----------------------------
  // FETCH ATTENDANCE (STRING DATE)
  // ----------------------------
  const fetchAttendance = useCallback(() => {
    if (!student) return;

    fetch(`http://localhost:5000/api/attendance/student/${student.rollNo}`)
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, [student]);

  // fetch on load
  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance, location.pathname]);

  // // listen for attendance update (after face scan)
  // useEffect(() => {
  //   const refresh = () => fetchAttendance();
  //   window.addEventListener("storage", refresh);
  //   return () => window.removeEventListener("storage", refresh);
  // }, [fetchAttendance]);

  // ----------------------------
  // LOADING STATE
  // ----------------------------
  if (!student) return <div>Loading...</div>;

  // ----------------------------
  // SUMMARY COUNTS
  // ----------------------------
  const presentCount = events.filter(e => e.title === "Present").length;
  // const absentCount  = events.filter(e => e.title === "Absent").length;
  const todayDate = new Date().toISOString().split("T")[0];

  const isPresentToday = events.some(
    e => e.title === "Present" && e.start === todayDate
  );

  const absentCount = isPresentToday ? 0 : 1;
  
  const studentName = student.name || "Student";

  const today = new Date().toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("student");
    navigate("/student-login");
  };

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo-box">
          <img src={Logo} alt="logo" className="logo" />
          <h2>EduFace</h2>
        </div>

        <nav className="menu">
          <Link to="/student-dashboard">🏠 Dashboard</Link>
          <Link to="/profile">👤 My Profile</Link>
          <Link to="/attendence-camera">📸 Take Attendance</Link>
          <Link to="/attendance-report">📄 Attendance Report</Link>

          <button onClick={handleLogout} className="logout-btn">
            ⏻ Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <h1 className="welcome-title">Welcome, {studentName}!</h1>
        <p className="current-date">{today}</p>

        {/* PROFILE CARD */}
        <div className="profile-card">
          <div className="profile-left">
            <div className="profile-icon"></div>
            <div>
              <h3>Student</h3>
              <p>{studentName}</p>
              <p>{today}</p>
            </div>
          </div>
        </div>

        <div className="row">

          {/* SUMMARY CARD */}
          <div className="summary-card">
            <h3>Quick Attendance Summary</h3>

            <div className="summary-grid">
              <div>
                <h4>Present</h4>
                <p className="present">{presentCount}</p>
              </div>
              <div>
                <h4>Absent</h4>
                <p className="absent">{absentCount}</p>
              </div>
              <div>
                <h4>Not Given</h4>
                <p className="neutral">0</p>
              </div>
            </div>

            <button
              className="mark-attendance-btn"
              onClick={() => navigate("/attendence-camera")}
            >
              Mark Attendance (Face Scan)
            </button>
          </div>

          {/* IMAGE */}
          <div className="image-card">
            <img src={StudDB} alt="Illustration" />
          </div>

          {/* CALENDAR */}
          <div className="calendar-container">
            <h2>Attendance Calendar</h2>

            <FullCalendar
              key={events.length}
              plugins={[dayGridPlugin]}
              initialView="dayGridMonth"
              events={events}
              eventDisplay="none"
              dayCellDidMount={(info) => {
                // const cellDate = info.date.toISOString().split("T")[0];
                const cellDate =
                  info.date.getFullYear() + "-" +
                  String(info.date.getMonth() + 1).padStart(2, "0") + "-" +
                  String(info.date.getDate()).padStart(2, "0");

                const eventForDay = events.find((e) => {
  const eventDate =
    new Date(e.start).getFullYear() + "-" +
    String(new Date(e.start).getMonth() + 1).padStart(2, "0") + "-" +
    String(new Date(e.start).getDate()).padStart(2, "0");

  return eventDate === cellDate;
});


                if (eventForDay) {
                  const dayNumber =
                    info.el.querySelector(".fc-daygrid-day-number");

                  if (dayNumber) {
                    dayNumber.classList.add(
                      eventForDay.title === "Present"
                        ? "present-circle"
                        : "absent-circle"
                    );
                  }
                }
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
