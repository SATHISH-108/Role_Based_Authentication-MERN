import { Navigate } from "react-router-dom";

const RoleBasedRoute = ({ children, allowedRoles = [] }) => {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const doctor = JSON.parse(localStorage.getItem("doctor"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  const user = patient || doctor || admin;
  const role = user?.role;

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RoleBasedRoute;
