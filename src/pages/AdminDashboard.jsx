import KPICard from "../components/KPICard";
import DeviceSummaryWidget from "../components/DeviceSummaryWidget";

function AdminDashboard({ vouchers }) {
  const calculateTotalRevenue = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers
      .filter((v) => v.status === "ပြုပြင်ပြီး")
      .reduce((sum, v) => sum + (v.final_cost || 0), 0);
  };

  const getTotalVouchers = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.length;
  };

  const getUrgentCount = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.priority === "urgent").length;
  };

  const getVIPCount = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.priority === "vip").length;
  };

  const getCompletedCount = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.status === "ပြုပြင်ပြီး").length;
  };

  const totalRevenue = calculateTotalRevenue();
  const totalVouchers = getTotalVouchers();
  const urgentCount = getUrgentCount();
  const vipCount = getVIPCount();
  const completedCount = getCompletedCount();

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold text-gray-800">📊 စုစုပေါင်း အချက်အလက်များ</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KPICard
          title="စုစုပေါင်း ဝင်ငွေ"
          value={`${totalRevenue.toLocaleString()} MMK`}
          icon="💰"
          bgColor="bg-green-50"
          textColor="text-green-600"
        />
        <KPICard
          title="စုစုပေါင်း တောင်းခံ"
          value={totalVouchers}
          icon="🧾"
          bgColor="bg-blue-50"
          textColor="text-blue-600"
        />
        <KPICard
          title="အရေးကြီးဆုံး"
          value={urgentCount}
          icon="🔥"
          bgColor="bg-orange-50"
          textColor="text-orange-600"
        />
        <KPICard
          title="VIP"
          value={vipCount}
          icon="⭐"
          bgColor="bg-purple-50"
          textColor="text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DeviceSummaryWidget vouchers={vouchers} />
        
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h3 className="text-sm font-bold text-gray-800 mb-3">📈 အခြေအနေ အစီအစဉ်</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
              <span className="text-xs text-gray-600">စစ်ဆေးနေဆဲ</span>
              <span className="text-xs font-bold text-blue-600">
                {vouchers?.filter((v) => v.status === "စစ်ဆေးနေဆဲ").length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
              <span className="text-xs text-gray-600">ပြင်ဆင်နေသည်</span>
              <span className="text-xs font-bold text-yellow-600">
                {vouchers?.filter((v) => v.status === "ပြင်ဆင်နေသည်").length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
              <span className="text-xs text-gray-600">ပြုပြင်ပြီး</span>
              <span className="text-xs font-bold text-green-600">
                {completedCount}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
              <span className="text-xs text-gray-600">ပြုပြင်မရပါ</span>
              <span className="text-xs font-bold text-red-600">
                {vouchers?.filter((v) => v.status === "ပြုပြင်မရပါ").length || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
