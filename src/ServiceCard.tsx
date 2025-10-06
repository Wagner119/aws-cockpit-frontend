interface ServiceCardProps {
  name: string;
  status: "ok" | "warning" | "error";
  info: string;
}

export function ServiceCard({ name, status, info }: ServiceCardProps) {
  const statusConfig = {
    ok: {
      color: "bg-green-500",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
      label: "Healthy",
    },
    warning: {
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-700",
      label: "Warning",
    },
    error: {
      color: "bg-red-500",
      bgColor: "bg-red-50",
      textColor: "text-red-700",
      label: "Error",
    },
  };

  const config = statusConfig[status];

  return (
    <div className="group p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 card-hover cursor-pointer">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg ${config.bgColor} flex items-center justify-center text-2xl`}>
            {name === "EC2" && "🖥️"}
            {name === "S3" && "🗄️"}
            {name === "RDS" && "💾"}
            {name === "Lambda" && "⚡"}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{name}</h4>
            <p className="text-xs text-gray-500">AWS Service</p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${config.bgColor}`}>
          <div className={`w-2 h-2 rounded-full ${config.color} status-indicator`} />
          <span className={`text-xs font-medium ${config.textColor}`}>
            {config.label}
          </span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-sm text-gray-600">{info}</p>
      </div>
    </div>
  );
}