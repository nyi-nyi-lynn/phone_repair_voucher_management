import TechDashboard from "../TechDashboard";
import { useVoucher } from "../../contexts/VoucherContext";
import { useAuth } from "../../contexts/authContext";

function TechQueuePage() {
  const { vouchers, handleTechUpdate } = useVoucher();
  const { role } = useAuth();

  return (
    <div>
      <h2 className="text-sm font-bold text-gray-800 mb-4">🔧 ပြုပြင်ရန် တန်းစီဇယား</h2>
      <TechDashboard vouchers={vouchers} role={role} onTechUpdate={handleTechUpdate} />
    </div>
  );
}

export default TechQueuePage;
