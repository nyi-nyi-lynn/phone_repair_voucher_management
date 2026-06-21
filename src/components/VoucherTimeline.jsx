import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase/supabaseClient";

function VoucherTimeline({ voucherId, limit = null, showViewAllButton = true }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("voucher_logs")
        .select(`
          id, action, old_value, new_value, created_at,
          profiles:performed_by ( full_name )
        `)
        .eq("voucher_id", voucherId)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setLogs(data);
      }
      setLoading(false);
    };

    void fetchLogs();
  }, [voucherId]);

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${day}/${month}/${year}, ${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
  };

  const getActionDescription = (log) => {
    if (log.action === "STATUS_CHANGE") {
      return `အခြေအနေကို '${log.old_value}' မှ '${log.new_value}' သို့ ပြောင်းလဲခဲ့သည်။`;
    }
    if (log.action === "STAFF_COMMENT" || log.action === "TECH_COMMENT") {
      return "မှတ်ချက်အသစ် ထည့်သွင်းခဲ့သည်။";
    }
    if (log.action === "TECH_NOTES_UPDATE") {
      return "ဆာဗစ်သမား တုံ့ပြန်ချက် အပ်ဒိတ်လုပ်ခဲ့သည်။";
    }
    return log.action;
  };

  const displayLogs = limit ? logs.slice(0, limit) : logs;

  if (loading) {
    return <p className="text-sm text-gray-500">ဖြစ်စဉ်မှတ်တမ်း တင်နေသည်...</p>;
  }

  if (logs.length === 0) {
    return <p className="text-sm text-gray-500">ဖြစ်စဉ်မှတ်တမ်း မရှိသေးပါ။</p>;
  }

  return (
    <div className="space-y-2">
      <div className="space-y-2">
        {displayLogs.map((log) => (
          <div key={log.id} className="bg-gray-50 p-3 rounded-lg text-sm border-l-2 border-gray-300">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-gray-700">{getActionDescription(log)}</span>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                {formatTimestamp(log.created_at)}
              </span>
            </div>
            {(log.action === "STAFF_COMMENT" || log.action === "TECH_COMMENT") && log.new_value && (
              <p className="text-gray-600 mt-1 italic">"{log.new_value}"</p>
            )}
            {log.profiles?.full_name && (
              <p className="text-xs text-gray-400 mt-1">လုပ်ဆောင်သူ: {log.profiles.full_name}</p>
            )}
          </div>
        ))}
      </div>
      {showViewAllButton && limit && logs.length > limit && (
        <button
          onClick={() => navigate(`/voucher/${voucherId}`)}
          className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium py-2 hover:bg-blue-50 rounded-lg transition"
        >
          🔍 ဖြစ်စဉ်မှတ်တမ်း အပြည့်အစုံဖတ်ရန် ({logs.length} ခုရှိ)
        </button>
      )}
    </div>
  );
}

export default VoucherTimeline;
