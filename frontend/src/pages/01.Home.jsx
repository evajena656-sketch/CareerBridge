import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

import careerJourney from "../assets/career-journey-illustration.png";
import internshipImg from "../assets/internship-card.png";
import scholarshipImg from "../assets/scholarship-card.png";
import careerImg from "../assets/career-card.png";
import trainingImg from "../assets/training-card.png";

const categories = [
  {
    number: "01",
    title: "Internship Journal",
    description: "Experience beyond the classroom.",
    image: internshipImg,
    alt: "Internship illustration",
    color: "internship",
    detail: "Discover experiences that help you learn beyond academics.",
    cardColor: "#F4DCE7",
  },
  {
    number: "02",
    title: "Scholarship Desk",
    description: "Support for your next ambition.",
    image: scholarshipImg,
    alt: "Scholarship illustration",
    color: "scholarship",
    detail: "Explore opportunities that support your education journey.",
    cardColor: "#D9D5F2",
  },
  {
    number: "03",
    title: "Career Compass",
    description: "Discover where your strengths lead.",
    image: careerImg,
    alt: "Career guidance illustration",
    color: "career",
    detail: "Find direction and explore possibilities for your future.",
    cardColor: "#C8E5D8",
  },
  {
    number: "04",
    title: "Skill Studio",
    description: "Learn, practise and grow.",
    image: trainingImg,
    alt: "Skill development illustration",
    color: "training",
    detail: "Build knowledge and develop skills for your next step.",
    cardColor: "#C5DCEB",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your account",
    description: "Begin your journey by creating your student account.",
    color: "step-pink",
    cardColor: "#F2E2C8",
  },
  {
    number: "02",
    title: "Explore opportunities",
    description: "Discover internships and opportunities that interest you.",
    color: "step-yellow",
    cardColor: "#E7C6D5",
  },
  {
    number: "03",
    title: "Apply with confidence",
    description: "Take the next step towards your professional journey.",
    color: "step-lavender",
    cardColor: "#C6D5EA",
  },
  {
    number: "04",
    title: "Track your progress",
    description: "Keep track of your applications in one place.",
    color: "step-mint",
    cardColor: "#D9E6C8",
  },
];

const benefits = [
  {
    number: "01",
    title: "One place to explore",
    description:
      "Discover different opportunities through one organised platform.",
  },
  {
    number: "02",
    title: "Made for students",
    description:
      "A student-focused experience designed around academic and career goals.",
  },
  {
    number: "03",
    title: "Stay organised",
    description:
      "Keep your applications and opportunity updates organised.",
  },
];

/* SVG 01 — CREATE YOUR ACCOUNT */
function AccountIllustration() {
  return (
    <svg className="process-art animated-svg" viewBox="0 0 220 170" fill="none">
      <circle cx="110" cy="85" r="65" fill="#F9F1E9" />

      <rect x="65" y="28" width="90" height="112" rx="13"
        fill="#FFFFFF" stroke="#542C4A" strokeWidth="3" />

      {/* Moving profile head */}
      <circle className="account-head" cx="110" cy="68" r="17" fill="#E7C6D5" />

      {/* Moving profile body */}
      <path className="account-body"
        d="M82 119C84 98 96 91 110 91C124 91 136 98 138 119"
        fill="#805A76" />

      <path d="M88 132H132" stroke="#D9D5F2"
        strokeWidth="4" strokeLinecap="round" />

      {/* Animated plus badge */}
      <g className="account-plus">
        <circle cx="157" cy="39" r="17" fill="#A8DCC5"
          stroke="#542C4A" strokeWidth="2" />
        <path d="M157 30V48M148 39H166"
          stroke="#542C4A" strokeWidth="3" strokeLinecap="round" />
      </g>

      <circle className="account-dot" cx="53" cy="113" r="7" fill="#F6C85F" />

      <path className="account-sparkle"
        d="M174 91L177 98L184 101L177 104L174 111L171 104L164 101L171 98Z"
        fill="#D8A94B" />
    </svg>
  );
}


