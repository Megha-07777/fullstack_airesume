import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { jsPDF } from "jspdf";

import {
  BrainCircuit,
  LayoutDashboard,
  FileText,
  Upload,
  User,
  LogOut,
  Sparkles,
  Settings,
  Download,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Target,
  Lightbulb,
  Award,
  BarChart3
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) ||
    JSON.parse(sessionStorage.getItem("user")) ||
    {};

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const [selectedFile, setSelectedFile] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // FETCH RESUMES
  const fetchResumes = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/resumes/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch resumes.");
      }

      setResumes(data.resumes || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // CHECK LOGIN
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchResumes();
  }, []);

  // SELECT FILE
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    setMessage("");
    setError("");

    if (!file) return;

    const allowedExtensions = [".pdf", ".docx"];

    const extension = file.name
      .substring(file.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Only PDF and DOCX files are allowed!");
      setSelectedFile(null);
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB!");
      setSelectedFile(null);
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  // UPLOAD RESUME
  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a resume file first.");
      return;
    }

    try {
      setUploading(true);
      setMessage("");
      setError("");

      const formData = new FormData();
      formData.append("resume", selectedFile);

      const response = await fetch(
        "http://localhost:5000/api/resumes/upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume upload failed.");
      }

      setMessage(
        data.message || "Resume uploaded and analyzed successfully!"
      );

      setSelectedFile(null);

      const fileInput = document.getElementById("resumeFile");

      if (fileInput) {
        fileInput.value = "";
      }

      await fetchResumes();

    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/login");
  };

  // FILE URL
  const getResumeUrl = (filePath) => {
    const fileName = filePath.split(/[\\/]/).pop();

    return `http://localhost:5000/uploads/${encodeURIComponent(fileName)}`;
  };

  // LATEST RESUME ANALYSIS
  const latestResume = resumes.length > 0 ? resumes[0] : null;
  const analysis = latestResume?.analysis;

  const atsScore = analysis?.analysisScore ?? latestResume?.analysisScore ?? 0;

  const scoreColor =
    atsScore >= 80 ? "#16a36a" :
    atsScore >= 60 ? "#6941d5" :
    atsScore >= 40 ? "#e59b24" :
    "#dc3545";

  const renderAnalysisList = (items, emptyText) => {
    if (!items || items.length === 0) {
      return <p style={styles.noItems}>{emptyText}</p>;
    }

    return items.map((item, index) => (
      <div key={index} style={styles.listItem}>
        <span style={styles.listBullet}>•</span>
        <span>{item}</span>
      </div>
    ));
  };

  // DOWNLOAD PDF ANALYSIS REPORT
  const handleDownloadReport = () => {
    if (!analysis) {
      setError("No analysis report available to download.");
      return;
    }

    try {
      const doc = new jsPDF();

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 18;
      const usableWidth = pageWidth - margin * 2;

      let y = 20;

      const checkPageSpace = (requiredSpace = 15) => {
        if (y + requiredSpace > pageHeight - 18) {
          doc.addPage();
          y = 20;
        }
      };

      const addHeading = (text) => {
        checkPageSpace(18);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(80, 48, 170);

        doc.text(text, margin, y);

        y += 9;
      };

      const addParagraph = (text) => {
        const content = String(text || "Not available");

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(65, 65, 65);

        const lines = doc.splitTextToSize(content, usableWidth);

        checkPageSpace(lines.length * 6 + 5);

        doc.text(lines, margin, y);

        y += lines.length * 6 + 5;
      };

      const addList = (title, items) => {
        addHeading(title);

        if (!Array.isArray(items) || items.length === 0) {
          addParagraph("No information available.");
          return;
        }

        items.forEach((item, index) => {
          addParagraph(`${index + 1}. ${item}`);
        });

        y += 3;
      };

      // REPORT TITLE
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(75, 43, 160);

      doc.text("ResumeAI Analysis Report", margin, y);

      y += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);

      doc.text(
        `Generated on: ${new Date().toLocaleDateString()}`,
        margin,
        y
      );

      y += 7;

      doc.text(
        `Resume: ${latestResume.fileName || "Uploaded Resume"}`,
        margin,
        y
      );

      y += 13;

      // ATS SCORE
      addHeading("Overall ATS Score");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(25);
      doc.setTextColor(80, 48, 170);

      doc.text(`${atsScore}/100`, margin, y);

      y += 9;

      addParagraph(
        `Score Category: ${analysis.scoreCategory || "Analysis Completed"}`
      );

      // STATISTICS
      addHeading("Resume Statistics");

      addParagraph(`Total Words: ${analysis.totalWords || 0}`);
      addParagraph(`Skills Identified: ${analysis.skills?.length || 0}`);
      addParagraph(`Sections Found: ${analysis.foundSections?.length || 0}`);
      addParagraph(`Keywords Found: ${analysis.foundKeywords?.length || 0}`);

      y += 3;

      // SKILLS
      addList("Identified Skills", analysis.skills);

      // SECTIONS
      addList("Sections Found", analysis.foundSections);
      addList("Missing Sections", analysis.missingSections);

      // KEYWORDS
      addList("Keywords Found", analysis.foundKeywords);
      addList("Keywords to Consider", analysis.missingKeywords);

      // STRENGTHS
      addList("Resume Strengths", analysis.strengths);

      // SUGGESTIONS
      addList("Improvement Suggestions", analysis.suggestions);

      // DISCLAIMER
      addHeading("Disclaimer");

      addParagraph(
        "This ATS score is an estimate generated using ResumeAI's " +
        "rule-based analysis. It is not an actual score from an employer's " +
        "Applicant Tracking System."
      );

      // PAGE NUMBERS
      const totalPages = doc.internal.getNumberOfPages();

      for (let page = 1; page <= totalPages; page++) {
        doc.setPage(page);

        doc.setFontSize(9);
        doc.setTextColor(130, 130, 130);

        doc.text(
          `ResumeAI | Page ${page} of ${totalPages}`,
          pageWidth / 2,
          pageHeight - 10,
          { align: "center" }
        );
      }

      doc.save("ResumeAI_Analysis_Report.pdf");

      setMessage("Your PDF analysis report has been downloaded!");

      setError("");

    } catch (err) {
      console.error("PDF Download Error:", err);
      setError("Unable to generate PDF report. Please try again.");
    }
  };

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}

      <aside style={styles.sidebar}>

        <div style={styles.logo}>
          <BrainCircuit size={32} />
          <span>ResumeAI</span>
        </div>

        <div style={styles.menuTitle}>MENU</div>

        <div style={styles.activeMenu}>
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <Link to="/my-resumes" style={styles.menuLink}>
          <FileText size={19} />
          My Resumes
        </Link>

        <a href="#analysis" style={styles.menuLink}>
          <Sparkles size={19} />
          AI Analysis
        </a>

        <div style={styles.menuItem}>
          <Settings size={19} />
          Settings
        </div>

        <button onClick={handleLogout} style={styles.logoutButton}>
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}

      <main style={styles.main}>

        {/* HEADER */}

        <header style={styles.header}>

          <div>
            <h2 style={styles.heading}>Dashboard</h2>

            <p style={styles.subheading}>
              Manage your resumes and improve your career profile.
            </p>
          </div>

          <div style={styles.profile}>

            <div style={styles.avatar}>
              <User size={23} />
            </div>

            <div>
              <strong>{user.name || "User"}</strong>

              <p style={styles.email}>
                {user.email || "Welcome to ResumeAI"}
              </p>
            </div>

          </div>

        </header>

        {/* WELCOME SECTION */}

        <section style={styles.welcomeCard}>

          <div>

            <span style={styles.welcomeTag}>
              <Sparkles size={15} />
              YOUR RESUME WORKSPACE
            </span>

            <h1>
              Welcome back, {user.name || "User"}!
            </h1>

            <p>
              Ready to build a stronger resume and take
              the next step in your career?
            </p>

          </div>

          <BrainCircuit size={100} style={{ opacity: 0.8 }} />

        </section>

        {/* FEATURE CARDS */}

        <section style={styles.cards}>

          <div style={styles.card}>

            <div style={styles.iconBox}>
              <Upload size={25} />
            </div>

            <h3>Upload Resume</h3>

            <p>
              Upload your existing resume to get started.
            </p>

            <label htmlFor="resumeFile" style={styles.actionButton}>
              Choose Resume
            </label>

          </div>

          <div style={styles.card}>

            <div style={styles.iconBox}>
              <BrainCircuit size={25} />
            </div>

            <h3>Resume Analysis</h3>

            <p>
              Review your ATS score, skills and improvement suggestions.
            </p>

            <a href="#analysis" style={styles.actionButton}>
              View Analysis
            </a>

          </div>

          <div style={styles.card}>

            <div style={styles.iconBox}>
              <FileText size={25} />
            </div>

            <h3>Resume Generator</h3>

            <p>
              Create a professional resume with guided assistance.
            </p>

            <span style={styles.comingSoon}>
              Coming Soon
            </span>

          </div>

        </section>

        {/* UPLOAD SECTION */}

        <section style={styles.uploadSection}>

          <h2>Upload Your Resume</h2>

          <p style={styles.sectionDescription}>
            Select a PDF or DOCX file. Maximum file size: 5 MB.
          </p>

          <div style={styles.fileBox}>

            <Upload size={40} />

            <p style={styles.fileText}>
              {selectedFile
                ? selectedFile.name
                : "Choose a resume from your computer"}
            </p>

            <input
              id="resumeFile"
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <label htmlFor="resumeFile" style={styles.chooseButton}>
              Browse Files
            </label>

          </div>

          {selectedFile && (

            <button
              type="button"
              style={{
                ...styles.uploadButton,
                opacity: uploading ? 0.6 : 1
              }}
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? "Uploading..." : "Upload & Analyze Resume"}
            </button>

          )}

          {message && (
            <p style={styles.successMessage}>
              {message}
            </p>
          )}

          {error && (
            <p style={styles.errorMessage}>
              {error}
            </p>
          )}

        </section>

        {/* DETAILED ANALYSIS REPORT */}

        <section id="analysis" style={styles.analysisSection}>

          <div style={styles.analysisHeader}>

            <div>
              <span style={styles.reportTag}>
                <Sparkles size={15} />
                RESUMEAI REPORT
              </span>

              <h2>Resume Analysis Report</h2>

              <p style={styles.sectionDescription}>
                Detailed evaluation of your latest uploaded resume.
              </p>
            </div>

            <div style={styles.analysisHeaderActions}>

              {analysis && (
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  style={styles.downloadReportButton}
                >
                  <Download size={18} />
                  Download PDF Report
                </button>
              )}

              <div style={styles.reportIcon}>
                <BarChart3 size={35} />
              </div>

            </div>

          </div>

          {!latestResume ? (

            <div style={styles.noAnalysis}>
              <FileText size={55} />

              <h3>No Analysis Available</h3>

              <p>
                Upload a resume to generate your detailed analysis report.
              </p>
            </div>

          ) : !analysis ? (

            <div style={styles.noAnalysis}>
              <AlertCircle size={45} />

              <h3>Analysis Details Unavailable</h3>

              <p>
                This resume does not have a detailed analysis report.
                Upload a new resume to generate one.
              </p>
            </div>

          ) : (

            <>

              {/* ATS SCORE */}

              <div style={styles.scoreContainer}>

                <div style={styles.scoreLeft}>

                  <span style={styles.smallLabel}>
                    OVERALL ATS SCORE
                  </span>

                  <div style={styles.scoreNumber}>
                    {atsScore}
                    <span>/100</span>
                  </div>

                  <div style={{
                    ...styles.scoreCategory,
                    background: `${scoreColor}18`,
                    color: scoreColor
                  }}>
                    {analysis.scoreCategory || "Analysis Completed"}
                  </div>

                  <p style={styles.scoreDescription}>
                    Your resume has been evaluated using ResumeAI's
                    current resume analysis rules.
                  </p>

                </div>

                <div style={styles.scoreRight}>

                  <div style={styles.progressCircle}>
                    <div style={{
                      ...styles.progressInner,
                      borderColor: scoreColor
                    }}>
                      <strong>{atsScore}%</strong>
                      <span>ATS Score</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* ANALYSIS STATISTICS */}

              <div style={styles.analysisStats}>

                <div style={styles.analysisStatCard}>
                  <FileText size={23} />
                  <h3>{analysis.totalWords || 0}</h3>
                  <p>Total Words</p>
                </div>

                <div style={styles.analysisStatCard}>
                  <CheckCircle size={23} />
                  <h3>{analysis.skills?.length || 0}</h3>
                  <p>Skills Identified</p>
                </div>

                <div style={styles.analysisStatCard}>
                  <Target size={23} />
                  <h3>{analysis.foundSections?.length || 0}</h3>
                  <p>Sections Found</p>
                </div>

                <div style={styles.analysisStatCard}>
                  <TrendingUp size={23} />
                  <h3>{analysis.foundKeywords?.length || 0}</h3>
                  <p>Keywords Found</p>
                </div>

              </div>

              {/* SKILLS */}

              <div style={styles.reportCard}>

                <div style={styles.reportCardHeading}>
                  <BrainCircuit size={23} />
                  <h3>Identified Skills</h3>
                </div>

                {analysis.skills?.length > 0 ? (

                  <div style={styles.skillContainer}>
                    {analysis.skills.map((skill, index) => (
                      <span key={index} style={styles.skillBadge}>
                        {skill}
                      </span>
                    ))}
                  </div>

                ) : (

                  <p style={styles.noItems}>
                    No matching skills were identified.
                  </p>

                )}

              </div>

              {/* RESUME SECTIONS */}

              <div style={styles.twoColumn}>

                <div style={styles.reportCard}>

                  <div style={styles.reportCardHeading}>
                    <CheckCircle size={23} />
                    <h3>Sections Found</h3>
                  </div>

                  {renderAnalysisList(
                    analysis.foundSections,
                    "No standard sections detected."
                  )}

                </div>

                <div style={styles.reportCard}>

                  <div style={styles.reportCardHeading}>
                    <AlertCircle size={23} />
                    <h3>Missing Sections</h3>
                  </div>

                  {renderAnalysisList(
                    analysis.missingSections,
                    "All checked sections were detected!"
                  )}

                </div>

              </div>

              {/* KEYWORDS */}

              <div style={styles.twoColumn}>

                <div style={styles.reportCard}>

                  <div style={styles.reportCardHeading}>
                    <Target size={23} />
                    <h3>Keywords Found</h3>
                  </div>

                  {renderAnalysisList(
                    analysis.foundKeywords,
                    "No matching action keywords detected."
                  )}

                </div>

                <div style={styles.reportCard}>

                  <div style={styles.reportCardHeading}>
                    <AlertCircle size={23} />
                    <h3>Keywords to Consider</h3>
                  </div>

                  {renderAnalysisList(
                    analysis.missingKeywords,
                    "All checked keywords were detected!"
                  )}

                </div>

              </div>

              {/* STRENGTHS */}

              <div style={styles.reportCard}>

                <div style={styles.reportCardHeading}>
                  <Award size={23} />
                  <h3>Resume Strengths</h3>
                </div>

                {renderAnalysisList(
                  analysis.strengths,
                  "Keep developing your resume to highlight your strengths."
                )}

              </div>

              {/* SUGGESTIONS */}

              <div style={styles.suggestionsCard}>

                <div style={styles.reportCardHeading}>
                  <Lightbulb size={24} />
                  <h3>Improvement Suggestions</h3>
                </div>

                {renderAnalysisList(
                  analysis.suggestions,
                  "Continue tailoring your resume to each job application."
                )}

              </div>

              <p style={styles.disclaimer}>
                Note: This ATS score is an estimate generated using
                ResumeAI's rule-based analysis. It is not an actual score
                from an employer's Applicant Tracking System.
              </p>

            </>

          )}

        </section>

        {/* RECENT RESUMES */}

        <section style={styles.resumeSection}>

          <div style={styles.resumeHeader}>

            <div>
              <h2>Recent Resumes</h2>

              <p style={styles.sectionDescription}>
                Your recently uploaded resume documents.
              </p>
            </div>

            <Link to="/my-resumes" style={styles.viewAllButton}>
              View All
            </Link>

          </div>

          {loading ? (

            <p>Loading resumes...</p>

          ) : resumes.length === 0 ? (

            <p style={styles.emptyMessage}>
              No resumes uploaded yet. Upload your first resume!
            </p>

          ) : (

            <div style={styles.resumeList}>

              {resumes.slice(0, 3).map((resume) => (

                <div key={resume._id} style={styles.resumeItem}>

                  <div style={styles.resumeIcon}>
                    <FileText size={25} />
                  </div>

                  <div style={styles.resumeDetails}>

                    <strong>{resume.fileName}</strong>

                    <p>
                      Type: {resume.fileType.toUpperCase()} |
                      Uploaded: {
                        new Date(resume.uploadDate).toLocaleDateString()
                      }
                    </p>

                    <p>
                      Analysis Score: {resume.analysisScore}
                    </p>

                  </div>

                  <a
                    href={getResumeUrl(resume.filePath)}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.downloadButton}
                  >
                    <Download size={18} />
                    View
                  </a>

                </div>

              ))}

            </div>

          )}

        </section>

        {/* BOTTOM SECTION */}

        <section style={styles.bottomCard}>

          <div>
            <h2>Let's Build Your Professional Resume</h2>

            <p>
              Resume analysis is now available. Resume Generator
              features will be developed next.
            </p>
          </div>

          <Sparkles size={45} />

        </section>

        <footer style={styles.footer}>
          © 2026 ResumeAI. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}


