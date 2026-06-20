// src/App.jsx
import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

const PATTERN_GRID = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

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

function App() {
  const [role, setRole] = useState("sales");
  const [vouchers, setVouchers] = useState([]);

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_address: "",
    customer_phone: "",
    phone_model: "",
    repair_part: "",
    staff_notes: "",
    device_password: "",
  });

  const [patternOpen, setPatternOpen] = useState(false);
  const [patternNodes, setPatternNodes] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [techNotes, setTechNotes] = useState("");
  const [techStatus, setTechStatus] = useState("စစ်ဆေးနေဆဲ");

  const statusClasses = {
    "စစ်ဆေးနေဆဲ": "bg-blue-100 text-blue-800",
    "ပြုပြင်ပြီး": "bg-green-100 text-green-800",
    "ပြုပြင်မရပါ": "bg-red-100 text-red-800",
    "ပြင်ဆင်နေသည်": "bg-yellow-100 text-yellow-800",
    pending: "bg-gray-100 text-gray-700",
    cancelled: "bg-gray-100 text-gray-700",
  };

  const fetchVouchers = async () => {
    const { data, error } = await supabase
      .from("vouchers")
      .select("*")
      .order("id", { ascending: false });
    if (!error) setVouchers(data);
  };

  useEffect(() => {
    fetchVouchers();
  }, []);

  const handleCreateVoucher = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("vouchers").insert([formData]);
    if (!error) {
      alert("ဘောင်ချာဖွင့်လှစ်ခြင်း အောင်မြင်ပါသည်။");
      setFormData({
        customer_name: "",
        customer_address: "",
        customer_phone: "",
        phone_model: "",
        repair_part: "",
        staff_notes: "",
        device_password: "",
      });
      setPatternNodes([]);
      setPatternOpen(false);
      fetchVouchers();
    }
  };

  const handleTechUpdate = async (id) => {
    const { error } = await supabase
      .from("vouchers")
      .update({ tech_notes: techNotes, status: techStatus })
      .eq("id", id);
    if (!error) {
      alert("သတင်းစကား ပေးပို့ပြီးပါပြီ။");
      setEditingId(null);
      setTechNotes("");
      fetchVouchers();
    }
  };

  const resolveStatusLabel = (status) => STATUS_LABELS[status] || status;

  const renderStatusBadge = (status) => {
    const label = resolveStatusLabel(status);
    const badgeClass = statusClasses[label] || "bg-gray-100 text-gray-700";
    return (
      <span className={`px-2 py-0.5 rounded text-xs uppercase font-bold ${badgeClass}`}>
        {label}
      </span>
    );
  };

  const addPatternNode = (id) => {
    setPatternNodes((current) => {
      if (current.includes(id)) return current;
      const next = [...current, id];
      setFormData((prev) => ({
        ...prev,
        device_password: `Pattern: ${next.join("->")}`,
      }));
      return next;
    });
  };

  const handlePatternStart = (id) => {
    setIsDrawing(true);
    setPatternNodes([id]);
    setFormData((prev) => ({
      ...prev,
      device_password: `Pattern: ${id}`,
    }));
  };

  const handlePatternEnter = (id) => {
    if (isDrawing) addPatternNode(id);
  };

  const handlePatternEnd = () => {
    setIsDrawing(false);
  };

  const handleClearPattern = () => {
    setPatternNodes([]);
    setFormData((prev) => ({
      ...prev,
      device_password: prev.device_password.startsWith("Pattern:") ? "" : prev.device_password,
    }));
  };

  const isPatternPassword = (password) =>
    typeof password === "string" && password.startsWith("Pattern:");

  return (
    <div className="min-h-screen bg-gray-100 p-5 font-sans">
      <div className="flex flex-col gap-4 md:flex-row justify-between items-start md:items-center bg-white p-4 rounded-xl shadow-sm mb-6">
        <h1 className="text-xl font-bold text-blue-600">
          ဖုန်းပြုပြင်ရေးလုပ်ငန်းစဉ် စနစ် (v1.0)
        </h1>
        <div className="flex flex-wrap gap-2 bg-gray-200 p-1 rounded-lg">
          <button
            onClick={() => setRole("sales")}
            className={`px-4 py-2 rounded-md font-medium transition ${role === "sales" ? "bg-blue-600 text-white shadow" : "text-gray-700"}`}
          >
            အရောင်းဝန်ထမ်း View
          </button>
          <button
            onClick={() => setRole("tech")}
            className={`px-4 py-2 rounded-md font-medium transition ${role === "tech" ? "bg-blue-600 text-white shadow" : "text-gray-700"}`}
          >
            Service သမား View
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {role === "sales" && (
          <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              🧾 ဘောင်ချာအသစ်ဖွင့်ရန်
            </h2>
            <form onSubmit={handleCreateVoucher} className="space-y-3">
              <input
                type="text"
                placeholder="အမည်"
                required
                value={formData.customer_name}
                onChange={(e) =>
                  setFormData({ ...formData, customer_name: e.target.value })
                }
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="နေရပ်လိပ်စာ"
                value={formData.customer_address}
                onChange={(e) =>
                  setFormData({ ...formData, customer_address: e.target.value })
                }
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="ဖုန်းနံပါတ်"
                required
                value={formData.customer_phone}
                onChange={(e) =>
                  setFormData({ ...formData, customer_phone: e.target.value })
                }
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="ဖုန်းအမျိုးအစား (ဥပမာ - Redmi Note 12)"
                required
                value={formData.phone_model}
                onChange={(e) =>
                  setFormData({ ...formData, phone_model: e.target.value })
                }
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="ပြုပြင်မည့် အစိတ်အပိုင်း (ဥပမာ - LCD, Battery)"
                required
                value={formData.repair_part}
                onChange={(e) =>
                  setFormData({ ...formData, repair_part: e.target.value })
                }
                className="w-full p-2 border rounded"
              />
              <div className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="ဖုန်း Password (PIN / Pattern ဖော်ပြချက်)"
                    value={formData.device_password}
                    onChange={(e) =>
                      setFormData({ ...formData, device_password: e.target.value })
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
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-700">
                        Pattern Lock Pad
                      </p>
                      <button
                        type="button"
                        onClick={handleClearPattern}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        Clear
                      </button>
                    </div>
                    <div
                      className="grid grid-cols-3 gap-3 touch-none"
                      onPointerUp={handlePatternEnd}
                    >
                      {PATTERN_GRID.flat().map((id) => {
                        const selected = patternNodes.includes(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onPointerDown={() => handlePatternStart(id)}
                            onPointerEnter={() => handlePatternEnter(id)}
                            onPointerUp={handlePatternEnd}
                            className={`aspect-square rounded-full border-2 text-lg font-bold transition duration-150 ${selected ? "border-blue-600 bg-blue-100 text-blue-700" : "border-slate-300 bg-white text-slate-700"}`}
                          >
                            {id}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      သင်၏ pattern ကို ဖုန်း Password field ထဲသို့ မှတ်ပြီးပါပြီ။
                    </p>
                  </div>
                )}
              </div>
              <textarea
                placeholder="Service သမားထံသို့ မက်ဆေ့ချ် (ဥပမာ - ပစ္စည်းဝယ်ရမလား စစ်ပေးပါ)"
                value={formData.staff_notes}
                onChange={(e) =>
                  setFormData({ ...formData, staff_notes: e.target.value })
                }
                className="w-full p-2 border rounded h-24"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-2 rounded font-medium hover:bg-blue-700"
              >
                ဘောင်ချာသိမ်းပြီး ဆာဗစ်ထံပို့မည်
              </button>
            </form>
          </div>
        )}

        <div
          className={
            role === "sales"
              ? "lg:col-span-2 space-y-4"
              : "lg:col-span-3 space-y-4"
          }
        >
          <h2 className="text-lg font-bold text-gray-800">
            📋 လက်ရှိပြုပြင်ရေးစာရင်းများ
          </h2>
          {vouchers.length === 0 ? (
            <p className="text-gray-500 text-center bg-white p-6 rounded-xl">
              မှတ်တမ်းမရှိသေးပါ။
            </p>
          ) : (
            vouchers.map((v) => {
              const label = resolveStatusLabel(v.status);
              const isPattern = isPatternPassword(v.device_password);
              return (
                <div
                  key={v.id}
                  className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-blue-500 space-y-3"
                >
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>ဘောင်ချာ ID: #{v.id}</span>
                    <span>
                      📅 {new Date(v.created_at).toLocaleDateString("en-GB")}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                    <p>
                      <strong>ဖုန်းပိုင်ရှင်:</strong> {v.customer_name} ({v.customer_phone})
                    </p>
                    <p>
                      <strong>ဖုန်းမော်ဒယ်:</strong>{" "}
                      <span className="text-blue-600 font-semibold">
                        {v.phone_model}
                      </span>
                    </p>
                    <p>
                      <strong>ပြုပြင်မည့်အပိုင်း:</strong>{" "}
                      <span className="text-red-500 font-semibold">
                        {v.repair_part}
                      </span>
                    </p>
                    <p>
                      <strong>အခြေအနေ:</strong>{" "}
                      {renderStatusBadge(label)}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded text-sm space-y-1">
                    <p className="text-gray-600">
                      💬 <strong>အရောင်းဝန်ထမ်း မက်ဆေ့ချ်:</strong>{" "}
                      {v.staff_notes || "-"}
                    </p>
                    <p
                      className={`text-gray-700 ${isPattern ? "border border-blue-200 bg-blue-50 p-2 rounded" : ""}`}
                    >
                      🔐 <strong>ဖုန်း Password:</strong>{" "}
                      {v.device_password || "-"}
                    </p>
                    <p className="text-blue-600">
                      🛠️ <strong>ဆာဗစ်သမား တုံ့ပြန်ချက်:</strong>{" "}
                      {v.tech_notes || "စစ်ဆေးနေဆဲ..."}
                    </p>
                  </div>

                  {role === "tech" && (
                    <div className="pt-2 border-t border-gray-100">
                      {editingId === v.id ? (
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
                              className="p-2 border rounded text-sm"
                            >
                              <option value="စစ်ဆေးနေဆဲ">စစ်ဆေးနေဆဲ</option>
                              <option value="ပြင်ဆင်နေသည်">ပြင်ဆင်နေသည်</option>
                              <option value="ပြုပြင်ပြီး">ပြုပြင်ပြီး</option>
                              <option value="ပြုပြင်မရပါ">ပြုပြင်မရပါ</option>
                            </select>
                            <button
                              onClick={() => handleTechUpdate(v.id)}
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
                          onClick={() => {
                            setEditingId(v.id);
                            setTechNotes(v.tech_notes || "");
                            setTechStatus(resolveStatusLabel(v.status));
                          }}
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
        </div>
      </div>
    </div>
  );
}

export default App;
