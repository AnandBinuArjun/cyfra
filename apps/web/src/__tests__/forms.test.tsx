import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { GuardEnquiryForm, AcademyWaitlistForm } from "@/components/LeadForms";

describe("LeadForms", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("requires privacy acknowledgement before submitting GuardEnquiryForm", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<GuardEnquiryForm />);

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Ananya Menon" },
    });
    fireEvent.change(screen.getByLabelText(/business email/i), {
      target: { value: "ananya@example.in" },
    });
    fireEvent.change(screen.getByLabelText(/organisation/i), {
      target: { value: "Kochi FinTech" },
    });
    fireEvent.change(screen.getByLabelText(/scope summary/i), {
      target: { value: "Web portal and 10 APIs prior to audit." },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit scoped enquiry/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /acknowledge the privacy notice/i
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits AcademyWaitlistForm with Idempotency-Key and displays receipt", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          receipt_id: "uuid-receipt-1",
          status: "accepted",
          created_at: "2026-12-18T12:00:00Z",
          message: "Submission received.",
        }),
        { status: 202, headers: { "Content-Type": "application/json" } }
      )
    );

    render(<AcademyWaitlistForm />);

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Rahul Nair" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "rahul@example.in" },
    });
    fireEvent.change(screen.getByLabelText(/organisation/i), {
      target: { value: "Malabar Cloud" },
    });
    fireEvent.click(screen.getByLabelText(/i acknowledge the/i));
    fireEvent.click(screen.getByRole("button", { name: /join pilot waitlist/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("uuid-receipt-1");
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [, init] = fetchSpy.mock.calls[0]!;
    expect((init?.headers as Record<string, string>)["Idempotency-Key"]).toBeTruthy();
  });
});
