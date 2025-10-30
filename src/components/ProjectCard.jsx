import { Calendar } from "lucide-react";

const ProjectCard = ({ title, client, progress, status, dueDate }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <p className="text-sm text-gray-600">{client}</p>
      </div>
      <span
        className={`px-3 py-1 text-xs rounded-full ${
          status === "In Progress"
            ? "bg-blue-100 text-blue-700"
            : "bg-green-100 text-green-700"
        }`}
      >
        {status}
      </span>
    </div>

    <div className="mb-4">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-600">Progress</span>
        <span className="font-semibold">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>

    <div className="flex items-center gap-2 text-sm text-gray-600">
      <Calendar className="w-4 h-4" />
      <span>Due: {dueDate}</span>
    </div>
  </div>
);

export default ProjectCard;
