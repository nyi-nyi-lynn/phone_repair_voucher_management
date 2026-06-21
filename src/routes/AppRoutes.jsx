import { Navigate, Route, Routes } from "react-router-dom";
import App from "../App";
import ProtectedRoute from "../components/ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import VoucherDetailPage from "../pages/VoucherDetailPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/sales"
        element={
          <ProtectedRoute allowedRoles={["sales", "admin"]}>
            <App />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tech"
        element={
          <ProtectedRoute allowedRoles={["tech", "admin"]}>
            <App />
          </ProtectedRoute>
        }
      />
      <Route
        path="/voucher/:id"
        element={
          <ProtectedRoute allowedRoles={["sales", "tech", "admin"]}>
            <VoucherDetailPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
