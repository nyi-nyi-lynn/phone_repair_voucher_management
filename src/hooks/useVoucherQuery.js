import { useEffect, useState, useRef } from "react";
import { supabase } from "../supabase/supabaseClient";

const INITIAL_FILTERS = {
  searchQuery: "",
  status: "",
  priority: "",
  assignedTech: "",
  sortBy: "created_at-desc",
  startDate: "",
  endDate: "",
};

function useVoucherQuery() {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const debounceTimerRef = useRef(null);

  const buildQuery = () => {
    let query = supabase
      .from("vouchers")
      .select(`
        *,
        created_by_profile:created_by(full_name),
        assigned_tech_profile:assigned_tech(full_name)
      `);

    // Search query (phone, IMEI, customer name)
    if (filters.searchQuery) {
      const searchTerm = filters.searchQuery.toLowerCase();
      query = query.or(
        `customer_phone.ilike.%${searchTerm}%,imei.ilike.%${searchTerm}%,customer_name.ilike.%${searchTerm}%`
      );
    }

    // Status filter
    if (filters.status) {
      query = query.eq("status", filters.status);
    }

    // Priority filter
    if (filters.priority) {
      query = query.eq("priority", filters.priority);
    }

    // Assigned tech filter (search by tech name)
    if (filters.assignedTech) {
      query = query.ilike("assigned_tech_profile.full_name", `%${filters.assignedTech}%`);
    }

    // Date range filter
    if (filters.startDate) {
      query = query.gte("created_at", filters.startDate);
    }
    if (filters.endDate) {
      query = query.lte("created_at", filters.endDate);
    }

    // Sorting
    const [sortColumn, sortDirection] = filters.sortBy.split("-");
    query = query.order(sortColumn, { ascending: sortDirection === "asc" });

    return query;
  };

  const fetchVouchers = async () => {
    setLoading(true);
    const query = buildQuery();
    const { data, error } = await query;

    if (!error && data) {
      setVouchers(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer with 400ms debounce
    debounceTimerRef.current = setTimeout(() => {
      fetchVouchers();
    }, 400);

    // Cleanup on unmount
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return {
    vouchers,
    loading,
    filters,
    handleFilterChange,
    handleClearFilters,
  };
}

export default useVoucherQuery;
