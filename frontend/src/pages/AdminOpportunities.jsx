import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/AdminDashboard.css";
import "../styles/AdminOpportunities.css";

const initialOpportunities = [
  {
    id: 1,
    title: "Frontend Development Intern",
    company: "TechNova",
    type: "Internship",
    location: "New York, NY",
    posted: "Dec 08, 2026",
    status: "Active",
  },
  {
    id: 2,
    title: "Marketing Assistant",
    company: "GrowthLab",
    type: "Job",
    location: "Remote",
    posted: "Dec 07, 2026",
    status: "Active",
  },
  {
    id: 3,
    title: "UX Design Internship",
    company: "DesignCo",
    type: "Internship",
    location: "San Francisco, CA",
    posted: "Dec 06, 2026",
    status: "Active",
  },
  {
    id: 4,
    title: "Data Analyst Intern",
    company: "DataCorp",
    type: "Internship",
    location: "Boston, MA",
    posted: "Dec 05, 2026",
    status: "Active",
  },
  {
    id: 5,
    title: "Social Media Coordinator",
    company: "BrandForward",
    type: "Job",
    location: "Remote",
    posted: "Dec 04, 2026",
    status: "Closed",
  },
];

function Icon({ name, size = 21 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="1.5" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18M10 12v2h4v-2" />
      </>
    ),
    applications: (
      <>
        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>
    ),
    students: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="9.5" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    edit: (
      <path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
    ),
    delete: (
      <>
        <path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15" />
        <path d="M10 11v6M14 11v6" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    archive: (
      <>
        <rect x="3" y="4" width="18" height="5" rx="1" />
        <path d="M5 9v11h14V9M10 13h4" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function AdminFace() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="admin-avatar-art"
      role="img"
      aria-label="Admin profile illustration"
    >
      <circle cx="60" cy="60" r="58" fill="#F0DDE7" />
      <path d="M22 112c4-25 18-37 38-37s34 12 38 37" fill="#805A76" />
      <path d="M35 48c-2-25 10-37 27-37 21 0 30 17 25 42l-8 18H42z" fill="#49313F" />
      <ellipse cx="61" cy="49" rx="22" ry="27" fill="#D9A58D" />
      <path d="M39 43c2-21 13-31 27-29 13 1 21 11 21 26-8-2-14-9-17-15-8 11-19 16-31 18" fill="#49313F" />
      <path d="M52 53h3M68 53h3" stroke="#49313F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 65c3 3 8 3 11 0" fill="none" stroke="#9C5E61" strokeWidth="2" />
      <path d="M48 76l13 14 13-14" fill="#FFFFFF" />
      <path d="M43 88l18 22 18-22-6-12H49z" fill="#542C4A" />
    </svg>
  );
}

function AdminOpportunities() {
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);

  const [form, setForm] = useState({
    title: "",
    company: "",
    type: "Internship",
    location: "",
  });

  const filteredOpportunities = opportunities.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.company.toLowerCase().includes(searchText) ||
      item.type.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All" ||
      item.type === filter ||
      (filter === "Remote" &&
        item.location.toLowerCase() === "remote") ||
      (filter === "On-site" &&
        item.location.toLowerCase() !== "remote");

    return matchesSearch && matchesFilter;
  });

  const activeCount = opportunities.filter(
    (item) => item.status === "Active"
  ).length;

  const closedCount = opportunities.filter(
    (item) => item.status === "Closed"
  ).length;

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      company: "",
      type: "Internship",
      location: "",
    });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      company: item.company,
      type: item.type,
      location: item.location,
    });
    setShowModal(true);
  };

  const saveOpportunity = (event) => {
    event.preventDefault();

    if (
      !form.title.trim() ||
      !form.company.trim() ||
      !form.location.trim()
    ) {
      return;
    }

    if (editingId !== null) {
      setOpportunities((current) =>
        current.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      );
    } else {
      setOpportunities((current) => [
        {
          id: Date.now(),
          ...form,
          posted: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
          status: "Active",
        },
        ...current,
      ]);
    }

    setShowModal(false);
  };

  const deleteOpportunity = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (confirmed) {
      setOpportunities((current) =>
        current.filter((item) => item.id !== id)
      );
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  return (
    <div className="op-page">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          CareerBridge<span>.</span>
        </Link>

        <div className="admin-profile">
          <div className="admin-avatar">
            <AdminFace />
          </div>

          <h3>Admin</h3>
          <p>Administrator</p>
          <span className="admin-online">● Online</span>
        </div>

        <p className="admin-menu-label">WORKSPACE</p>

        <nav className="admin-navigation">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <Icon name="dashboard" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/opportunities"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <Icon name="briefcase" />
            <span>Manage Opportunities</span>
          </NavLink>

          <NavLink to="/admin/applications" className="admin-nav-link">
            <Icon name="applications" />
            <span>Applications</span>
          </NavLink>

          <NavLink to="/admin/students" className="admin-nav-link">
            <Icon name="students" />
            <span>Students</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <p>
            BUILD OPPORTUNITIES.
            <br />
            SHAPE FUTURES.
          </p>

          <Link to="/login" className="admin-logout">
            <Icon name="logout" />
            <span>Log out</span>
          </Link>
        </div>
      </aside>
      <main className="op-main">
        <header className="op-topbar">
          <span>CAREERBRIDGE — ADMINISTRATION</span>
          <div className="op-topbar-line" />

          <div className="op-top-admin">
            <span className="op-top-avatar">AD</span>
            <span>Admin</span>
            <span>⌄</span>
          </div>
        </header>

        <section className="op-content">
          <div className="op-heading-row">
            <div>
              <div className="op-breadcrumb">
                ADMIN <span>/</span> OPPORTUNITIES
              </div>

              <h1>
                Opportunities<span>.</span>
              </h1>

              <p className="op-subtitle">
                Create, manage and track internship and job opportunities.
              </p>
            </div>

            <button
              className="op-add-button"
              type="button"
              onClick={openAddModal}
            >
              <Icon name="plus" size={19} />
              Add Opportunity
            </button>
          </div>

          <div className="op-stats">
            <div className="op-stat-card">
              <div className="op-stat-icon">
                <Icon name="briefcase" size={27} />
              </div>
              <div>
                <p>Total Opportunities</p>
                <h2>{opportunities.length}</h2>
                <span>All listings</span>
              </div>
            </div>

            <div className="op-stat-card">
              <div className="op-stat-icon">
                <Icon name="calendar" size={27} />
              </div>
              <div>
                <p>Active</p>
                <h2>{activeCount}</h2>
                <span>Currently open</span>
              </div>
            </div>

            <div className="op-stat-card">
              <div className="op-stat-icon">
                <Icon name="clock" size={27} />
              </div>
              <div>
                <p>Closing Soon</p>
                <h2>0</h2>
                <span>Within 7 days</span>
              </div>
            </div>

            <div className="op-stat-card">
              <div className="op-stat-icon">
                <Icon name="archive" size={27} />
              </div>
              <div>
                <p>Closed</p>
                <h2>{closedCount}</h2>
                <span>No longer accepting</span>
              </div>
            </div>
          </div>

          <div className="op-toolbar">
            <div className="op-search">
              <Icon name="search" size={22} />

              <input
                type="text"
                placeholder="Search by title, company or category..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="op-filters">
              {["All", "Internship", "Job", "Remote", "On-site"].map(
                (item) => (
                  <button
                    type="button"
                    key={item}
                    className={filter === item ? "selected" : ""}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          <section className="op-table-card">
            <div className="op-table-heading">
              <h2>All Opportunities</h2>
              <span>{filteredOpportunities.length} shown</span>
            </div>

            <div className="op-table-scroll">
              <table className="op-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Company</th>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Posted</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOpportunities.map((item, index) => (
                    <tr key={item.id}>
                      <td>
                        <div className="op-title-cell">
                          <span className="op-row-icon">
                            {["▣", "▥", "✿", "</>", "◉"][index % 5]}
                          </span>
                          <strong>{item.title}</strong>
                        </div>
                      </td>

                      <td>{item.company}</td>
                      <td>{item.type}</td>
                      <td>{item.location}</td>
                      <td>{item.posted}</td>

                      <td>
                        <span
                          className={`op-status ${
                            item.status === "Active"
                              ? "status-active"
                              : "status-closed"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <div className="op-actions">
                          <button
                            type="button"
                            className="op-action-button"
                            onClick={() => setViewingItem(item)}
                          >
                            <Icon name="eye" size={16} />
                            View
                          </button>

                          <button
                            type="button"
                            className="op-action-button"
                            onClick={() => openEditModal(item)}
                          >
                            <Icon name="edit" size={15} />
                            Edit
                          </button>

                          <button
                            type="button"
                            className="op-delete-button"
                            onClick={() => deleteOpportunity(item.id)}
                          >
                            <Icon name="delete" size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredOpportunities.length === 0 && (
                    <tr>
                      <td colSpan="7" className="op-empty">
                        No opportunities found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="op-footer">
            <span />
            CAREERBRIDGE · CONNECTING AMBITION WITH OPPORTUNITY
            <span />
          </footer>
        </section>
      </main>

      {showModal && (
        <div className="op-modal-overlay">
          <form className="op-modal" onSubmit={saveOpportunity}>
            <button
              type="button"
              className="op-modal-close"
              onClick={closeModal}
            >
              ×
            </button>

            <p className="op-modal-label">CAREERBRIDGE · ADMIN</p>

            <h2>
              {editingId !== null
                ? "Edit Opportunity"
                : "Add Opportunity"}
            </h2>

            <p className="op-modal-description">
              Enter the opportunity details below.
            </p>

            <label>Opportunity title</label>
            <input
              value={form.title}
              onChange={(event) =>
                setForm({ ...form, title: event.target.value })
              }
              placeholder="e.g. Frontend Developer Intern"
              required
            />

            <label>Company</label>
            <input
              value={form.company}
              onChange={(event) =>
                setForm({ ...form, company: event.target.value })
              }
              placeholder="Company name"
              required
            />

            <label>Opportunity type</label>
            <select
              value={form.type}
              onChange={(event) =>
                setForm({ ...form, type: event.target.value })
              }
            >
              <option>Internship</option>
              <option>Job</option>
            </select>

            <label>Location</label>
            <input
              value={form.location}
              onChange={(event) =>
                setForm({ ...form, location: event.target.value })
              }
              placeholder="e.g. Remote or Bhubaneswar"
              required
            />

            <button type="submit" className="op-save-button">
              {editingId !== null
                ? "Save Changes"
                : "Publish Opportunity"}
            </button>
          </form>
        </div>
      )}

      {viewingItem && (
        <div className="op-modal-overlay">
          <div className="op-modal op-view-modal">
            <button
              type="button"
              className="op-modal-close"
              onClick={() => setViewingItem(null)}
            >
              ×
            </button>

            <p className="op-modal-label">
              CAREERBRIDGE · OPPORTUNITY DETAILS
            </p>

            <h2>{viewingItem.title}</h2>
            <p className="op-modal-description">
              {viewingItem.company}
            </p>

            <div className="op-view-details">
              <p><strong>Type:</strong> {viewingItem.type}</p>
              <p><strong>Location:</strong> {viewingItem.location}</p>
              <p><strong>Posted:</strong> {viewingItem.posted}</p>
              <p><strong>Status:</strong> {viewingItem.status}</p>
            </div>

            <button
              type="button"
              className="op-save-button"
              onClick={() => setViewingItem(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOpportunities;