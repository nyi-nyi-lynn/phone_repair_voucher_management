import { useState } from "react";
import PatternPad from "../../components/PatternPad";
import KPICard from "../../components/KPICard";
import { useVoucher } from "../../contexts/VoucherContext";

function CreateVoucherPage() {
  const [patternOpen, setPatternOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { formData, updateFormData, handleCreateVoucher, vouchers } = useVoucher();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const imei = (formData.imei || "").trim();
    if (imei && !/^\d{15}$/.test(imei)) {
      setErrorMessage("IMEI သည် ဂဏန်း 15 လုံးတိတိ ဖြစ်ရပါမည်။");
      return;
    }

    const created = await handleCreateVoucher(formData);
    if (created) {
      setPatternOpen(false);
    }
  };

  const handlePatternChange = (devicePassword) => {
    updateFormData({ device_password: devicePassword });
  };

  const handlePatternClear = () => {
    if (formData.device_password.startsWith("Pattern:")) {
      updateFormData({ device_password: "" });
    }
  };

  const getTodayVouchers = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    const today = new Date().toDateString();
    return vouchers.filter((v) => new Date(v.created_at).toDateString() === today).length;
  };

  const getPendingVouchers = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.status === "စစ်ဆေးနေဆဲ").length;
  };

  const getEstimatedRevenue = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers
      .filter((v) => v.status !== "ပြုပြင်မရပါ")
      .reduce((sum, v) => sum + (v.estimated_cost || 0), 0);
  };

  const todayVouchers = getTodayVouchers();
  const pendingVouchers = getPendingVouchers();
  const estimatedRevenue = getEstimatedRevenue();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <KPICard
          title="ဒီနေ့ ဖွင့်သည်"
          value={todayVouchers}
          icon="📝"
          bgColor="bg-blue-50"
          textColor="text-blue-600"
        />
        <KPICard
          title="စောင့်ဆိုင်းနေသည်"
          value={pendingVouchers}
          icon="⏳"
          bgColor="bg-yellow-50"
          textColor="text-yellow-600"
        />
        <KPICard
          title="ခန့်မှန်း ဝင်ငွေ"
          value={`${estimatedRevenue.toLocaleString()} MMK`}
          icon="💰"
          bgColor="bg-green-50"
          textColor="text-green-600"
        />
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm h-fit">
        <h2 className="text-sm font-bold mb-3 text-gray-800">
          🧾 တောင်းခံအသစ်ဖွင့်ရန်
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="အမည်"
          required
          value={formData.customer_name}
          onChange={(e) => updateFormData({ customer_name: e.target.value })}
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          placeholder="နေရပ်လိပ်စာ"
          value={formData.customer_address}
          onChange={(e) =>
            updateFormData({ customer_address: e.target.value })
          }
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          placeholder="ဖုန်းနံပါတ်"
          required
          value={formData.customer_phone}
          onChange={(e) => updateFormData({ customer_phone: e.target.value })}
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          placeholder="ဖုန်းအမျိုးအစား (ဥပမာ - Redmi Note 12)"
          required
          value={formData.phone_model}
          onChange={(e) => updateFormData({ phone_model: e.target.value })}
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          placeholder="ပြုပြင်မည့် အစိတ်အပိုင်း (ဥပမာ - LCD, Battery)"
          required
          value={formData.repair_part}
          onChange={(e) => updateFormData({ repair_part: e.target.value })}
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          inputMode="numeric"
          placeholder="IMEI (15 ဂဏန်းရှိလျှင်သာ)"
          value={formData.imei}
          onChange={(e) => updateFormData({ imei: e.target.value })}
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          placeholder="Accessories (ဥပမာ - Charger, Box)"
          value={formData.accessories}
          onChange={(e) => updateFormData({ accessories: e.target.value })}
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="text"
          placeholder="Device Condition (ဥပမာ - Cracked screen, No power)"
          value={formData.device_condition}
          onChange={(e) =>
            updateFormData({ device_condition: e.target.value })
          }
          className="w-full p-3 border rounded text-xs"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Estimated Cost"
          value={formData.estimated_cost}
          onChange={(e) =>
            updateFormData({ estimated_cost: e.target.value })
          }
          className="w-full p-3 border rounded text-xs"
        />
        <select
          value={formData.priority}
          onChange={(e) => updateFormData({ priority: e.target.value })}
          className="w-full p-3 border rounded text-xs bg-white"
        >
          <option value="normal">normal</option>
          <option value="urgent">urgent</option>
          <option value="vip">vip</option>
        </select>
        <div className="space-y-2">
          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="ဖုန်း Password (PIN / Pattern ဖော်ပြချက်)"
              value={formData.device_password}
              onChange={(e) =>
                updateFormData({ device_password: e.target.value })
              }
              className="w-full p-3 border rounded text-xs"
            />
            <button
              type="button"
              onClick={() => setPatternOpen((prev) => !prev)}
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-white text-xs font-medium hover:bg-blue-700 active:scale-[0.98] transition-all"
            >
              Pattern ဖြင့်မှတ်ရန်
            </button>
          </div>

          {patternOpen && (
            <div className="w-full">
              <PatternPad
                onPatternChange={handlePatternChange}
                onClear={handlePatternClear}
              />
            </div>
          )}
        </div>
        <textarea
          placeholder="Service အတွက် မှတ်ချက်များ (ဥပမာ - ပစ္စည်းဝယ်ယူရန် စစ်ပေးပါ)"
          value={formData.staff_notes}
          onChange={(e) => updateFormData({ staff_notes: e.target.value })}
          className="w-full p-3 border rounded text-xs resize-none h-20"
        />
        {errorMessage && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 border border-red-200">
            {errorMessage}
          </p>
        )}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded text-xs font-medium hover:bg-blue-700 active:scale-[0.98] transition-all"
        >
          တောင်းခံသိမ်းပြီး ဆာဗစ်ထံပို့မည်
        </button>
      </form>
      </div>
    </div>
  );
}

export default CreateVoucherPage;
