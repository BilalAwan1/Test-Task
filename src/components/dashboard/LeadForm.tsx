import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Lead, LeadStatus } from "@/types/lead";

interface LeadFormProps {
  onSubmit: (lead: Omit<Lead, "id" | "createdAt">) => void;
  onClose: () => void;
  initialData?: Lead;
  isLoading?: boolean;
}

const LeadForm = ({ onSubmit, onClose, initialData, isLoading }: LeadFormProps) => {
  const [name, setName] = useState(initialData?.name ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [phone, setPhone] = useState(initialData?.phone ?? "");
  const [status, setStatus] = useState<LeadStatus>(initialData?.status ?? "New");
  const [source, setSource] = useState(initialData?.source ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Invalid email";
    if (!phone.trim()) errs.phone = "Phone is required";
    if (!source.trim()) errs.source = "Source is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isLoading) return;
    onSubmit({ name, email, phone, status, source });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm animate-fade-in">
      <div className="bg-card rounded-xl shadow-lg border border-border w-full max-w-lg mx-4 animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {initialData ? "Edit Lead" : "Add New Lead"}
          </h2>
          <button onClick={onClose} disabled={isLoading} className="p-1.5 rounded-md hover:bg-accent transition-colors disabled:opacity-50">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-1.5" disabled={isLoading} />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>
          <div>
            <Label htmlFor="email">Email Address <span className="text-destructive">*</span></Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Hamad@example.com" className="mt-1.5" disabled={isLoading} />
            {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
          </div>
          <div>
            <Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label>
            <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+92 000 0000 000" className="mt-1.5" disabled={isLoading} />
            {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
          </div>
          <div>
            <Label>Lead Status</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as LeadStatus)} disabled={isLoading}>
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Qualified">Qualified</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="source">Lead Source <span className="text-destructive">*</span></Label>
            <Input id="source" value={source} onChange={(e) => setSource(e.target.value)} placeholder="e.g. Website, Referral" className="mt-1.5" disabled={isLoading} />
            {errors.source && <p className="text-xs text-destructive mt-1">{errors.source}</p>}
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={isLoading} className="flex-1 gradient-primary hover:opacity-90 transition-opacity text-primary-foreground">
              {isLoading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
              {initialData ? "Update Lead" : "Add Lead"}
            </Button>
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
