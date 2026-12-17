import React from "react";
import { Link } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminIcon({ type, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "dashboard":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="5" rx="1" />
          <rect x="13" y="10" width="8" height="11" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2" />
        </svg>
      );
    case "file":
      return (
        <svg {...common}>
          <path d="M6 3h8l4 4v14H6z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </svg>
      );
    case "logout":
      return (
        <svg {...common}>
          <path d="M10 17l5-5-5-5M15 12H3" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common} width={14} height={14}>
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      );
    case "briefcase-small":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );
    default:
      return null;
  }
}

function AdminAvatarArt() {
  return (
    <svg
      className="admin-avatar-art"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrated admin profile"
    >
      <rect width="100" height="100" fill="#F0DDE7" />
      <path d="M15 100c3-23 16-34 35-34s32 11 35 34" fill="#805A76" />
      <path d="M29 43c0-21 8-31 22-31 16 0 24 12 22 32l-5 18H34z" fill="#33242F" />
      <ellipse cx="51" cy="47" rx="19" ry="23" fill="#C98970" />
      <path d="M31 42c1-21 10-31 23-31 12 0 20 8 22 23-9-2-17-8-21-15-6 11-14 17-24 19z" fill="#33242F" />
      <path d="M43 49h2M58 49h2" stroke="#542C4A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M47 59c3 3 7 3 10 0" fill="none" stroke="#9B5E55" strokeWidth="2" strokeLinecap="round" />
      <path d="M39 69l12 10 12-10" fill="#FFFFFF" />
    </svg>
  );
}

function CampusIllustration() {
  return (
    <svg
      className="admin-campus-art"
      viewBox="0 0 320 155"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a campus building"
    >
      <circle cx="258" cy="35" r="19" fill="#E3C7D7" />
      <path d="M24 137h272" stroke="#B99BAE" strokeWidth="2" />
      <path d="M61 71h198v66H61z" fill="#D8B8CB" />
      <path d="M47 71l113-49 113 49z" fill="#805A76" />
      <path d="M83 80h27v57H83zM146 80h28v57h-28zM210 80h27v57h-27z" fill="#F8F4F1" />
      <path d="M88 87h17v22H88zM151 87h18v22h-18zM215 87h17v22h-17z" fill="#B68BA7" />
      <path d="M137 137v-36a23 23 0 0 1 46 0v36" fill="#542C4A" />
      <path d="M153 137v-34a7 7 0 0 1 14 0v34" fill="#EADCE5" />
      <path d="M35 137V93h19v44M266 137V93h19v44" fill="#805A76" />
      <path d="M25 93h39M257 93h39" stroke="#542C4A" strokeWidth="3" />
      <path d="M35 75v-18M29 63l6-8 6 8M275 75V57M269 63l6-8 6 8" stroke="#805A76" strokeWidth="2" fill="none" />
      <path d="M22 137c4-12 11-16 19-16s15 4 19 16M260 137c4-12 11-16 19-16s15 4 19 16" fill="#A6B99D" />
    </svg>
  );
}

