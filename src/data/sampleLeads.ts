import type { Lead } from "@/types/lead";

export const sampleLeads: Lead[] = [
  { id: "1", name: "Sarah Johnson", email: "sarah@acme.com", phone: "+1 (555) 123-4567", status: "New", source: "Website", createdAt: "2026-02-10" },
  { id: "2", name: "Michael Chen", email: "m.chen@corp.io", phone: "+1 (555) 234-5678", status: "Contacted", source: "Referral", createdAt: "2026-02-09" },
  { id: "3", name: "Emily Davis", email: "emily.d@startup.co", phone: "+1 (555) 345-6789", status: "Qualified", source: "LinkedIn", createdAt: "2026-02-08" },
  { id: "4", name: "James Wilson", email: "jwilson@enterprise.com", phone: "+1 (555) 456-7890", status: "Closed", source: "Cold Call", createdAt: "2026-02-07" },
  { id: "5", name: "Olivia Martinez", email: "olivia@design.co", phone: "+1 (555) 567-8901", status: "New", source: "Trade Show", createdAt: "2026-02-06" },
  { id: "6", name: "Daniel Brown", email: "d.brown@tech.io", phone: "+1 (555) 678-9012", status: "Contacted", source: "Website", createdAt: "2026-02-05" },
  { id: "7", name: "Sophia Lee", email: "sophia@agency.com", phone: "+1 (555) 789-0123", status: "Qualified", source: "Referral", createdAt: "2026-02-04" },
  { id: "8", name: "Liam Taylor", email: "liam.t@solutions.net", phone: "+1 (555) 890-1234", status: "New", source: "Google Ads", createdAt: "2026-02-03" },
];
