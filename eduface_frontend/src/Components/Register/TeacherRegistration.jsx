import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaIdBadge, FaSchool } from "react-icons/fa";
import "./TeacherRegistration.css";
import { Link, useNavigate } from "react-router-dom";

function TeacherRegistration() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    employeeId: "",
    subject: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  // ✅ DEBUG LOGS
  console.log("Form Submitted");
  console.log("Form Data:", formData);

  try {
    const response = await fetch("http://localhost:5000/api/teachers/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    console.log("Server Response:", data);

    alert(data.message);

    if (response.ok) {
      navigate("/teacher-login");
    }

  } catch (error) {
    console.error("Error:", error);
  }
};


  return (
    <div className="teacher-reg-container">
      <div className="teacher-reg-box">
        <h2 className="title">Teacher Registration</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <FaUser className="icon" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaLock className="icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaIdBadge className="icon" />
            <input
              type="text"
              name="employeeId"
              placeholder="Employee ID"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaSchool className="icon" />
            <input
              type="text"
              name="subject"
              placeholder="Subject / Department"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-btn">Register</button>
        </form>

        <p className="login-text">
          Already registered? <Link to="/teacher-login">Login Here</Link>
        </p>
      </div>
    </div>
  );
}

export default TeacherRegistration;
