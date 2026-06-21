import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/supabaseClient";
import { useAuth } from "../contexts/authContext";
import StatusBadge from "../components/StatusBadge";
import VoucherTimeline from "../components/VoucherTimeline";

function VoucherDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, role } = useAuth();
  const [voucher, setVoucher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [timelineKey, setTimelineKey] = useState(0);

  useEffect(() => {
    const fetchVoucher = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("vouchers")
        .select(`
          *,
          created_by_profile:created_by(full_name),
          assigned_tech_profile:assigned_tech(full_name)
        `)
        .eq("id", id)
        .single();

      if (!error && data) {
        setVoucher(data);
      }
      setLoading(false);
    };

    void fetchVoucher();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim() || !user?.id) return;

    const actionType = role === "tech" ? "TECH_COMMENT" : "STAFF_COMMENT";

    const { error } = await supabase.from("voucher_logs").insert([
      {
        voucher_id: id,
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
      setTimelineKey((prev) => prev + 1);
    }
  };

  const isPatternPassword = (password) =>
    typeof password === "string" && password.startsWith("Pattern:");

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-xs text-gray-600">တင်နေသည်...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!voucher) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-xs text-gray-600">မှတ်တမ်း မတွေ့ပါ။</p>
            <button
              onClick={() => navigate(-1)}
              className="mt-2 text-blue-600 hover:text-blue-800 text-xs"
            >
              နောက်သို့ ပြန်သွားရန်
            </button>
          </div>
        </div>
      </div>
    );
  }

  const voucherNumber = voucher.voucher_no ? `#${voucher.voucher_no}` : `#ID-${voucher.id}`;
  const priority = voucher.priority || "normal";
  const priorityBadgeClass =
    priority === "urgent"
      ? "bg-orange-100 text-orange-800"
      : priority === "vip"
        ? "bg-purple-100 text-purple-800"
        : "bg-gray-100 text-gray-700";

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans pb-24">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h1 className="text-sm font-bold text-gray-800">
                တောင်းခံ အသေးစိတ် အချက်အလက်
              </h1>
              <p className="text-xs text-gray-500 mt-1">{voucherNumber}</p>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="text-blue-600 hover:text-blue-800 text-xs font-medium active:scale-[0.98] transition-all"
            >
              ← နောက်သို့ ပြန်သွားရန်
            </button>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${priorityBadgeClass}`}>
              {priority}
            </span>
            <StatusBadge status={voucher.status} />
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="text-xs font-bold text-gray-700 mb-2">👤 ဖုန်းပိုင်ရှင် အချက်အလက်</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">အမည်</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.customer_name}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">ဖုန်းနံပါတ်</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.customer_phone}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded col-span-1 md:col-span-2">
                  <p className="text-gray-500 mb-1">နေရပ်လိပ်စာ</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.customer_address || "မသတ်မှတ်ရသေး"}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-700 mb-2">📱 ဖုန်း အချက်အလက်</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">ဖုန်းမော်ဒယ်</p>
                  <p className="font-semibold text-blue-600 truncate">{voucher.phone_model}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">IMEI</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.imei || "-"}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">Accessories</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.accessories || "-"}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">Device Condition</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.device_condition || "-"}</p>
                </div>
                {voucher.device_password && (
                  <div className={`bg-gray-50 p-2 rounded col-span-1 md:col-span-2 ${isPatternPassword(voucher.device_password) ? "bg-blue-50 border border-blue-200" : ""}`}>
                    <p className="text-gray-500 mb-1">🔐 Device Password</p>
                    <p className="font-semibold text-blue-600 truncate">{voucher.device_password}</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-700 mb-2">💰 ကုန်ကျငွေ နှင့် လုပ်ဆောင်မှု အချက်အလက်</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">ခန့်မှန်းကုန်ကျငွေ</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.estimated_cost ? `${Number(voucher.estimated_cost).toLocaleString()} MMK` : "-"}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-500 mb-1">နောက်ဆုံးကုန်ကျငွေ</p>
                  <p className="font-semibold text-gray-800 truncate">{voucher.final_cost ? `${Number(voucher.final_cost).toLocaleString()} MMK` : "-"}</p>
                </div>
                {voucher.created_by_profile?.full_name && (
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-gray-500 mb-1">ဖွင့်သူ</p>
                    <p className="font-semibold text-gray-800 truncate">{voucher.created_by_profile.full_name}</p>
                  </div>
                )}
                {voucher.assigned_tech_profile?.full_name && (
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-gray-500 mb-1">တာဝန်ယူသူ</p>
                    <p className="font-semibold text-gray-800 truncate">{voucher.assigned_tech_profile.full_name}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-sm font-bold text-gray-800 mb-3">📋 ဖြစ်စဉ်မှတ်တမ်း အပြည့်အစုံ</h2>
          <VoucherTimeline 
            key={timelineKey} 
            voucherId={id} 
            limit={null} 
            showViewAllButton={false} 
            legacyStaffNotes={voucher.staff_notes}
            legacyTechNotes={voucher.tech_notes}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <form onSubmit={handleCommentSubmit} className="max-w-4xl mx-auto space-y-2">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="မှတ်ချက် ရေးသားရန်..."
            className="w-full p-3 border rounded-lg text-xs resize-none"
            rows={2}
          />
          <button
            type="submit"
            disabled={!comment.trim()}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed active:scale-[0.98] transition-all"
          >
            ပို့မည်/Comment
          </button>
        </form>
      </div>
    </div>
  );
}

export default VoucherDetailPage;
