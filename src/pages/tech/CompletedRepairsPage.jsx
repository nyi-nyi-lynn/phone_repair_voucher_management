import TechDashboard from "../TechDashboard";
import { useVoucher } from "../../contexts/VoucherContext";
import { useAuth } from "../../contexts/authContext";

function CompletedRepairsPage() {
  const { vouchers, handleTechUpdate } = useVoucher();
  const { role } = useAuth();
  const completedVouchers = vouchers.filter((v) => v.status === "ပြုပြင်ပြီး");

  return (
    <div>
      <h2 className="text-sm font-bold text-gray-800 mb-4">✅ ပြီးစီးခဲ့သော မှတ်တမ်းများ</h2>
      <TechDashboard vouchers={completedVouchers} role={role} onTechUpdate={handleTechUpdate} />
    </div>
  );
}

export default CompletedRepairsPage;
