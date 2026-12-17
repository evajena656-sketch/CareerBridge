import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Pencil,
  Save,
  X,
  GraduationCap,
  BriefcaseBusiness,
  Eye,
  Mail,
  CalendarDays
} from "lucide-react";

import ProfilePhoto from "../components/ProfilePhoto";

import Hero from "../assets/Hero.png";
import About from "../assets/About.png";
import Edu from "../assets/Edu.png";
import Skills from "../assets/Skills.png";
import Awards from "../assets/Awards.png";
import Grow from "../assets/Grow.png";
import Preferences from "../assets/Preferences.png";
import Hobbies from "../assets/Hobbies.png";

import "../styles/StudentProfile.css";

const API_URL = "http://localhost:8080/api/students/profile";

const initialData = {
  name: "Your Name",
  email: "",
  course: "Bachelor of Computer Applications",
  college: "Your College Name",
  graduationYear: "",
  about:
    "I am a passionate student interested in technology, creativity and building meaningful digital experiences. I enjoy exploring new ideas, learning modern technologies and understanding how digital solutions can make everyday tasks easier. I believe that every project is an opportunity to improve my knowledge, develop confidence and grow as a future professional.",
  education: "BCA | 2025 - 2028",
  skills: "HTML, CSS, JavaScript, React, Java, MySQL",
  achievements:
    "I continuously work on improving my technical knowledge through academic learning and practical projects. Building projects like CareerBridge helps me understand real-world application development, frontend design, backend functionality and database management. I look forward to exploring more opportunities to apply what I learn.",
  growth:
    "My learning journey is focused on developing strong programming fundamentals and practical problem-solving skills. I am currently exploring frontend and backend development, working with databases and improving my understanding of application development. Each new concept and project helps me become more confident and independent.",
  preferences:
    "Preferred Job Role: Frontend Developer\nOpportunity Type: Internship\nPreferred Industry: IT / Software Development\nWork Mode: Hybrid\nPreferred Location: India",
  hobbies:
    "Technical Interests: Web Development, UI/UX Design\nCreative Interests: Designing, Digital Art\nSports & Activities: Badminton, Walking\nMusic & Arts: Music, Drawing\nOther Interests: Exploring new technologies"
};

const sections = [
  {
    id: "about",
    title: "About Me",
    image: About,
    color: "about-card",
    key: "about"
  },
  {
    id: "education",
    title: "Education",
    image: Edu,
    color: "education-card",
    key: "education"
  },
  {
    id: "skills",
    title: "My Skills",
    image: Skills,
    color: "skills-card",
    key: "skills"
  },
  {
    id: "achievements",
    title: "Achievements",
    image: Awards,
    color: "awards-card",
    key: "achievements"
  },
  {
    id: "growth",
    title: "My Growth",
    image: Grow,
    color: "growth-card",
    key: "growth"
  },
  {
    id: "preferences",
    title: "Preferences",
    image: Preferences,
    color: "preferences-card",
    key: "preferences"
  },
  {
    id: "hobbies",
    title: "Hobbies & Interests",
    image: Hobbies,
    color: "hobbies-card",
    key: "hobbies"
  }
];

