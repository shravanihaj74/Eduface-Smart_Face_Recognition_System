import React, { useEffect, useState } from "react";
import "./StudentProfile.css";
import { useNavigate } from "react-router-dom";

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get student details stored during login
    const storedUser = localStorage.getItem("studentData");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      alert("Please login first!");
      navigate("/student-login");
      return;
    }

    setStudent(JSON.parse(storedUser));
  }, [navigate]);

  if (!student) return <h2>Loading...</h2>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <img
            src={student.photoUrl || "https://via.placeholder.com/120"}
            alt="student"
            className="profile-img"
          />
          <h2>{student.fullName}</h2>
          <p className="profile-role">Student</p>
        </div>

        <div className="profile-details">
          <h3>Personal Information</h3>
          <div className="detail-item">
            <span>Email:</span> {student.email}
          </div>
          <div className="detail-item">
            <span>Phone:</span> {student.phone}
          </div>
          <div className="detail-item">
            <span>Gender:</span> {student.gender}
          </div>
          <div className="detail-item">
            <span>Date of Birth:</span> {student.dob}
          </div>

          <h3>Academic Details</h3>
          <div className="detail-item">
            <span>Enrollment No:</span> {student.enrollmentNo}
          </div>
          <div className="detail-item">
            <span>Course:</span> {student.course}
          </div>
          <div className="detail-item">
            <span>Branch:</span> {student.branch}
          </div>
          <div className="detail-item">
            <span>Year:</span> {student.year}
          </div>

          <h3>Address</h3>
          <div className="detail-item">
            <span>City:</span> {student.city}
          </div>
          <div className="detail-item">
            <span>State:</span> {student.state}
          </div>
          <div className="detail-item">
            <span>Full Address:</span> {student.address}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
