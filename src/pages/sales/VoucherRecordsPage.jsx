import TechDashboard from "../TechDashboard";
import { useVoucher } from "../../contexts/VoucherContext";
import { useAuth } from "../../contexts/authContext";

function VoucherRecordsPage() {
  const { vouchers, handleTechUpdate } = useVoucher();
  const { role } = useAuth();

  return (
    <div>
      <h2 className="text-sm font-bold text-gray-800 mb-4">📋 မှတ်တမ်းများကြည့်ရန်</h2>
      <TechDashboard vouchers={vouchers} role={role} onTechUpdate={handleTechUpdate} />
    </div>
  );
}

export default VoucherRecordsPage;
