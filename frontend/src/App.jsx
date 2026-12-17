import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  CareerBridgeProvider,
  useCareerBridge,
} from "./context/CareerBridgeContext";

// Student Pages
import Home from "./pages/01.Home";
import Login from "./pages/02.Login";
import Register from "./pages/03.Register";
import Dashboard from "./pages/04.Dashboard";
import Opportunities from "./pages/05.Opportunities";
import OpportunityDetails from "./pages/06.OpportunityDetails";
import MyApplications from "./pages/07.MyApplications";
import StudentProfile from "./pages/08.StudentProfile";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminApplications from "./pages/AdminApplications";
import AdminOpportunities from "./pages/AdminOpportunities";

// Components
import Footer from "./components/Footer";
import StudentSidebar from "./components/StudentSidebar";

// Protected Route
function ProtectedRoute({ allowedRole, children }) {
  const { user, authLoading } = useCareerBridge();

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return (
      <Navigate
        to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

// Redirect logged-in users away from Login/Register
function PublicOnlyRoute({ children }) {
  const { user, authLoading } = useCareerBridge();

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  if (user) {
    return (
      <Navigate
        to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

// Common Student Layout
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

// Application Routes
function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <Login />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <Register />
          </PublicOnlyRoute>
        }
      />

      {/* Student Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentLayout>
              <Dashboard />
            </StudentLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/opportunities"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentLayout>
              <Opportunities />
            </StudentLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/opportunitydetails"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentLayout>
              <OpportunityDetails />
            </StudentLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/myapplications"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentLayout>
              <MyApplications />
            </StudentLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentLayout>
              <StudentProfile />
            </StudentLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/applications"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminApplications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/opportunities"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminOpportunities />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// Main App
function App() {
  return (
    <CareerBridgeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CareerBridgeProvider>
  );
}

export default App;