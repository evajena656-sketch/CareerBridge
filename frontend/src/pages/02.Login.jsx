import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";
import loginillustration from "../assets/careerbridge-login-illustration.png";
import Footer from "../components/Footer";
import { useCareerBridge } from "../context/CareerBridgeContext";

function UserIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </svg>
  );
}

function AdminIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
      <path d="M5 9v7c4 3 10 3 14 0V9" />
      <path d="M21 8v7" />
    </svg>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { loginUser } = useCareerBridge();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: email.trim(),
            password: password,
            role: role,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (data.role === "STUDENT" && role === "student") {
        loginUser({
          email: email.trim(),
          role: "STUDENT",
        });

        navigate("/dashboard");
      } else if (
        data.role === "ADMIN" &&
        role === "admin"
      ) {
        loginUser({
          email: email.trim(),
          role: "ADMIN",
        });

        navigate("/admin");
      } else {
        setError("Invalid account role.");
      }
    } catch (err) {
      setError(
        err.message || "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-shell">
      <main className="login-page">

        <section className="login-art-panel">
          <Link to="/" className="login-logo">
            Career<span>Bridge.</span>
          </Link>

          <div className="login-art-content">
            <p className="login-eyebrow">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h1>
              Every journey
              <br />
              has a <em>starting point.</em>
            </h1>

            <p className="login-art-description">
              Your ambitions deserve opportunities.
              Sign in and continue building a future
              that belongs to you.
            </p>

            <div className="login-image-wrap">
              <img
                src={loginillustration}
                alt="Student illustration for CareerBridge"
                className="login-illustration"
              />
            </div>
          </div>

          <div className="login-panel-footer">
            <span>DISCOVER</span>
            <span>DEVELOP</span>
            <span>MOVE FORWARD</span>
          </div>
        </section>

        <section className="login-form-panel">
          <div className="login-top-text">
            <span>WELCOME BACK</span>
            <Link to="/">Back to home ↗</Link>
          </div>

          <div className="login-form-container">
            <p className="form-label">
              YOUR CAREERBRIDGE ACCOUNT
            </p>

            <h2>Login.</h2>

            <p className="form-description">
              Pick up where you left off.
              Your next opportunity awaits.
            </p>

            <form onSubmit={handleLogin}>
              <div className="login-role-group">
                <label>Login as</label>

                <div className="login-role-options">
                  <button
                    type="button"
                    className={`login-role-btn ${
                      role === "student" ? "active" : ""
                    }`}
                    onClick={() => setRole("student")}
                    aria-pressed={role === "student"}
                  >
                    <UserIcon />
                    <span>Student</span>
                  </button>

                  <button
                    type="button"
                    className={`login-role-btn ${
                      role === "admin" ? "active" : ""
                    }`}
                    onClick={() => setRole("admin")}
                    aria-pressed={role === "admin"}
                  >
                    <AdminIcon />
                    <span>Admin</span>
                  </button>
                </div>
              </div>

              <div className="login-input-group">
                <label htmlFor="email">
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-input-group">
                <label htmlFor="password">
                  Password
                </label>

                <div className="password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <span>✓ Secure access to your account</span>
              </div>

              {error && (
                <p role="alert" style={{ color: "#c0392b" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Continue"}
                {!loading && <span>↗</span>}
              </button>
            </form>

            <div className="register-link">
              <p>
                Don't have an account?{" "}
                <Link to="/register">Register</Link>
              </p>
            </div>

            <div className="login-divider">
              <span></span>
              <p>CAREERBRIDGE</p>
              <span></span>
            </div>
          </div>

          <div className="login-bottom">
            <span>
              © 2026 CareerBridge. All rights reserved.
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Login;