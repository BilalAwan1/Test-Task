import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/dashboard/Navbar";
import StatCards from "@/components/dashboard/StatCards";
import LeadForm from "@/components/dashboard/LeadForm";
import LeadsTable from "@/components/dashboard/LeadsTable";
import type { Lead } from "@/types/lead";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getLeads, createLead, updateLead, deleteLead, getLeadStats } from "@/services/api";
import { useNotificationStore } from "@/store/useNotificationStore";

const Index = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | undefined>();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const addNotification = useNotificationStore((state) => state.addNotification);

  // Fetch leads
  const { data: leads = [], isLoading: isLoadingLeads } = useQuery({
    queryKey: ["leads"],
    queryFn: getLeads,
  });

  // Fetch stats
  const { data: statsData } = useQuery({
    queryKey: ["leadStats"],
    queryFn: getLeadStats,
  });

  const stats = statsData || {
    totalLeads: 0,
    new: 0,
    contacted: 0,
    qualified: 0,
    closed: 0,
  };

  // Map backend stats keys to frontend StatCards expected keys
  const formattedStats = {
    total: stats.totalLeads,
    new: stats.new,
    contacted: stats.contacted,
    qualified: stats.qualified,
    closed: stats.closed,
  };

  // Add mutation
  const addMutation = useMutation({
    mutationFn: createLead,
    onSuccess: (newLead) => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["leadStats"] });
      setShowForm(false);
      const leadName = newLead?.name || "Lead";
      toast({ title: "Lead added", description: `${leadName} has been added successfully.` });
      addNotification(`New lead added: ${leadName}`, 'success');
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to add lead", variant: "destructive" });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Lead> }) => updateLead(id, data),
    onSuccess: (updatedLead) => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["leadStats"] });
      setEditingLead(undefined);
      const leadName = updatedLead?.name || "Lead";
      toast({ title: "Lead updated", description: `${leadName} has been updated.` });
      addNotification(`Lead updated: ${leadName}`, 'info');
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to update lead", variant: "destructive" });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteLead,
    onSuccess: (_, id) => {
      const deletedLead = leads.find((l: Lead) => l.id === id || l._id === id);
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["leadStats"] });
      toast({ title: "Lead deleted", description: "Lead has been removed.", variant: "destructive" });
      addNotification(`Lead deleted: ${deletedLead?.name || 'Unknown Lead'}`, 'warning');
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to delete lead", variant: "destructive" });
    },
  });

  const handleAdd = (data: Omit<Lead, "id" | "createdAt">) => {
    addMutation.mutate(data);
  };

  const handleEdit = (data: Omit<Lead, "id" | "createdAt">) => {
    if (!editingLead) return;
    updateMutation.mutate({ id: editingLead.id, data });
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Dashboard</h2>
            <p className="text-sm text-muted-foreground">Overview of your sales pipeline</p>
          </div>
          <Button 
            onClick={() => setShowForm(true)} 
            className="gradient-primary text-primary-foreground hover:opacity-90 transition-opacity gap-2"
            disabled={addMutation.isPending}
          >
            {addMutation.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
            Add Lead
          </Button>
        </div>

        <StatCards stats={formattedStats} />

        {/* Leads section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">All Leads</h3>
          {isLoadingLeads ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={32} />
            </div>
          ) : (
            <LeadsTable leads={leads} onEdit={(l) => setEditingLead(l)} onDelete={handleDelete} />
          )}
        </div>
      </main>

      {/* Form modals */}
      {showForm && (
        <LeadForm 
          onSubmit={handleAdd} 
          onClose={() => setShowForm(false)} 
          isLoading={addMutation.isPending}
        />
      )}
      {editingLead && (
        <LeadForm 
          onSubmit={handleEdit} 
          onClose={() => setEditingLead(undefined)} 
          initialData={editingLead} 
          isLoading={updateMutation.isPending}
        />
      )}
    </div>
  );
};

export default Index;
