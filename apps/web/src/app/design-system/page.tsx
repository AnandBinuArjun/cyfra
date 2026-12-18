import type { Metadata } from "next";
import {
  Accordion,
  Alert,
  Button,
  EmptyState,
  FormField,
  Input,
  Skeleton,
  StatusChip,
  Tabs,
} from "@cyfra/ui";
import { PageHeader } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Design System Showcase | CYFRA",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Design System" }]}
        eyebrow="Internal Component Showcase"
        eyebrowTone="navy"
        title="CYFRA Enterprise UI Component Library"
        description="Live reference of brand tokens, accessible form controls, feedback states, and interactive primitives."
      />

      <section className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-xl font-bold text-[#091426]">Buttons (6px radius, 150ms transition)</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="primary">Primary Crimson</Button>
            <Button variant="secondary">Secondary Royal Blue</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="primary" loading>
              Loading
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#091426]">Status Chips &amp; Alerts</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusChip tone="crimson">Guard</StatusChip>
            <StatusChip tone="blue">Academy</StatusChip>
            <StatusChip tone="navy">Shield</StatusChip>
            <StatusChip tone="amber">Pending</StatusChip>
            <StatusChip tone="neutral">Neutral</StatusChip>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Alert tone="info" title="Informational notice">
              Structured guidance without relying on colour alone.
            </Alert>
            <Alert tone="success" title="Submission confirmed">
              Reference receipt recorded.
            </Alert>
            <Alert tone="warning" title="Verification required">
              DNS TXT ownership verification required prior to scan.
            </Alert>
            <Alert tone="error" title="Validation error">
              Privacy acknowledgement is required.
            </Alert>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#091426]">Form Field States</h2>
            <div className="mt-4 space-y-4">
              <FormField id="ds-ok" label="Business email" required hint="Work email address">
                <Input id="ds-ok" placeholder="name@company.in" />
              </FormField>
              <FormField id="ds-err" label="Scope summary" required error="Minimum 10 characters required.">
                <Input id="ds-err" hasError defaultValue="short" />
              </FormField>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#091426]">Tabs &amp; Accordion</h2>
            <div className="mt-4 space-y-6">
              <Tabs
                items={[
                  { id: "guard", label: "Guard", content: <p className="text-sm text-[#475569]">VAPT and ISO 27001 readiness.</p> },
                  { id: "shield", label: "Shield", content: <p className="text-sm text-[#475569]">Tenant-isolated compliance workspace.</p> },
                  { id: "academy", label: "Academy", content: <p className="text-sm text-[#475569]">Hands-on practitioner labs.</p> },
                ]}
              />
              <Accordion
                items={[
                  { id: "faq-1", title: "How does CYFRA authorise testing?", content: "Written authorisation and signed Rules of Engagement are mandatory before any active assessment." },
                  { id: "faq-2", title: "How is Shield tenant data isolated?", content: "PostgreSQL Row-Level Security and composite tenant foreign keys enforce strict boundaries." },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#091426]">Loading Skeleton</h2>
            <div className="mt-4 space-y-2 rounded-[10px] border border-[#E2E8F0] p-5">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#091426]">Empty State</h2>
            <div className="mt-4">
              <EmptyState
                title="No findings recorded"
                description="Verified scan results and manual findings appear here once completed."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
