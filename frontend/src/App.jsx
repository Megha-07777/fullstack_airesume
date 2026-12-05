import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { GoogleOAuthProvider } from "@react-oauth/google";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyResumes from "./pages/MyResumes";
import JobMatch from "./pages/JobMatch";
import ResumeGenerator from "./pages/ResumeGenerator";
import AIResumeGenerator from "./pages/AIResumeGenerator";
import Settings from "./pages/Settings";

// Protect routes that require login
function ProtectedRoute({ children }) {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  // Apply saved theme globally
  useEffect(() => {
    const savedTheme =
      localStorage.getItem("resumeai-theme") || "light";

    document.documentElement.setAttribute(
      "data-theme",
      savedTheme
    );
  }, []);

  return (
    <GoogleOAuthProvider
      clientId={googleClientId || "GOOGLE_CLIENT_ID_NOT_CONFIGURED"}
    >
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/my-resumes" element={<MyResumes />} />

          <Route path="/job-match" element={<JobMatch />} />

          <Route
            path="/resume-generator"
            element={<ResumeGenerator />}
          />

          <Route
            path="/ai-resume-generator"
            element={
              <ProtectedRoute>
                <AIResumeGenerator />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;