const QuickActionBtn = ({ icon, text, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-blue-50 transition"
  >
    <div className="bg-blue-100 text-blue-600 p-3 rounded-full mb-2">
      {icon}
    </div>
    <p className="text-sm font-medium">{text}</p>
  </button>
);

export default QuickActionBtn;
