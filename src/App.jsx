import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "./supabase/supabaseClient";
import SalesDashboard from "./pages/SalesDashboard";
import TechDashboard from "./pages/TechDashboard";
import VoucherFilterBar from "./components/VoucherFilterBar";
import Sidebar from "./components/Sidebar";
import MobileHeader from "./components/MobileHeader";
import useVoucherQuery from "./hooks/useVoucherQuery";
import { useVoucherRealtime } from "./hooks/useVoucherRealtime";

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
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [vouchers, setVouchers] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const role = location.pathname === "/tech" ? "tech" : "sales";
  const createVoucherRef = useRef(null);
  
  const { vouchers: initialVouchers, loading, filters, handleFilterChange, handleClearFilters } = useVoucherQuery();

  useEffect(() => {
    setVouchers(initialVouchers);
  }, [initialVouchers]);

  const handleRealtimeInsert = (newItem) => {
    setVouchers((current) => {
      if (current.some((v) => v.id === newItem.id)) {
        return current;
      }
      return [newItem, ...current];
    });
  };

  const handleRealtimeUpdate = (updatedItem) => {
    setVouchers((current) =>
      current.map((v) => (v.id === updatedItem.id ? updatedItem : v))
    );
  };

  useVoucherRealtime(handleRealtimeInsert, handleRealtimeUpdate);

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
    handleFilterChange(filters);
    return true;
  };

  const handleTechUpdate = async (id, updates) => {
    const { error } = await supabase
      .from("vouchers")
      .update(updates)
      .eq("id", id);

    if (error) return false;

    alert("သတင်းစကား ပေးပို့ပြီးပါပြီ။");
    handleFilterChange(filters);
    return true;
  };

  const handleNavigation = (view) => {
    setActiveView(view);
    
    if (view === "create-voucher" && createVoucherRef.current) {
      createVoucherRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (view === "view-records") {
      setActiveView(null);
    } else if (view === "repairs-queue") {
      handleFilterChange({ ...filters, status: "" });
    } else if (view === "completed-repairs") {
      handleFilterChange({ ...filters, status: "ပြုပြင်ပြီး" });
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <MobileHeader onMenuToggle={toggleSidebar} />
      
      <div className="flex pt-16 md:pt-0">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar} 
          onNavigate={handleNavigation}
        />
        
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
            onClick={closeSidebar}
          />
        )}
        
        <main className="flex-1 p-5 md:ml-0">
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

          {activeView === "create-voucher" ? (
            <div ref={createVoucherRef} className="w-full">
              <SalesDashboard
                formData={formData}
                onFormDataChange={updateFormData}
                onCreateVoucher={handleCreateVoucher}
                vouchers={vouchers}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {role === "sales" && (
                <div ref={createVoucherRef}>
                  <SalesDashboard
                    formData={formData}
                    onFormDataChange={updateFormData}
                    onCreateVoucher={handleCreateVoucher}
                    vouchers={vouchers}
                  />
                </div>
              )}

              <div
                className={
                  role === "sales"
                    ? "lg:col-span-2 space-y-4"
                    : "lg:col-span-3 space-y-4"
                }
              >
                {activeView !== "create-voucher" && (
                  <VoucherFilterBar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                  />
                )}
              
              {loading && (
                <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                  <p className="text-xs text-gray-500">ဒေတာ ရယူနေသည်...</p>
                </div>
              )}
              
              <TechDashboard
                vouchers={vouchers}
                role={role}
                onTechUpdate={handleTechUpdate}
              />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
