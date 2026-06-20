import { useState } from "react";
import PatternPad from "../components/PatternPad";

function SalesDashboard({ formData, onFormDataChange, onCreateVoucher }) {
  const [patternOpen, setPatternOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const imei = (formData.imei || "").trim();
    if (imei && !/^\d{15}$/.test(imei)) {
      setErrorMessage("IMEI သည် ဂဏန်း 15 လုံးတိတိ ဖြစ်ရပါမည်။");
      return;
    }

    const created = await onCreateVoucher(formData);
    if (created) {
      setPatternOpen(false);
    }
  };

  const handlePatternChange = (devicePassword) => {
    onFormDataChange({ device_password: devicePassword });
  };

  const handlePatternClear = () => {
    if (formData.device_password.startsWith("Pattern:")) {
      onFormDataChange({ device_password: "" });
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
      <h2 className="text-lg font-bold mb-4 text-gray-800">
        🧾 တောင်းခံအသစ်ဖွင့်ရန်
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="အမည်"
          required
          value={formData.customer_name}
          onChange={(e) => onFormDataChange({ customer_name: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="နေရပ်လိပ်စာ"
          value={formData.customer_address}
          onChange={(e) =>
            onFormDataChange({ customer_address: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="ဖုန်းနံပါတ်"
          required
          value={formData.customer_phone}
          onChange={(e) => onFormDataChange({ customer_phone: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="ဖုန်းအမျိုးအစား (ဥပမာ - Redmi Note 12)"
          required
          value={formData.phone_model}
          onChange={(e) => onFormDataChange({ phone_model: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="ပြုပြင်မည့် အစိတ်အပိုင်း (ဥပမာ - LCD, Battery)"
          required
          value={formData.repair_part}
          onChange={(e) => onFormDataChange({ repair_part: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          inputMode="numeric"
          placeholder="IMEI (15 ဂဏန်းရှိလျှင်သာ)"
          value={formData.imei}
          onChange={(e) => onFormDataChange({ imei: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Accessories (ဥပမာ - Charger, Box)"
          value={formData.accessories}
          onChange={(e) => onFormDataChange({ accessories: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Device Condition (ဥပမာ - Cracked screen, No power)"
          value={formData.device_condition}
          onChange={(e) =>
            onFormDataChange({ device_condition: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Estimated Cost"
          value={formData.estimated_cost}
          onChange={(e) =>
            onFormDataChange({ estimated_cost: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
        <select
          value={formData.priority}
          onChange={(e) => onFormDataChange({ priority: e.target.value })}
          className="w-full p-2 border rounded"
        >
          <option value="normal">normal</option>
          <option value="urgent">urgent</option>
          <option value="vip">vip</option>
        </select>
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="text"
              placeholder="ဖုန်း Password (PIN / Pattern ဖော်ပြချက်)"
              value={formData.device_password}
              onChange={(e) =>
                onFormDataChange({ device_password: e.target.value })
              }
              className="flex-1 w-full p-2 border rounded"
            />
            <button
              type="button"
              onClick={() => setPatternOpen((prev) => !prev)}
              className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Pattern ဖြင့်မှတ်ရန်
            </button>
          </div>

          {patternOpen && (
            <PatternPad
              onPatternChange={handlePatternChange}
              onClear={handlePatternClear}
            />
          )}
        </div>
        <textarea
          placeholder="Service အတွက် မှတ်ချက်များ (ဥပမာ - ပစ္စည်းဝယ်ယူရန် စစ်ပေးပါ)"
          value={formData.staff_notes}
          onChange={(e) => onFormDataChange({ staff_notes: e.target.value })}
          className="w-full p-2 border rounded h-24"
        />
        {errorMessage && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 border border-red-200">
            {errorMessage}
          </p>
        )}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded font-medium hover:bg-blue-700"
        >
          တောင်းခံသိမ်းပြီး ဆာဗစ်ထံပို့မည်
        </button>
      </form>
    </div>
  );
}

export default SalesDashboard;
