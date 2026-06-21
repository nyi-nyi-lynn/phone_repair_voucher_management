import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import VoucherDetailPage from "../pages/VoucherDetailPage";
import DashboardLayout from "../layouts/DashboardLayout";
import CreateVoucherPage from "../pages/sales/CreateVoucherPage";
import VoucherRecordsPage from "../pages/sales/VoucherRecordsPage";
import TechQueuePage from "../pages/tech/TechQueuePage";
import CompletedRepairsPage from "../pages/tech/CompletedRepairsPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/sales"
        element={
          <ProtectedRoute allowedRoles={["sales", "admin"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="create" element={<CreateVoucherPage />} />
        <Route path="records" element={<VoucherRecordsPage />} />
        <Route index element={<Navigate to="/sales/create" replace />} />
      </Route>
      <Route
        path="/tech"
        element={
          <ProtectedRoute allowedRoles={["tech", "admin"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="queue" element={<TechQueuePage />} />
        <Route path="completed" element={<CompletedRepairsPage />} />
        <Route index element={<Navigate to="/tech/queue" replace />} />
      </Route>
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
