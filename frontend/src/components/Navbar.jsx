import React from "react";
import { Link } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <BrainCircuit size={30} />
        <span>ResumeAI</span>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#features">Features</a>
        <a href="/#about">About</a>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/my-resumes">My Resumes</Link>
        <Link to="/job-match">Job Matching</Link>
        <Link to="/resume-generator">Normal Resume</Link>
        <Link to="/ai-resume-generator">AI Resume</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="signup-btn">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;