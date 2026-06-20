import { useState } from "react";
import PatternPad from "../components/PatternPad";

function SalesDashboard({ formData, onFormDataChange, onCreateVoucher }) {
  const [patternOpen, setPatternOpen] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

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
