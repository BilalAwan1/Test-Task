import { Users, UserPlus, Phone, CheckCircle, XCircle } from "lucide-react";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: number;
  icon: ReactNode;
  color: string;
  bgColor: string;
}

const StatCard = ({ label, value, icon, color, bgColor }: StatCardProps) => (
  <div className="bg-card rounded-lg p-5 shadow-card hover:shadow-card-hover transition-all duration-200 border border-border group cursor-default">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
      </div>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgColor} group-hover:scale-105 transition-transform duration-200`}>
        <span className={color}>{icon}</span>
      </div>
    </div>
  </div>
);

interface StatCardsProps {
  stats: {
    total: number;
    new: number;
    contacted: number;
    qualified: number;
    closed: number;
  };
}

const StatCards = ({ stats }: StatCardsProps) => {
  const cards: StatCardProps[] = [
    {
      label: "Total Leads",
      value: stats.total,
      icon: <Users size={20} />,
      color: "text-primary",
      bgColor: "bg-accent",
    },
    {
      label: "New Leads",
      value: stats.new,
      icon: <UserPlus size={20} />,
      color: "text-status-new",
      bgColor: "bg-status-new/10",
    },
    {
      label: "Contacted",
      value: stats.contacted,
      icon: <Phone size={20} />,
      color: "text-status-contacted",
      bgColor: "bg-status-contacted/10",
    },
    {
      label: "Qualified",
      value: stats.qualified,
      icon: <CheckCircle size={20} />,
      color: "text-status-qualified",
      bgColor: "bg-status-qualified/10",
    },
    {
      label: "Closed",
      value: stats.closed,
      icon: <XCircle size={20} />,
      color: "text-status-closed",
      bgColor: "bg-status-closed/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, i) => (
        <div key={card.label} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms` }}>
          <StatCard {...card} />
        </div>
      ))}
    </div>
  );
};

export default StatCards;
