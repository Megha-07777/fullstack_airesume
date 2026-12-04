import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BrainCircuit,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import { registerUser } from "../services/authService";

function Register() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // HANDLE REGISTRATION
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      setMessage(response.message);
      setMessageType("success");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed!"
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* LEFT SIDE */}

        <div className="auth-left">

          <div className="auth-logo">
            <BrainCircuit size={38} />
            <span>ResumeAI</span>
          </div>

          <h1>
            Create Your Account!
            <span> Start Building Your Future.</span>
          </h1>

          <p>
            Join ResumeAI and take control of your career journey.
            Create professional resumes, analyze your skills
            and improve your job opportunities.
          </p>

          <div className="auth-decoration">
            <BrainCircuit size={140} />
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="auth-right">

          <div className="auth-form-container">

            <span className="section-tag">GET STARTED</span>

            <h2>Create Account</h2>

            <p className="auth-subtitle">
              Fill in your details to create your account.
            </p>


            <form onSubmit={handleSubmit}>

              {/* FULL NAME */}

              <div className="form-group">

                <label>Full Name</label>

                <div className="input-box">
                  <User size={19} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>


              {/* EMAIL */}

              <div className="form-group">

                <label>Email Address</label>

                <div className="input-box">
                  <Mail size={19} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>


              {/* PASSWORD */}

              <div className="form-group">

                <label>Password</label>

                <div className="input-box">
                  <Lock size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    minLength="6"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>

              </div>


              {/* CONFIRM PASSWORD */}

              <div className="form-group">

                <label>Confirm Password</label>

                <div className="input-box">
                  <Lock size={19} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    minLength="6"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>

              </div>


              {/* TERMS */}

              <div className="register-terms">

                <label>
                  <input type="checkbox" required />
                  I agree to the Terms and Conditions.
                </label>

              </div>


              {/* SUCCESS / ERROR MESSAGE */}

              {message && (
                <p
                  style={{
                    color: messageType === "success" ? "green" : "red",
                    marginBottom: "15px",
                    fontSize: "14px"
                  }}
                >
                  {message}
                </p>
              )}


              {/* REGISTER BUTTON */}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight size={19} />}
              </button>

            </form>


            <div className="auth-divider">
              <span>OR</span>
            </div>


            <p className="auth-register">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;