const StatCard = ({ title, value, icon, color, trend }) => {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="bg-white rounded-lg shadow p-5 flex items-center justify-between">
      <div>
        <h4 className="text-sm text-gray-500">{title}</h4>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs text-gray-400 mt-1">{trend}</p>
      </div>
      <div className={`p-3 rounded-full ${colorClasses[color] || "bg-gray-100 text-gray-500"}`}>
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
