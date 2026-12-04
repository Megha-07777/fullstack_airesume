import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  LayoutDashboard,
  Sparkles,
  User,
  GraduationCap,
  Briefcase,
  Code,
  Target,
  LoaderCircle,
  AlertCircle,
  CheckCircle
} from "lucide-react";

import API from "../services/api";

// Reusable Field Component
function Field({ label, name, placeholder, textarea, value, onChange }) {
  const inputStyle = {
    width: "100%",
    padding: "13px",
    border: "1px solid #dbe1ea",
    borderRadius: "9px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    marginTop: "8px"
  };

  return (
    <div style={{ marginBottom: "18px" }}>
      <label style={{ fontWeight: "600", color: "#374151" }}>
        {label}
      </label>

      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      ) : (
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={inputStyle}
        />
      )}
    </div>
  );
}

function AIResumeGenerator() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    jobDescription: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleGenerate = async () => {
    if (!formData.fullName.trim() || !formData.skills.trim()) {
      setMessage("Please enter your full name and skills.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setMessageType("");

      const response = await API.post("/ai/generate", formData);

      setMessage(
        response.data.message || "Request completed successfully."
      );

      setMessageType("success");

    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Unable to connect to the backend. Please check whether your server is running.";

      setMessage(errorMessage);
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  const sectionStyle = {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "14px",
    marginBottom: "22px",
    boxShadow: "0 3px 15px rgba(0,0,0,0.05)"
  };

  const renderField = (label, name, placeholder, textarea = false) => {
    return (
      <Field
        label={label}
        name={name}
        placeholder={placeholder}
        textarea={textarea}
        value={formData[name]}
        onChange={handleChange}
      />
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6fb",
        padding: "35px 5%"
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto"
        }}
      >

        {/* Page Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
            flexWrap: "wrap",
            gap: "15px"
          }}
        >
          <div>
            <h1 style={{ color: "#252b55", margin: 0 }}>
              <BrainCircuit
                size={30}
                style={{
                  verticalAlign: "middle",
                  marginRight: "10px"
                }}
              />
              AI Resume Generator
            </h1>

            <p style={{ color: "#777", marginTop: "10px" }}>
              Create a professional resume with AI assistance.
            </p>
          </div>

          <Link
            to="/dashboard"
            style={{
              textDecoration: "none",
              background: "#252b55",
              color: "white",
              padding: "11px 18px",
              borderRadius: "9px"
            }}
          >
            <LayoutDashboard
              size={16}
              style={{ verticalAlign: "middle" }}
            />
            {" "}Dashboard
          </Link>
        </div>

        {/* Personal Information */}
        <div style={sectionStyle}>
          <h2>
            <User size={21} /> Personal Information
          </h2>

          {renderField("Full Name", "fullName", "Enter your full name")}

          {renderField("Email Address", "email", "Enter your email")}

          {renderField("Phone Number", "phone", "Enter your phone number")}
        </div>

        {/* Education */}
        <div style={sectionStyle}>
          <h2>
            <GraduationCap size={21} /> Education
          </h2>

          {renderField(
            "Education Details",
            "education",
            "Degree, institution, graduation year and grades",
            true
          )}
        </div>

        {/* Experience */}
        <div style={sectionStyle}>
          <h2>
            <Briefcase size={21} /> Work Experience
          </h2>

          {renderField(
            "Experience Details",
            "experience",
            "Describe your work experience. If you're a fresher, mention that.",
            true
          )}
        </div>

        {/* Skills and Projects */}
        <div style={sectionStyle}>
          <h2>
            <Code size={21} /> Skills and Projects
          </h2>

          {renderField(
            "Skills",
            "skills",
            "Java, Python, MySQL, React...",
            true
          )}

          {renderField(
            "Projects",
            "projects",
            "Enter your project names, technologies and descriptions.",
            true
          )}
        </div>

        {/* Target Job */}
        <div style={sectionStyle}>
          <h2>
            <Target size={21} /> Target Job
          </h2>

          {renderField(
            "Job Description",
            "jobDescription",
            "Paste the job description to help tailor your resume.",
            true
          )}
        </div>

        {/* Generate Button */}
        <div
          style={{
            textAlign: "center",
            background: "#ffffff",
            padding: "28px",
            borderRadius: "14px"
          }}
        >
          <Sparkles size={35} color="#7656e8" />

          <h2 style={{ color: "#252b55" }}>
            Generate Your AI Resume
          </h2>

          <p style={{ color: "#777" }}>
            Submit your details to the AI generation backend.
          </p>

          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{
              border: "none",
              background: loading
                ? "#999"
                : "linear-gradient(135deg, #7357e8, #a044e8)",
              color: "white",
              padding: "15px 35px",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer"
            }}
          >
            {loading ? (
              <>
                <LoaderCircle
                  size={18}
                  style={{
                    verticalAlign: "middle",
                    marginRight: "6px"
                  }}
                />
                Sending Request...
              </>
            ) : (
              <>
                <Sparkles
                  size={18}
                  style={{ verticalAlign: "middle" }}
                />
                {" "}Generate with AI
              </>
            )}
          </button>

          {message && (
            <div
              style={{
                marginTop: "22px",
                padding: "14px",
                borderRadius: "9px",
                background:
                  messageType === "success" ? "#e8f8ee" : "#fff0f0",
                color:
                  messageType === "success" ? "#18783b" : "#c0392b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px"
              }}
            >
              {messageType === "success" ? (
                <CheckCircle size={19} />
              ) : (
                <AlertCircle size={19} />
              )}

              {message}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AIResumeGenerator;