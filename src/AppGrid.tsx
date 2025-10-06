import { AppCard } from "./AppCard";

type AppStatus = "ok" | "warning" | "error";

const mockApps: { name: string; status: AppStatus; cpu: string; errors: number }[] = [
  { name: "orders-api", status: "ok", cpu: "30%", errors: 0 },
  { name: "payment-service", status: "warning", cpu: "85%", errors: 2 },
  { name: "frontend", status: "ok", cpu: "20%", errors: 0 },
];

export function AppGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
      {mockApps.map((a) => (
        <AppCard key={a.name} {...a} />
      ))}
    </div>
  );
}