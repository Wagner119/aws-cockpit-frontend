import { ServiceCard } from "./ServiceCard";

type ServiceStatus = "ok" | "warning" | "error";

const mockServices: { name: string; status: ServiceStatus; info: string }[] = [
  { name: "EC2", status: "ok", info: "3 Instances, secure" },
  { name: "S3", status: "warning", info: "1 Public Bucket" },
  { name: "RDS", status: "ok", info: "Encrypted DB" },
  { name: "Lambda", status: "error", info: "1 Failed deployment" },
];

export function ServiceGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
      {mockServices.map((s) => (
        <ServiceCard key={s.name} {...s} />
      ))}
    </div>
  );
}