const applications = [
  {
    initials: "AS",
    name: "Aarav Sharma",
    opportunity: "Frontend Developer Intern",
    date: "Dec 08, 2026",
    status: "pending",
    label: "Pending",
  },
  {
    initials: "PM",
    name: "Priya Mishra",
    opportunity: "UI/UX Design Intern",
    date: "Dec 07, 2026",
    status: "reviewed",
    label: "Reviewed",
  },
  {
    initials: "RK",
    name: "Rohan Kumar",
    opportunity: "Data Analyst Intern",
    date: "Dec 06, 2026",
    status: "accepted",
    label: "Accepted",
  },
  {
    initials: "SD",
    name: "Sneha Das",
    opportunity: "Marketing Assistant",
    date: "Dec 05, 2026",
    status: "pending",
    label: "Pending",
  },
];

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <Link to="/admin" className="admin-brand">
          Career<span>Bridge</span>
        </Link>

        <div className="admin-profile">
          <div className="admin-avatar">
            <AdminAvatarArt />
          </div>
          <div>
            <h3>Admin</h3>
            <p>Administrator</p>
            <span className="admin-online">● Online</span>
          </div>
        </div>

        <p className="admin-menu-label">MAIN MENU</p>

        <nav className="admin-navigation">
          <Link to="/admin" className="admin-nav-link active">
            <AdminIcon type="dashboard" />
            Dashboard
          </Link>

          <Link to="/admin/opportunities" className="admin-nav-link">
            <AdminIcon type="briefcase" />
            Manage Opportunities
          </Link>

          <Link to="/admin/applications" className="admin-nav-link">
            <AdminIcon type="file" />
            Applications
          </Link>

          <Link to="/admin/students" className="admin-nav-link">
            <AdminIcon type="users" />
            Students
          </Link>
        </nav>

        <div className="admin-sidebar-bottom">
          <p>Connecting students with opportunities for a brighter future.</p>
          <Link to="/login" className="admin-logout">
            <AdminIcon type="logout" />
            Logout
          </Link>
        </div>
      </aside>
      {/* MAIN CONTENT */}
      <main className="admin-main">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <p className="admin-top-label">ADMINISTRATION / DASHBOARD</p>

          <div className="admin-top-actions">
            <button
              type="button"
              className="admin-notification"
              aria-label="Notifications"
              title="Notifications"
            >
              <AdminIcon type="bell" size={17} />
            </button>

            <div className="admin-account">
              <span className="admin-account-avatar">AD</span>
              <span>Admin</span>
            </div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="admin-welcome">
          <p className="admin-eyebrow">YOUR WORKSPACE</p>
          <h1>Welcome, Admin.</h1>
          <p>Here is an overview of your CareerBridge platform.</p>
        </section>

        {/* STATISTICS */}
        <section className="admin-stats">
          <article className="admin-stat-card">
            <div className="admin-stat-heading">
              Total Students
              <AdminIcon type="users" />
            </div>
            <strong>248</strong>
            <small>Registered students</small>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-heading">
              Total Opportunities
              <AdminIcon type="briefcase-small" />
            </div>
            <strong>36</strong>
            <small>Available listings</small>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-heading">
              Applications
              <AdminIcon type="file" />
            </div>
            <strong>124</strong>
            <small>Applications received</small>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-heading">
              Accepted
              <AdminIcon type="check" />
            </div>
            <strong>42</strong>
            <small>Successful applications</small>
          </article>
        </section>

        {/* LOWER CONTENT */}
        <section className="admin-lower-grid">
          {/* RECENT APPLICATIONS */}
          <div className="admin-applications-panel">
            <div className="admin-panel-heading">
              <div>
                <p className="admin-eyebrow">LATEST ACTIVITY</p>
                <h2>Recent Applications</h2>
              </div>

              <Link to="/admin/applications" className="admin-view-all">
                View All
                <AdminIcon type="arrow" />
              </Link>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>STUDENT NAME</th>
                    <th>OPPORTUNITY</th>
                    <th>APPLIED DATE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map((application) => (
                    <tr key={application.initials}>
                      <td>
                        <div className="admin-student-cell">
                          <span className="admin-student-avatar">
                            {application.initials}
                          </span>
                          {application.name}
                        </div>
                      </td>
                      <td>{application.opportunity}</td>
                      <td>{application.date}</td>
                      <td>
                        <span className={`admin-status ${application.status}`}>
                          {application.label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PROJECT OVERVIEW */}
          <aside className="admin-quote-card">
            <div>
              <p className="admin-quote-label">THE CAREERBRIDGE VISION</p>
              <blockquote>
                Every opportunity is a step towards a brighter future.
              </blockquote>
              <div className="admin-quote-line" />
            </div>

            <CampusIllustration />
          </aside>
        </section>

        {/* FOOTER */}
        <footer className="admin-footer">
          © 2026 CAREERBRIDGE. BUILDING TOMORROW, TOGETHER.
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;