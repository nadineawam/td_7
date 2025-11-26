import { Navigate } from "react-router-dom";

function ProtectedRoute({ element, path, isAuthenticated, setRedirectPath }) {
  if (!isAuthenticated) {
    setRedirectPath(path);
    return <Navigate to="/login" />;
  }
  return element;
}

export default ProtectedRoute;
