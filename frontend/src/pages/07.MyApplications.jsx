
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCareerBridge } from "../context/CareerBridgeContext.jsx";
import "../styles/MyApplications.css";
import myapplicationsillustration from "../assets/my-applications-illustration.png";

function SvgIcon({ size = 18, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      {children}
    </svg>
  );
}

const ICONS = {
  Home: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </SvgIcon>
  ),
  Briefcase: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </SvgIcon>
  ),
  FileText: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </SvgIcon>
  ),
  User: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </SvgIcon>
  ),
  LogOut: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </SvgIcon>
  ),
  Bell: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </SvgIcon>
  ),
  ChevronDown: ({ size = 16 }) => (
    <SvgIcon size={size}>
      <polyline points="6 9 12 15 18 9" />
    </SvgIcon>
  ),
  MapPin: ({ size = 15 }) => (
    <SvgIcon size={size}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </SvgIcon>
  ),
  Calendar: ({ size = 15 }) => (
    <SvgIcon size={size}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </SvgIcon>
  ),
  ArrowRight: ({ size = 16 }) => (
    <SvgIcon size={size}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </SvgIcon>
  ),
  Landmark: ({ size = 18 }) => (
    <SvgIcon size={size}>
      <line x1="3" y1="22" x2="21" y2="22" />
      <line x1="6" y1="18" x2="6" y2="11" />
      <line x1="10" y1="18" x2="10" y2="11" />
      <line x1="14" y1="18" x2="14" y2="11" />
      <line x1="18" y1="18" x2="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </SvgIcon>
  ),
};

const STATUS_KEYS = [
  "All", "Applied", "In Review", "Shortlisted", "Interview"
];

const NAV_ITEMS = [
  { key: "home", label: "Home", iconKey: "Home", path: "/home" },
  { key: "opportunities", label: "Opportunities", iconKey: "Briefcase", path: "/opportunities" },
  { key: "applications", label: "My Applications", iconKey: "FileText", path: "/myapplications" },
  { key: "profile", label: "Profile", iconKey: "User", path: "/dashboard" },
];

