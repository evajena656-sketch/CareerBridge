import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Register.css";

import registerillustration from "../assets/careerbridge-register-illustration.png";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    course: "",
    graduationYear: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            password: formData.password,
            course: formData.course,
            graduationYear: Number(formData.graduationYear),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed. Please try again."
        );
      }

      alert("Registration successful! Please login.");

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        course: "",
        graduationYear: "",
      });

      navigate("/login");

    } catch (err) {
      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">

      {/* LEFT EDITORIAL PANEL */}
      <section className="register-art-panel">

        <Link to="/" className="register-logo">
          Career<span>Bridge.</span>
        </Link>

        <div className="register-art-content">

          <p className="register-eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          <h1>
            A new chapter
            <br />
            begins with <em>you.</em>
          </h1>

          <p className="register-art-description">
            Explore opportunities, build skills,
            and shape a future that belongs to you.
          </p>

          <div className="register-image-wrap">
            <img
              src={registerillustration}
              alt="Student exploring academic opportunities"
              className="register-illustration"
            />
          </div>

        </div>

        <div className="register-panel-footer">
          <span>DISCOVER</span>
          <span>DEVELOP</span>
          <span>MOVE FORWARD</span>
        </div>

      </section>

      {/* RIGHT REGISTRATION PANEL */}
      <section className="register-form-panel">

        <div className="register-top">
          <span>CREATE YOUR ACCOUNT</span>

          <Link to="/">
            Back to home ↗
          </Link>
        </div>

        <div className="register-form-container">

          <p className="register-form-label">
            START YOUR JOURNEY
          </p>

          <h2>Register.</h2>

          <p className="register-description">
            A few details are all it takes to get started.
            Join CareerBridge and discover what comes next.
          </p>

          <form onSubmit={handleRegister}>

            <div className="register-fields">

              {/* FULL NAME */}
              <div className="register-input-group">
                <label htmlFor="fullName">
                  Full Name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="register-input-group">
                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="register-input-group">
                <label htmlFor="password">
                  Password
                </label>

                <div className="register-password-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="register-input-group">
                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <div className="register-password-wrap">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* COURSE */}
              <div className="register-input-group">
                <label htmlFor="course">
                  Course
                </label>

                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your course</option>
                  <option value="BCA">BCA</option>
                  <option value="BBA">BBA</option>
                  <option value="B.Com">B.Com</option>
                  <option value="BA">BA</option>
                  <option value="B.Sc">B.Sc</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* GRADUATION YEAR */}
              <div className="register-input-group">
                <label htmlFor="graduationYear">
                  Graduation Year
                </label>

                <select
                  id="graduationYear"
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your year</option>

                  {Array.from(
                    { length: 8 },
                    (_, i) => 2026 + i
                  ).map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* VALIDATION ERROR */}
            {error && (
              <p className="register-error" role="alert">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <span>↗</span>}
            </button>

          </form>

          {/* LOGIN LINK */}
          <div className="register-signin">
            <span>Already have an account?</span>
            <Link to="/login">Login</Link>
          </div>

          <div className="register-divider">
            <span></span>
            <p>CAREERBRIDGE</p>
            <span></span>
          </div>

        </div>

        <div className="register-bottom">
          © 2026 CareerBridge. All rights reserved.
        </div>

      </section>

    </main>
  );
}

export default Register;