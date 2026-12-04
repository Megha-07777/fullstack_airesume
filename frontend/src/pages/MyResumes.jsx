import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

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
  ArrowLeft,
  Trash2
} from "lucide-react";

function MyResumes() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) ||
    JSON.parse(sessionStorage.getItem("user")) ||
    {};

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchResumes = async () => {
    try {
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

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchResumes();
  }, []);

  const handleDelete = async (resumeId, fileName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${fileName}"?`
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(resumeId);
      setMessage("");
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/resumes/${resumeId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete resume.");
      }

      setResumes((previousResumes) =>
        previousResumes.filter(
          (resume) => resume._id !== resumeId
        )
      );

      setMessage("Resume deleted successfully!");

    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  const getResumeUrl = (filePath) => {
    const fileName = filePath.split(/[\\/]/).pop();

    return `http://localhost:5000/uploads/${encodeURIComponent(fileName)}`;
  };

  return (
    <div style={styles.container}>

      <aside style={styles.sidebar}>

        <div style={styles.logo}>
          <BrainCircuit size={32} />
          <span>ResumeAI</span>
        </div>

        <div style={styles.menuTitle}>MENU</div>

        <Link to="/dashboard" style={styles.menuItem}>
          <LayoutDashboard size={19} />
          Dashboard
        </Link>

        <div style={styles.activeMenu}>
          <FileText size={19} />
          My Resumes
        </div>

        <div style={styles.menuItem}>
          <Sparkles size={19} />
          AI Analysis
        </div>

        <div style={styles.menuItem}>
          <Settings size={19} />
          Settings
        </div>

        <button onClick={handleLogout} style={styles.logoutButton}>
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      <main style={styles.main}>

        <header style={styles.header}>

          <div>
            <h1>My Resumes</h1>

            <p style={styles.subheading}>
              Manage and access all your uploaded resumes.
            </p>
          </div>

          <div style={styles.profile}>

            <div style={styles.avatar}>
              <User size={22} />
            </div>

            <div>
              <strong>{user.name || "User"}</strong>

              <p style={styles.email}>
                {user.email || "Welcome to ResumeAI"}
              </p>
            </div>

          </div>

        </header>

        <Link to="/dashboard" style={styles.backButton}>
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <section style={styles.statsCard}>

          <div>
            <FileText size={35} />
            <h2>{resumes.length}</h2>
            <p>Total Uploaded Resumes</p>
          </div>

        </section>

        <section style={styles.resumeSection}>

          <div style={styles.sectionHeader}>
            <h2>Your Documents</h2>

            <Link to="/dashboard" style={styles.uploadButton}>
              <Upload size={17} />
              Upload New
            </Link>
          </div>

          {message && (
            <p style={styles.successMessage}>
              {message}
            </p>
          )}

          {loading ? (

            <p style={styles.infoMessage}>
              Loading your resumes...
            </p>

          ) : error ? (

            <p style={styles.errorMessage}>
              {error}
            </p>

          ) : resumes.length === 0 ? (

            <div style={styles.emptyState}>
              <FileText size={55} />

              <h3>No Resumes Yet</h3>

              <p>
                Upload your first resume to see it here.
              </p>

              <Link to="/dashboard" style={styles.uploadButton}>
                Upload Resume
              </Link>
            </div>

          ) : (

            <div style={styles.resumeList}>

              {resumes.map((resume) => (

                <div key={resume._id} style={styles.resumeItem}>

                  <div style={styles.resumeIcon}>
                    <FileText size={28} />
                  </div>

                  <div style={styles.resumeDetails}>

                    <h3>{resume.fileName}</h3>

                    <p>
                      File Type: {resume.fileType.toUpperCase()}
                    </p>

                    <p>
                      Uploaded:{" "}
                      {new Date(resume.uploadDate).toLocaleDateString()}
                    </p>

                    <p>
                      Analysis Score: {resume.analysisScore}
                    </p>

                  </div>

                  <a
                    href={getResumeUrl(resume.filePath)}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.viewButton}
                  >
                    <Download size={17} />
                    View Resume
                  </a>

                  <button
                    onClick={() =>
                      handleDelete(resume._id, resume.fileName)
                    }
                    disabled={deletingId === resume._id}
                    style={{
                      ...styles.deleteButton,
                      opacity: deletingId === resume._id ? 0.6 : 1
                    }}
                  >
                    <Trash2 size={17} />
                    {deletingId === resume._id ? "Deleting..." : "Delete"}
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

        <footer style={styles.footer}>
          © 2026 ResumeAI. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}

const styles = {

  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f7f6fc",
    fontFamily: "Inter, sans-serif"
  },

  sidebar: {
    width: "250px",
    minHeight: "100vh",
    background: "#24134d",
    color: "white",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column"
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "25px",
    fontWeight: "800",
    marginBottom: "55px"
  },

  menuTitle: {
    fontSize: "12px",
    color: "#b8a9e6",
    marginBottom: "20px",
    letterSpacing: "2px"
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "14px",
    color: "#d4cbea",
    marginBottom: "10px",
    textDecoration: "none"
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
    marginBottom: "30px",
    color: "#24134d"
  },

  subheading: {
    color: "#777",
    marginTop: "8px"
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

  backButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#6941d5",
    textDecoration: "none",
    marginBottom: "25px"
  },

  statsCard: {
    background: "linear-gradient(120deg, #7046e8, #4924b9)",
    color: "white",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "30px"
  },

  resumeSection: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 5px 20px rgba(40,20,80,0.05)"
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "25px",
    color: "#24134d"
  },

  uploadButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "11px 17px",
    background: "#6941d5",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "14px"
  },

  resumeList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  resumeItem: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    flexWrap: "wrap",
    padding: "20px",
    background: "#faf9ff",
    border: "1px solid #eee8ff",
    borderRadius: "12px"
  },

  resumeIcon: {
    background: "#eee8ff",
    color: "#6941d5",
    padding: "15px",
    borderRadius: "12px"
  },

  resumeDetails: {
    flex: 1,
    minWidth: "180px",
    color: "#24134d"
  },

  viewButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#6941d5",
    color: "white",
    padding: "11px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "13px"
  },

  deleteButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#dc3545",
    color: "white",
    padding: "11px 16px",
    border: "none",
    borderRadius: "8px",
    fontSize: "13px",
    cursor: "pointer"
  },

  successMessage: {
    color: "#18864b",
    background: "#e8f8ef",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "18px"
  },

  emptyState: {
    textAlign: "center",
    padding: "50px 20px",
    color: "#6941d5"
  },

  infoMessage: {
    color: "#777",
    padding: "20px"
  },

  errorMessage: {
    color: "#d93025",
    padding: "20px"
  },

  footer: {
    textAlign: "center",
    color: "#888",
    fontSize: "13px",
    marginTop: "40px"
  }

};

export default MyResumes;