function StudentProfile() {
  const [profile, setProfile] = useState(initialData);
  const [draft, setDraft] = useState(initialData);
  const [editing, setEditing] = useState(false);
  const [viewing, setViewing] = useState(false);

  // LOAD PROFILE
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          credentials: "include",
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("Profile load failed");
        }

        const data = await response.json();

        console.log("Loaded Profile Data:", data);

        const loadedProfile = {
          ...initialData,
          name: data.fullName || "",
          email: data.email || "",
          college: data.college || "",
          course: data.course || "",
          graduationYear: data.graduationYear ?? "",
          about: data.about || "",
          education: data.education || "",
          skills: data.skills || "",
          achievements: data.achievements || "",
          growth: data.growth || ""
        };

        setProfile(loadedProfile);
        setDraft(loadedProfile);

      } catch (error) {
        console.error("Profile loading error:", error);
      }
    };

    loadProfile();
  }, []);

  // UPDATE FIELD
  const updateField = (key, value) => {
    setDraft(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // EDIT PROFILE
  const handleEdit = () => {
    setDraft({ ...profile });
    setEditing(true);
    setViewing(false);
  };

  // SAVE PROFILE
  const saveProfile = async () => {
    try {
      const response = await fetch(API_URL, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName: draft.name,
          college: draft.college,
          course: draft.course,
          graduationYear: draft.graduationYear
            ? Number(draft.graduationYear)
            : null,
          about: draft.about,
          education: draft.education,
          skills: draft.skills,
          achievements: draft.achievements,
          growth: draft.growth
        })
      });

      if (!response.ok) {
        throw new Error("Profile update failed");
      }

      const data = await response.json();

      const updatedProfile = {
        ...draft,
        name: data.fullName || draft.name,
        email: data.email || profile.email,
        graduationYear:
          data.graduationYear ?? draft.graduationYear
      };

      setProfile(updatedProfile);
      setDraft(updatedProfile);
      setEditing(false);

      alert("Profile updated successfully!");

    } catch (error) {
      console.error("Profile update error:", error);
      alert("Could not update profile. Please try again.");
    }
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setDraft({ ...profile });
    setEditing(false);
  };

  const displayProfile = editing ? draft : profile;

  // NORMAL CARD CONTENT
  const renderCardContent = (section, data) => {
    return (
      <p className="profile-card-description">
        {data[section.key]}
      </p>
    );
  };

  return (
    <div className="profile-page">
      <main className="profile-content" id="profile-top">

        {/* PAGE HEADING */}
        <div className="profile-heading">
          <span className="eyebrow">STUDENT SPACE</span>
          <h1>My Profile</h1>
          <p>Your journey, your skills, your story.</p>
        </div>

        {/* HERO SECTION */}
        <section className="profile-hero">
          <div className="hero-copy">
            <span className="hero-label">
              WELCOME TO YOUR SPACE
            </span>

            <h2>
              Hello, <span>{displayProfile.name}</span>!
            </h2>

            <p>
              Your profile reflects your learning journey,
              achievements and aspirations.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-profile-btn"
                onClick={handleEdit}
              >
                <Pencil size={17} />
                Edit Profile
              </button>

              <button
                className="secondary-profile-btn"
                onClick={() => setViewing(true)}
              >
                <Eye size={17} />
                View Profile
              </button>
            </div>
          </div>

          <div className="hero-portrait-area">
            <div className="portrait-static">
              <ProfilePhoto name={profile.name} />
            </div>

            <span className="portrait-caption">
              YOUR JOURNEY STARTS HERE
            </span>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="profile-intro">
          <div className="intro-copy">
            <span className="eyebrow">KEEP EXPLORING</span>

            <h2>
              Build your future, one step at a time.
            </h2>

            <p>
              Discover opportunities, develop your skills and
              make every learning experience count.
            </p>
          </div>

          <img
            src={Hero}
            alt="Student learning illustration"
          />
        </section>

        {/* STUDENT SUMMARY */}
        <section className="student-summary">
          <div className="summary-item">
            <GraduationCap />

            <div>
              <span>Course</span>
              <strong>{displayProfile.course}</strong>
            </div>
          </div>

          <div className="summary-item">
            <BriefcaseBusiness />

            <div>
              <span>Institution</span>
              <strong>{displayProfile.college}</strong>
            </div>
          </div>

          <div className="summary-item">
            <Mail />

            <div>
              <span>Email Address</span>
              <strong>
                {displayProfile.email || "Not added yet"}
              </strong>
            </div>
          </div>

          <div className="summary-item">
    <CalendarDays />
    <div>
      <span>Graduation Year</span>
      <strong>{displayProfile.graduationYear || "Not added yet"}</strong>
    </div>
  </div>

        </section>

        {/* BASIC INFORMATION EDITOR */}
        {editing && (
          <section className="profile-basic-editor">
            <div className="basic-editor-heading">
              <span className="eyebrow">
                PERSONAL INFORMATION
              </span>

              <h2>Basic Details</h2>
            </div>

            <div className="basic-editor-grid">
              <label>
                Full Name
                <input
                  type="text"
                  value={draft.name}
                  onChange={e =>
                    updateField("name", e.target.value)
                  }
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={draft.email}
                  onChange={e =>
                    updateField("email", e.target.value)
                  }
                />
              </label>

              <label>
                Course
                <input
                  type="text"
                  value={draft.course}
                  onChange={e =>
                    updateField("course", e.target.value)
                  }
                />
              </label>

              <label>
                College / Institution
                <input
                  type="text"
                  value={draft.college}
                  onChange={e =>
                    updateField("college", e.target.value)
                  }
                />
              </label>

              <label>
                Graduation Year
                <input
                  type="number"
                  placeholder="e.g. 2027"
                  min="2020"
                  max="2100"
                  value={draft.graduationYear}
                  onChange={e =>
                    updateField("graduationYear", e.target.value)
                  }
                />
              </label>
            </div>
          </section>
        )}

        {/* PROFILE CARDS */}
        <section
          className="profile-sections"
          id="profile-details"
        >
          <div className="section-heading">
            <span className="eyebrow">GET TO KNOW ME</span>
            <h2>My Profile Details</h2>
            <p>Everything that makes your journey unique.</p>
          </div>

          <div className="profile-card-grid">
            {sections.map((section, index) => (
              <motion.article
                key={section.id}
                className={`profile-info-card ${section.color}`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08
                }}
                whileTap={{
                  scale: 0.98,
                  rotateX: 2,
                  rotateY: -2
                }}
              >
                <div className="card-top">
                  <span className="card-number">
                    0{index + 1}
                  </span>

                  <img
                    src={section.image}
                    alt={`${section.title} illustration`}
                    loading="lazy"
                  />
                </div>

                <h3>{section.title}</h3>

                {editing ? (
                  <textarea
                    value={draft[section.key] ?? ""}
                    onChange={e =>
                      updateField(section.key, e.target.value)
                    }
                    rows={section.key === "about" ? 5 : 4}
                  />
                ) : (
                  renderCardContent(section, profile)
                )}

                <span className="card-bottom-line" />
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDIT ACTIONS */}
        {editing && (
          <div className="profile-edit-actions">
            <button
              className="save-profile-btn"
              onClick={saveProfile}
            >
              <Save size={17} />
              Save Changes
            </button>

            <button
              className="cancel-profile-btn"
              onClick={cancelEdit}
            >
              <X size={17} />
              Cancel
            </button>
          </div>
        )}

        {/* MOTIVATIONAL CARD */}
        <section className="profile-closing">
          <h2>Your Next Chapter Starts Now</h2>
          <p>
            Keep learning, keep growing, keep moving forward.
          </p>
        </section>

      </main>

      {/* VIEW PROFILE POPUP */}
      {viewing && (
        <div
          className="profile-view-overlay"
          onClick={() => setViewing(false)}
        >
          <div
            className="profile-view-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="profile-view-header">
              <div>
                <span className="eyebrow">
                  STUDENT PROFILE
                </span>

                <h2>{profile.name}</h2>
                <p>{profile.email}</p>
                <p>{profile.course}</p>
                <p>
                  Graduation Year: {profile.graduationYear || "Not added"}
                </p>
              </div>

              <button
                className="profile-modal-close"
                onClick={() => setViewing(false)}
                aria-label="Close profile"
              >
                <X size={22} />
              </button>
            </div>

            <div className="profile-view-grid">
              {sections.map(section => (
                <div
                  className={`profile-view-card ${section.color}`}
                  key={section.id}
                >
                  <h3>{section.title}</h3>
                  <p>{profile[section.key]}</p>
                </div>
              ))}
            </div>

            <button
              className="primary-profile-btn profile-modal-edit"
              onClick={handleEdit}
            >
              <Pencil size={17} />
              Edit Profile
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default StudentProfile;