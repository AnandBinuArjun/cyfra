"use client";

import React, { useState } from "react";
import { Alert, Button, EmptyState, FormField, Input, Select, StatusChip } from "@cyfra/ui";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface AssessmentItem {
  id: string;
  reference: string;
  title: string;
  status: string;
  rationale: string | null;
}

interface AssetItem {
  id: string;
  name: string;
  asset_type: string;
  classification: string;
}

interface RiskItem {
  id: string;
  title: string;
  likelihood: number;
  impact: number;
  treatment: string;
  residual_score: number;
}

export default function ShieldWorkspacePage() {
  const [orgId, setOrgId] = useState("");
  const [token, setToken] = useState("");
  const [devUser, setDevUser] = useState("");
  const [mfa, setMfa] = useState("true");

  const [readiness, setReadiness] = useState<number | null>(null);
  const [coverage, setCoverage] = useState<number | null>(null);
  const [assessments, setAssessments] = useState<AssessmentItem[]>([]);
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [risks, setRisks] = useState<RiskItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadWorkspace(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const headers: HeadersInit = {
      Authorization: `Bearer ${token}`,
      "X-Dev-User": devUser,
      "X-Dev-MFA": mfa,
    };
    try {
      const [asmtRes, assetRes, riskRes] = await Promise.all([
        fetch(`${API_BASE}/orgs/${encodeURIComponent(orgId)}/assessments`, { headers }),
        fetch(`${API_BASE}/orgs/${encodeURIComponent(orgId)}/assets`, { headers }),
        fetch(`${API_BASE}/orgs/${encodeURIComponent(orgId)}/risks`, { headers }),
      ]);
      if (!asmtRes.ok) {
        const body = (await asmtRes.json().catch(() => ({}))) as { message?: string };
        throw new Error(body.message ?? `Failed (${asmtRes.status})`);
      }
      const asmtData = (await asmtRes.json()) as {
        readiness_score: number;
        assessment_coverage_pct: number;
        items: AssessmentItem[];
      };
      setReadiness(asmtData.readiness_score);
      setCoverage(asmtData.assessment_coverage_pct);
      setAssessments(asmtData.items);
      setAssets(assetRes.ok ? ((await assetRes.json()) as AssetItem[]) : []);
      setRisks(riskRes.ok ? ((await riskRes.json()) as RiskItem[]) : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tenant workspace.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <StatusChip tone="navy">Tenant-Isolated Compliance Workspace</StatusChip>
        <h1 className="mt-3 text-3xl font-extrabold text-[#091426]">
          CYFRA Shield Posture Dashboard
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Readiness score and assessment coverage are displayed separately and never imply
          external certification.
        </p>
      </div>

      {error ? (
        <Alert tone="error" title="Workspace access error">
          {error}
        </Alert>
      ) : null}

      <form
        onSubmit={loadWorkspace}
        className="grid grid-cols-1 items-end gap-4 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-5 md:grid-cols-5"
      >
        <FormField id="sh-org" label="Organisation ID" required>
          <Input id="sh-org" value={orgId} onChange={(e) => setOrgId(e.target.value)} placeholder="org-a-1111" />
        </FormField>
        <FormField id="sh-user" label="OIDC / Dev Subject" required>
          <Input id="sh-user" value={devUser} onChange={(e) => setDevUser(e.target.value)} placeholder="sub-admin" />
        </FormField>
        <FormField id="sh-token" label="Bearer Token" required>
          <Input id="sh-token" type="password" value={token} onChange={(e) => setToken(e.target.value)} />
        </FormField>
        <FormField id="sh-mfa" label="MFA Verified">
          <Select id="sh-mfa" value={mfa} onChange={(e) => setMfa(e.target.value)}>
            <option value="true">true</option>
            <option value="false">false</option>
          </Select>
        </FormField>
        <Button type="submit" variant="primary" loading={loading}>
          Load tenant
        </Button>
      </form>

      {readiness !== null && coverage !== null ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <p className="text-xs font-bold uppercase text-[#475569]">Readiness Score</p>
            <p className="mt-2 text-3xl font-extrabold text-[#091426]">{readiness}%</p>
            <p className="mt-1 text-xs text-[#475569]">Implemented / assessed applicable controls</p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <p className="text-xs font-bold uppercase text-[#475569]">Assessment Coverage</p>
            <p className="mt-2 text-3xl font-extrabold text-[#1755B8]">{coverage}%</p>
            <p className="mt-1 text-xs text-[#475569]">Assessed / total applicable controls</p>
          </div>
          <div className="rounded-[12px] border border-[#E2E8F0] p-6">
            <p className="text-xs font-bold uppercase text-[#475569]">Tracked Assets &amp; Risks</p>
            <p className="mt-2 text-3xl font-extrabold text-[#091426]">
              {assets.length} / {risks.length}
            </p>
            <p className="mt-1 text-xs text-[#475569]">Assets / open risk register entries</p>
          </div>
        </div>
      ) : (
        <EmptyState
          title="Connect to a tenant organisation"
          description="Enter an authorised Organisation ID, user subject, and MFA-verified token to inspect controls, assets, and risks."
        />
      )}

      {assessments.length > 0 ? (
        <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
          <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
            <thead className="bg-[#F5F7FA] text-xs font-bold uppercase text-[#091426]">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Control</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {assessments.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-mono text-xs">{item.reference}</td>
                  <td className="px-4 py-3">{item.title}</td>
                  <td className="px-4 py-3">
                    <StatusChip tone={item.status === "implemented" ? "blue" : "amber"}>
                      {item.status}
                    </StatusChip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
