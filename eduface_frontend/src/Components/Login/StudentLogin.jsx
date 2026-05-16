import React, { useState } from "react";
import "./StudentLogin.css";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // ✔ REAL LOGIN FUNCTION
  const handleStudentLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    const data = response.data;
    console.log("Login Response:", data);

    if (data.token) {
      // Save token
      localStorage.setItem("studentToken", data.token);

      // Save student info
      localStorage.setItem(
        "student",
        JSON.stringify({
          name: data.student.name,   // important fix
          email: data.student.email,
          id: data.student._id,
          rollNo: data.student.rollNo,
          division: data.student.division,
        })
      );

      alert("Login Successful!");
      navigate("/student-dashboard");

    } else {
      alert(data.msg || "Login failed");
    }

  } catch (error) {
    console.error("Login Error:", error);
    alert("Something went wrong");
  }
};


  return (
    <div className="student-login-container">

      <div className="student-login-box">
        <h2 className="login-title">
          <FaSignInAlt className="login-icon" /> Student Login
        </h2>

        <form onSubmit={handleStudentLogin}>
          
          {/* EMAIL */}
          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        {/* REGISTER NAVIGATION */}
        <p className="register-text">
          New Student?{" "}
          <Link to="/student-register" className="link-register">
            Register Now
          </Link>
        </p>
      </div>
    </div>
  );
}

export default StudentLogin;
