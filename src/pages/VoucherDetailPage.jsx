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
        .select("*")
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
      <div className="min-h-screen bg-gray-100 p-5 font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-600">တင်နေသည်...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!voucher) {
    return (
      <div className="min-h-screen bg-gray-100 p-5 font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-600">မှတ်တမ်း မတွေ့ပါ။</p>
            <button
              onClick={() => navigate(-1)}
              className="mt-4 text-blue-600 hover:text-blue-800"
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
    <div className="min-h-screen bg-gray-100 p-5 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                တောင်းခံ အသေးစိတ် အချက်အလက်
              </h1>
              <p className="text-gray-500 mt-1">တောင်းခံ ID: {voucherNumber}</p>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← နောက်သို့ ပြန်သွားရန်
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${priorityBadgeClass}`}>
              {priority}
            </span>
            <StatusBadge status={voucher.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-gray-700 mb-3">ဖုန်းပိုင်ရှင် အချက်အလက်</h3>
              <div className="space-y-2">
                <p>
                  <strong>အမည်:</strong> {voucher.customer_name}
                </p>
                <p>
                  <strong>နေရပ်လိပ်စာ:</strong> {voucher.customer_address || "-"}
                </p>
                <p>
                  <strong>ဖုန်းနံပါတ်:</strong> {voucher.customer_phone}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-gray-700 mb-3">ဖုန်း အချက်အလက်</h3>
              <div className="space-y-2">
                <p>
                  <strong>ဖုန်းမော်ဒယ်:</strong>{" "}
                  <span className="text-blue-600 font-semibold">{voucher.phone_model}</span>
                </p>
                <p>
                  <strong>ပြုပြင်မည့်အစိတ်အပိုင်း:</strong>{" "}
                  <span className="text-red-500 font-semibold">{voucher.repair_part}</span>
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
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-gray-700 mb-3">ကုန်ကျငွေ အချက်အလက်</h3>
              <div className="space-y-2">
                <p>
                  <strong>Estimated Cost:</strong> {voucher.estimated_cost ?? "-"}
                </p>
                <p>
                  <strong>Final Cost:</strong> {voucher.final_cost ?? "-"}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-gray-700 mb-3">အခြား အချက်အလက်</h3>
              <div className="space-y-2">
                <p>
                  <strong>ဖွင့်သည့်ရက်စွဲ:</strong>{" "}
                  {new Date(voucher.created_at).toLocaleDateString("en-GB")}
                </p>
                <p
                  className={`${
                    isPatternPassword(voucher.device_password)
                      ? "border border-blue-200 bg-blue-50 p-2 rounded"
                      : ""
                  }`}
                >
                  <strong>ဖုန်း Password:</strong> {voucher.device_password || "-"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-gray-700 mb-2">💬 အရောင်းဝန်ထမ်း မှတ်ချက်:</h3>
              <p className="text-gray-600">{voucher.staff_notes || "-"}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-gray-700 mb-2">🛠️ ဆာဗစ်သမား တုံ့ပြန်ချက်:</h3>
              <p className="text-blue-600">{voucher.tech_notes || "စစ်ဆေးနေဆဲ..."}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">💬 မှတ်ချက် ထည့်သွင်းရန်</h2>
          <form onSubmit={handleCommentSubmit} className="space-y-3">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="မှတ်ချက် ရေးသားရန်..."
              className="w-full p-3 border rounded-lg text-sm resize-none"
              rows={3}
            />
            <button
              type="submit"
              disabled={!comment.trim()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              ပို့မည်/Comment
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📋 ဖြစ်စဉ်မှတ်တမ်း အပြည့်အစုံ</h2>
          <VoucherTimeline key={timelineKey} voucherId={id} limit={null} showViewAllButton={false} />
        </div>
      </div>
    </div>
  );
}

export default VoucherDetailPage;
