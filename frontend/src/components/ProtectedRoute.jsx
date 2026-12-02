
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRoles }) {
  const token = localStorage.getItem("kaamsaathi_token");

  const savedUser = localStorage.getItem("kaamsaathi_user");

  // Login nahi hai
  if (!token || !savedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(savedUser);
  } catch (error) {
    localStorage.removeItem("kaamsaathi_token");
    localStorage.removeItem("kaamsaathi_user");

    return <Navigate to="/login" replace />;
  }

  // Check user role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "provider") {
      return <Navigate to="/provider-dashboard" replace />;
    }

    if (user.role === "customer") {
      return <Navigate to="/customer-dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
