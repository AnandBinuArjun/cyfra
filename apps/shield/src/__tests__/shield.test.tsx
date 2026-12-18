import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ShieldWorkspacePage from "../app/page";
import PartnerViewPage from "../app/partner/page";

describe("CYFRA Shield Workspace & Partner View", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("loads tenant readiness and coverage separately without implying certification", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            readiness_score: 66.7,
            assessment_coverage_pct: 75.0,
            items: [
              { id: "a1", reference: "A.5.1", title: "Security Policies", status: "implemented", rationale: null },
            ],
          }),
          { status: 200 }
        )
      )
      .mockResolvedValueOnce(new Response(JSON.stringify([{ id: "as1", name: "Portal", asset_type: "application", classification: "internal" }]), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify([{ id: "r1", title: "Key rotation", likelihood: 2, impact: 3, treatment: "mitigate", residual_score: 6 }]), { status: 200 }));

    render(<ShieldWorkspacePage />);

    fireEvent.change(screen.getByLabelText(/organisation id/i), { target: { value: "org-a-1111" } });
    fireEvent.change(screen.getByLabelText(/oidc \/ dev subject/i), { target: { value: "sub-admin" } });
    fireEvent.change(screen.getByLabelText(/bearer token/i), { target: { value: "tok" } });
    fireEvent.click(screen.getByRole("button", { name: /load tenant/i }));

    await waitFor(() => {
      expect(screen.getByText("66.7%")).toBeInTheDocument();
      expect(screen.getByText("75%")).toBeInTheDocument();
      expect(screen.getByText("Security Policies")).toBeInTheDocument();
    });
  });

  it("renders Partner View with only granted organisations", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify([
          { org_id: "org-a-1111", org_name: "Tenant Alpha", scope: "read_posture", readiness_score: 50, open_risks: 2 },
        ]),
        { status: 200 }
      )
    );

    render(<PartnerViewPage />);
    fireEvent.change(screen.getByLabelText(/partner subject/i), { target: { value: "partner-1" } });
    fireEvent.change(screen.getByLabelText(/bearer token/i), { target: { value: "tok" } });
    fireEvent.click(screen.getByRole("button", { name: /load granted orgs/i }));

    await waitFor(() => {
      expect(screen.getByText("Tenant Alpha")).toBeInTheDocument();
      expect(screen.getByText("50%")).toBeInTheDocument();
    });
  });
});
