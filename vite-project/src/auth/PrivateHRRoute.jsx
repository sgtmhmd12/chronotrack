import { Navigate } from "react-router-dom";

export default function PrivateHRRoute({ children }) {
  const role = localStorage.getItem("role");

  if (role !== "hr") {
    return <Navigate to="/login" replace />;
  }
  return children;
}
