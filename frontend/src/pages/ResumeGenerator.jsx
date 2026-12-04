import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  LayoutDashboard,
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Code,
  FolderKanban,
  Award,
  Plus,
  Trash2,
  Eye,
  Sparkles
} from "lucide-react";

function ResumeGenerator() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedIn: "",
    portfolio: "",
    summary: "",
    education: [
      { degree: "", institution: "", year: "", grade: "" }
    ],
    experience: [
      { role: "", company: "", duration: "", description: "" }
    ],
    skills: "",
    projects: [
      { title: "", description: "", technologies: "" }
    ],
    certifications: ""
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    setFormData((previous) => ({
      ...previous,
      [section]: previous[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addItem = (section, emptyItem) => {
    setFormData((previous) => ({
      ...previous,
      [section]: [...previous[section], { ...emptyItem }]
    }));
  };

  const removeItem = (section, index) => {
    setFormData((previous) => ({
      ...previous,
      [section]: previous[section].filter((_, i) => i !== index)
    }));
  };

  const handlePreview = () => {
    if (!formData.fullName.trim() || !formData.email.trim()) {
      alert("Please enter your full name and email address.");
      return;
    }

    setShowPreview(true);
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <BrainCircuit size={30} />
          <span>ResumeAI</span>
        </div>

        <p style={styles.menuTitle}>MENU</p>

        <Link to="/dashboard" style={styles.menuLink}>
          <LayoutDashboard size={19} />
          Dashboard
        </Link>

        <Link to="/my-resumes" style={styles.menuLink}>
          <FileText size={19} />
          My Resumes
        </Link>

        <div style={styles.activeMenu}>
          <Sparkles size={19} />
          Resume Generator
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1>Create Your Professional Resume</h1>
            <p>Fill in your details to build your resume.</p>
          </div>

          <button
            type="button"
            style={styles.previewButton}
            onClick={handlePreview}
          >
            <Eye size={18} />
            Preview Resume
          </button>
        </header>

        <section style={styles.introCard}>
          <Sparkles size={30} />
          <div>
            <h2>Build a Resume That Stands Out</h2>
            <p>
              Add your information below. You can preview your resume
              whenever you're ready.
            </p>
          </div>
        </section>

        {/* PERSONAL INFORMATION */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <User size={22} />
            <h2>Personal Information</h2>
          </div>

          <div style={styles.grid}>
            <Field label="Full Name *" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" />
            <Field label="Email Address *" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
            <Field label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter your phone number" />
            <Field label="Location" name="location" value={formData.location} onChange={handleChange} placeholder="City, State" />
            <Field label="LinkedIn Profile" name="linkedIn" value={formData.linkedIn} onChange={handleChange} placeholder="LinkedIn URL" />
            <Field label="Portfolio / GitHub" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="Portfolio or GitHub URL" />
          </div>
        </section>

        {/* PROFESSIONAL SUMMARY */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <BrainCircuit size={22} />
            <h2>Professional Summary</h2>
          </div>

          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            placeholder="Write a short professional introduction about yourself..."
            style={styles.textarea}
          />
        </section>

        {/* EDUCATION */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <GraduationCap size={22} />
            <h2>Education</h2>
          </div>

          {formData.education.map((item, index) => (
            <div key={index} style={styles.repeatBox}>
              <div style={styles.grid}>
                <Field label="Degree" value={item.degree} onChange={(e) => handleArrayChange("education", index, "degree", e.target.value)} placeholder="e.g. BCA, MCA, B.Tech" />
                <Field label="Institution" value={item.institution} onChange={(e) => handleArrayChange("education", index, "institution", e.target.value)} placeholder="College / University" />
                <Field label="Year" value={item.year} onChange={(e) => handleArrayChange("education", index, "year", e.target.value)} placeholder="2023 - 2026" />
                <Field label="Grade / CGPA" value={item.grade} onChange={(e) => handleArrayChange("education", index, "grade", e.target.value)} placeholder="e.g. 7.5 CGPA" />
              </div>

              {formData.education.length > 1 && (
                <button type="button" style={styles.removeButton} onClick={() => removeItem("education", index)}>
                  <Trash2 size={16} /> Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" style={styles.addButton} onClick={() => addItem("education", { degree: "", institution: "", year: "", grade: "" })}>
            <Plus size={17} /> Add Education
          </button>
        </section>

        {/* EXPERIENCE */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <Briefcase size={22} />
            <h2>Work Experience</h2>
          </div>

          {formData.experience.map((item, index) => (
            <div key={index} style={styles.repeatBox}>
              <div style={styles.grid}>
                <Field label="Job Title" value={item.role} onChange={(e) => handleArrayChange("experience", index, "role", e.target.value)} placeholder="Job title" />
                <Field label="Company" value={item.company} onChange={(e) => handleArrayChange("experience", index, "company", e.target.value)} placeholder="Company name" />
                <Field label="Duration" value={item.duration} onChange={(e) => handleArrayChange("experience", index, "duration", e.target.value)} placeholder="e.g. Jan 2025 - Dec 2025" />
              </div>

              <textarea
                value={item.description}
                onChange={(e) => handleArrayChange("experience", index, "description", e.target.value)}
                placeholder="Describe your responsibilities and achievements..."
                style={styles.textarea}
              />

              {formData.experience.length > 1 && (
                <button type="button" style={styles.removeButton} onClick={() => removeItem("experience", index)}>
                  <Trash2 size={16} /> Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" style={styles.addButton} onClick={() => addItem("experience", { role: "", company: "", duration: "", description: "" })}>
            <Plus size={17} /> Add Experience
          </button>
        </section>

        {/* SKILLS */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <Code size={22} />
            <h2>Skills</h2>
          </div>

          <textarea
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="Enter your skills separated by commas. Example: Java, Python, React, MySQL, HTML, CSS"
            style={styles.textarea}
          />
        </section>

        {/* PROJECTS */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <FolderKanban size={22} />
            <h2>Projects</h2>
          </div>

          {formData.projects.map((item, index) => (
            <div key={index} style={styles.repeatBox}>
              <Field label="Project Title" value={item.title} onChange={(e) => handleArrayChange("projects", index, "title", e.target.value)} placeholder="Project name" />

              <textarea
                value={item.description}
                onChange={(e) => handleArrayChange("projects", index, "description", e.target.value)}
                placeholder="Describe your project..."
                style={styles.textarea}
              />

              <Field label="Technologies Used" value={item.technologies} onChange={(e) => handleArrayChange("projects", index, "technologies", e.target.value)} placeholder="React, Node.js, MySQL..." />

              {formData.projects.length > 1 && (
                <button type="button" style={styles.removeButton} onClick={() => removeItem("projects", index)}>
                  <Trash2 size={16} /> Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" style={styles.addButton} onClick={() => addItem("projects", { title: "", description: "", technologies: "" })}>
            <Plus size={17} /> Add Project
          </button>
        </section>

        {/* CERTIFICATIONS */}

        <section style={styles.card}>
          <div style={styles.sectionHeading}>
            <Award size={22} />
            <h2>Certifications & Achievements</h2>
          </div>

          <textarea
            name="certifications"
            value={formData.certifications}
            onChange={handleChange}
            placeholder="Enter certifications and achievements..."
            style={styles.textarea}
          />
        </section>

        <button type="button" style={styles.bottomPreviewButton} onClick={handlePreview}>
          <Eye size={19} />
          Preview My Resume
        </button>

        {/* RESUME PREVIEW */}

        {showPreview && (
          <section style={styles.previewCard}>
            <div style={styles.previewHeader}>
              <h2>Resume Preview</h2>
              <button type="button" style={styles.closeButton} onClick={() => setShowPreview(false)}>
                Close Preview
              </button>
            </div>

            <div style={styles.resumePaper}>
              <h1>{formData.fullName}</h1>
              <p style={styles.contactLine}>
                {[formData.email, formData.phone, formData.location].filter(Boolean).join(" | ")}
              </p>

              {[formData.linkedIn, formData.portfolio].filter(Boolean).join(" | ") && (
                <p style={styles.contactLine}>
                  {[formData.linkedIn, formData.portfolio].filter(Boolean).join(" | ")}
                </p>
              )}

              {formData.summary && (
                <>
                  <h3>PROFESSIONAL SUMMARY</h3>
                  <p>{formData.summary}</p>
                </>
              )}

              <h3>EDUCATION</h3>
              {formData.education.filter((item) => item.degree || item.institution).map((item, index) => (
                <p key={index}>
                  <strong>{item.degree}</strong> {item.institution && `— ${item.institution}`}
                  <br />
                  {item.year} {item.grade && `| ${item.grade}`}
                </p>
              ))}

              {formData.experience.some((item) => item.role || item.company || item.description) && (
                <>
                  <h3>WORK EXPERIENCE</h3>
                  {formData.experience.map((item, index) => (
                    <div key={index}>
                      <strong>{item.role}</strong> {item.company && `— ${item.company}`}
                      <p>{item.duration}</p>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </>
              )}

              {formData.skills && (
                <>
                  <h3>SKILLS</h3>
                  <p>{formData.skills}</p>
                </>
              )}

              {formData.projects.some((item) => item.title || item.description) && (
                <>
                  <h3>PROJECTS</h3>
                  {formData.projects.map((item, index) => (
                    <div key={index}>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                      <p>{item.technologies}</p>
                    </div>
                  ))}
                </>
              )}

              {formData.certifications && (
                <>
                  <h3>CERTIFICATIONS & ACHIEVEMENTS</h3>
                  <p>{formData.certifications}</p>
                </>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function Field({ label, name, value, onChange, placeholder }) {
  return (
    <label style={styles.fieldLabel}>
      {label}
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={styles.input}
      />
    </label>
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
    width: "240px",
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
    marginBottom: "55px"
  },
  menuTitle: {
    fontSize: "12px",
    color: "#b8a9e6",
    marginBottom: "20px",
    letterSpacing: "2px"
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
  activeMenu: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "14px",
    background: "#6941d5",
    borderRadius: "10px",
    marginBottom: "12px"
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
    marginBottom: "25px",
    color: "#24134d"
  },
  previewButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 18px",
    background: "#6941d5",
    color: "white",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "600"
  },
  introCard: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    background: "linear-gradient(120deg, #7046e8, #4924b9)",
    color: "white",
    padding: "25px",
    borderRadius: "16px",
    marginBottom: "25px"
  },
  card: {
    background: "white",
    padding: "27px",
    borderRadius: "15px",
    marginBottom: "22px",
    boxShadow: "0 5px 20px rgba(40,20,80,0.05)"
  },
  sectionHeading: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#6941d5",
    marginBottom: "22px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px"
  },
  fieldLabel: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
    color: "#555",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "16px"
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 14px",
    border: "1px solid #ddd5f5",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px"
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    boxSizing: "border-box",
    padding: "13px",
    border: "1px solid #ddd5f5",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    resize: "vertical",
    fontFamily: "inherit",
    lineHeight: "1.6",
    marginTop: "10px"
  },
  repeatBox: {
    border: "1px solid #eee8ff",
    padding: "18px",
    borderRadius: "11px",
    marginBottom: "15px"
  },
  addButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 15px",
    border: "1px solid #6941d5",
    background: "white",
    color: "#6941d5",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },
  removeButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 12px",
    border: "none",
    background: "#fff0f0",
    color: "#d93025",
    borderRadius: "7px",
    cursor: "pointer",
    marginTop: "10px"
  },
  bottomPreviewButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    width: "100%",
    padding: "15px",
    background: "#6941d5",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    marginBottom: "25px"
  },
  previewCard: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    marginTop: "20px"
  },
  previewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    color: "#24134d"
  },
  closeButton: {
    padding: "9px 14px",
    background: "#eee8ff",
    color: "#6941d5",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },
  resumePaper: {
    maxWidth: "800px",
    margin: "auto",
    padding: "40px",
    border: "1px solid #ddd",
    color: "#333",
    lineHeight: "1.7",
    background: "white"
  },
  contactLine: {
    color: "#666",
    fontSize: "13px",
    marginBottom: "8px"
  }
};

export default ResumeGenerator;