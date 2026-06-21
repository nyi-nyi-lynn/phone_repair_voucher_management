import { useState } from "react";

const STATUS_OPTIONS = [
  { value: "", label: "အားလုံး" },
  { value: "စစ်ဆေးနေဆဲ", label: "စစ်ဆေးနေဆဲ" },
  { value: "ပြင်ဆင်နေသည်", label: "ပြင်ဆင်နေသည်" },
  { value: "ပြုပြင်ပြီး", label: "ပြုပြင်ပြီး" },
  { value: "ပြုပြင်မရပါ", label: "ပြုပြင်မရပါ" },
];

const PRIORITY_OPTIONS = [
  { value: "", label: "အားလုံး" },
  { value: "normal", label: "normal" },
  { value: "urgent", label: "urgent" },
  { value: "vip", label: "vip" },
];

const SORT_OPTIONS = [
  { value: "created_at-desc", label: "အသစ်ဆုံး" },
  { value: "created_at-asc", label: "အဟောင်းဆုံး" },
  { value: "priority-desc", label: "အရေးကြီးဆုံး" },
  { value: "priority-asc", label: "အရေးနည်းဆုံး" },
];

function VoucherFilterBar({ filters, onFilterChange, onClearFilters }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const handleClear = () => {
    onClearFilters();
    setIsExpanded(false);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== "" && value !== null && value !== undefined
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-gray-800">🔍 ရှာဖွေရန်</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
        >
          {isExpanded ? "ပိတ်ရန်" : "ဖွင့်ရန်"}
        </button>
      </div>

      <input
        type="text"
        placeholder="ဖုန်းနံပါတ် / IMEI / အမည် ရှာဖွေရန်..."
        value={filters.searchQuery}
        onChange={(e) => handleChange("searchQuery", e.target.value)}
        className="w-full p-3 border rounded text-xs"
      />

      {isExpanded && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-600 mb-1 block">အခြေအနေ</label>
              <select
                value={filters.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full p-3 border rounded text-xs bg-white"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-600 mb-1 block">ဦးစားပေး</label>
              <select
                value={filters.priority}
                onChange={(e) => handleChange("priority", e.target.value)}
                className="w-full p-3 border rounded text-xs bg-white"
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-600 mb-1 block">တာဝန်ယူသူ</label>
              <input
                type="text"
                placeholder="ဆာဗစ်သမား အမည်"
                value={filters.assignedTech}
                onChange={(e) => handleChange("assignedTech", e.target.value)}
                className="w-full p-3 border rounded text-xs"
              />
            </div>

            <div>
              <label className="text-xs text-gray-600 mb-1 block">အစီအစဉ်</label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleChange("sortBy", e.target.value)}
                className="w-full p-3 border rounded text-xs bg-white"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-600 mb-1 block">စတင်ရက်</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
                className="w-full p-3 border rounded text-xs"
              />
            </div>

            <div>
              <label className="text-xs text-gray-600 mb-1 block">ပြီးဆုံးရက်</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleChange("endDate", e.target.value)}
                className="w-full p-3 border rounded text-xs"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={handleClear}
              className="w-full bg-gray-200 text-gray-700 p-3 rounded text-xs font-medium hover:bg-gray-300 transition"
            >
              ဖိုင်လ်တာ ရှင်းလင်းရန်
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default VoucherFilterBar;
