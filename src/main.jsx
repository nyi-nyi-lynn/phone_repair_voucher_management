import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { VoucherProvider } from "./contexts/VoucherContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <VoucherProvider>
          <AppRoutes />
        </VoucherProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
