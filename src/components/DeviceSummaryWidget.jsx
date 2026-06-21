function DeviceSummaryWidget({ vouchers }) {
  const getTopModels = () => {
    if (!vouchers || vouchers.length === 0) return [];

    const modelCounts = vouchers.reduce((acc, voucher) => {
      const model = voucher.phone_model || "Unknown";
      acc[model] = (acc[model] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(modelCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([model, count]) => ({ model, count }));
  };

  const topModels = getTopModels();

  if (topModels.length === 0) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="text-sm font-bold text-gray-800 mb-3">📱 အများဆုံး ပြုပြင်ရေး မော်ဒယ်များ</h3>
        <p className="text-xs text-gray-500 text-center">မှတ်တမ်းမရှိသေးပါ</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h3 className="text-sm font-bold text-gray-800 mb-3">📱 အများဆုံး ပြုပြင်ရေး မော်ဒယ်များ</h3>
      <div className="space-y-2">
        {topModels.map((item, index) => (
          <div
            key={item.model}
            className="flex justify-between items-center p-2 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center gap-2">
              <span className={`text-lg font-bold ${
                index === 0 ? "text-yellow-500" : 
                index === 1 ? "text-gray-400" : 
                "text-orange-600"
              }`}>
                #{index + 1}
              </span>
              <span className="text-xs font-semibold text-gray-700">{item.model}</span>
            </div>
            <span className="text-xs text-gray-500">{item.count} ခု</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeviceSummaryWidget;
