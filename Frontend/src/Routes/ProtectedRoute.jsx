import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const stored =
    JSON.parse(localStorage.getItem("patient")) ||
    JSON.parse(localStorage.getItem("doctor")) ||
    JSON.parse(localStorage.getItem("admin"));

  if (!stored) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
