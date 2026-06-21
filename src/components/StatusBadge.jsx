function StatusBadge({ status }) {
  const STATUS_CLASSES = {
    "စစ်ဆေးနေဆဲ": "bg-blue-100 text-blue-800",
    "ပြုပြင်ပြီး": "bg-green-100 text-green-800",
    "ပြုပြင်မရပါ": "bg-red-100 text-red-800",
  };

  const badgeClass = STATUS_CLASSES[status] || "bg-gray-100 text-gray-700";

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${badgeClass}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
