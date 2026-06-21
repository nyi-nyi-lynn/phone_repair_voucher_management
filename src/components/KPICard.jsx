function KPICard({ title, value, icon, bgColor = "bg-blue-50", textColor = "text-blue-600" }) {
  return (
    <div className={`${bgColor} p-4 rounded-xl shadow-sm`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
        </div>
        <div className={`text-3xl ${textColor} opacity-80`}>{icon}</div>
      </div>
    </div>
  );
}

export default KPICard;
