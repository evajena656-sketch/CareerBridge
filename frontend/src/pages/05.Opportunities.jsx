
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Opportunities.css";

const OPPORTUNITIES = [
  {
    id: 1,
    title: "Software Engineering Internship",
    organization: "Google",
    description:
      "Work with experienced teams and build real-world software development skills.",
    mode: "Remote",
    type: "Internship",
    location: "Remote",
    category: "Engineering",
    icon: "</>",
    number: "01",
  },
  {
    id: 2,
    title: "UI/UX Design Internship",
    organization: "Adobe",
    description:
      "Create user-friendly designs and improve digital experiences.",
    mode: "On-site",
    type: "Internship",
    location: "Bengaluru",
    category: "Design",
    icon: "✏",
    number: "02",
  },
  {
    id: 3,
    title: "Frontend Developer (Fresher)",
    organization: "Technova Solutions",
    description:
      "Build responsive React interfaces and collaborate on product features.",
    mode: "Hybrid",
    type: "Job",
    location: "Hyderabad",
    category: "Engineering",
    icon: "</>",
    number: "03",
  },
  {
    id: 4,
    title: "Data Analyst Intern",
    organization: "Insight Labs",
    description:
      "Analyze datasets, create clear visual reports, and support product decisions.",
    mode: "Remote",
    type: "Internship",
    location: "Remote",
    category: "Data",
    icon: "▥",
    number: "04",
  },
  {
    id: 5,
    title: "Product Design Associate",
    organization: "Figma Studio",
    description:
      "Design wireframes, interactive prototypes, and reusable UI components.",
    mode: "On-site",
    type: "Job",
    location: "Mumbai",
    category: "Design",
    icon: "✎",
    number: "05",
  },
];

const ITEMS_PER_PAGE = 2;

function Opportunities() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredOpportunities = useMemo(() => {
    return OPPORTUNITIES.filter((item) => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.organization.toLowerCase().includes(query);

      return (
        matchesSearch &&
        (!selectedType || item.type === selectedType) &&
        (!selectedLocation || item.location === selectedLocation) &&
        (!selectedCategory || item.category === selectedCategory)
      );
    });
  }, [searchQuery, selectedType, selectedLocation, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOpportunities.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedOpportunities = filteredOpportunities.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedType("");
    setSelectedLocation("");
    setSelectedCategory("");
    setCurrentPage(1);
  };

  return (
    <div className="opportunities-page">

      {/* NAVIGATION */}
      <header className="opp-navbar">
        <Link to="/dashboard" className="opp-logo">
          <span className="opp-logo-icon">✳</span>
          <span>CareerBridge<span className="opp-logo-dot">.</span></span>
        </Link>

        <nav className="opp-nav-links" aria-label="Primary Navigation">
          <Link to="/dashboard">Home</Link>
          <Link to="/opportunities" className="active">
            Opportunities
          </Link>
          <Link to="/myapplications">MyApplications</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/">Logout</Link>
        </nav>
      </header>

      {/* EDITORIAL HERO */}
      <section className="opp-hero">
        <div className="opp-hero-content">
          <span className="opp-eyebrow">
            DISCOVER · GROW · ACHIEVE
          </span>

          <h1>
            Find the work
            <br />
            that <em>moves you.</em>
          </h1>

          <p>
            Your next opportunity is more than just a position.
            It's the beginning of something extraordinary.
          </p>

          <a href="#opportunity-results" className="opp-explore-link">
            Explore opportunities <span>↗</span>
          </a>
        </div>

        <div className="opp-hero-art">
          <div className="opp-art-circle">
            <span>YOUR</span>
            <strong>NEXT<br />CHAPTER</strong>
            <span>STARTS HERE ✳</span>
          </div>
        </div>

        <span className="opp-hero-index">CAREERBRIDGE / 01</span>
      </section>

      {/* MAIN CONTENT */}
      <main className="opp-container" id="opportunity-results">

        <div className="opp-section-heading">
          <div>
            <span className="opp-eyebrow">CURATED POSSIBILITIES</span>
            <h2>Explore opportunities<span>.</span></h2>
            <p>Find a role that matches your ambitions and interests.</p>
          </div>

          <span className="opp-count">
            {filteredOpportunities.length.toString().padStart(2, "0")} LISTINGS
          </span>
        </div>

        {/* SEARCH AND FILTERS */}
        <section className="opp-filter-section">
          <div className="opp-search-wrap">
            <span className="opp-search-icon">⌕</span>
            <input
              type="text"
              className="opp-search-input"
              placeholder="Search by job title or organization..."
              value={searchQuery}
              onChange={handleFilterChange(setSearchQuery)}
              aria-label="Search opportunities"
            />
          </div>

          <div className="opp-filters">
            <select
              className="opp-filter-select"
              value={selectedType}
              onChange={handleFilterChange(setSelectedType)}
              aria-label="Opportunity Type"
            >
              <option value="">All Types</option>
              <option value="Internship">Internship</option>
              <option value="Job">Job</option>
            </select>

            <select
              className="opp-filter-select"
              value={selectedLocation}
              onChange={handleFilterChange(setSelectedLocation)}
              aria-label="Location"
            >
              <option value="">All Locations</option>
              <option value="Remote">Remote</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Mumbai">Mumbai</option>
            </select>

            <select
              className="opp-filter-select"
              value={selectedCategory}
              onChange={handleFilterChange(setSelectedCategory)}
              aria-label="Category"
            >
              <option value="">All Categories</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Data">Data</option>
            </select>

            <button
              type="button"
              className="opp-reset-btn"
              onClick={resetFilters}
            >
              Reset ↺
            </button>
          </div>
        </section>

        {/* OPPORTUNITY LIST */}
        <section className="opp-list">
          {paginatedOpportunities.length > 0 ? (
            paginatedOpportunities.map((item) => (
              <article key={item.id} className="opp-card">

                <div className="opp-card-number">{item.number}</div>

                <div className="opp-card-icon" aria-hidden="true">
                  {item.icon}
                </div>

                <div className="opp-card-body">
                  <span className="opp-category-label">
                    {item.category} / {item.type}
                  </span>

                  <h3>{item.title}</h3>

                  <p className="opp-org">{item.organization}</p>

                  <p className="opp-desc">{item.description}</p>

                  <div className="opp-meta">
                    <span>⌖ {item.location}</span>
                    <span>◷ {item.mode}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="opp-view-btn"
                  onClick={() => navigate("/opportunitydetails")}
                >
                  View Details <span>↗</span>
                </button>

              </article>
            ))
          ) : (
            <div className="opp-empty">
              <span>✳</span>
              <h3>No opportunities found.</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={resetFilters} type="button">
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* PAGINATION */}
        {filteredOpportunities.length > 0 && (
          <div className="opp-pagination">
            <span>
              SHOWING {paginatedOpportunities.length} OF {filteredOpportunities.length}
            </span>

            <div className="opp-pagination-controls">
              <button
                type="button"
                className="opp-page-arrow"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
              >
                ‹
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  type="button"
                  className={`opp-page-btn ${
                    safePage === index + 1 ? "active" : ""
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                type="button"
                className="opp-page-arrow"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={safePage === totalPages}
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="opp-footer">
        <Link to="/dashboard">CareerBridge<span>.</span></Link>
        <p>YOUR JOURNEY. YOUR POSSIBILITIES.</p>
        <span>© 2026 CAREERBRIDGE</span>
      </footer>

    </div>
  );
}

export default Opportunities;