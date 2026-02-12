import type { Lead } from '@/types/lead';

const API_URL = 'http://127.0.0.1:5000/api/leads';

const normalizeLead = (lead: any): Lead => {
  if (!lead) return {} as Lead;
  return {
    ...lead,
    id: lead.id || lead._id || '',
  };
};

export const getLeads = async () => {
  const response = await fetch(API_URL);
  const data = await response.json();
  return (data.data || []).map(normalizeLead);
};

export const createLead = async (lead: Omit<Lead, 'id' | 'createdAt'>) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });
  const data = await response.json();
  return normalizeLead(data.data);
};

export const updateLead = async (id: string, lead: Partial<Lead>) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });
  const data = await response.json();
  return normalizeLead(data.data);
};

export const deleteLead = async (id: string) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  const data = await response.json();
  return data.data;
};

export const getLeadStats = async () => {
  const response = await fetch(`${API_URL}/stats`);
  const data = await response.json();
  return data.data;
};