export default function MyApplications({ onNavigate }) {
  const navigate = useNavigate();
  const { applications = [], logoutUser } = useCareerBridge() || {};

  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApp, setSelectedApp] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleOutsideClick = (event) => {
      if (dropdownRef.current &&
          !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const counts = STATUS_KEYS.reduce((acc, key) => {
    acc[key] = key === "All"
      ? applications.length
      : applications.filter(item => item.status === key).length;
    return acc;
  }, {});

  const filterTabs = STATUS_KEYS.map(key => ({
    key,
    label: key,
    count: counts[key] ?? 0,
  }));

  const activeTab = filterTabs.find(
    tab => tab.key === statusFilter
  ) || filterTabs[0];

  const handleNav = (item) => {
    setSelectedApp(null);
    setDropdownOpen(false);

    if (typeof onNavigate === "function") {
      onNavigate(item.key);
    }

    navigate(item.path);
  };

  const handleLogout = () => {
    setDropdownOpen(false);
    if (typeof logoutUser === "function") logoutUser();
    navigate("/login");
  };

  const handleFilter = (key) => {
    setStatusFilter(key);
    setSelectedApp(null);
    setDropdownOpen(false);
  };

  const visibleApps = statusFilter === "All"
    ? applications
    : applications.filter(item => item.status === statusFilter);

  const BellIcon = ICONS.Bell;
  const ChevronDownIcon = ICONS.ChevronDown;
  const LogOutIcon = ICONS.LogOut;
  const MapPinIcon = ICONS.MapPin;
  const CalendarIcon = ICONS.Calendar;
  const ArrowRightIcon = ICONS.ArrowRight;

  return (
    <div className="my-applications-page">

      <aside className="sidebar">
        <div className="sidebar-brand">
          CareerBridge<span className="brand-dot">.</span>
        </div>

        <p className="sidebar-caption">STUDENT PORTAL</p>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(item => {
            const NavIcon = ICONS[item.iconKey];
            const isActive = item.key === "applications";

            return (
              <button
                key={item.key}
                type="button"
                className={`nav-item ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNav(item)}
              >
                <NavIcon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <p className="sidebar-caption">YOUR JOURNEY MATTERS</p>
          <button type="button" className="logout-btn" onClick={handleLogout}>
            <LogOutIcon size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="eyebrow">CAREERBRIDGE / STUDENT SPACE</p>
            <h1 className="page-title">
              {selectedApp ? "Application Details" : "My Applications"}
            </h1>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="View scheduled interviews"
              onClick={() => handleFilter("Interview")}
            >
              <BellIcon size={18} />
            </button>

            <div className="filter-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="filter-dropdown-btn"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen(prev => !prev)}
              >
                <span>{activeTab.label} ({activeTab.count})</span>
                <ChevronDownIcon size={16} />
              </button>

              {dropdownOpen && (
                <div className="filter-dropdown-menu" role="menu">
                  {filterTabs.map(tab => (
                    <button
                      key={tab.key}
                      type="button"
                      role="menuitemradio"
                      aria-checked={statusFilter === tab.key}
                      className={`filter-dropdown-item ${
                        statusFilter === tab.key ? "is-selected" : ""
                      }`}
                      onClick={() => handleFilter(tab.key)}
                    >
                      <span>{tab.label}</span>
                      <span>{tab.count}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {!selectedApp && (
          <section className="applications-intro">
            <div>
              <span className="intro-label">YOUR CAREER JOURNEY</span>
              <h2>
                Every application is
                <br />
                <em>a step forward.</em>
              </h2>
              <p>
                Keep track of your opportunities, follow your
                progress, and stay ready for what comes next.
              </p>
            </div>
            <span className="intro-decoration">✳</span>
          </section>
        )}

        <section className="status-pills" aria-label="Application status filter">
          {filterTabs.map(tab => (
            <button
              key={tab.key}
              type="button"
              className={`status-pill ${
                statusFilter === tab.key ? "active" : ""
              }`}
              aria-pressed={statusFilter === tab.key}
              onClick={() => handleFilter(tab.key)}
            >
              {tab.label}
              <span className="pill-count">{tab.count}</span>
            </button>
          ))}
        </section>

        {selectedApp ? (
          <section className="applications-banner application-detail-card">
            <div className="detail-header">
              <div>
                <span className="intro-label">APPLICATION OVERVIEW</span>
                <h2>{selectedApp.role}</h2>
                <p className="company-name">{selectedApp.company}</p>
              </div>
              <span className="status-tag">{selectedApp.status}</span>
            </div>

            <div className="application-meta">
              <span className="meta-item">
                <MapPinIcon size={15} />
                <span>{selectedApp.location || "Not specified"}</span>
              </span>
              <span className="meta-item">
                <CalendarIcon size={15} />
                <span>
                  Applied {selectedApp.appliedDate || "Date unavailable"}
                </span>
              </span>
            </div>

            <p className="company-name">
              {selectedApp.summary || "No additional information available."}
            </p>

            <button
              type="button"
              className="details-btn"
              onClick={() => setSelectedApp(null)}
            >
              Back to Applications
            </button>
          </section>
        ) : (
          <>
            <section className="applications-banner">
              <div className="banner-copy">
                <span className="intro-label">KEEP MOVING FORWARD</span>
                <h2>
                  Your next opportunity
                  <br />
                  could be just around the corner.
                </h2>
                <p>
                  Applied ({counts.Applied}), In Review ({counts["In Review"]}),
                  Shortlisted ({counts.Shortlisted}), and Interview (
                  {counts.Interview}). Keep an eye on every step of your journey.
                </p>
              </div>

              <img
                src={myapplicationsillustration}
                alt="Student tracking career applications"
                className="applications-illustration"
              />
            </section>

            <section className="applications-section">
              <div className="section-heading">
                <div>
                  <span className="intro-label">YOUR PROGRESS</span>
                  <h2>Application History</h2>
                </div>
                <span className="application-total">
                  {visibleApps.length} APPLICATIONS
                </span>
              </div>

              <div className="applications-list">
                {visibleApps.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <ICONS.FileText size={30} />
                    </div>
                    <h3>No applications yet</h3>
                    <p>
                      There are no applications under "{statusFilter}".
                      Explore opportunities and take your next step.
                    </p>
                    <button
                      type="button"
                      className="details-btn"
                      onClick={() => handleFilter("All")}
                    >
                      Show All Applications
                    </button>
                  </div>
                ) : (
                  visibleApps.map(app => {
                    const CategoryIcon =
                      ICONS[app.categoryIcon] || ICONS.Landmark;

                    return (
                      <article key={app.id} className="application-card">
                        <div className="application-main">
                          <div className="category-badge">
                            <CategoryIcon size={21} />
                          </div>

                          <div className="application-info">
                            <span className="application-overline">
                              CAREER OPPORTUNITY
                            </span>
                            <h3>{app.role}</h3>
                            <p className="company-name">{app.company}</p>

                            <div className="application-meta">
                              <span className="meta-item">
                                <MapPinIcon size={15} />
                                <span>{app.location || "Not specified"}</span>
                              </span>
                              <span className="meta-item">
                                <CalendarIcon size={15} />
                                <span>
                                  Applied {app.appliedDate || "Date unavailable"}
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="application-side">
                          <span className={`status-tag status-${String(
                            app.status || "unknown"
                          ).toLowerCase().replace(/\s+/g, "-")}`}>
                            {app.status}
                          </span>

                          <button
                            type="button"
                            className="details-btn"
                            onClick={() => setSelectedApp(app)}
                          >
                            <span>View Details</span>
                            <ArrowRightIcon size={16} />
                          </button>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          </>
        )}

        <footer className="applications-footer">
          <span>CareerBridge</span>
          <p>Building your future, one opportunity at a time.</p>
        </footer>

      </main>
    </div>
  );
}
