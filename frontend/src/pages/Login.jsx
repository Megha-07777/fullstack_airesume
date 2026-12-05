import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  BrainCircuit,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import {
  loginUser,
  googleLoginUser
} from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  // STORE LOGIN DETAILS
  const saveLoginDetails = (response) => {
    const storage = rememberMe ? localStorage : sessionStorage;

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    storage.setItem("token", response.token);
    storage.setItem("user", JSON.stringify(response.user));
  };

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // NORMAL EMAIL LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    try {
      setLoading(true);

      const response = await loginUser(formData);

      saveLoginDetails(response);

      setMessage(response.message);
      setMessageType("success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Login failed! Please try again."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN SUCCESS
  const handleGoogleSuccess = async (credentialResponse) => {
    setMessage("");
    setMessageType("");

    try {
      if (!credentialResponse.credential) {
        throw new Error("Google credential was not received.");
      }

      setLoading(true);

      const response = await googleLoginUser(
        credentialResponse.credential
      );

      saveLoginDetails(response);

      setMessage(response.message || "Google login successful!");
      setMessageType("success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Google login failed. Please try again."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN FAILURE
  const handleGoogleError = () => {
    setMessage("Google login was unsuccessful. Please try again.");
    setMessageType("error");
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
            Welcome Back!
            <span> Your Career Journey Continues.</span>
          </h1>

          <p>
            Sign in to access your resume dashboard,
            analyze your resume and build your professional future.
          </p>

          <div className="auth-decoration">
            <BrainCircuit size={140} />
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="auth-right">

          <div className="auth-form-container">

            <span className="section-tag">WELCOME BACK</span>

            <h2>Login to Your Account</h2>

            <p className="auth-subtitle">
              Enter your details to continue.
            </p>

            {/* EMAIL AND PASSWORD LOGIN */}

            <form onSubmit={handleSubmit}>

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
                    placeholder="Enter your password"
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

              {/* REMEMBER AND FORGOT */}

              <div className="form-options">

                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>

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

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Logging In..." : "Login"}

                {!loading && <ArrowRight size={19} />}
              </button>

            </form>

            {/* DIVIDER */}

            <div className="auth-divider">
              <span>OR</span>
            </div>

            {/* GOOGLE LOGIN */}

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                margin: "20px 0",
                width: "100%"
              }}
            >
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                text="continue_with"
                shape="rectangular"
                theme="outline"
                size="large"
                width="300"
                useOneTap={false}
              />
            </div>

            {/* REGISTER */}

            <p className="auth-register">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;