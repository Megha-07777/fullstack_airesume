import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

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

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-resumes" element={<MyResumes />} />
        <Route path="/job-match" element={<JobMatch />} />
        <Route path="/resume-generator" element={<ResumeGenerator />} />
        <Route path="/ai-resume-generator" element={<AIResumeGenerator />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;