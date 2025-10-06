import { useState, useEffect } from "react";
import { ServiceGrid } from "./ServiceGrid";
import { AppGrid } from "./AppGrid";
import { S3BucketList } from "./S3BucketList";
import { fetchMetricsSummary } from "./services/api";

export default function Dashboard() {
  const [tab, setTab] = useState<"services" | "apps" | "s3">("s3");
  const [s3BucketCount, setS3BucketCount] = useState<number>(0);

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {
    try {
      const data = await fetchMetricsSummary();
      setS3BucketCount(data.metrics.s3.buckets);
    } catch (error) {
      console.error('Error loading summary:', error);
    }
  };

  const stats = [
    { label: "S3 Buckets", value: s3BucketCount.toString(), change: "+2" },
    { label: "Active Instances", value: "12", change: "+3" },
    { label: "Total Errors", value: "1", change: "-2" },
    { label: "Uptime", value: "99.8%", change: "+0.1%" },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="px-6 py-6 border-b border-blue-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center text-2xl">
              ☁️
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AWS Cockpit</h1>
              <p className="text-xs text-blue-200">Cloud Management</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          <button
            onClick={() => setTab("s3")}
            className={`w-full px-4 py-3 rounded-lg text-left flex items-center gap-3 transition-all ${
              tab === "s3"
                ? "bg-white/20 backdrop-blur-sm text-white font-semibold shadow-lg"
                : "text-blue-100 hover:bg-white/10"
            }`}
          >
            <span className="text-xl">🗄️</span>
            <span>S3 Buckets</span>
          </button>
          <button
            onClick={() => setTab("services")}
            className={`w-full px-4 py-3 rounded-lg text-left flex items-center gap-3 transition-all ${
              tab === "services"
                ? "bg-white/20 backdrop-blur-sm text-white font-semibold shadow-lg"
                : "text-blue-100 hover:bg-white/10"
            }`}
          >
            <span className="text-xl">🔧</span>
            <span>AWS Services</span>
          </button>
          <button
            onClick={() => setTab("apps")}
            className={`w-full px-4 py-3 rounded-lg text-left flex items-center gap-3 transition-all ${
              tab === "apps"
                ? "bg-white/20 backdrop-blur-sm text-white font-semibold shadow-lg"
                : "text-blue-100 hover:bg-white/10"
            }`}
          >
            <span className="text-xl">📦</span>
            <span>Microservices</span>
          </button>
        </nav>

        <div className="px-6 py-4 border-t border-blue-800/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
              MW
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">Matthias Wagner</p>
              <p className="text-xs text-blue-200">Administrator</p>
            </div>
          </div>
          <p className="text-xs text-blue-300 text-center">© 2025 AWS Cockpit</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {tab === "s3" ? "S3 Buckets" : tab === "services" ? "AWS Services Overview" : "Microservices Monitoring"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {tab === "s3" 
                  ? "View and manage your S3 storage buckets"
                  : tab === "services" 
                  ? "Monitor and manage your AWS infrastructure" 
                  : "Track performance and health of your microservices"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition">
                🔔 Notifications
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-sm">
                ⚙️ Settings
              </button>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="px-8 py-6 bg-gradient-to-b from-gray-50 to-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow"
              >
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <div className="flex items-end justify-between mt-2">
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Grid Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {tab === "s3" ? "Your S3 Buckets" : tab === "services" ? "Service Status" : "Application Status"}
              </h3>
              {tab !== "s3" && (
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View All →
                </button>
              )}
            </div>
            {tab === "s3" ? <S3BucketList /> : tab === "services" ? <ServiceGrid /> : <AppGrid />}
          </div>
        </div>
      </main>
    </div>
  );
}