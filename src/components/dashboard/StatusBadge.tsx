import type { LeadStatus } from "@/types/lead";

const statusStyles: Record<LeadStatus, string> = {
  New: "bg-status-new/10 text-status-new",
  Contacted: "bg-status-contacted/10 text-status-contacted",
  Qualified: "bg-status-qualified/10 text-status-qualified",
  Closed: "bg-status-closed/10 text-status-closed",
};

const StatusBadge = ({ status }: { status: LeadStatus }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status]}`}>
    {status}
  </span>
);

export default StatusBadge;
