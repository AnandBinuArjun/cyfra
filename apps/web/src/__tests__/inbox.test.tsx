import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { AdminLeadsClient } from "@/app/admin/leads/AdminLeadsClient";

it("filters and paginates the development inbox and saves an owner and notes", async () => {
  const record = {
    id: "sample-id",
    lead_type: "guard_enquiry",
    name: "Example",
    email: "example@example.org",
    organisation: "QA",
    interest: "general-advisory",
    status: "new",
    assignee: null,
    scope_summary: "Review",
    notes: null,
  };
  const mock = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(Response.json({ items: [record], next_cursor: "next-page" }))
    .mockResolvedValueOnce(
      Response.json({ items: [{ ...record, id: "second", name: "Second" }], next_cursor: null }),
    )
    .mockResolvedValueOnce(
      Response.json({ ...record, assignee: "Review team", notes: "Call in May" }),
    );
  try {
    render(<AdminLeadsClient />);
    fireEvent.change(screen.getByLabelText(/Bearer Token/), { target: { value: "fixture" } });
    fireEvent.change(screen.getByLabelText(/Request type/), { target: { value: "guard_enquiry" } });
    fireEvent.click(screen.getByText("Load leads"));
    fireEvent.click(await screen.findByText("Load more requests"));
    await screen.findByText("Second");
    expect(mock.mock.calls[1]?.[0]).toContain("lead_type=guard_enquiry&cursor=next-page");
    fireEvent.click(screen.getAllByText("Review request")[0]!);
    fireEvent.change(screen.getAllByLabelText("Owner")[0]!, { target: { value: "Review team" } });
    fireEvent.change(screen.getAllByLabelText("Internal notes")[0]!, {
      target: { value: "Call in May" },
    });
    fireEvent.click(screen.getAllByText("Save review")[0]!);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("1 unassigned"));
    expect(JSON.parse(String(mock.mock.calls[2]?.[1]?.body))).toEqual({
      assignee: "Review team",
      notes: "Call in May",
    });
  } finally {
    mock.mockRestore();
  }
});
