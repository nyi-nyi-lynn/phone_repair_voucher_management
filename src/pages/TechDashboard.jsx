import { useState } from "react";

const STATUS_LABELS = {
  checking: "စစ်ဆေးနေဆဲ",
  completed: "ပြုပြင်ပြီး",
  unrepairable: "ပြုပြင်မရပါ",
  repairing: "ပြင်ဆင်နေသည်",
  "စစ်ဆေးနေဆဲ": "စစ်ဆေးနေဆဲ",
  "ပြုပြင်ပြီး": "ပြုပြင်ပြီး",
  "ပြုပြင်မရပါ": "ပြုပြင်မရပါ",
  "ပြင်ဆင်နေသည်": "ပြင်ဆင်နေသည်",
};

const STATUS_CLASSES = {
  "စစ်ဆေးနေဆဲ": "bg-blue-100 text-blue-800",
  "ပြုပြင်ပြီး": "bg-green-100 text-green-800",
  "ပြုပြင်မရပါ": "bg-red-100 text-red-800",
  "ပြင်ဆင်နေသည်": "bg-yellow-100 text-yellow-800",
  pending: "bg-gray-100 text-gray-700",
  cancelled: "bg-gray-100 text-gray-700",
};

const STATUS_OPTIONS = [
  "စစ်ဆေးနေဆဲ",
  "ပြုပြင်ပြီး",
  "ပြုပြင်မရပါ",
];

function TechDashboard({ vouchers, role, onTechUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [techNotes, setTechNotes] = useState("");
  const [techStatus, setTechStatus] = useState("စစ်ဆေးနေဆဲ");
  const [finalCost, setFinalCost] = useState("");

  const resolveStatusLabel = (status) => STATUS_LABELS[status] || status;

  const renderStatusBadge = (status) => {
    const label = resolveStatusLabel(status);
    const badgeClass = STATUS_CLASSES[label] || "bg-gray-100 text-gray-700";

    return (
      <span className={`px-2 py-0.5 rounded text-xs uppercase font-bold ${badgeClass}`}>
        {label}
      </span>
    );
  };

  const handleEditStart = (voucher) => {
    setEditingId(voucher.id);
    setTechNotes(voucher.tech_notes || "");
    setTechStatus(resolveStatusLabel(voucher.status));
    setFinalCost(voucher.final_cost ?? "");
  };

  const handleUpdate = async (id) => {
    const updated = await onTechUpdate(id, {
      tech_notes: techNotes,
      status: techStatus,
      final_cost: finalCost === "" ? null : Number(finalCost),
    });

    if (updated) {
      setEditingId(null);
      setTechNotes("");
      setFinalCost("");
    }
  };

  const isPatternPassword = (password) =>
    typeof password === "string" && password.startsWith("Pattern:");

  return (
    <>
      <h2 className="text-lg font-bold text-gray-800">📋 လက်ရှိပြုပြင်ရေးစာရင်းများ</h2>
      {vouchers.length === 0 ? (
        <p className="text-gray-500 text-center bg-white p-6 rounded-xl">
          မှတ်တမ်းမရှိသေးပါ။
        </p>
      ) : (
        vouchers.map((voucher) => {
          const label = resolveStatusLabel(voucher.status);
          const patternPassword = isPatternPassword(voucher.device_password);
          const priority = voucher.priority || "normal";
          const voucherNumber = voucher.voucher_no ? `#${voucher.voucher_no}` : `#ID-${voucher.id}`;
          const priorityBorderClass =
            priority === "urgent"
              ? "border-orange-500"
              : priority === "vip"
                ? "border-purple-500"
                : "border-blue-500";
          const priorityBadgeClass =
            priority === "urgent"
              ? "bg-orange-100 text-orange-800"
              : priority === "vip"
                ? "bg-purple-100 text-purple-800"
                : "bg-gray-100 text-gray-700";

          return (
            <div
              key={voucher.id}
              className={`bg-white p-5 rounded-xl shadow-sm border-l-4 ${priorityBorderClass} space-y-3`}
            >
              <div className="flex justify-between text-sm text-gray-500">
                <span>တောင်းခံ ID: {voucherNumber}</span>
                <span>📅 {new Date(voucher.created_at).toLocaleDateString("en-GB")}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${priorityBadgeClass}`}>
                  {priority}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                <p>
                  <strong>ဖုန်းပိုင်ရှင်:</strong> {voucher.customer_name} (
                  {voucher.customer_phone})
                </p>
                <p>
                  <strong>ဖုန်းမော်ဒယ်:</strong>{" "}
                  <span className="text-blue-600 font-semibold">
                    {voucher.phone_model}
                  </span>
                </p>
                <p>
                  <strong>ပြုပြင်မည့်အစိတ်အပိုင်း:</strong>{" "}
                  <span className="text-red-500 font-semibold">
                    {voucher.repair_part}
                  </span>
                </p>
                <p>
                  <strong>IMEI:</strong> {voucher.imei || "-"}
                </p>
                <p>
                  <strong>Accessories:</strong> {voucher.accessories || "-"}
                </p>
                <p>
                  <strong>Device Condition:</strong> {voucher.device_condition || "-"}
                </p>
                <p>
                  <strong>Estimated Cost:</strong> {voucher.estimated_cost ?? "-"}
                </p>
                <p>
                  <strong>Final Cost:</strong> {voucher.final_cost ?? "-"}
                </p>
                <p>
                  <strong>အခြေအနေ:</strong> {renderStatusBadge(label)}
                </p>
              </div>

              <div className="bg-gray-50 p-3 rounded text-sm space-y-1">
                <p className="text-gray-600">
                  💬 <strong>အရောင်းဝန်ထမ်း မှတ်ချက်:</strong>{" "}
                  {voucher.staff_notes || "-"}
                </p>
                <p
                  className={`text-gray-700 ${
                    patternPassword ? "border border-blue-200 bg-blue-50 p-2 rounded" : ""
                  }`}
                >
                  🔐 <strong>ဖုန်း Password:</strong> {voucher.device_password || "-"}
                </p>
                <p className="text-blue-600">
                  🛠️ <strong>ဆာဗစ်သမား တုံ့ပြန်ချက်:</strong>{" "}
                  {voucher.tech_notes || "စစ်ဆေးနေဆဲ..."}
                </p>
              </div>

              {role === "tech" && (
                <div className="pt-2 border-t border-gray-100">
                  {editingId === voucher.id ? (
                    <div className="space-y-2">
                      <textarea
                        placeholder="ပြစ်ချက် သို့မဟုတ် အသိပေးလိုသည်များကို ရေးရန်..."
                        value={techNotes}
                        onChange={(e) => setTechNotes(e.target.value)}
                        className="w-full p-2 border rounded text-sm"
                      />
                      <div className="flex gap-2 flex-wrap">
                        <select
                          value={techStatus}
                          onChange={(e) => setTechStatus(e.target.value)}
                          className="w-full p-2 border rounded text-sm bg-white"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={finalCost}
                          onChange={(e) => setFinalCost(e.target.value)}
                          placeholder="Final Cost"
                          className="p-2 border rounded text-sm"
                        />
                        <button
                          onClick={() => handleUpdate(voucher.id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                        >
                          ပို့မည်
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="bg-gray-400 text-white px-3 py-1 rounded text-sm"
                        >
                          ပယ်ဖျက်
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleEditStart(voucher)}
                      className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded text-xs font-semibold hover:bg-blue-100"
                    >
                      ⚙️ တုံ့ပြန်ချက်/အခြေအနေ ပြင်ဆင်ရန်
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </>
  );
}

export default TechDashboard;
