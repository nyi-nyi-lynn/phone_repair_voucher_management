import { createContext, useContext, useState, useEffect, useRef } from "react";
import { supabase } from "../supabase/supabaseClient";
import useVoucherQuery from "../hooks/useVoucherQuery";
import { useVoucherRealtime } from "../hooks/useVoucherRealtime";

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
  status: "စစ်ဆေးနေဆဲ",
};

const VoucherContext = createContext(null);

export function VoucherProvider({ children }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [vouchers, setVouchers] = useState([]);
  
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

  const value = {
    formData,
    vouchers,
    loading,
    filters,
    handleFilterChange,
    handleClearFilters,
    updateFormData,
    handleCreateVoucher,
    handleTechUpdate,
  };

  return <VoucherContext.Provider value={value}>{children}</VoucherContext.Provider>;
}

export function useVoucher() {
  const context = useContext(VoucherContext);
  if (!context) {
    throw new Error("useVoucher must be used within a VoucherProvider");
  }
  return context;
}
