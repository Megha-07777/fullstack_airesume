import React from "react";
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  Sparkles,
  ArrowRight,
  FileSearch,
  Gauge,
  WandSparkles,
  LayoutTemplate,
  Target,
  ShieldCheck,
  Zap,
  CheckCircle
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <FileSearch size={30} />,
      title: "AI Resume Analysis",
      description: "Upload your resume and get detailed feedback to improve its quality."
    },
    {
      icon: <Gauge size={30} />,
      title: "ATS Score Checker",
      description: "Check your resume's ATS compatibility and discover areas for improvement."
    },
    {
      icon: <WandSparkles size={30} />,
      title: "Smart Resume Generator",
      description: "Create professional resumes with AI-powered content suggestions."
    },
    {
      icon: <LayoutTemplate size={30} />,
      title: "Professional Templates",
      description: "Choose from attractive resume templates designed for different careers."
    }
  ];

  const statistics = [
    { number: "1000+", label: "Resumes Created" },
    { number: "500+", label: "Resumes Analyzed" },
    { number: "50+", label: "Professional Templates" },
    { number: "95%", label: "User Satisfaction" }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-content">

          <div className="hero-tag">
            <Sparkles size={16} />
            AI POWERED RESUME PLATFORM
          </div>

          <h1>
            Build Your Future With
            <span> Smarter Resumes</span>
          </h1>

          <p>
            Analyze your resume, improve your ATS compatibility
            and generate professional resumes with AI assistance.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started <ArrowRight size={18} />
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>

        </div>

        <div className="hero-image">
          <div className="resume-card">
            <BrainCircuit size={45} />
            <h2>Resume Analysis</h2>
            <div className="score">85%</div>
            <h3>ATS Compatibility Score</h3>
            <p>Your resume is looking good!</p>
          </div>
        </div>
      </section>


      {/* FEATURES SECTION */}

      <section className="features-section" id="features">

        <div className="section-heading">
          <span className="section-tag">OUR FEATURES</span>

          <h2>
            Everything You Need to
            <span> Build a Better Resume</span>
          </h2>

          <p>
            Powerful tools to help you create, analyze and improve
            your resume in one place.
          </p>
        </div>

        <div className="features-container">

          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow">
                <ArrowRight size={18} />
              </span>
            </div>
          ))}

        </div>
      </section>


      {/* STATISTICS SECTION */}

      <section className="stats-section">

        <div className="stats-heading">
          <span className="section-tag">RESUMEAI AT A GLANCE</span>

          <h2>
            Making Resume Building
            <span> Smarter and Easier</span>
          </h2>
        </div>

        <div className="stats-container">

          {statistics.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}

        </div>

        <p className="stats-note">
          Illustrative figures for the project demo.
        </p>

      </section>


      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <div className="about-content">

          <span className="section-tag">ABOUT RESUMEAI</span>

          <h2>
            Your Career Journey
            <span> Starts With a Better Resume</span>
          </h2>

          <p>
            ResumeAI is designed to make resume building easier
            and smarter. Our platform helps users create professional
            resumes, analyze their existing resumes and improve their
            chances of getting noticed by recruiters.
          </p>

          <div className="about-points">

            <div className="about-point">
              <CheckCircle size={20} />
              Easy-to-use resume building tools
            </div>

            <div className="about-point">
              <CheckCircle size={20} />
              Intelligent resume suggestions
            </div>

            <div className="about-point">
              <CheckCircle size={20} />
              Professional resume templates
            </div>

            <div className="about-point">
              <CheckCircle size={20} />
              Resume improvement recommendations
            </div>

          </div>

          <Link to="/register" className="primary-btn about-btn">
            Explore ResumeAI <ArrowRight size={18} />
          </Link>

        </div>

        <div className="about-cards">

          <div className="about-card">
            <div className="about-icon">
              <Target size={30} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To simplify resume creation and help people present
              their skills and experience professionally.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <ShieldCheck size={30} />
            </div>
            <h3>Our Approach</h3>
            <p>
              To provide simple, useful and accessible tools
              for creating better resumes.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <Zap size={30} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To make the resume-building process smarter,
              faster and more convenient.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;