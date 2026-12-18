import { StatusChip } from "@cyfra/ui";

export function PlatformPreviewCard() {
  return (
    <div className="relative rounded-[16px] border border-[#E2E8F0] bg-[#F5F7FA] p-3 shadow-[0_24px_60px_-15px_rgba(9,20,38,0.10)] sm:p-5">
      {/* Window chrome */}
      <div className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#091426] px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#B51235]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1755B8]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#475569]" aria-hidden="true" />
            <span className="ml-2 font-mono text-xs font-semibold tracking-wide text-[#E2E8F0]">
              CYFRA // Security &amp; Readiness Overview
            </span>
          </div>
          <span className="rounded-full border border-[#334155] bg-[#0F1F38] px-2.5 py-0.5 text-[11px] font-semibold text-[#E2E8F0]">
            Illustrative Preview
          </span>
        </div>

        {/* Workspace body */}
        <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-12 sm:divide-x sm:divide-y-0">
          {/* Left rail */}
          <div className="space-y-3 bg-[#F5F7FA] p-4 sm:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Active Boundaries
            </p>
            <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#091426]">Guard VAPT</span>
                <span className="h-2 w-2 rounded-full bg-[#B51235]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-[11px] text-[#475569]">
                Written authorisation &amp; retest
              </p>
            </div>
            <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#091426]">Shield (Planned)</span>
                <span className="h-2 w-2 rounded-full bg-[#1755B8]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-[11px] text-[#475569]">
                Tenant RLS &amp; evidence vault
              </p>
            </div>
            <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#091426]">Academy Labs</span>
                <span className="h-2 w-2 rounded-full bg-[#091426]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-[11px] text-[#475569]">
                Isolated disposable targets
              </p>
            </div>
          </div>

          {/* Right detail panel */}
          <div className="space-y-4 p-5 sm:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#475569]">
                  Control &amp; Evidence Posture
                </p>
                <p className="text-sm font-bold text-[#091426]">
                  ISO 27001 &amp; DPDP Readiness Model
                </p>
              </div>
              <StatusChip tone="blue">Sample Layout</StatusChip>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F5F7FA] p-3">
                <p className="text-[11px] font-semibold text-[#475569]">
                  Readiness Formula
                </p>
                <p className="mt-1 font-mono text-xs font-bold text-[#091426]">
                  Implemented / Assessed
                </p>
              </div>
              <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F5F7FA] p-3">
                <p className="text-[11px] font-semibold text-[#475569]">
                  Coverage Metric
                </p>
                <p className="mt-1 font-mono text-xs font-bold text-[#1755B8]">
                  Tracked Separately
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { ref: "A.5.1", name: "Information security policies", status: "Evidence + Owner", tone: "bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]" },
                { ref: "A.8.24", name: "Cryptographic & secret controls", status: "VAPT Verified", tone: "bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3]" },
                { ref: "DPDP-1", name: "Separate marketing consent", status: "Audit Logged", tone: "bg-[#F5F7FA] text-[#091426] border-[#CBD5E1]" },
              ].map((row) => (
                <div
                  key={row.ref}
                  className="flex items-center justify-between rounded-[8px] border border-[#E2E8F0] px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono font-bold text-[#091426]">{row.ref}</span>
                    <span className="text-[#475569]">{row.name}</span>
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${row.tone}`}>
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
