import React from "react";
import StudentSidebar from "./StudentSidebar";
import Footer from "./Footer";
import "./StudentLayout.css";

function StudentLayout({ children }) {
  return (
    <div className="student-layout">
      <StudentSidebar />

      <div className="student-layout-content">
        <main className="student-layout-main">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default StudentLayout;