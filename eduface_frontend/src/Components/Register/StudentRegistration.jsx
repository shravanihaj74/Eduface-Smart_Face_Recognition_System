// src/Components/Register/StudentRegistration.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock, FaCamera, FaIdBadge, FaSchool } from "react-icons/fa";
import "./StudentRegistration.css";

export default function StudentRegistration() {
  const navigate = useNavigate();
  const location = useLocation();

  const [faceImage, setFaceImage] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    rollNo: "",
    division: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.capturedImage) {
      setFaceImage(location.state.capturedImage);
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openCamera = () => navigate("/camera");

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!faceImage) {
      alert("Please capture your face image.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/student/register",
  { ...formData, faceImage },
  { headers: { "Content-Type": "application/json" } }
);


      alert(res.data.msg || "Registered Successfully");
      navigate("/student-login");
    } catch (err) {
      alert(err?.response?.data?.msg || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reg-container">
      <div className="reg-card">
        <h2 className="reg-title">Student Registration</h2>

        <form onSubmit={handleRegister}>
          <div className="reg-group">
            <FaUser className="reg-icon" />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="reg-group">
            <FaEnvelope className="reg-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </div>

          <div className="reg-group">
            <FaLock className="reg-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="reg-group">
            <FaIdBadge className="reg-icon" />
            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              onChange={handleChange}
            />
          </div>

          <div className="reg-group">
            <FaSchool className="reg-icon" />
            <input
              type="text"
              name="division"
              placeholder="Division"
              onChange={handleChange}
            />
          </div>

          <div className="reg-photo-section">
            <button type="button" className="capture-btn" onClick={openCamera}>
              <FaCamera /> Capture Face Photo
            </button>

            {faceImage && (
              <img src={faceImage} alt="Captured" className="captured-preview" />
            )}
          </div>

          <button type="submit" className="reg-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="reg-bottom-text">
          Already have an account?{" "}
          <Link to="/student-login" className="reg-link">
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
}