// DASHBOARD STYLES

const styles = {

  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f7f6fc",
    fontFamily: "Inter, sans-serif"
  },

  sidebar: {
    width: "250px",
    background: "#24134d",
    color: "white",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "25px",
    fontWeight: "800",
    marginBottom: "55px",
    color: "#ffffff"
  },

  menuTitle: {
    fontSize: "12px",
    color: "#b8a9e6",
    marginBottom: "20px",
    letterSpacing: "2px"
  },

  activeMenu: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "14px",
    background: "#6941d5",
    borderRadius: "10px",
    marginBottom: "12px"
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "14px",
    color: "#d4cbea",
    marginBottom: "10px"
  },

  menuLink: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "14px",
    color: "#d4cbea",
    marginBottom: "10px",
    textDecoration: "none",
    borderRadius: "10px"
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    marginTop: "auto",
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    background: "#392568",
    color: "white",
    fontSize: "15px",
    cursor: "pointer"
  },

  main: {
    flex: 1,
    padding: "35px",
    minWidth: 0
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "35px"
  },

  heading: {
    fontSize: "28px",
    color: "#24134d"
  },

  subheading: {
    color: "#777",
    marginTop: "7px"
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "white",
    padding: "12px 18px",
    borderRadius: "12px"
  },

  avatar: {
    width: "42px",
    height: "42px",
    background: "#eee8ff",
    color: "#6941d5",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  email: {
    fontSize: "12px",
    color: "#888",
    marginTop: "4px"
  },

  welcomeCard: {
    background: "linear-gradient(120deg, #7046e8, #4924b9)",
    color: "white",
    borderRadius: "20px",
    padding: "40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "35px"
  },

  welcomeTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "12px",
    letterSpacing: "1px",
    marginBottom: "18px",
    color: "#e5dcff"
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "22px",
    marginBottom: "35px"
  },

  card: {
    background: "white",
    padding: "27px",
    borderRadius: "16px",
    boxShadow: "0 5px 20px rgba(40,20,80,0.05)"
  },

  iconBox: {
    width: "50px",
    height: "50px",
    background: "#eee8ff",
    color: "#6941d5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    marginBottom: "20px"
  },

  actionButton: {
    display: "inline-block",
    marginTop: "18px",
    padding: "10px 16px",
    background: "#6941d5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    textDecoration: "none",
    fontSize: "14px"
  },

  comingSoon: {
    display: "inline-block",
    marginTop: "18px",
    padding: "7px 12px",
    background: "#f0ebff",
    color: "#6941d5",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },

  uploadSection: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "35px",
    boxShadow: "0 5px 20px rgba(40,20,80,0.05)"
  },

  sectionDescription: {
    color: "#888",
    marginTop: "8px",
    marginBottom: "20px"
  },

  fileBox: {
    border: "2px dashed #c8b9f3",
    borderRadius: "12px",
    padding: "30px",
    textAlign: "center",
    color: "#6941d5"
  },

  fileText: {
    marginTop: "12px",
    marginBottom: "10px",
    color: "#555",
    wordBreak: "break-word"
  },

  chooseButton: {
    display: "inline-block",
    marginTop: "15px",
    padding: "10px 20px",
    background: "#eee8ff",
    color: "#6941d5",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  uploadButton: {
    marginTop: "18px",
    padding: "12px 25px",
    background: "#6941d5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  successMessage: {
    color: "#16834b",
    marginTop: "15px",
    fontWeight: "600"
  },

  errorMessage: {
    color: "#d93025",
    marginTop: "15px",
    fontWeight: "600"
  },

  analysisSection: {
    background: "white",
    padding: "30px",
    borderRadius: "18px",
    marginBottom: "35px",
    boxShadow: "0 5px 20px rgba(40,20,80,0.05)"
  },

  analysisHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "25px",
    color: "#24134d"
  },

  analysisHeaderActions: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap"
  },

  downloadReportButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 17px",
    background: "#6941d5",
    color: "white",
    border: "none",
    borderRadius: "9px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer"
  },

  reportTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#6941d5",
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "1px",
    marginBottom: "10px"
  },

  reportIcon: {
    background: "#eee8ff",
    color: "#6941d5",
    padding: "17px",
    borderRadius: "14px"
  },

  scoreContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "25px",
    flexWrap: "wrap",
    background: "#faf9ff",
    border: "1px solid #eee8ff",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "22px"
  },

  scoreLeft: {
    flex: 1,
    minWidth: "220px"
  },

  smallLabel: {
    color: "#888",
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "1px"
  },

  scoreNumber: {
    fontSize: "55px",
    fontWeight: "800",
    color: "#24134d",
    marginTop: "8px"
  },

  scoreCategory: {
    display: "inline-block",
    padding: "8px 15px",
    borderRadius: "20px",
    fontWeight: "700",
    fontSize: "13px",
    marginTop: "5px"
  },

  scoreDescription: {
    color: "#777",
    fontSize: "14px",
    lineHeight: "1.6",
    marginTop: "15px",
    maxWidth: "430px"
  },

  scoreRight: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px"
  },

  progressCircle: {
    width: "155px",
    height: "155px",
    borderRadius: "50%",
    background: "conic-gradient(#6941d5 0deg, #eee8ff 0deg)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  progressInner: {
    width: "125px",
    height: "125px",
    borderRadius: "50%",
    background: "white",
    border: "5px solid #6941d5",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#24134d"
  },

  analysisStats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
    gap: "15px",
    marginBottom: "22px"
  },

  analysisStatCard: {
    background: "#faf9ff",
    border: "1px solid #eee8ff",
    padding: "20px",
    borderRadius: "12px",
    color: "#6941d5"
  },

  reportCard: {
    background: "#ffffff",
    border: "1px solid #eee8ff",
    padding: "23px",
    borderRadius: "13px",
    marginBottom: "20px",
    color: "#24134d"
  },

  reportCardHeading: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#6941d5",
    marginBottom: "18px"
  },

  skillContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },

  skillBadge: {
    background: "#eee8ff",
    color: "#5933bb",
    padding: "9px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600"
  },

  twoColumn: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "18px"
  },

  listItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    color: "#555",
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "12px"
  },

  listBullet: {
    color: "#6941d5",
    fontWeight: "bold",
    fontSize: "18px"
  },

  noItems: {
    color: "#888",
    fontSize: "14px",
    lineHeight: "1.6"
  },

  suggestionsCard: {
    background: "#f5f0ff",
    border: "1px solid #e3d8ff",
    padding: "25px",
    borderRadius: "13px",
    marginBottom: "20px",
    color: "#24134d"
  },

  disclaimer: {
    color: "#888",
    fontSize: "12px",
    lineHeight: "1.6",
    marginTop: "10px"
  },

  noAnalysis: {
    textAlign: "center",
    padding: "50px 20px",
    color: "#6941d5"
  },

  resumeSection: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "35px",
    boxShadow: "0 5px 20px rgba(40,20,80,0.05)"
  },

  resumeHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "20px"
  },

  viewAllButton: {
    background: "#6941d5",
    color: "white",
    padding: "10px 17px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "13px"
  },

  emptyMessage: {
    color: "#888",
    padding: "20px 0"
  },

  resumeList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  resumeItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    padding: "18px",
    background: "#faf9ff",
    border: "1px solid #eee8ff",
    borderRadius: "12px"
  },

  resumeIcon: {
    background: "#eee8ff",
    color: "#6941d5",
    padding: "12px",
    borderRadius: "10px"
  },

  resumeDetails: {
    flex: 1,
    minWidth: "150px"
  },

  downloadButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "#6941d5",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    fontSize: "13px",
    textDecoration: "none"
  },

  bottomCard: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    color: "#6941d5"
  },

  footer: {
    textAlign: "center",
    color: "#888",
    fontSize: "13px",
    marginTop: "40px"
  }

};

export default Dashboard;