import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import VoucherTimeline from "../components/VoucherTimeline";
import KPICard from "../components/KPICard";
import { supabase } from "../supabase/supabaseClient";
import { useAuth } from "../contexts/authContext";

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
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
  const [techNotes, setTechNotes] = useState("");
  const [techStatus, setTechStatus] = useState("စစ်ဆေးနေဆဲ");
  const [finalCost, setFinalCost] = useState("");
  const [comment, setComment] = useState("");
  const [timelineKeys, setTimelineKeys] = useState({});
  const { user } = useAuth();

  const getMyQueueCount = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.status !== "ပြုပြင်ပြီး" && v.status !== "ပြုပြင်မရပါ").length;
  };

  const getCompletedToday = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    const today = new Date().toDateString();
    return vouchers.filter((v) => v.status === "ပြုပြင်ပြီး" && new Date(v.created_at).toDateString() === today).length;
  };

  const getPendingRepairs = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.status === "ပြင်ဆင်နေသည်").length;
  };

  const getUrgentItems = () => {
    if (!vouchers || vouchers.length === 0) return 0;
    return vouchers.filter((v) => v.priority === "urgent" && v.status !== "ပြုပြင်ပြီး" && v.status !== "ပြုပြင်မရပါ").length;
  };

  const myQueueCount = getMyQueueCount();
  const completedToday = getCompletedToday();
  const pendingRepairs = getPendingRepairs();
  const urgentItems = getUrgentItems();

  const resolveStatusLabel = (status) => STATUS_LABELS[status] || status;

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
      setComment("");
    }
  };

  const handleCommentSubmit = async (e, voucherId) => {
    e.preventDefault();
    if (!comment.trim() || !user?.id) return;

    const actionType = role === "tech" ? "TECH_COMMENT" : "STAFF_COMMENT";

    const { error } = await supabase.from("voucher_logs").insert([
      {
        voucher_id: voucherId,
        action: actionType,
        new_value: comment.trim(),
        performed_by: user.id,
      },
    ]);

    if (error) {
      console.error("Error inserting comment:", error);
      alert("မှတ်ချက်ပေးပို့ရန် အဆင်မပြေဖြစ်နေပါသည်။");
    } else {
      setComment("");
      setTimelineKeys((prev) => ({
        ...prev,
        [voucherId]: (prev[voucherId] || 0) + 1,
      }));
    }
  };

  const isPatternPassword = (password) =>
    typeof password === "string" && password.startsWith("Pattern:");

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <KPICard
          title="ကျွန်ုပ်တို့ စာရင်း"
          value={myQueueCount}
          icon="📋"
          bgColor="bg-blue-50"
          textColor="text-blue-600"
        />
        <KPICard
          title="ဒီနေ့ ပြီးဆုံး"
          value={completedToday}
          icon="✅"
          bgColor="bg-green-50"
          textColor="text-green-600"
        />
        <KPICard
          title="ပြင်ဆင်နေသည်"
          value={pendingRepairs}
          icon="🔧"
          bgColor="bg-yellow-50"
          textColor="text-yellow-600"
        />
        <KPICard
          title="အရေးကြီးဆုံး"
          value={urgentItems}
          icon="🔥"
          bgColor="bg-orange-50"
          textColor="text-orange-600"
        />
      </div>

      <h2 className="text-sm font-bold text-gray-800">📋 လက်ရှိပြုပြင်ရေးစာရင်းများ</h2>
      {vouchers.length === 0 ? (
        <p className="text-gray-500 text-center bg-white p-4 rounded-xl text-xs">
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
              onClick={() => navigate(`/voucher/${voucher.id}`)}
              className={`bg-white p-4 rounded-xl shadow-sm border-l-4 ${priorityBorderClass} space-y-2 cursor-pointer hover:shadow-md hover:border-blue-300 transition-all active:scale-[0.99] active:bg-gray-50`}
            >
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span className="font-semibold">{voucherNumber}</span>
                <span className="text-xs">📅 {new Date(voucher.created_at).toLocaleDateString("en-GB")}</span>
              </div>
              {(voucher.created_by_profile?.full_name || voucher.assigned_tech_profile?.full_name) && (
                <div className="flex flex-wrap gap-2 text-xs">
                  {voucher.created_by_profile?.full_name && (
                    <span className="text-gray-600">
                      <strong>ဖွင့်သူ:</strong> {voucher.created_by_profile.full_name}
                    </span>
                  )}
                  {voucher.assigned_tech_profile?.full_name && (
                    <span className="text-gray-600">
                      <strong>တာဝန်ယူသူ:</strong> {voucher.assigned_tech_profile.full_name}
                    </span>
                  )}
                </div>
              )}
              <div className="flex flex-wrap gap-1">
                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${priorityBadgeClass}`}>
                  {priority}
                </span>
                <StatusBadge status={label} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1 text-xs text-gray-700">
                <p className="truncate">
                  <strong>ပိုင်ရှင်:</strong> {voucher.customer_name}
                </p>
                <p className="truncate">
                  <strong>ဖုန်း:</strong> {voucher.customer_phone}
                </p>
                <p className="truncate">
                  <strong>နေရပ်:</strong> {voucher.customer_address || "မသတ်မှတ်ရသေး"}
                </p>
                <p className="truncate">
                  <strong>မော်ဒယ်:</strong>{" "}
                  <span className="text-blue-600 font-semibold">
                    {voucher.phone_model}
                  </span>
                </p>
                <p className="truncate">
                  <strong>ပြုပြင်မည့်အစိတ်အပိုင်း:</strong>{" "}
                  <span className="text-red-500 font-semibold">
                    {voucher.repair_part}
                  </span>
                </p>
                <p className="truncate">
                  <strong>ခန့်မှန်း:</strong> {voucher.estimated_cost ? `${Number(voucher.estimated_cost).toLocaleString()} MMK` : "-"}
                </p>
                <p className="truncate">
                  <strong>ကုန်ကျငွေ:</strong> {voucher.final_cost ? `${Number(voucher.final_cost).toLocaleString()} MMK` : "-"}
                </p>
                {patternPassword && (
                  <p className="truncate text-blue-600">
                    <strong>🔐 Password:</strong> {voucher.device_password}
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-2">
                <VoucherTimeline 
                  key={timelineKeys[voucher.id] || 0} 
                  voucherId={voucher.id} 
                  limit={3} 
                  showViewAllButton={true} 
                  legacyStaffNotes={voucher.staff_notes}
                  legacyTechNotes={voucher.tech_notes}
                />
              </div>

              {role === "tech" && (
                <div className="pt-2 border-t border-gray-100" onClick={(e) => e.stopPropagation()}>
                  {editingId === voucher.id ? (
                    <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
                      <textarea
                        placeholder="ပြစ်ချက် သို့မဟုတ် အသိပေးလိုသည်များကို ရေးရန်..."
                        value={techNotes}
                        onChange={(e) => setTechNotes(e.target.value)}
                        className="w-full p-3 border rounded text-xs resize-none"
                        rows={2}
                      />
                      <div className="flex flex-col gap-2">
                        <select
                          value={techStatus}
                          onChange={(e) => setTechStatus(e.target.value)}
                          className="w-full p-3 border rounded text-xs bg-white"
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
                          className="w-full p-3 border rounded text-xs"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdate(voucher.id);
                            }}
                            className="flex-1 bg-green-600 text-white px-3 py-2 rounded text-xs font-medium"
                          >
                            ပို့မည်
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingId(null);
                            }}
                            className="flex-1 bg-gray-400 text-white px-3 py-2 rounded text-xs font-medium"
                          >
                            ပယ်ဖျက်
                          </button>
                        </div>
                      </div>
                      <form onSubmit={(e) => handleCommentSubmit(e, voucher.id)} className="space-y-2">
                        <textarea
                          placeholder="မှတ်ချက် ထည့်သွင်းရန်..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="w-full p-3 border rounded text-xs resize-none"
                          rows={2}
                        />
                        <button
                          type="submit"
                          disabled={!comment.trim()}
                          className="w-full bg-blue-600 text-white px-3 py-2 rounded text-xs font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                          ပို့မည်/Comment
                        </button>
                      </form>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditStart(voucher);
                      }}
                      className="w-full bg-blue-50 text-blue-600 px-3 py-2 rounded text-xs font-semibold hover:bg-blue-100 active:scale-[0.98] transition-all"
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
