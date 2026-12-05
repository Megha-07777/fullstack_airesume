import React from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { BrainCircuit, LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const isLoggedIn = Boolean(token);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <BrainCircuit size={30} />
        <span>ResumeAI</span>
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/#features">Features</Link>

        <Link to="/#about">About</Link>

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/my-resumes">My Resumes</Link>

        <Link to="/job-match">Job Matching</Link>

        <Link to="/resume-generator">Normal Resume</Link>

      </div>

      <div className="nav-buttons">

        {isLoggedIn ? (

          <button
            className="login-btn"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Logout
          </button>

        ) : (

          <>
            <Link
              to="/login"
              className="login-btn"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="signup-btn"
            >
              Get Started
            </Link>
          </>

        )}

      </div>

    </nav>
  );
}

export default Navbar;