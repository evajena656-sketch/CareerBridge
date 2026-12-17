import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/OpportunityDetails.css";

const OPPORTUNITY_DETAILS = {
  title: "Software Engineering Internship",
  organisation: "Google",
  type: "Internship",
  location: "Bengaluru, India",
  duration: "3 Months",
  workMode: "On-site",
  deadline: "20 Jan 2027",
  about:
    "An opportunity to explore the future of technology. Join a team of creative thinkers and experienced engineers, contribute to meaningful projects, and transform your technical knowledge into real-world impact.",
  responsibilities: [
    "Contribute to real-world software engineering projects.",
    "Collaborate with experienced engineers and cross-functional teams.",
    "Design, develop and test innovative software solutions.",
  ],
  eligibility: [
    "Currently pursuing Computer Science or a related degree.",
    "Foundational knowledge of programming and software development.",
    "Strong problem-solving, analytical and communication skills.",
  ],
};

function OpportunityDetails({ applications = [], onApply }) {
  const navigate = useNavigate();

  const isAlreadyApplied = applications.some(
    (app) =>
      app.role === OPPORTUNITY_DETAILS.title &&
      app.company === OPPORTUNITY_DETAILS.organisation
  );

  const handleApplyClick = () => {
    if (typeof onApply === "function" && !isAlreadyApplied) {
      onApply(OPPORTUNITY_DETAILS);
    }
    navigate("/myapplications");
  };

  return (
    <div className="editorial-page">

     

      <main className="editorial-container">

        
        <section className="editorial-hero">
          <div className="editorial-kicker">
            <span className="editorial-kicker-line"></span>
            CAREER OPPORTUNITY / 2026–27
          </div>

          <div className="editorial-hero-layout">
            <div className="editorial-hero-content">
              <span className="editorial-category">
                {OPPORTUNITY_DETAILS.type}
              </span>

              <h1>{OPPORTUNITY_DETAILS.title}</h1>

              <p className="editorial-company">
                An opportunity with{" "}
                <strong>{OPPORTUNITY_DETAILS.organisation}</strong>
              </p>

              <div className="editorial-hero-meta">
                <span>⌖ {OPPORTUNITY_DETAILS.location}</span>
                <span>◷ {OPPORTUNITY_DETAILS.duration}</span>
                <span>✧ {OPPORTUNITY_DETAILS.workMode}</span>
              </div>
            </div>

            <div className="editorial-number">
              <span>FEATURED</span>
              <strong>01</strong>
              <span>OPPORTUNITY</span>
            </div>
          </div>

          <div className="editorial-hero-footer">
            <span>DISCOVER YOUR NEXT CHAPTER</span>
            <span>CAREERBRIDGE — STUDENT EDITION</span>
          </div>
        </section>

        <div className="editorial-content-grid">

          <article className="editorial-article">

            <section className="editorial-section editorial-intro">
              <span className="editorial-section-number">01 / INTRODUCTION</span>
              <h2>More than an internship.<br />
                A chance to make an impact.</h2>
              <p className="editorial-description">
                {OPPORTUNITY_DETAILS.about}
              </p>
            </section>

            <section className="editorial-section">
              <span className="editorial-section-number">02 / THE ROLE</span>
              <h2>What you'll be doing</h2>

              <ul className="editorial-list">
                {OPPORTUNITY_DETAILS.responsibilities.map((item, index) => (
                  <li key={index}>
                    <span className="editorial-list-index">
                      0{index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="editorial-section">
              <span className="editorial-section-number">03 / WHO CAN APPLY</span>
              <h2>What we're looking for</h2>

              <ul className="editorial-list">
                {OPPORTUNITY_DETAILS.eligibility.map((item, index) => (
                  <li key={index}>
                    <span className="editorial-list-index">
                      0{index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="editorial-quote">
              <span>“</span>
              <p>Your next opportunity could be the beginning of something extraordinary.</p>
              <small>THE CAREERBRIDGE EDITION</small>
            </div>

          </article>

          <aside className="editorial-sidebar">
            <div className="editorial-apply-card">
              <span className="editorial-card-label">YOUR NEXT STEP</span>

              <h3>Ready to begin?</h3>
              <p>
                Take the next step towards your professional journey.
              </p>

              <button
                type="button"
                className="editorial-apply-button"
                onClick={handleApplyClick}
              >
                {isAlreadyApplied
                  ? "Already applied — View tracker"
                  : "Apply for this role →"}
              </button>
            </div>

            <div className="editorial-overview">
              <span className="editorial-section-number">
                OPPORTUNITY / DETAILS
              </span>

              <h3>At a glance</h3>

              <div className="editorial-detail-row">
                <span>Organisation</span>
                <strong>{OPPORTUNITY_DETAILS.organisation}</strong>
              </div>

              <div className="editorial-detail-row">
                <span>Duration</span>
                <strong>{OPPORTUNITY_DETAILS.duration}</strong>
              </div>

              <div className="editorial-detail-row">
                <span>Work mode</span>
                <strong>{OPPORTUNITY_DETAILS.workMode}</strong>
              </div>

              <div className="editorial-detail-row">
                <span>Location</span>
                <strong>{OPPORTUNITY_DETAILS.location}</strong>
              </div>

              <div className="editorial-detail-row">
                <span>Apply by</span>
                <strong>{OPPORTUNITY_DETAILS.deadline}</strong>
              </div>
            </div>

            <div className="editorial-sidebar-note">
              <span>✳</span>
              <p>Explore. Learn. Grow. Your career journey starts here.</p>
            </div>
          </aside>

        </div>

        <footer className="editorial-footer">
          <span>CareerBridge © 2026</span>
          <span>BRIDGING TALENT WITH OPPORTUNITY.</span>
        </footer>

      </main>
    </div>
  );
}

export default OpportunityDetails;