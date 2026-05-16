import React from "react";
import "./Landing.css";

// IMPORT IMAGES
import heroImg from "../Assets/landing.png";
import logoImg from "../Assets/Logo.png";

// Feature Images (Add your own images in Assets folder)
import feature1 from "../Assets/email.png";
import feature2 from "../Assets/StudDB.jpg";
import feature3 from "../Assets/person.png";
import feature4 from "../Assets/Logo.png";

export default function Landing() {
  return (
    <div className="edu-landing">

      {/* NAVBAR */}
      <header className="edu-navbar">
        <div className="edu-navbar-inner">
          <div className="edu-brand">
            {logoImg && <img src={logoImg} alt="EduFace" className="edu-logo" />}
            <span className="edu-title">EduFace</span>
          </div>

          <nav className="edu-nav">
            <a href="/" className="nav-link">Home</a>
            <a href="/student-login" className="nav-link">Student Login</a>
            <a href="/teacher-login" className="nav-link">Teacher Login</a>
            <a href="/student-register" className="nav-cta">Get Started</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="edu-hero">
        <div className="edu-hero-left">
          <h1 className="edu-hero-title">
            Smart Attendance with <span className="accent">Face Recognition</span>
          </h1>

          <p className="edu-hero-sub">
            EduFace automates attendance marking using face authentication — fast, secure, and effortless.
            Designed for schools, colleges, and institutions that want accurate and tamper-proof attendance.
          </p>

          <div className="edu-hero-ctas">
            <a href="/student-register" className="btn btn-primary">Student Register</a>
            <a href="/teacher-register" className="btn btn-outline">Teacher Register</a>
          </div>
        </div>

        <div className="edu-hero-right">
          <img src={heroImg} alt="Hero" className="hero-image" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="edu-about">
        <h2>About EduFace</h2>
        <p>
          EduFace is a modern AI-powered automated attendance system built for the next generation.
          Students register once using their facial image, and the platform verifies identity instantly
          during attendance. Teachers get real-time dashboards, detailed reports, and insights while
          maintaining high security and cloud-based data management.
        </p>
      </section>

      {/* FEATURES SECTION */}
      <section className="edu-features">
        
        <div className="feature-card">
          <img src={feature1} alt="Face Recognition" />
          <h3>Face Recognition Based Attendance</h3>
          
        </div>

        <div className="feature-card">
          <img src={feature2} alt="Dashboard" />
          <h3>Real-Time Dashboard Upate</h3>
          
        </div>

        <div className="feature-card">
          <img src={feature3} alt="Reports" />
          <h3>Teacher & Student Dashboards</h3>
          
        </div>

        <div className="feature-card">
          <img src={feature4} alt="Database" />
          <h3>Automatic Report Generation</h3>
          
        </div>

      </section>

      {/* FOOTER */}
      <footer className="edu-footer">
        <div className="footer-inner">
          <div>© {new Date().getFullYear()} EduFace</div>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
