import { Routes, Route, Navigate } from "react-router-dom";

import DashboardEmployee from "./pages/DashboardEmployee";
import HrDashboardPage from "./pages/HrDashboardPage";
import Login from "./pages/LoginPage";
import LeaveRequestsPage from "./pages/LeaveRequestsPage";
import EmployeeDetailPage from "./pages/EmployeeDetailPage";
import EmployeeTable from "./components/EmployeeTable";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ChangeExpiredPasswordPage from "./pages/ChangeExpiredPasswordPage";

// Offline mode: no real route protection
const PrivateHRRoute = ({ children }) => {
  return children;
};

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard-employee" element={<DashboardEmployee />} />

        {/* HR Dashboard always accessible in offline mode */}
        <Route
          path="/hr-dashboard"
          element={
            <PrivateHRRoute>
              <HrDashboardPage />
            </PrivateHRRoute>
          }
        />

        <Route path="/hr/leave-requests" element={<LeaveRequestsPage />} />
        <Route path="/hr/employees" element={<EmployeeTable />} />
        <Route path="/hr/employees/:email" element={<EmployeeDetailPage />} />

        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/change-expired-password"
          element={<ChangeExpiredPasswordPage />}
        />
      </Routes>
    </>
  );
}
