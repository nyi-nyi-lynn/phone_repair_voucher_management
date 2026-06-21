import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "./supabase/supabaseClient";
import SalesDashboard from "./pages/SalesDashboard";
import TechDashboard from "./pages/TechDashboard";

const INITIAL_FORM_DATA = {
  customer_name: "",
  customer_address: "",
  customer_phone: "",
  phone_model: "",
  repair_part: "",
  imei: "",
  accessories: "",
  device_condition: "",
  estimated_cost: "",
  priority: "normal",
  staff_notes: "",
  device_password: "",
};

function App() {
  const [vouchers, setVouchers] = useState([]);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const location = useLocation();
  const navigate = useNavigate();
  const role = location.pathname === "/tech" ? "tech" : "sales";

  useEffect(() => {
    const fetchVouchers = async () => {
      const { data, error } = await supabase
        .from("vouchers")
        .select(`
          *,
          created_by_profile:created_by(full_name),
          assigned_tech_profile:assigned_tech(full_name)
        `)
        .order("id", { ascending: false });

      if (!error) {
        setVouchers(data);
      }
    };

    void fetchVouchers();
  }, []);

  const fetchVouchers = async () => {
    const { data, error } = await supabase
      .from("vouchers")
      .select(`
        *,
        created_by_profile:created_by(full_name),
        assigned_tech_profile:assigned_tech(full_name)
      `)
      .order("id", { ascending: false });

    if (!error) {
      setVouchers(data);
    }
  };

  const updateFormData = (patch) => {
    setFormData((current) => ({ ...current, ...patch }));
  };

  const normalizeVoucherData = (voucherData) => ({
    ...voucherData,
    imei: voucherData.imei?.trim() || "",
    accessories: voucherData.accessories?.trim() || "",
    device_condition: voucherData.device_condition?.trim() || "",
    estimated_cost:
      voucherData.estimated_cost === "" || voucherData.estimated_cost == null
        ? null
        : Number(voucherData.estimated_cost),
    priority: voucherData.priority || "normal",
  });

  const handleCreateVoucher = async (voucherData) => {
    const { error } = await supabase
      .from("vouchers")
      .insert([normalizeVoucherData(voucherData)]);

    if (error) return false;

    alert("တောင်းခံဖွင့်ပြီးလျှင် အောင်မြင်ပါသည်။");
    setFormData(INITIAL_FORM_DATA);
    await fetchVouchers();
    return true;
  };

  const handleTechUpdate = async (id, updates) => {
    const { error } = await supabase
      .from("vouchers")
      .update(updates)
      .eq("id", id);

    if (error) return false;

    alert("သတင်းစကား ပေးပို့ပြီးပါပြီ။");
    await fetchVouchers();
    return true;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5 font-sans">
      <div className="flex flex-col gap-4 md:flex-row justify-between items-start md:items-center bg-white p-4 rounded-xl shadow-sm mb-6">
        <h1 className="text-xl font-bold text-blue-600">
          ဖုန်းပြုပြင်ရေးလုပ်ငန်းစဉ် စနစ် (v1.0)
        </h1>
        <div className="flex flex-wrap gap-2 bg-gray-200 p-1 rounded-lg">
          <button
            onClick={() => navigate("/sales")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              role === "sales" ? "bg-blue-600 text-white shadow" : "text-gray-700"
            }`}
          >
            အရောင်းဝန်ထမ်း View
          </button>
          <button
            onClick={() => navigate("/tech")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              role === "tech" ? "bg-blue-600 text-white shadow" : "text-gray-700"
            }`}
          >
            Service သမား View
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {role === "sales" && (
          <SalesDashboard
            formData={formData}
            onFormDataChange={updateFormData}
            onCreateVoucher={handleCreateVoucher}
          />
        )}

        <div
          className={
            role === "sales"
              ? "lg:col-span-2 space-y-4"
              : "lg:col-span-3 space-y-4"
          }
        >
          <TechDashboard
            vouchers={vouchers}
            role={role}
            onTechUpdate={handleTechUpdate}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
