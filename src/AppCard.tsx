interface AppCardProps {
  name: string;
  status: "ok" | "warning" | "error";
  cpu: string;
  errors: number;
}

export function AppCard({ name, status, cpu, errors }: AppCardProps) {
  const statusConfig = {
    ok: {
      color: "bg-green-500",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
      label: "Running",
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
      label: "Critical",
    },
  };

  const config = statusConfig[status];
  const cpuValue = parseInt(cpu);
  const cpuColor = cpuValue > 80 ? "text-red-600" : cpuValue > 50 ? "text-yellow-600" : "text-green-600";

  return (
    <div className="group p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 card-hover cursor-pointer">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-lg font-bold">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{name}</h4>
            <div className={`flex items-center gap-1.5 mt-0.5 px-2 py-0.5 rounded ${config.bgColor} w-fit`}>
              <div className={`w-1.5 h-1.5 rounded-full ${config.color} status-indicator`} />
              <span className={`text-xs font-medium ${config.textColor}`}>
                {config.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1">CPU Usage</p>
          <div className="flex items-baseline gap-2">
            <p className={`text-2xl font-bold ${cpuColor}`}>{cpu}</p>
          </div>
          <div className="mt-2 flex gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-2 rounded-sm ${
                  i < cpuValue / 10
                    ? cpuValue > 80
                      ? "bg-red-500"
                      : cpuValue > 50
                      ? "bg-yellow-500"
                      : "bg-green-500"
                    : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1">Errors (24h)</p>
          <p className={`text-2xl font-bold ${errors > 0 ? "text-red-600" : "text-green-600"}`}>
            {errors}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {errors > 0 ? "⚠️ Needs attention" : "✓ All clear"}
          </p>
        </div>
      </div>
    </div>
  );
}