import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  UserRound,
  GraduationCap,
  LogOut,
} from "lucide-react";

import "./StudentSidebar.css";
import { useCareerBridge } from "../context/CareerBridgeContext";

function StudentSidebar() {
  const navigate = useNavigate();

  const { logoutUser } = useCareerBridge();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Opportunities", path: "/opportunities", icon: BriefcaseBusiness },
    { name: "Opportunity Details", path: "/opportunitydetails", icon: FileText },
    { name: "My Applications", path: "/myapplications", icon: FileText },
    { name: "Profile", path: "/profile", icon: UserRound },
  ];

 const handleLogout = async () => {
  await logoutUser();
  navigate("/login", { replace: true });
};

  return (
    <aside className="student-sidebar">

      <div className="clay-orb orb-one"></div>
      <div className="clay-orb orb-two"></div>
      <div className="clay-orb orb-three"></div>

      {/* LOGO */}
      <div className="student-sidebar-logo">
        <div className="student-logo-icon">
          <GraduationCap size={27} />
        </div>
        <span>CareerBridge</span>
      </div>

      {/* PROFILE */}
      <div className="student-sidebar-user">
        <div className="avatar-clay-ring">
          <div className="student-avatar">
            <UserRound size={34} />
          </div>
        </div>

        <h3>Welcome, Student!</h3>

        <div className="student-status">
          <span className="student-status-dot"></span>
          Online
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="student-sidebar-nav">
        <p className="student-sidebar-heading">YOUR WORKSPACE</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `student-sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon-clay">
                <Icon size={19} strokeWidth={1.9} />
              </span>

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* LOGOUT */}
      <button
        type="button"
        className="student-sidebar-logout"
        onClick={handleLogout}
      >
        <LogOut size={19} />
        <span>Logout</span>
      </button>

      {/* BOTTOM ART */}
      <div className="student-sidebar-bottom-art">

        <svg className="sidebar-waves" viewBox="0 0 280 150">
          <path
            d="M0 75 Q65 20 135 75 T280 65 V150 H0Z"
            fill="#B9C9B9"
          />
          <path
            d="M0 105 Q70 55 145 105 T280 95 V150 H0Z"
            fill="#A4BBAE"
          />
        </svg>

        <svg className="sidebar-leaves" viewBox="0 0 75 100">
          <path
            d="M35 95 Q35 50 12 20 M35 75 Q5 65 8 43 Q30 42 35 75 M35 58 Q60 48 59 25 Q37 29 35 58 M35 39 Q15 28 22 8 Q40 16 35 39"
            fill="#C2A8C2"
            stroke="#8D7899"
            strokeWidth="2"
          />
        </svg>

        <svg className="sidebar-books" viewBox="0 0 150 100">
          <path d="M18 66 L120 66 L133 79 L30 79Z" fill="#FFFFFF" stroke="#8D7899" strokeWidth="2"/>
          <path d="M30 79 L133 79 L133 88 L30 88Z" fill="#B7A1C5"/>
          <path d="M28 48 L117 48 L130 61 L41 61Z" fill="#F4EAF5" stroke="#8D7899" strokeWidth="2"/>
          <path d="M41 61 L130 61 L130 70 L41 70Z" fill="#C5B2D2"/>
          <path d="M43 29 L112 29 L124 42 L55 42Z" fill="#FFFFFF" stroke="#8D7899" strokeWidth="2"/>
          <path d="M55 42 L124 42 L124 50 L55 50Z" fill="#D5C6DF"/>
        </svg>

        <svg className="sidebar-cap" viewBox="0 0 100 65">
          <path d="M5 22 L50 4 L95 22 L50 40Z" fill="#657D70"/>
          <path d="M25 31 V47 Q50 63 75 47 V31 L50 42Z" fill="#B9A2C8"/>
          <path d="M94 23 V46" stroke="#657D70" strokeWidth="3"/>
          <circle cx="94" cy="49" r="4" fill="#8D7899"/>
        </svg>

      </div>
    </aside>
  );
}

export default StudentSidebar;