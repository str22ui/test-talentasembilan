const ActivityItem = ({ text, time }) => (
  <div className="flex items-start justify-between">
    <div>
      <p className="text-sm text-gray-700">{text}</p>
      <p className="text-xs text-gray-400">{time}</p>
    </div>
  </div>
);

export default ActivityItem;
