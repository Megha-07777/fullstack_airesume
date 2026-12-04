import React from "react";
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-brand">

          <div className="footer-logo">
            <BrainCircuit size={32} />
            <span>ResumeAI</span>
          </div>

          <p>
            Build smarter resumes, improve your ATS compatibility
            and take the next step towards your career with ResumeAI.
          </p>

        </div>


        {/* QUICK LINKS */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
          <Link to="/login">Login</Link>

        </div>


        {/* OUR SERVICES */}

        <div className="footer-column">

          <h3>Our Services</h3>

          <a href="#features">Resume Analysis</a>
          <a href="#features">ATS Score Checker</a>
          <a href="#features">Resume Generator</a>
          <a href="#features">Resume Templates</a>

        </div>


        {/* CONTACT */}

        <div className="footer-column footer-contact">

          <h3>Contact Us</h3>

          <p>
            <Mail size={17} />
            support@resumeai.com
          </p>

          <p>
            <Phone size={17} />
            Contact Support
          </p>

          <p>
            <MapPin size={17} />
            India
          </p>

        </div>

      </div>


      {/* BOTTOM FOOTER */}

      <div className="footer-bottom">

        <p>
          © 2026 ResumeAI. All Rights Reserved.
        </p>

        <a href="#top">
          Back to Top <ArrowRight size={16} />
        </a>

      </div>

    </footer>
  );
}

export default Footer;