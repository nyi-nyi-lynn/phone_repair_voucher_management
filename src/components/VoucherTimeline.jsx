import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase/supabaseClient";

function VoucherTimeline({ voucherId, limit = null, showViewAllButton = true, legacyStaffNotes = null, legacyTechNotes = null }) {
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
      return (
        <>
          အခြေအနေကို <span className="font-bold text-blue-600">'{log.old_value}'</span> မှ <span className="font-bold text-blue-600">'{log.new_value}'</span> သို့ ပြောင်းလဲခဲ့သည်။
        </>
      );
    }
    if (log.action === "STAFF_COMMENT" || log.action === "TECH_COMMENT") {
      return "";
    }
    if (log.action === "TECH_NOTES_UPDATE") {
      return "ဆာဗစ်သမား တုံ့ပြန်ချက် အပ်ဒိတ်လုပ်ခဲ့သည်။";
    }
    return log.action;
  };

  const displayLogs = limit ? logs.slice(0, limit) : logs;

  if (loading) {
    return <p className="text-xs text-gray-500">ဖြစ်စဉ်မှတ်တမ်း တင်နေသည်...</p>;
  }

  const hasLegacyNotes = legacyStaffNotes || legacyTechNotes;
  const allEntries = [];

  if (hasLegacyNotes) {
    if (legacyStaffNotes) {
      allEntries.push({
        id: "legacy-staff",
        action: "STAFF_COMMENT",
        new_value: legacyStaffNotes,
        created_at: null,
        isLegacy: true,
        legacyType: "staff",
      });
    }
    if (legacyTechNotes) {
      allEntries.push({
        id: "legacy-tech",
        action: "TECH_COMMENT",
        new_value: legacyTechNotes,
        created_at: null,
        isLegacy: true,
        legacyType: "tech",
      });
    }
  }

  allEntries.push(...logs);

  const displayEntries = limit ? allEntries.slice(0, limit) : allEntries;

  if (allEntries.length === 0) {
    return <p className="text-xs text-gray-500">ဖြစ်စဉ်မှတ်တမ်း မရှိသေးပါ။</p>;
  }

  return (
    <div className="space-y-2">
      <div className="space-y-2">
        {displayEntries.map((entry) => {
          if (entry.isLegacy) {
            return (
              <div key={entry.id} className="bg-blue-50 p-2 rounded-lg text-xs border-l-2 border-blue-400">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-blue-700">
                    {entry.legacyType === "staff" ? "💬 အရောင်းဝန်ထမ်း မှတ်ချက် (မူရင်း):" : "🛠️ ဆာဗစ်သမား တုံ့ပြန်ချက် (မူရင်း):"}
                  </span>
                </div>
                <p className="text-gray-600 mt-1 italic">"{entry.new_value}"</p>
              </div>
            );
          }

          if (entry.action === "STATUS_CHANGE") {
            return (
              <div key={entry.id} className="bg-gray-50 p-2 rounded-lg text-xs border-l-2 border-gray-300">
                <div className="mb-1">
                  အခြေအနေကို <span className="font-bold text-blue-600">'{entry.old_value}'</span> မှ <span className="font-bold text-blue-600">'{entry.new_value}'</span> သို့ ပြောင်းလဲခဲ့သည်။
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs text-gray-400">
                    (လုပ်ဆောင်သူ: {entry.profiles?.full_name || 'စနစ်'})
                  </span>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {formatTimestamp(entry.created_at)}
                  </span>
                </div>
              </div>
            );
          }

          if (entry.action === "STAFF_COMMENT" || entry.action === "TECH_COMMENT") {
            return (
              <div key={entry.id} className="bg-gray-50 p-2 rounded-lg text-xs border-l-2 border-gray-300">
                <div className="flex justify-between items-start mb-1">
                  {entry.profiles?.full_name && (
                    <span className="text-xs text-gray-400">
                      {entry.action === "STAFF_COMMENT" ? "အရောင်းဝန်ထမ်း" : "ဆာဗစ်သမား"}: {entry.profiles.full_name}
                    </span>
                  )}
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {formatTimestamp(entry.created_at)}
                  </span>
                </div>
                {entry.new_value && (
                  <p className="text-gray-700 mt-1">{entry.new_value}</p>
                )}
              </div>
            );
          }

          return (
            <div key={entry.id} className="bg-gray-50 p-2 rounded-lg text-xs border-l-2 border-gray-300">
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-gray-700">{getActionDescription(entry)}</span>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                  {formatTimestamp(entry.created_at)}
                </span>
              </div>
              {getActionDescription(entry) && entry.profiles?.full_name && (
                <p className="text-xs text-gray-400 mt-1">လုပ်ဆောင်သူ: {entry.profiles.full_name}</p>
              )}
            </div>
          );
        })}
      </div>
      {showViewAllButton && limit && allEntries.length > limit && (
        <button
          onClick={() => navigate(`/voucher/${voucherId}`)}
          className="w-full text-center text-xs text-blue-600 hover:text-blue-800 font-medium py-2 hover:bg-blue-50 rounded-lg transition"
        >
          🔍 ဖြစ်စဉ်မှတ်တမ်း အပြည့်အစုံဖတ်ရန် ({allEntries.length} ခုရှိ)
        </button>
      )}
    </div>
  );
}

export default VoucherTimeline;
