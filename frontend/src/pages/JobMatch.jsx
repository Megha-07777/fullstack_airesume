
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  BriefcaseBusiness,
  FileText,
  Target,
  CheckCircle,
  XCircle,
  Lightbulb,
  Sparkles,
  LoaderCircle,
  ArrowLeft
} from "lucide-react";

import API from "../services/api";

function JobMatch() {
  const navigate = useNavigate();

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // FETCH USER RESUMES
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await API.get("/resumes/my", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const resumeList = response.data.resumes || [];

        setResumes(resumeList);

        if (resumeList.length > 0) {
          setSelectedResume(resumeList[0]._id);
        }

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your resumes."
        );
      } finally {
        setFetching(false);
      }
    };

    if (!token) {
      navigate("/login");
      return;
    }

    fetchResumes();
  }, [token, navigate]);

  // MATCH JOB DESCRIPTION
  const handleMatch = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setResult(null);

    if (!selectedResume) {
      setError("Please select a resume.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
        `/resumes/match/${selectedResume}`,
        {
          jobDescription
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setResult(response.data.result);
      setMessage(response.data.message);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Job matching failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e8eaf0",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 18px rgba(0,0,0,0.04)"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f7f8fc",
      padding: "40px 20px",
      color: "#1e293b"
    }}>

      <div style={{ maxWidth: "1050px", margin: "auto" }}>

        {/* HEADER */}
        <div style={{ marginBottom: "30px" }}>

          <button
            onClick={() => navigate("/dashboard")}
            style={{
              border: "none",
              background: "none",
              color: "#6366f1",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginBottom: "20px"
            }}
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>

            <div style={{
              background: "#ede9fe",
              color: "#7c3aed",
              padding: "12px",
              borderRadius: "12px"
            }}>
              <BriefcaseBusiness size={27} />
            </div>

            <div>
              <h1 style={{ margin: 0, fontSize: "30px" }}>
                Job Description Matching
              </h1>

              <p style={{ margin: "5px 0 0", color: "#64748b" }}>
                Discover how well your resume matches a job opportunity.
              </p>
            </div>

          </div>
        </div>

        {/* INPUT SECTION */}
        <div style={cardStyle}>

          <h2 style={{ fontSize: "20px", marginTop: 0 }}>
            <FileText
              size={20}
              style={{
                verticalAlign: "middle",
                marginRight: "9px",
                color: "#6366f1"
              }}
            />
            Compare Your Resume
          </h2>

          {fetching ? (

            <p>Loading your resumes...</p>

          ) : resumes.length === 0 ? (

            <div style={{
              background: "#fff7ed",
              padding: "18px",
              borderRadius: "10px",
              color: "#9a3412"
            }}>
              No resumes found. Please upload a resume from your Dashboard.
            </div>

          ) : (

            <form onSubmit={handleMatch}>

              <label style={{
                display: "block",
                fontWeight: "600",
                marginBottom: "9px"
              }}>
                Select Your Resume
              </label>

              <select
                value={selectedResume}
                onChange={(e) => {
                  setSelectedResume(e.target.value);
                  setResult(null);
                }}
                style={{
                  width: "100%",
                  padding: "13px",
                  border: "1px solid #dbe0e8",
                  borderRadius: "9px",
                  marginBottom: "23px",
                  fontSize: "14px",
                  background: "#ffffff"
                }}
              >
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {resume.fileName}
                  </option>
                ))}
              </select>

              <label style={{
                display: "block",
                fontWeight: "600",
                marginBottom: "9px"
              }}>
                Paste Job Description
              </label>

              <textarea
                rows="9"
                placeholder="Paste the complete job description here..."
                value={jobDescription}
                onChange={(e) => {
                  setJobDescription(e.target.value);
                  setResult(null);
                }}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "15px",
                  border: "1px solid #dbe0e8",
                  borderRadius: "10px",
                  resize: "vertical",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  fontFamily: "inherit"
                }}
              />

              {error && (
                <p style={{ color: "#dc2626" }}>
                  {error}
                </p>
              )}

              {message && (
                <p style={{ color: "#15803d" }}>
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  padding: "13px 22px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "9px",
                  width: "100%",
                  fontSize: "15px",
                  marginTop: "20px"
                }}
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles size={19} />
                    Match My Resume
                  </>
                )}
              </button>

            </form>
          )}

        </div>

        {/* RESULTS */}
        {result && (
          <div style={{ marginTop: "28px" }}>

            <div style={{
              ...cardStyle,
              textAlign: "center",
              marginBottom: "20px"
            }}>

              <Target size={32} color="#6366f1" />

              <h2>Job Match Score</h2>

              <div style={{
                fontSize: "52px",
                fontWeight: "800",
                color: "#6366f1"
              }}>
                {result.matchPercentage}%
              </div>

              <h3 style={{ color: "#16a34a" }}>
                {result.matchCategory}
              </h3>

              <p style={{ color: "#64748b" }}>
                {result.matchedSkills.length} out of{" "}
                {result.totalRequiredSkills} recognized job skills matched.
              </p>

            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
              marginBottom: "20px"
            }}>

              {/* MATCHED SKILLS */}
              <div style={cardStyle}>

                <h3 style={{ color: "#15803d", marginTop: 0 }}>
                  <CheckCircle
                    size={19}
                    style={{ verticalAlign: "middle", marginRight: "7px" }}
                  />
                  Matching Skills
                </h3>

                {result.matchedSkills.length > 0 ? (
                  result.matchedSkills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        display: "inline-block",
                        background: "#dcfce7",
                        color: "#166534",
                        padding: "8px 12px",
                        borderRadius: "20px",
                        fontSize: "13px",
                        margin: "5px"
                      }}
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No matching skills found.</p>
                )}

              </div>

              {/* MISSING SKILLS */}
              <div style={cardStyle}>

                <h3 style={{ color: "#dc2626", marginTop: 0 }}>
                  <XCircle
                    size={19}
                    style={{ verticalAlign: "middle", marginRight: "7px" }}
                  />
                  Missing Skills
                </h3>

                {result.missingSkills.length > 0 ? (
                  result.missingSkills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        display: "inline-block",
                        background: "#fee2e2",
                        color: "#991b1b",
                        padding: "8px 12px",
                        borderRadius: "20px",
                        fontSize: "13px",
                        margin: "5px"
                      }}
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p>No missing skills found!</p>
                )}

              </div>

            </div>

            {/* SUGGESTIONS */}
            <div style={cardStyle}>

              <h3 style={{ marginTop: 0, color: "#7c3aed" }}>
                <Lightbulb
                  size={20}
                  style={{ verticalAlign: "middle", marginRight: "8px" }}
                />
                Improvement Suggestions
              </h3>

              {result.suggestions.map((suggestion, index) => (
                <p
                  key={index}
                  style={{
                    background: "#f5f3ff",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    lineHeight: "1.5",
                    color: "#4c1d95"
                  }}
                >
                  {index + 1}. {suggestion}
                </p>
              ))}

            </div>

            <p style={{
              textAlign: "center",
              color: "#64748b",
              fontSize: "12px",
              marginTop: "18px"
            }}>
              This is a rule-based skill comparison, not an actual employer ATS score.
              Only include skills you genuinely have.
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default JobMatch;
