import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/authContext";

const HOME_ROUTES = {
  sales: "/sales",
  tech: "/tech",
  admin: "/sales",
};

function ProtectedRoute({ allowedRoles, children }) {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5 font-sans">
        <div className="rounded-xl bg-white p-6 shadow-sm text-gray-600">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to={HOME_ROUTES[role] ?? "/login"} replace />;
  }

  return children;
}

export default ProtectedRoute;
