import { DollarSign } from "lucide-react";

const TransactionItem = ({ type, desc, amount, date }) => (
  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
    <div className="flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          type === "income" ? "bg-green-100" : "bg-red-100"
        }`}
      >
        <DollarSign
          className={`w-5 h-5 ${
            type === "income" ? "text-green-600" : "text-red-600"
          }`}
        />
      </div>
      <div>
        <p className="font-medium">{desc}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
    </div>
    <p
      className={`font-semibold ${
        type === "income" ? "text-green-600" : "text-red-600"
      }`}
    >
      {amount}
    </p>
  </div>
);

export default TransactionItem;
