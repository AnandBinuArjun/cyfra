"use client";

import React, { useState } from "react";
import { Alert, Button, EmptyState, FormField, Input, Select, StatusChip } from "@cyfra/ui";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface AdminLead {
  id: string;
  lead_type: string;
  name: string;
  email: string;
  organisation: string;
  interest: string;
  status: string;
  assignee: string | null;
  marketing_opt_in: boolean;
  created_at: string;
}

export function AdminLeadsClient() {
  const [token, setToken] = useState("");
  const [devRole, setDevRole] = useState("sales");
  const [devMfa, setDevMfa] = useState("true");
  const [statusFilter, setStatusFilter] = useState("");
  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function buildHeaders(): HeadersInit {
    return {
      Authorization: `Bearer ${token}`,
      "X-Dev-Role": devRole,
      "X-Dev-MFA": devMfa,
    };
  }

  async function loadLeads(event?: React.FormEvent) {
    if (event) event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : "";
      const res = await fetch(`${API_BASE}/admin/leads${qs}`, {
        headers: buildHeaders(),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? `Request failed (${res.status})`);
      }
      const data = (await res.json()) as { items: AdminLead[] };
      setLeads(data.items);
      setLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load leads.");
    } finally {
      setLoading(false);
    }
  }

  async function updateLeadStatus(id: string, nextStatus: string) {
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/admin/leads/${id}`, {
        method: "PATCH",
        headers: {
          ...buildHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? "Update failed.");
      }
      await loadLeads();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    }
  }

  async function exportLeadsCsv() {
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/admin/leads/export`, {
        headers: buildHeaders(),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? "Export requires security_admin role.");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cyfra-leads-export.csv";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed.");
    }
  }

  async function deleteLead(id: string) {
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/admin/leads/${id}`, {
        method: "DELETE",
        headers: buildHeaders(),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? "Delete requires security_admin role.");
      }
      await loadLeads();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    }
  }

  return (
    <section className="mx-auto max-w-[1440px] space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <StatusChip tone="navy">Restricted Admin Inbox &bull; MFA Required</StatusChip>
        <h1 className="mt-3 text-3xl font-extrabold text-[#091426]">Lead Queue</h1>
        <p className="mt-2 text-sm text-[#475569]">
          Authenticated sales and security_admin access only. All reads, updates, exports,
          and deletions are audit-logged.
        </p>
      </div>

      {error ? (
        <Alert tone="error" title="Access or request error">
          {error}
        </Alert>
      ) : null}

      <form
        onSubmit={loadLeads}
        className="grid grid-cols-1 items-end gap-4 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-5 md:grid-cols-5"
      >
        <FormField id="admin-token" label="Bearer Token" required>
          <Input
            id="admin-token"
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="OIDC or dev token"
          />
        </FormField>
        <FormField id="admin-role" label="Dev Role">
          <Select id="admin-role" value={devRole} onChange={(e) => setDevRole(e.target.value)}>
            <option value="sales">sales</option>
            <option value="security_admin">security_admin</option>
          </Select>
        </FormField>
        <FormField id="admin-mfa" label="MFA Verified">
          <Select id="admin-mfa" value={devMfa} onChange={(e) => setDevMfa(e.target.value)}>
            <option value="true">true</option>
            <option value="false">false</option>
          </Select>
        </FormField>
        <FormField id="admin-filter" label="Status Filter">
          <Select
            id="admin-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="new">new</option>
            <option value="qualified">qualified</option>
            <option value="contacted">contacted</option>
            <option value="archived">archived</option>
          </Select>
        </FormField>
        <div className="flex gap-2">
          <Button type="submit" variant="primary" loading={loading}>
            Load leads
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => void exportLeadsCsv()}
            disabled={!token}
          >
            Export CSV
          </Button>
        </div>
      </form>

      {loaded && leads.length === 0 ? (
        <EmptyState
          title="No leads found"
          description="No submissions match the current filter."
        />
      ) : null}

      {leads.length > 0 ? (
        <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
          <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
            <thead className="bg-[#F5F7FA] text-xs font-bold uppercase text-[#091426]">
              <tr>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Organisation</th>
                <th className="px-4 py-3">Interest</th>
                <th className="px-4 py-3">Marketing</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td className="px-4 py-3 font-mono text-xs">{lead.lead_type}</td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#091426]">{lead.name}</div>
                    <div className="text-xs text-[#475569]">{lead.email}</div>
                  </td>
                  <td className="px-4 py-3">{lead.organisation}</td>
                  <td className="px-4 py-3 font-mono text-xs">{lead.interest}</td>
                  <td className="px-4 py-3">{lead.marketing_opt_in ? "Opted in" : "No"}</td>
                  <td className="px-4 py-3">
                    <Select
                      aria-label={`Status for ${lead.name}`}
                      value={lead.status}
                      onChange={(e) => void updateLeadStatus(lead.id, e.target.value)}
                    >
                      <option value="new">new</option>
                      <option value="qualified">qualified</option>
                      <option value="contacted">contacted</option>
                      <option value="archived">archived</option>
                    </Select>
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => void deleteLead(lead.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
