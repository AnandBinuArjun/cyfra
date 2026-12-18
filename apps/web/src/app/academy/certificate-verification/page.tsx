"use client";

import React, { useState } from "react";
import { Alert, Button, FormField, Input } from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface CertResult {
  public_code: string;
  holder_initials: string;
  program_title: string;
  issued_at: string;
  valid: boolean;
}

export default function CertificateVerificationPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CertResult | null>(null);

  async function onVerify(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setResult(null);
    if (!code.trim()) {
      setError("Enter a certificate ID.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/academy/certificates/${encodeURIComponent(code.trim())}`);
      if (!res.ok) {
        throw new Error("No matching certificate was found for that ID.");
      }
      setResult((await res.json()) as CertResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lookup failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academy", href: "/academy" },
          { label: "Certificate Verification" },
        ]}
        eyebrow="CYFRA Academy"
        eyebrowTone="blue"
        title="Verify an Academy Certificate"
        description="Verify completion using an opaque public certificate ID. Only minimal initials and program metadata are displayed."
      />

      <section className="mx-auto max-w-2xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <form onSubmit={onVerify} className="space-y-4 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-6">
          <FormField id="cert-code" label="Public Certificate ID" required>
            <Input
              id="cert-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="CYFRA-CERT-001"
            />
          </FormField>
          <Button type="submit" variant="secondary" loading={loading}>
            Verify certificate
          </Button>
        </form>

        {error ? (
          <Alert tone="error" title="Verification failed">
            {error}
          </Alert>
        ) : null}

        {result ? (
          <Alert tone={result.valid ? "success" : "warning"} title={result.valid ? "Valid certificate" : "Revoked certificate"}>
            <p className="font-mono text-xs">ID: {result.public_code}</p>
            <p className="mt-1">Holder Initials: {result.holder_initials}</p>
            <p>Program: {result.program_title}</p>
          </Alert>
        ) : null}
      </section>
    </div>
  );
}
