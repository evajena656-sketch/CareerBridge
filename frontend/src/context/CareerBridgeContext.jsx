import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CareerBridgeContext = createContext(null);

const INITIAL_OPPORTUNITIES = [
  {
    id: 101,
    title: "Software Engineering Internship",
    organisation: "Google",
    type: "Internship",
    location: "Bengaluru, India",
    duration: "3 Months",
    workMode: "On-site",
    deadline: "20 Jan 2027",
    categoryIcon: "Landmark",
    about:
      "Join Google's Software Engineering Internship and work on real-world projects, collaborate with talented teams, and build innovative solutions.",
    responsibilities: [
      "Work on real-world software projects",
      "Collaborate with experienced engineers",
      "Develop and test software solutions",
    ],
    eligibility: [
      "Studying computer science or related subject",
      "Basic knowledge of programming",
      "Good problem-solving and communication skills",
    ],
  },
  {
    id: 102,
    title: "Frontend React Developer",
    organisation: "Kalinga Digital Studio",
    type: "Full-Time",
    location: "Bhubaneswar, India",
    duration: "Full-Time",
    workMode: "Hybrid",
    deadline: "15 Feb 2027",
    categoryIcon: "Landmark",
    about:
      "Build accessible, responsive React web applications for education and civic platforms across Odisha.",
    responsibilities: [
      "Develop reusable React UI components",
      "Integrate REST APIs and manage client state",
      "Optimize frontend performance",
    ],
    eligibility: [
      "Strong JavaScript (ES6+) and React fundamentals",
      "Experience with CSS layouts and responsive design",
    ],
  },
  {
    id: 103,
    title: "Climate Policy Intern",
    organisation: "Eastern Ghats Initiative",
    type: "Internship",
    location: "Remote",
    duration: "6 Months",
    workMode: "Remote",
    deadline: "30 Jan 2027",
    categoryIcon: "Leaf",
    about:
      "Support regional sustainability research, biodiversity mapping, and climate resilience policy briefs.",
    responsibilities: [
      "Compile field data and policy reports",
      "Coordinate with local research partners",
    ],
    eligibility: [
      "Background in environmental science, policy, or economics",
      "Strong research and writing skills",
    ],
  },
];

const INITIAL_APPLICATIONS = [
  {
    id: 1,
    role: "Software Development Intern",
    company: "TechNova Solutions",
    location: "Bengaluru, India",
    appliedDate: "Nov 18, 2026",
    status: "In Review",
    categoryIcon: "Landmark",
    summary: "Technical screening & portfolio review in progress.",
  },
  {
    id: 2,
    role: "Sustainability Analyst",
    company: "GreenEarth Collective",
    location: "Bhubaneswar, India",
    appliedDate: "Nov 22, 2026",
    status: "Shortlisted",
    categoryIcon: "Leaf",
    summary: "Shortlisted for case study evaluation.",
  },
  {
    id: 3,
    role: "Field Operations Associate",
    company: "Summit Trail Ventures",
    location: "Dehradun, India",
    appliedDate: "Nov 25, 2026",
    status: "Applied",
    categoryIcon: "Mountain",
    summary: "Application submitted and queued for recruiter screening.",
  },
  {
    id: 4,
    role: "Graduate Research Fellow",
    company: "National Scholars Lab",
    location: "Remote",
    appliedDate: "Nov 29, 2026",
    status: "Interview",
    categoryIcon: "GraduationCap",
    summary: "Panel interview scheduled with the research team.",
  },
];

function getSavedData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function CareerBridgeProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [applications, setApplications] = useState(() =>
    getSavedData("cb_applications", INITIAL_APPLICATIONS)
  );

  const [selectedOpportunity, setSelectedOpportunity] = useState(
    INITIAL_OPPORTUNITIES[0]
  );

  // Verify session with backend whenever the app loads.
  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/auth/me",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("No active session");
        }

        const data = await response.json();

        if (active) {
          setUser({
            email: data.email,
            role: data.role,
          });
        }
      } catch (error) {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    };

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cb_applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  const loginUser = (userData) => {
    setUser(userData);
  };

  const logoutUser = async () => {
    try {
      await fetch(
        "http://localhost:8080/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      localStorage.removeItem("cb_user");
    }
  };

  const applyToOpportunity = (opp) => {
    setApplications((prev) => {
      const exists = prev.some(
        (item) =>
          item.role === opp.title &&
          item.company === opp.organisation
      );

      if (exists) return prev;

      return [
        {
          id: Date.now(),
          role: opp.title,
          company: opp.organisation,
          location: opp.location,
          appliedDate: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          status: "Applied",
          categoryIcon: opp.categoryIcon || "Briefcase",
          summary:
            "Application submitted and queued for recruiter screening.",
        },
        ...prev,
      ];
    });
  };

  return (
    <CareerBridgeContext.Provider
      value={{
        user,
        authLoading,
        loginUser,
        logoutUser,
        opportunities: INITIAL_OPPORTUNITIES,
        selectedOpportunity,
        setSelectedOpportunity,
        applications,
        applyToOpportunity,
      }}
    >
      {children}
    </CareerBridgeContext.Provider>
  );
}

export function useCareerBridge() {
  return useContext(CareerBridgeContext);
}