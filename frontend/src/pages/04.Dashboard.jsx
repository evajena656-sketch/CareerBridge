import React from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";
import dashboardillustration from "../assets/student-dashboard-illustration.png";

function Icon({ name, size = 22 }) {
  const icons = {
   user: "👤",
    briefcase: "▱",
    chart: "◫",
    check: "✓",
    clock: "◷",
    arrow: "↗",
    graduation: "✳",
  };

  return (
    <span
      className={`editorial-icon icon-${name}`}
      style={{ fontSize: `${size}px` }}
      aria-hidden="true"
    >
      {icons[name]}
    </span>
  );
}

function Dashboard() {
  const opportunities = [
    {
      category: "INTERNSHIP",
      title: "Frontend Developer Intern",
      company: "Technova Solutions",
      number: "01",
    },
    {
      category: "INTERNSHIP",
      title: "Data Analyst Intern",
      company: "Insight Labs",
      number: "02",
    },
    {
      category: "FULL-TIME",
      title: "Software Developer",
      company: "NextGen Tech",
      number: "03",
    },
  ];

  return (
    <main className="student-dashboard">

      {/* NAVIGATION */}
      <nav className="dashboard-navbar">
        <Link to="/" className="dashboard-logo">
          <Icon name="graduation" size={30} />
          <span>CareerBridge<span className="logo-dot">.</span></span>
        </Link>

        <div className="dashboard-nav-links">
          <Link to="/dashboard" className="active">Dashboard</Link>
          <Link to="/opportunities">Opportunities</Link>
          <Link to="/myapplications">My Applications</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/" className="logout-link">Logout</Link>
          <Link to="/profile" className="nav-user-icon" aria-label="Profile">
            <Icon name="user" size={23} />
          </Link>
        </div>
      </nav>

      {/* EDITORIAL HERO */}
      <section className="dashboard-welcome">
        <div className="welcome-content">
          <span className="editorial-eyebrow">
            YOUR CAREER JOURNEY · 2026
          </span>

          <h1>
            Your future
            <br />
            starts <em>here.</em>
          </h1>

          <p>
            Explore meaningful opportunities, discover your potential,
            and take the next step towards the career you deserve.
          </p>

          <Link to="/opportunities" className="welcome-cta">
            Explore Opportunities <Icon name="arrow" />
          </Link>
        </div>

        <div className="welcome-illustration">
          <img
            src={dashboardillustration}
            alt="Student studying with a laptop"
          />
          <div className="illustration-caption">
            DREAM BIG. BUILD YOUR FUTURE.
          </div>
        </div>

        <span className="hero-index">01 / YOUR JOURNEY</span>
      </section>

      {/* STUDENT PROFILE */}
      <section className="profile-completion-card">
        <div className="student-info">
          <div className="student-avatar">
            <Icon name="user" size={36} />
          </div>

          <div>
            <span className="section-kicker">WELCOME BACK</span>
            <h2>Hi, Eva!</h2>
            <p>BCA Computer Application</p>
          </div>
        </div>

        <div className="profile-progress">
          <div className="progress-heading">
            <span>PROFILE COMPLETION</span>
            <strong>75%</strong>
          </div>

          <div className="progress-track">
            <div className="progress-fill"></div>
          </div>

          <p>You're almost there. Complete your profile to stand out.</p>
        </div>

        <Link to="/profile" className="complete-profile-btn">
          Complete Profile <Icon name="arrow" />
        </Link>
      </section>

      {/* MAIN CONTENT */}
      <section className="dashboard-bottom">

        {/* OPPORTUNITIES */}
        <div className="dashboard-panel opportunities-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">HANDPICKED FOR YOU</span>
              <h2>Opportunities worth exploring<span>.</span></h2>
              <p>Take a look at where your next chapter could begin.</p>
            </div>

            <Link to="/opportunities" className="editorial-text-link">
              View all <Icon name="arrow" />
            </Link>
          </div>

          <div className="opportunity-list">
            {opportunities.map((item) => (
              <Link
                to="/opportunitydetails"
                className="opportunity-row"
                key={item.number}
              >
                <span className="opportunity-number">{item.number}</span>

                <div className="opportunity-info">
                  <span className="opportunity-type">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.company}</p>
                </div>

                <span className="opportunity-arrow">
                  <Icon name="arrow" size={25} />
                </span>
              </Link>
            ))}
          </div>

          <Link to="/opportunities" className="browse-all-link">
            Discover more opportunities <Icon name="arrow" />
          </Link>
        </div>

        {/* APPLICATION STATUS */}
        <div className="dashboard-panel status-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">YOUR PROGRESS</span>
              <h2>Application journal<span>.</span></h2>
              <p>A little progress goes a long way.</p>
            </div>

            <Link to="/my-applications" className="editorial-text-link">
              Details <Icon name="arrow" />
            </Link>
          </div>

          <div className="status-total">
            <span>TOTAL APPLICATIONS</span>
            <strong>03</strong>
          </div>

          <div className="status-items">
            <div className="status-item accepted">
              <span className="status-symbol">✓</span>
              <div>
                <h3>01</h3>
                <p>Accepted</p>
              </div>
            </div>

            <div className="status-item review">
              <span className="status-symbol">◷</span>
              <div>
                <h3>02</h3>
                <p>Under Review</p>
              </div>
            </div>
          </div>

          <Link to="/my-applications" className="application-link">
            Track your applications <Icon name="arrow" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="dashboard-footer">
        <Link to="/" className="footer-brand">CareerBridge.</Link>
        <span>YOUR JOURNEY. YOUR POSSIBILITIES.</span>
        <span>© 2026 CAREERBRIDGE</span>
      </footer>

    </main>
  );
}

export default Dashboard;