/* SVG 02 — EXPLORE OPPORTUNITIES */
function ExploreIllustration() {
  return (
    <svg className="process-art animated-svg" viewBox="0 0 220 170" fill="none">
      <circle cx="110" cy="85" r="65" fill="#F9F1E9" />

      {/* Stationary document */}
      <rect x="58" y="28" width="100" height="108" rx="13"
        fill="#FFFFFF" stroke="#542C4A" strokeWidth="3" />

      <rect x="76" y="45" width="60" height="7" rx="3.5" fill="#805A76" />
      <path d="M76 67H137" stroke="#D9D5F2" strokeWidth="5" strokeLinecap="round" />
      <path d="M76 81H126" stroke="#D9D5F2" strokeWidth="5" strokeLinecap="round" />
      <path d="M76 95H116" stroke="#D9D5F2" strokeWidth="5" strokeLinecap="round" />

      {/* Moving magnifying glass */}
      <g className="explore-glass">
        <circle cx="148" cy="99" r="20" fill="#F6C85F"
          stroke="#542C4A" strokeWidth="3" />
        <path d="M163 114L181 132" stroke="#542C4A"
          strokeWidth="7" strokeLinecap="round" />
        <path d="M148 89V109M138 99H158"
          stroke="#542C4A" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Sparkle */}
      <path className="explore-sparkle"
        d="M47 40L51 50L61 54L51 58L47 68L43 58L33 54L43 50Z"
        fill="#D8A0B8" />

      <circle className="explore-dot" cx="178" cy="45" r="6" fill="#A8DCC5" />
    </svg>
  );
}


/* SVG 03 — APPLY WITH CONFIDENCE */
function ApplyIllustration() {
  return (
    <svg className="process-art animated-svg" viewBox="0 0 220 170" fill="none">
      <circle cx="110" cy="85" r="65" fill="#F9F1E9" />

      {/* Stationary application document */}
      <rect x="58" y="25" width="100" height="120" rx="13"
        fill="#FFFFFF" stroke="#542C4A" strokeWidth="3" />

      <rect x="76" y="43" width="43" height="7" rx="3.5" fill="#805A76" />

      <path d="M76 64H139" stroke="#D9D5F2"
        strokeWidth="5" strokeLinecap="round" />
      <path d="M76 78H130" stroke="#D9D5F2"
        strokeWidth="5" strokeLinecap="round" />
      <path d="M76 92H119" stroke="#D9D5F2"
        strokeWidth="5" strokeLinecap="round" />

      <rect x="76" y="108" width="39" height="19" rx="6" fill="#F2E2C8" />

      {/* Pulsing approval circle */}
      <g className="apply-check-circle">
        <circle cx="155" cy="112" r="23" fill="#A8DCC5"
          stroke="#542C4A" strokeWidth="2.5" />
      </g>

      {/* Repeated checkmark drawing */}
      <path className="apply-checkmark"
        d="M145 112L152 119L166 103"
        stroke="#542C4A" strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round" />

      <path className="apply-sparkle"
        d="M48 45L52 55L62 59L52 63L48 73L44 63L34 59L44 55Z"
        fill="#F6C85F" />

      <circle className="apply-dot" cx="177" cy="48" r="6" fill="#E7C6D5" />
    </svg>
  );
}


/* SVG 04 — TRACK YOUR PROGRESS */
function ProgressIllustration() {
  return (
    <svg className="process-art animated-svg" viewBox="0 0 220 170" fill="none">
      <circle cx="110" cy="85" r="65" fill="#F9F1E9" />

      {/* Chart baseline */}
      <path d="M47 132H177" stroke="#542C4A"
        strokeWidth="3" strokeLinecap="round" />

      {/* Individually growing bars */}
      <rect className="progress-bar progress-bar-one"
        x="65" y="94" width="20" height="38" rx="5" fill="#D9B7C9" />

      <rect className="progress-bar progress-bar-two"
        x="96" y="75" width="20" height="57" rx="5" fill="#B8A9D9" />

      <rect className="progress-bar progress-bar-three"
        x="127" y="55" width="20" height="77" rx="5" fill="#A8DCC5" />

      {/* Moving upward graph line */}
      <path className="progress-line"
        d="M58 87L91 70L119 78L158 38"
        stroke="#542C4A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 5"
      />

      {/* Moving graph point */}
      <circle className="progress-point" cx="158" cy="38" r="6" fill="#F6C85F" />

      <path className="progress-sparkle"
        d="M174 55L177 62L184 65L177 68L174 75L171 68L164 65L171 62Z"
        fill="#D8A94B" />
    </svg>
  );
}

