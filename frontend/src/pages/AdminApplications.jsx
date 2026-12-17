import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../styles/AdminApplications.css";

/* ICONS */

function Icon({ name }) {
  const icons = {
    dashboard: <>
      <rect x="3" y="3" width="8" height="8" rx="2"/>
      <rect x="13" y="3" width="8" height="5" rx="2"/>
      <rect x="13" y="10" width="8" height="11" rx="2"/>
      <rect x="3" y="13" width="8" height="8" rx="2"/>
    </>,
    briefcase: <>
      <rect x="3" y="7" width="18" height="14" rx="2"/>
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    </>,
    applications: <>
      <path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/>
      <path d="M15 3v5h5M9 13h6M9 17h6"/>
    </>,
    students: <>
      <circle cx="9" cy="8" r="4"/>
      <path d="M2 21v-2a7 7 0 0 1 14 0v2M17 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 6"/>
    </>,
    search: <>
      <circle cx="11" cy="11" r="7"/>
      <path d="m20 20-4-4"/>
    </>,
    arrow: <>
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </>,
    logout: <>
      <path d="M10 17l5-5-5-5M15 12H3"/>
      <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>
    </>,
    bell: <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>
    </>
  };

  return (
    <svg viewBox="0 0 24 24" width="20" height="20"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

/* ADMIN PROFILE ILLUSTRATION */

function AdminAvatar() {
  return (
    <svg viewBox="0 0 120 120" className="admin-avatar-art">
      <circle cx="60" cy="60" r="58" fill="#F0DDE7"/>
      <path d="M22 112c4-25 18-37 38-37s34 12 38 37" fill="#805A76"/>
      <path d="M35 48c-2-25 10-37 27-37 21 0 30 17 25 42l-8 18H42z" fill="#49313F"/>
      <ellipse cx="61" cy="49" rx="22" ry="27" fill="#D9A58D"/>
      <path d="M39 43c2-21 13-31 27-29 13 1 21 11 21 26-8-2-14-9-17-15-8 11-19 16-31 18" fill="#49313F"/>
      <path d="M52 53h3M68 53h3" stroke="#49313F" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M56 65c3 3 8 3 11 0" fill="none" stroke="#9C5E61" strokeWidth="2"/>
      <path d="M48 76l13 14 13-14" fill="#FFFFFF"/>
      <path d="M43 88l18 22 18-22-6-12H49z" fill="#542C4A"/>
    </svg>
  );
}

/* RIGHT SIDE APPLICATION ILLUSTRATION */

function ApplicationIllustration() {
  return (
    <svg
      viewBox="0 0 560 340"
      className="application-hero-art"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="410" cy="150" r="120" fill="#F0E3EC"/>
      <circle cx="115" cy="80" r="38" fill="#EAD5E2"/>
      <circle cx="480" cy="45" r="12" fill="#D9B6CC"/>

      <path d="M55 285H505" stroke="#D4B9CA" strokeWidth="3"/>

      {/* Document */}
      <rect x="175" y="42" width="190" height="235" rx="13" fill="#FFFFFF"/>
      <rect x="175" y="42" width="190" height="235" rx="13" stroke="#DCC9D7" strokeWidth="2"/>

      <rect x="205" y="75" width="75" height="8" rx="4" fill="#805A76"/>
      <rect x="205" y="96" width="130" height="5" rx="2.5" fill="#E6DCE4"/>
      <rect x="205" y="112" width="110" height="5" rx="2.5" fill="#E6DCE4"/>

      <rect x="205" y="145" width="130" height="65" rx="7" fill="#F4EDF2"/>
      <circle cx="235" cy="174" r="13" fill="#D9B6CC"/>
      <path d="M225 175l7 7 14-16" stroke="#542C4A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>

      <rect x="205" y="228" width="90" height="7" rx="3" fill="#805A76"/>
      <rect x="205" y="246" width="120" height="5" rx="2.5" fill="#E6DCE4"/>

      {/* Person */}
      <circle cx="415" cy="151" r="28" fill="#D9A58D"/>
      <path d="M386 147c-2-28 13-40 31-40 22 0 31 19 25 42l-8-9c-12-2-19-10-22-18-7 11-15 18-26 20z" fill="#49313F"/>
      <path d="M370 272c2-62 18-92 46-92s45 30 47 92" fill="#805A76"/>
      <path d="M397 190l19 26 19-26" fill="#FFFFFF"/>

      {/* Floating check */}
      <circle cx="455" cy="75" r="25" fill="#542C4A"/>
      <path d="M444 75l8 8 15-17" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>

      {/* Decorative stars */}
      <path d="M105 155v24M93 167h24" stroke="#805A76" strokeWidth="3" strokeLinecap="round"/>
      <path d="M480 225v18M471 234h18" stroke="#805A76" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

/* APPLICATION DATA */

const initialApplications = [
  { id: 1, initials: "JD", name: "Jamie Davis", email: "jamie@email.com", opportunity: "Frontend Development Intern", date: "Dec 06, 2026", status: "Pending" },
  { id: 2, initials: "SM", name: "Sarah Mitchell", email: "sarah@email.com", opportunity: "Marketing Assistant", date: "Dec 05, 2026", status: "Reviewed" },
  { id: 3, initials: "EK", name: "Ethan Kim", email: "ethan@email.com", opportunity: "Data Analyst Intern", date: "Dec 04, 2026", status: "Accepted" },
  { id: 4, initials: "OP", name: "Olivia Parker", email: "olivia@email.com", opportunity: "UX Design Internship", date: "Dec 03, 2026", status: "Pending" },
  { id: 5, initials: "AL", name: "Alex Lee", email: "alex@email.com", opportunity: "Software Engineering Intern", date: "Dec 02, 2026", status: "Rejected" }
];

/* MAIN COMPONENT */

function AdminApplications() {
  const [applications, setApplications] = useState(initialApplications);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredApplications = applications.filter((app) => {
    const matchesFilter = filter === "All" || app.status === filter;

    const matchesSearch =
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.email.toLowerCase().includes(search.toLowerCase()) ||
      app.opportunity.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const updateStatus = (id, status) => {
    setApplications((current) =>
      current.map((app) =>
        app.id === id ? { ...app, status } : app
      )
    );
  };

  const counts = {
    All: applications.length,
    Pending: applications.filter(a => a.status === "Pending").length,
    Reviewed: applications.filter(a => a.status === "Reviewed").length,
    Accepted: applications.filter(a => a.status === "Accepted").length,
    Rejected: applications.filter(a => a.status === "Rejected").length
  };

  return (
    <div className="admin-app-page">

      {/* SIDEBAR - PRESERVED */}

      <aside className="admin-sidebar">

        <Link to="/" className="admin-brand">
          CareerBridge<span>.</span>
        </Link>

        <div className="admin-profile">
          <div className="admin-avatar">
            <AdminAvatar />
          </div>
          <h3>Admin</h3>
          <p>Administrator</p>
          <span className="admin-online">● Online</span>
        </div>

        <p className="admin-menu-label">WORKSPACE</p>

        <nav className="admin-navigation">
          <NavLink to="/admin" end className={({ isActive }) =>
            isActive ? "admin-nav-link active" : "admin-nav-link"
          }>
            <Icon name="dashboard"/> <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/opportunities" className="admin-nav-link">
            <Icon name="briefcase"/> <span>Manage Opportunities</span>
          </NavLink>

          <NavLink to="/admin/applications" className={({ isActive }) =>
            isActive ? "admin-nav-link active" : "admin-nav-link"
          }>
            <Icon name="applications"/> <span>Applications</span>
          </NavLink>

          <NavLink to="/admin/students" className="admin-nav-link">
            <Icon name="students"/> <span>Students</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <p>BUILD OPPORTUNITIES.<br/>SHAPE FUTURES.</p>
          <Link to="/login" className="admin-logout">
            <Icon name="logout"/> <span>Log out</span>
          </Link>
        </div>

      </aside>

      {/* RIGHT SIDE CONTENT */}

      <main className="app-main">

        <header className="app-topbar">
          <span>CAREERBRIDGE / ADMINISTRATION</span>

          <div className="app-top-user">
            <button type="button" className="app-notification" aria-label="Notifications">
              <Icon name="bell"/>
            </button>
            <span className="app-top-avatar">AD</span>
            Admin
          </div>
        </header>

        {/* HERO WITH ILLUSTRATION */}

        <section className="app-heading">

          <div className="app-heading-copy">
            <p className="app-eyebrow">STUDENT RECORDS / 01</p>

            <h1>
              Applications<span>.</span>
            </h1>

            <p>
              Every application is a new possibility.
              Review and manage student submissions here.
            </p>

            <div className="app-heading-note">
              <span></span>
              CONNECTING AMBITION WITH OPPORTUNITY
            </div>
          </div>

          <div className="app-heading-art">
            <ApplicationIllustration />
            <span className="app-art-caption">THE NEXT CHAPTER STARTS HERE</span>
          </div>

        </section>

        {/* SUMMARY */}

        <section className="app-summary">
          <article className="app-summary-card">
            <span>Total Applications</span>
            <strong>{counts.All}</strong>
            <small>All submissions</small>
          </article>

          <article className="app-summary-card">
            <span>Pending Review</span>
            <strong>{counts.Pending}</strong>
            <small>Awaiting attention</small>
          </article>

          <article className="app-summary-card">
            <span>Reviewed</span>
            <strong>{counts.Reviewed}</strong>
            <small>Under consideration</small>
          </article>

          <article className="app-summary-card">
            <span>Accepted</span>
            <strong>{counts.Accepted}</strong>
            <small>Successful applications</small>
          </article>
        </section>

        {/* APPLICATION LIST */}

        <section className="app-list-section">

          <div className="app-list-heading">
            <div>
              <p className="app-eyebrow">THE APPLICATION REGISTER</p>
              <h2>All submissions</h2>
            </div>

            <span className="app-total">
              {filteredApplications.length} records
            </span>
          </div>

          <div className="app-controls">

            <div className="app-search">
              <Icon name="search"/>
              <input
                type="text"
                placeholder="Search student or opportunity..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="app-filters">
              {["All", "Pending", "Reviewed", "Accepted", "Rejected"].map(item => (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? "app-filter active" : "app-filter"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

          </div>

          <div className="app-table-wrap">
            <table className="app-table">
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>OPPORTUNITY</th>
                  <th>APPLIED DATE</th>
                  <th>STATUS</th>
                  <th>UPDATE STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map(app => (
                  <tr key={app.id}>
                    <td>
                      <div className="app-student">
                        <span className="app-student-avatar">{app.initials}</span>
                        <div>
                          <strong>{app.name}</strong>
                          <small>{app.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{app.opportunity}</td>
                    <td>{app.date}</td>

                    <td>
                      <span className={`app-status ${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    </td>

                    <td>
                      <select
                        value={app.status}
                        onChange={(e) => updateStatus(app.id, e.target.value)}
                        aria-label={`Update status for ${app.name}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {filteredApplications.length === 0 && (
                  <tr>
                    <td colSpan="5" className="app-empty">
                      No applications found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer className="app-footer">
          CAREERBRIDGE · CONNECTING AMBITION WITH OPPORTUNITY
        </footer>

      </main>
    </div>
  );
}

export default AdminApplications;