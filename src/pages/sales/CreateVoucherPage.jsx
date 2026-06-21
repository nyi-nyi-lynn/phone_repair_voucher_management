import { useState } from "react";
import PatternPad from "../../components/PatternPad";
import { useVoucher } from "../../contexts/VoucherContext";

function CreateVoucherPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [patternDisplay, setPatternDisplay] = useState("");
  const { formData, updateFormData, handleCreateVoucher } = useVoucher();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const imei = (formData.imei || "").trim();
    if (imei && !/^\d{15}$/.test(imei)) {
      setErrorMessage("IMEI သည် ဂဏန်း 15 လုံးတိတိ ဖြစ်ရပါမည်။");
      setIsSubmitting(false);
      return;
    }

    const created = await handleCreateVoucher(formData);
    setIsSubmitting(false);
    
    if (created) {
      setPatternDisplay("");
    }
  };

  const handlePatternChange = (devicePassword) => {
    updateFormData({ device_password: devicePassword });
    setPatternDisplay(devicePassword);
  };

  const handlePatternClear = () => {
    if (formData.device_password.startsWith("Pattern:")) {
      updateFormData({ device_password: "" });
      setPatternDisplay("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-xl md:text-2xl font-bold text-slate-800 mb-6">
          📝 ဖုန်းပြင်ဘောင်ချာအသစ်ဖွင့်ရန်
        </h1>

        <div className="bg-white rounded-xl shadow-md p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Section 1: Customer Information */}
            <div className="space-y-4">
              <div className="border-b border-slate-200 pb-2">
                <h2 className="text-base font-semibold text-slate-700">
                  သုံးစွဲသူအချက်အလက်
                </h2>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ဖုန်းပိုင်ရှင်အမည်
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customer_name}
                    onChange={(e) => updateFormData({ customer_name: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="ဖုန်းပိုင်ရှင်အမည်ဖြည့်ပါ"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ဖုန်းနံပါတ်
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customer_phone}
                    onChange={(e) => updateFormData({ customer_phone: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="09xxxxxxxxx"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    နေရပ်လိပ်စာ
                  </label>
                  <input
                    type="text"
                    value={formData.customer_address}
                    onChange={(e) => updateFormData({ customer_address: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="နေရပ်လိပ်စာဖြည့်ပါ"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Device Information */}
            <div className="space-y-4">
              <div className="border-b border-slate-200 pb-2">
                <h2 className="text-base font-semibold text-slate-700">
                  စက်ပစ္စည်းအချက်အလက်
                </h2>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ဖုန်းအမျိုးအစား/မော်ဒယ်
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone_model}
                    onChange={(e) => updateFormData({ phone_model: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="ဥပမာ - iPhone 13, Redmi Note 12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    IMEI (15 ဂဏန်းရှိလျှင်)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formData.imei}
                    onChange={(e) => updateFormData({ imei: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="15 ဂဏန်း IMEI"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    စက်ပစ္စည်းအခြေအနေ
                  </label>
                  <input
                    type="text"
                    value={formData.device_condition}
                    onChange={(e) => updateFormData({ device_condition: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="ဥပမာ - Screen ကွဲ၊ ပါဝါမတက်"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Repair & Workflow Details */}
            <div className="space-y-4">
              <div className="border-b border-slate-200 pb-2">
                <h2 className="text-base font-semibold text-slate-700">
                  ပြင်ဆင်မှုအချက်အလက်
                </h2>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ပြုပြင်မည့်အပိုင်း
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.repair_part}
                    onChange={(e) => updateFormData({ repair_part: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="ဥပမာ - Screen, Battery"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ပြုပြင်သူအတွက်မှတ်ချက်
                  </label>
                  <textarea
                    value={formData.staff_notes}
                    onChange={(e) => updateFormData({ staff_notes: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none h-24"
                    placeholder="ပြုပြင်သူအတွက် မှတ်ချက်ရေးသားပါ"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ခန့်မှန်းကုန်ကျစရိတ်
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.estimated_cost}
                    onChange={(e) => updateFormData({ estimated_cost: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="ကုန်ကျစရိတ် (MMK)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ဆက်စပ်ပစ္စည်းများ
                  </label>
                  <input
                    type="text"
                    value={formData.accessories}
                    onChange={(e) => updateFormData({ accessories: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="ဥပမာ - Charger, Box"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    ဦးစားပေးအဆင့်
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => updateFormData({ priority: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                  >
                    <option value="normal">● Normal</option>
                    <option value="urgent">● Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    စက်ပစ္စည်း Password
                  </label>
                  <input
                    type="text"
                    value={formData.device_password}
                    onChange={(e) => updateFormData({ device_password: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="PIN သို့မဟုတ် Pattern ဖော်ပြချက်"
                  />
                </div>

                {/* Inline Pattern Pad */}
                <div className="mt-4">
                  <PatternPad
                    onPatternChange={handlePatternChange}
                    onClear={handlePatternClear}
                  />
                  {patternDisplay && (
                    <p className="mt-2 text-sm text-slate-600 font-medium">
                      {patternDisplay}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-200">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white p-4 rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  သိမ်းဆည်းနေသည်...
                </>
              ) : (
                "✓ ဘောင်ချာအသစ်ဖွင့်ရန်"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateVoucherPage;