/* New SVG — Designed for your ambitions */
function AmbitionIllustration() {
  return (
    <svg className="benefits-illustration animated-svg" viewBox="0 0 420 350" fill="none" role="img" aria-label="Growing career journey illustration">
      <circle cx="210" cy="175" r="135" fill="#F2E8D5" />
      <circle cx="210" cy="175" r="105" stroke="#D9D5F2" strokeWidth="2" strokeDasharray="6 9" />
      <path d="M210 285V115" stroke="#542C4A" strokeWidth="7" strokeLinecap="round" />
      <path d="M210 210C166 206 145 180 143 147C180 145 207 168 210 210Z" fill="#A8DCC5" stroke="#542C4A" strokeWidth="3">
        <animateTransform attributeName="transform" type="rotate" values="0 210 210;-5 210 210;0 210 210" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M210 177C245 174 273 149 277 116C243 113 216 137 210 177Z" fill="#E7C6D5" stroke="#542C4A" strokeWidth="3">
        <animateTransform attributeName="transform" type="rotate" values="0 210 177;5 210 177;0 210 177" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M174 285H246" stroke="#542C4A" strokeWidth="7" strokeLinecap="round" />
      <path d="M190 115L210 83L230 115" stroke="#542C4A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M105 105L112 88L119 105L136 112L119 119L112 136L105 119L88 112L105 105Z" fill="#F6C85F">
        <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />
      </path>
      <circle cx="310" cy="205" r="10" fill="#805A76">
        <animate attributeName="cy" values="205;194;205" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="290" cy="80" r="7" fill="#F6C85F">
        <animate attributeName="r" values="7;11;7" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

const stepIllustrations = [
  AccountIllustration,
  ExploreIllustration,
  ApplyIllustration,
  ProgressIllustration,
];

function Home() {
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const toggleCard = (cardId) => {
    setActiveCard((current) => (current === cardId ? null : cardId));
  };

  const handleCardKeyDown = (event, cardId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard(cardId);
    }
  };

  return (
    <div className="home-page">
      {/* HEADER */}
      <header className="home-header">
        <div className="home-header-inner">
          <div className="home-logo">
            Career<span>Bridge.</span>
          </div>

          <div className="home-header-right">
            <span className="header-caption">
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <Link to="/login" className="nav-join">
              Login <span>↗</span>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section">
          <div className="hero-content">
            <p className="hero-label">
              CAREERBRIDGE / FIELD NOTES 01
            </p>

            <h1>
              There is more than
              <br />
              one way <em>forward.</em>
            </h1>

            <p className="hero-description">
              Your interests have somewhere to go.
              Find opportunities, build skills and
              shape a direction that feels like yours.
            </p>

            <div className="hero-note">
              <span className="note-line"></span>
              A starting point for what comes next.
            </div>

            <div className="hero-index">
              <span>01</span>
              <span className="index-divider"></span>
              <span>DISCOVER YOUR POTENTIAL</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>
            <div className="hero-image-circle"></div>

            <div className="hero-floating-note note-top">
              <span className="floating-dot"></span>
              DREAM BIG. BEGIN SMALL.
            </div>

            <img
              src={careerJourney}
              alt="Student climbing a staircase towards career growth"
              className="hero-illustration"
            />

            <div className="hero-image-caption">
              <span>YOUR NEXT CHAPTER</span>
              <span>01 — 04</span>
            </div>

            <div className="hero-side-text">
              GROW · LEARN · DISCOVER
            </div>
          </div>

          <div className="hero-bottom-label">
            <span>SCROLL TO DISCOVER</span>
            <span className="scroll-line"></span>
          </div>
        </section>
        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="about-topline">
            <span>01 / ABOUT CAREERBRIDGE</span>
            <span>OUR STORY</span>
          </div>

          <div className="about-content scroll-reveal">
            <div className="about-heading">
              <p className="section-label">A LITTLE ABOUT US</p>

              <h2>
                Every great career
                <br />
                begins with a <em>first step.</em>
              </h2>
            </div>

            <div className="about-description">
              <p>
                CareerBridge is an internship and job application
                platform designed to connect students with
                opportunities that help shape their future.
              </p>

              <p>
                We believe that every student deserves a place
                to discover opportunities, develop their skills
                and take meaningful steps towards a career.
              </p>

              <span className="about-signature">
                YOUR JOURNEY. YOUR POSSIBILITIES.
              </span>
            </div>
          </div>

          <div className="about-bottom">
            <span>BUILT AROUND STUDENT AMBITIONS</span>
            <span>CAREERBRIDGE — 2026</span>
          </div>
        </section>

        {/* OPPORTUNITY FLASHCARDS */}
        <section className="category-section" id="opportunities">
          <div className="category-heading scroll-reveal">
            <div>
              <p className="section-label">
                02 / EXPLORE POSSIBILITIES
              </p>

              <h2>
                Choose your next
                <br />
                <em>chapter.</em>
              </h2>
            </div>

            <p className="category-intro">
              Different paths. New experiences.
              Endless possibilities to explore.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => {
              const cardId = `category-${index}`;
              const isActive = activeCard === cardId;

              return (
                <article
                  className={`category-card ${category.color} scroll-reveal ${isActive ? "card-popped" : ""}`}
                  key={category.number}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  onClick={() => toggleCard(cardId)}
                  onKeyDown={(event) => handleCardKeyDown(event, cardId)}
                  style={{
                    "--card-index": index,
                    backgroundColor: category.cardColor,
                    transform: isActive
                      ? "translateY(-18px) scale(1.07)"
                      : undefined,
                    zIndex: isActive ? 10 : 1,
                    boxShadow: isActive
                      ? "0 28px 55px rgba(84, 44, 74, 0.25)"
                      : undefined,
                  }}
                >
                  <span className="category-number">
                    {category.number}
                  </span>

                  <div className="card-art-wrapper">
                    <img
                      src={category.image}
                      alt={category.alt}
                      className="card-art"
                    />
                  </div>

                  <div className="category-card-content">
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <span className="card-detail">
                      {category.detail}
                    </span>
                  </div>

                </article>
              );
            })}
          </div>

          <p className="cards-note">
            FOUR AREAS. ONE JOURNEY OF DISCOVERY.
          </p>
        </section>

        {/* HOW IT WORKS */}
        <section className="process-section" id="journey">
          <div className="process-heading scroll-reveal">
            <p className="section-label">03 / THE JOURNEY</p>

            <h2>
              Your next step,
              <br />
              <em>made simpler.</em>
            </h2>

            <p>
              A simple journey from discovering an opportunity
              to keeping track of your progress.
            </p>
          </div>

          <div className="process-grid">
            {steps.map((step, index) => {
              const Illustration = stepIllustrations[index];
              const cardId = `step-${index}`;
              const isActive = activeCard === cardId;

              return (
                <article
                  className={`process-card ${step.color} scroll-reveal ${isActive ? "card-popped" : ""}`}
                  key={step.number}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  onClick={() => toggleCard(cardId)}
                  onKeyDown={(event) => handleCardKeyDown(event, cardId)}
                  style={{
                    "--card-index": index,
                    backgroundColor: step.cardColor,
                    color: "#542C4A",
                    transform: isActive
                      ? "translateY(-18px) scale(1.07)"
                      : undefined,
                    zIndex: isActive ? 10 : 1,
                    boxShadow: isActive
                      ? "0 28px 55px rgba(84, 44, 74, 0.25)"
                      : undefined,
                  }}
                >
                  <span className="process-number">
                    {step.number}
                  </span>

                  <div className="process-art-wrapper">
                    <Illustration />
                  </div>

                  <div className="process-line"></div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* WHY CAREERBRIDGE */}
        <section className="benefits-section" id="why-us">
          <div className="benefits-visual scroll-reveal">
            <div className="benefits-circle circle-one"></div>
            <div className="benefits-circle circle-two"></div>

            <AmbitionIllustration />

            <span className="benefits-decoration decoration-one">
              DREAM
            </span>

            <span className="benefits-decoration decoration-two">
              DISCOVER
            </span>
          </div>

          <div className="benefits-content scroll-reveal">
            <p className="section-label">
              04 / WHY CAREERBRIDGE
            </p>

            <h2>
              Designed for
              <br />
              your <em>ambitions.</em>
            </h2>

            <p className="benefits-intro">
              Your career journey deserves a little more
              clarity, organisation and opportunity.
            </p>

            <div className="benefit-list">
              {benefits.map((benefit) => (
                <article
                  className="benefit-item"
                  key={benefit.number}
                >
                  <span className="benefit-number">
                    {benefit.number}
                  </span>

                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="closing-section">
          <p className="section-label">
            05 / THE NEXT CHAPTER
          </p>

          <h2>
            Your future is
            <br />
            waiting to be <em>discovered.</em>
          </h2>

          <p>
            Take the first step towards something meaningful.
          </p>

          <span className="closing-decoration">
            BEGIN WITH POSSIBILITY.
          </span>
        </section>
      </main>
      </div>
  )
}     

export default Home;