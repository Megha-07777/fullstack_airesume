import React, { useState } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import {
  BrainCircuit,
  ArrowLeft,
  Sparkles,
  User,
  GraduationCap,
  Briefcase,
  Code,
  FolderGit2,
  Award,
  Download,
  Loader2,
  CheckCircle,
  AlertCircle,
  FileText,
  Plus,
  Trash2
} from "lucide-react";

import API from "../services/api";

const createEducation = () => ({
  degree: "",
  college: "",
  startYear: "",
  graduationYear: "",
  grade: ""
});

const createExperience = () => ({
  jobTitle: "",
  company: "",
  employmentType: "",
  startDate: "",
  endDate: "",
  responsibilities: ""
});

const createProject = () => ({
  title: "",
  technologies: "",
  description: "",
  link: ""
});

const createCertification = () => ({
  name: "",
  organization: "",
  issueDate: "",
  credentialId: ""
});

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="ai-field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder }) {
  return (
    <div className="ai-field">
      <label>{label}</label>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={3}
      />
    </div>
  );
}

function AIResumeGenerator() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    skills: "",
    jobDescription: ""
  });

  const [educationList, setEducationList] = useState([
    createEducation()
  ]);

  const [experienceList, setExperienceList] = useState([
    createExperience()
  ]);

  const [projectsList, setProjectsList] = useState([
    createProject()
  ]);

  const [certificationsList, setCertificationsList] = useState([
    createCertification()
  ]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [generatedResume, setGeneratedResume] = useState(null);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const updateList = (setter, list, index, field, value) => {
    setter(
      list.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const removeItem = (setter, list, index) => {
    if (list.length === 1) {
      setter([list[0]]);
      return;
    }

    setter(list.filter((_, i) => i !== index));
  };

  const handleGenerate = async () => {
    if (!formData.fullName.trim() || !formData.skills.trim()) {
      setMessage("Please enter your full name and skills.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    setMessage("");
    setGeneratedResume(null);

    try {
      const response = await API.post("/ai/generate", {
        ...formData,

        education: educationList.filter((item) =>
          Object.values(item).some((value) =>
            String(value || "").trim()
          )
        ),

        experience: experienceList.filter((item) =>
          Object.values(item).some((value) =>
            String(value || "").trim()
          )
        ),

        projects: projectsList.filter((item) =>
          Object.values(item).some((value) =>
            String(value || "").trim()
          )
        ),

        certifications: certificationsList.filter((item) =>
          Object.values(item).some((value) =>
            String(value || "").trim()
          )
        )
      });

      const data = response.data;

      if (!data.success) {
        throw new Error(
          data.message || "Resume generation failed."
        );
      }

      const resume = data.resume || data.generatedResume;

      if (!resume) {
        throw new Error(
          "The AI response did not contain a resume."
        );
      }

      setGeneratedResume(resume);
      setMessage("Your AI-generated resume is ready!");
      setMessageType("success");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Unable to generate your resume."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  const getResumeValue = (...values) =>
    values.find(
      (value) =>
        value !== undefined &&
        value !== null &&
        value !== ""
    ) || "";

  const resume =
    typeof generatedResume === "object" &&
    generatedResume !== null
      ? generatedResume
      : {};

  const summary = getResumeValue(
    resume.professionalSummary,
    resume.summary
  );

  const technicalSkills = getResumeValue(
    resume.technicalSkills,
    resume.skills
  );

  const formatEntry = (item, section) => {
    if (typeof item === "string") return item;

    if (!item || typeof item !== "object") {
      return String(item || "");
    }

    const lines = [];

    const add = (value) => {
      if (value) lines.push(String(value));
    };

    if (section === "Education") {
      add(
        [item.degree, item.fieldOfStudy]
          .filter(Boolean)
          .join(" — ")
      );

      add(
        [
          item.college,
          item.university,
          item.institution
        ]
          .filter(Boolean)
          .join(", ")
      );

      add(
        [
          item.startYear,
          item.graduationYear || item.endYear
        ]
          .filter(Boolean)
          .join(" – ")
      );

      add(item.grade || item.cgpa || item.percentage);

    } else if (section === "Work Experience") {
      add(
        [
          item.jobTitle || item.position || item.role,
          item.company || item.organization
        ]
          .filter(Boolean)
          .join(" | ")
      );

      add(
        [
          item.employmentType,
          item.startDate,
          item.endDate
        ]
          .filter(Boolean)
          .join(" • ")
      );

      add(
        item.responsibilities ||
        item.description ||
        item.achievements
      );

    } else if (section === "Projects") {
      add(item.title || item.name);
      add(item.technologies || item.techStack);
      add(item.description);
      add(item.link || item.url);

    } else if (section === "Certifications & Achievements") {
      add(
        item.name ||
        item.title ||
        item.certification
      );

      add(
        [
          item.organization || item.issuer,
          item.issueDate || item.date
        ]
          .filter(Boolean)
          .join(" • ")
      );

      add(item.credentialId);

    } else {
      Object.values(item).forEach(add);
    }

    return lines.filter(Boolean).join("\n");
  };

  const formatContent = (content, section = "") => {
    if (!content) return "";

    if (typeof content === "string") {
      return content;
    }

    if (Array.isArray(content)) {
      return content
        .map((item) => formatEntry(item, section))
        .filter(Boolean)
        .join("\n\n");
    }

    if (typeof content === "object") {
      return formatEntry(content, section);
    }

    return String(content);
  };

  const downloadResume = () => {
    if (!generatedResume) return;

    const doc = new jsPDF({
      unit: "mm",
      format: "a4"
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const left = 18;
    const right = 18;
    const usableWidth = pageWidth - left - right;

    let y = 22;

    const ensureSpace = (height) => {
      if (y + height > pageHeight - 18) {
        doc.addPage();
        y = 20;
      }
    };

    const addSection = (title, content) => {
      const text = formatContent(content, title).trim();

      if (!text) return;

      ensureSpace(17);

      doc.setTextColor(35, 55, 88);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);

      doc.text(title.toUpperCase(), left, y);

      y += 2;

      doc.setDrawColor(205, 214, 228);
      doc.line(left, y, pageWidth - right, y);

      y += 6;

      doc.setTextColor(55, 65, 81);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);

      text.split("\n").forEach((paragraph) => {
        if (!paragraph.trim()) {
          y += 2;
          return;
        }

        const lines = doc.splitTextToSize(
          paragraph,
          usableWidth
        );

        lines.forEach((line) => {
          ensureSpace(5);

          doc.text(line, left, y);
          y += 4.8;
        });
      });

      y += 5;
    };

    doc.setTextColor(27, 45, 75);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(21);

    const name = getResumeValue(
      resume.fullName,
      formData.fullName
    );

    doc.text(name || "Professional Resume", left, y);

    y += 7;

    const contact = [
      getResumeValue(
        resume.email,
        resume.contact?.email,
        formData.email
      ),
      getResumeValue(
        resume.phone,
        resume.contact?.phone,
        formData.phone
      )
    ]
      .filter(Boolean)
      .join("  |  ");

    if (contact) {
      doc.setTextColor(100, 116, 139);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);

      doc.text(contact, left, y);
      y += 7;
    }

    doc.setDrawColor(35, 55, 88);
    doc.setLineWidth(0.7);

    doc.line(left, y, pageWidth - right, y);

    y += 10;

    addSection("Professional Summary", summary);
    addSection("Education", resume.education);
    addSection("Work Experience", resume.experience);
    addSection("Technical Skills", technicalSkills);
    addSection("Projects", resume.projects);
    addSection(
      "Certifications & Achievements",
      resume.certifications
    );

    doc.save("Professional_AI_Resume.pdf");
  };

  const renderSection = (title, content) => {
    const formatted = formatContent(
      content,
      title
    ).trim();

    if (!formatted) return null;

    return (
      <div className="resume-section" key={title}>
        <h3>{title}</h3>
        <p>{formatted}</p>
      </div>
    );
  };

  return (
    <div className="ai-generator-page">

      <style>{`
        .ai-generator-page {
          min-height: 100vh;
          background: #f4f6fb;
          padding: 35px 5%;
          color: #172033;
          font-family: Arial, sans-serif;
        }

        .ai-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 35px;
        }

        .ai-back {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: #475569;
          font-weight: 600;
        }

        .ai-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #4f46e5;
          font-size: 20px;
          font-weight: 800;
        }

        .ai-hero {
          text-align: center;
          margin-bottom: 35px;
        }

        .ai-hero-icon {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          background: #e8eaff;
          color: #4f46e5;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 15px;
        }

        .ai-hero h1 {
          font-size: 32px;
          margin: 5px 0 10px;
        }

        .ai-hero p {
          color: #64748b;
          font-size: 15px;
        }

        .ai-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 25px;
          max-width: 1250px;
          margin: auto;
          align-items: start;
        }

        .ai-card {
          background: white;
          border-radius: 16px;
          padding: 25px;
          box-shadow: 0 5px 25px rgba(15, 23, 42, 0.05);
          border: 1px solid #e8ebf2;
        }

        .ai-card-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 23px;
          padding-bottom: 17px;
          border-bottom: 1px solid #edf0f5;
        }

        .ai-card-heading h2 {
          font-size: 19px;
          margin: 0;
        }

        .ai-card-heading p {
          color: #94a3b8;
          font-size: 12px;
          margin: 5px 0 0;
        }

        .ai-section-title {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 700;
          color: #4f46e5;
          margin: 25px 0 14px;
        }

        .ai-field {
          margin-bottom: 15px;
        }

        .ai-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #334155;
        }

        .ai-field input,
        .ai-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border: 1px solid #dce2ed;
          border-radius: 9px;
          font-size: 13px;
          outline: none;
          font-family: inherit;
          color: #172033;
          background: white;
        }

        .ai-field input:focus,
        .ai-field textarea:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .ai-field textarea {
          resize: vertical;
          min-height: 85px;
        }

        .form-item-card {
          padding: 17px;
          border: 1px solid #e2e7f0;
          border-radius: 12px;
          background: #fafbff;
          margin-bottom: 15px;
        }

        .form-item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .form-item-header strong {
          font-size: 13px;
          color: #334155;
        }

        .remove-item {
          border: none;
          background: #fff1f2;
          color: #e11d48;
          padding: 7px;
          border-radius: 7px;
          cursor: pointer;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 12px;
        }

        .add-item {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 14px;
          border: 1px solid #c7d2fe;
          color: #4f46e5;
          background: #eef2ff;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          font-size: 13px;
        }

        .ai-generate-btn {
          width: 100%;
          padding: 15px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          color: white;
          font-weight: 700;
          font-size: 15px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          margin-top: 25px;
        }

        .ai-generate-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .ai-message {
          padding: 13px;
          border-radius: 9px;
          margin-top: 16px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 13px;
        }

        .ai-message.error {
          background: #fff1f2;
          color: #be123c;
        }

        .ai-message.success {
          background: #ecfdf5;
          color: #047857;
        }

        .ai-preview {
          background: white;
          border: 1px solid #dfe4ed;
          padding: 35px;
          min-height: 550px;
        }

        .resume-header {
          border-bottom: 2px solid #263b63;
          padding-bottom: 18px;
          margin-bottom: 22px;
        }

        .resume-header h1 {
          color: #172b4d;
          font-size: 25px;
          margin: 0 0 10px;
        }

        .resume-contact {
          color: #64748b;
          font-size: 11px;
        }

        .resume-section {
          margin-bottom: 21px;
        }

        .resume-section h3 {
          font-size: 12px;
          color: #263b63;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 1px solid #dce2ed;
          padding-bottom: 7px;
          margin-bottom: 10px;
        }

        .resume-section p {
          color: #475569;
          font-size: 12px;
          line-height: 1.7;
          white-space: pre-wrap;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .resume-download {
          width: 100%;
          padding: 13px;
          margin-top: 18px;
          border: none;
          border-radius: 9px;
          background: #172b4d;
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        .ai-empty {
          min-height: 500px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          color: #94a3b8;
        }

        .ai-empty-icon {
          width: 75px;
          height: 75px;
          border-radius: 22px;
          background: #f0f1ff;
          color: #6366f1;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 20px;
        }

        .ai-empty h3 {
          color: #334155;
          margin-bottom: 8px;
        }

        .ai-empty p {
          max-width: 260px;
          font-size: 13px;
          line-height: 1.6;
        }

        @media(max-width: 850px) {
          .ai-layout {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 550px) {
          .ai-generator-page {
            padding: 20px 4%;
          }

          .ai-hero h1 {
            font-size: 25px;
          }

          .ai-card {
            padding: 18px;
          }

          .ai-preview {
            padding: 22px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="ai-topbar">
        <Link to="/dashboard" className="ai-back">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="ai-brand">
          <BrainCircuit size={25} />
          ResumeAI
        </div>
      </div>

      <div className="ai-hero">
        <div className="ai-hero-icon">
          <Sparkles size={27} />
        </div>

        <h1>AI Resume Generator</h1>

        <p>
          Create a professional, ATS-friendly resume with AI assistance.
        </p>
      </div>

      <div className="ai-layout">

        {/* LEFT: RESUME FORM */}

        <div className="ai-card">

          <div className="ai-card-heading">
            <FileText size={23} color="#4f46e5" />

            <div>
              <h2>Your Information</h2>
              <p>Enter your details to prepare your resume.</p>
            </div>
          </div>

          {/* PERSONAL INFORMATION */}

          <div className="ai-section-title">
            <User size={17} />
            Personal Information
          </div>

          <Field
            label="Full Name *"
            value={formData.fullName}
            onChange={(e) =>
              handleChange("fullName", e.target.value)
            }
            placeholder="Enter your full name"
          />

          <Field
            label="Email Address"
            value={formData.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
            placeholder="example@email.com"
            type="email"
          />

          <Field
            label="Phone Number"
            value={formData.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value)
            }
            placeholder="Enter your phone number"
          />

          {/* EDUCATION */}

          <div className="ai-section-title">
            <GraduationCap size={18} />
            Education
          </div>

          {educationList.map((item, index) => (
            <div className="form-item-card" key={index}>

              <div className="form-item-header">
                <strong>Education {index + 1}</strong>

                {educationList.length > 1 && (
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() =>
                      removeItem(
                        setEducationList,
                        educationList,
                        index
                      )
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="form-grid">

                <Field
                  label="Degree / Course"
                  value={item.degree}
                  onChange={(e) =>
                    updateList(
                      setEducationList,
                      educationList,
                      index,
                      "degree",
                      e.target.value
                    )
                  }
                  placeholder="BCA, MCA, B.Tech..."
                />

                <Field
                  label="College / University"
                  value={item.college}
                  onChange={(e) =>
                    updateList(
                      setEducationList,
                      educationList,
                      index,
                      "college",
                      e.target.value
                    )
                  }
                  placeholder="College name"
                />

                <Field
                  label="Start Year"
                  value={item.startYear}
                  onChange={(e) =>
                    updateList(
                      setEducationList,
                      educationList,
                      index,
                      "startYear",
                      e.target.value
                    )
                  }
                  placeholder="2022"
                />

                <Field
                  label="Graduation Year"
                  value={item.graduationYear}
                  onChange={(e) =>
                    updateList(
                      setEducationList,
                      educationList,
                      index,
                      "graduationYear",
                      e.target.value
                    )
                  }
                  placeholder="2025"
                />

                <Field
                  label="CGPA / Percentage"
                  value={item.grade}
                  onChange={(e) =>
                    updateList(
                      setEducationList,
                      educationList,
                      index,
                      "grade",
                      e.target.value
                    )
                  }
                  placeholder="7.5 CGPA / 75%"
                />

              </div>
            </div>
          ))}

          <button
            type="button"
            className="add-item"
            onClick={() =>
              setEducationList([
                ...educationList,
                createEducation()
              ])
            }
          >
            <Plus size={17} />
            Add Another Education
          </button>

          {/* WORK EXPERIENCE */}

          <div className="ai-section-title">
            <Briefcase size={18} />
            Work Experience
          </div>

          {experienceList.map((item, index) => (
            <div className="form-item-card" key={index}>

              <div className="form-item-header">
                <strong>Experience {index + 1}</strong>

                {experienceList.length > 1 && (
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() =>
                      removeItem(
                        setExperienceList,
                        experienceList,
                        index
                      )
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <Field
                label="Job Title"
                value={item.jobTitle}
                onChange={(e) =>
                  updateList(
                    setExperienceList,
                    experienceList,
                    index,
                    "jobTitle",
                    e.target.value
                  )
                }
                placeholder="Software Developer Intern"
              />

              <Field
                label="Company Name"
                value={item.company}
                onChange={(e) =>
                  updateList(
                    setExperienceList,
                    experienceList,
                    index,
                    "company",
                    e.target.value
                  )
                }
                placeholder="Company name"
              />

              <Field
                label="Employment Type"
                value={item.employmentType}
                onChange={(e) =>
                  updateList(
                    setExperienceList,
                    experienceList,
                    index,
                    "employmentType",
                    e.target.value
                  )
                }
                placeholder="Internship, Full-time, Part-time..."
              />

              <div className="form-grid">

                <Field
                  label="Start Date"
                  value={item.startDate}
                  onChange={(e) =>
                    updateList(
                      setExperienceList,
                      experienceList,
                      index,
                      "startDate",
                      e.target.value
                    )
                  }
                  placeholder="Jan 2025"
                />

                <Field
                  label="End Date"
                  value={item.endDate}
                  onChange={(e) =>
                    updateList(
                      setExperienceList,
                      experienceList,
                      index,
                      "endDate",
                      e.target.value
                    )
                  }
                  placeholder="Present"
                />

              </div>

              <TextArea
                label="Responsibilities"
                value={item.responsibilities}
                onChange={(e) =>
                  updateList(
                    setExperienceList,
                    experienceList,
                    index,
                    "responsibilities",
                    e.target.value
                  )
                }
                placeholder="Describe your responsibilities and achievements..."
              />

            </div>
          ))}

          <button
            type="button"
            className="add-item"
            onClick={() =>
              setExperienceList([
                ...experienceList,
                createExperience()
              ])
            }
          >
            <Plus size={17} />
            Add Another Experience
          </button>

          {/* SKILLS */}

          <div className="ai-section-title">
            <Code size={18} />
            Technical Skills
          </div>

          <TextArea
            label="Skills *"
            value={formData.skills}
            onChange={(e) =>
              handleChange("skills", e.target.value)
            }
            placeholder="Java, Python, React, HTML, CSS, MySQL..."
          />

          {/* PROJECTS */}

          <div className="ai-section-title">
            <FolderGit2 size={18} />
            Projects
          </div>

          {projectsList.map((item, index) => (
            <div className="form-item-card" key={index}>

              <div className="form-item-header">
                <strong>Project {index + 1}</strong>

                {projectsList.length > 1 && (
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() =>
                      removeItem(
                        setProjectsList,
                        projectsList,
                        index
                      )
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <Field
                label="Project Title"
                value={item.title}
                onChange={(e) =>
                  updateList(
                    setProjectsList,
                    projectsList,
                    index,
                    "title",
                    e.target.value
                  )
                }
                placeholder="ResumeAI - Resume Analyzer"
              />

              <Field
                label="Technologies Used"
                value={item.technologies}
                onChange={(e) =>
                  updateList(
                    setProjectsList,
                    projectsList,
                    index,
                    "technologies",
                    e.target.value
                  )
                }
                placeholder="React, Node.js, MongoDB..."
              />

              <TextArea
                label="Project Description"
                value={item.description}
                onChange={(e) =>
                  updateList(
                    setProjectsList,
                    projectsList,
                    index,
                    "description",
                    e.target.value
                  )
                }
                placeholder="Explain the project, features and your contribution..."
              />

              <Field
                label="Project Link (Optional)"
                value={item.link}
                onChange={(e) =>
                  updateList(
                    setProjectsList,
                    projectsList,
                    index,
                    "link",
                    e.target.value
                  )
                }
                placeholder="GitHub or live project link"
              />

            </div>
          ))}

          <button
            type="button"
            className="add-item"
            onClick={() =>
              setProjectsList([
                ...projectsList,
                createProject()
              ])
            }
          >
            <Plus size={17} />
            Add Another Project
          </button>

          {/* CERTIFICATIONS */}

          <div className="ai-section-title">
            <Award size={18} />
            Certifications & Achievements
          </div>

          {certificationsList.map((item, index) => (
            <div className="form-item-card" key={index}>

              <div className="form-item-header">
                <strong>Certification {index + 1}</strong>

                {certificationsList.length > 1 && (
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() =>
                      removeItem(
                        setCertificationsList,
                        certificationsList,
                        index
                      )
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <Field
                label="Certification Name"
                value={item.name}
                onChange={(e) =>
                  updateList(
                    setCertificationsList,
                    certificationsList,
                    index,
                    "name",
                    e.target.value
                  )
                }
                placeholder="Python Programming"
              />

              <Field
                label="Issuing Organization"
                value={item.organization}
                onChange={(e) =>
                  updateList(
                    setCertificationsList,
                    certificationsList,
                    index,
                    "organization",
                    e.target.value
                  )
                }
                placeholder="Organization name"
              />

              <div className="form-grid">

                <Field
                  label="Issue Date"
                  value={item.issueDate}
                  onChange={(e) =>
                    updateList(
                      setCertificationsList,
                      certificationsList,
                      index,
                      "issueDate",
                      e.target.value
                    )
                  }
                  placeholder="June 2025"
                />

                <Field
                  label="Credential ID (Optional)"
                  value={item.credentialId}
                  onChange={(e) =>
                    updateList(
                      setCertificationsList,
                      certificationsList,
                      index,
                      "credentialId",
                      e.target.value
                    )
                  }
                  placeholder="Credential ID"
                />

              </div>
            </div>
          ))}

          <button
            type="button"
            className="add-item"
            onClick={() =>
              setCertificationsList([
                ...certificationsList,
                createCertification()
              ])
            }
          >
            <Plus size={17} />
            Add Another Certification
          </button>

          {/* JOB DESCRIPTION */}

          <div className="ai-section-title">
            <FileText size={18} />
            Target Job
          </div>

          <TextArea
            label="Job Description"
            value={formData.jobDescription}
            onChange={(e) =>
              handleChange("jobDescription", e.target.value)
            }
            placeholder="Paste the job description to tailor your resume..."
          />

          <button
            className="ai-generate-btn"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={19} />
                Generating Resume...
              </>
            ) : (
              <>
                <Sparkles size={19} />
                Generate Professional Resume
              </>
            )}
          </button>

          {message && (
            <div className={`ai-message ${messageType}`}>
              {messageType === "success" ? (
                <CheckCircle size={18} />
              ) : (
                <AlertCircle size={18} />
              )}

              {message}
            </div>
          )}

        </div>

        {/* RIGHT: RESUME PREVIEW */}

        <div className="ai-card">

          <div className="ai-card-heading">
            <FileText size={23} color="#4f46e5" />

            <div>
              <h2>Professional Resume Preview</h2>
              <p>
                Your successfully generated resume will appear here.
              </p>
            </div>
          </div>

          {generatedResume ? (
            <>

              <div className="ai-preview">

                <div className="resume-header">

                  <h1>
                    {resume.fullName || formData.fullName}
                  </h1>

                  <div className="resume-contact">
                    {[
                      getResumeValue(
                        resume.email,
                        resume.contact?.email,
                        formData.email
                      ),
                      getResumeValue(
                        resume.phone,
                        resume.contact?.phone,
                        formData.phone
                      )
                    ]
                      .filter(Boolean)
                      .join(" | ")}
                  </div>

                </div>

                {renderSection(
                  "Professional Summary",
                  summary
                )}

                {renderSection(
                  "Education",
                  resume.education
                )}

                {renderSection(
                  "Work Experience",
                  resume.experience
                )}

                {renderSection(
                  "Technical Skills",
                  technicalSkills
                )}

                {renderSection(
                  "Projects",
                  resume.projects
                )}

                {renderSection(
                  "Certifications & Achievements",
                  resume.certifications
                )}

              </div>

              <button
                className="resume-download"
                onClick={downloadResume}
              >
                <Download size={18} />
                Download Professional Resume PDF
              </button>

            </>
          ) : (

            <div className="ai-empty">

              <div className="ai-empty-icon">
                <BrainCircuit size={35} />
              </div>

              <h3>Your resume will appear here</h3>

              <p>
                Complete your information and generate your resume.
                Your professional preview and PDF download will become
                available after successful AI generation.
              </p>

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default AIResumeGenerator;