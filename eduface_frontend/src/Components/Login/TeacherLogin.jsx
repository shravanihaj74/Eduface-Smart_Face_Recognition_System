import React, { useState } from "react";
import "./TeacherLogin.css";
import { FaEnvelope, FaLock, FaUserTie } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const TeacherLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/teachers/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful");
        localStorage.setItem("teacher", JSON.stringify(data.teacher));
        navigate("/teacher-dashboard");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
    <div className="teacher-login-container">
      <div className="teacher-login-box">

        <h2 className="title">
          <FaUserTie className="title-icon" /> Teacher Login
        </h2>

        <form onSubmit={handleSubmit}>
          {/* EMAIL */}
          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <FaLock className="icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleChange}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button className="login-btn" type="submit">
            Login
          </button>
        </form>

        <p className="register-text">
          New teacher? <Link to="/teacher-register">Register Here</Link>
        </p>

      </div>
    </div>
  );
};

export default TeacherLogin;
