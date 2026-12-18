"use client";

import React, { useState } from "react";
import { Alert, Button, EmptyState, FormField, Input, StatusChip } from "@cyfra/ui";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface PartnerOrgSummary {
  org_id: string;
  org_name: string;
  scope: string;
  readiness_score: number;
  open_risks: number;
}

export default function PartnerViewPage() {
  const [partnerSubject, setPartnerSubject] = useState("");
  const [token, setToken] = useState("");
  const [orgs, setOrgs] = useState<PartnerOrgSummary[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadPartnerOrgs(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/partner/orgs`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "X-Partner-Subject": partnerSubject,
        },
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? `Failed (${res.status})`);
      }
      setOrgs((await res.json()) as PartnerOrgSummary[]);
      setLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load partner view.");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <StatusChip tone="blue">Phase 4 &bull; Partner View</StatusChip>
        <h1 className="mt-3 text-3xl font-extrabold text-[#091426]">
          Authorised Client Organisations
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Displays only organisations with an explicit active PartnerGrant. Raw customer
          evidence is not exposed here.
        </p>
      </div>

      {error ? (
        <Alert tone="error" title="Partner access error">
          {error}
        </Alert>
      ) : null}

      <form
        onSubmit={loadPartnerOrgs}
        className="grid grid-cols-1 items-end gap-4 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-5 md:grid-cols-3"
      >
        <FormField id="p-sub" label="Partner Subject" required>
          <Input id="p-sub" value={partnerSubject} onChange={(e) => setPartnerSubject(e.target.value)} placeholder="partner-1" />
        </FormField>
        <FormField id="p-tok" label="Bearer Token" required>
          <Input id="p-tok" type="password" value={token} onChange={(e) => setToken(e.target.value)} />
        </FormField>
        <Button type="submit" variant="secondary">
          Load granted orgs
        </Button>
      </form>

      {loaded && orgs.length === 0 ? (
        <EmptyState
          title="No granted organisations"
          description="No active PartnerGrant records match this partner subject."
        />
      ) : null}

      {orgs.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {orgs.map((o) => (
            <div key={o.org_id} className="rounded-[12px] border border-[#E2E8F0] p-6">
              <h2 className="text-lg font-bold text-[#091426]">{o.org_name}</h2>
              <p className="font-mono text-xs text-[#475569]">{o.org_id}</p>
              <div className="mt-4 flex gap-6 text-sm">
                <span>Readiness: <strong>{o.readiness_score}%</strong></span>
                <span>Open Risks: <strong>{o.open_risks}</strong></span>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
