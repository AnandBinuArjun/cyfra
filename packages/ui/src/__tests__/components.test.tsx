import "@testing-library/jest-dom/vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Alert, Breadcrumb, Button, Dialog, FormField, Input, StatusChip } from "../index";

describe("@cyfra/ui components", () => {
  it("renders Button with loading state and disables click", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Submit
      </Button>
    );
    const btn = screen.getByRole("button", { name: /submit/i });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders FormField with accessible label and alert error", () => {
    render(
      <FormField id="email" label="Business email" required error="Enter a valid business email.">
        <Input id="email" hasError />
      </FormField>
    );
    const input = screen.getByLabelText(/business email/i);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid business email.");
  });

  it("renders Alert, StatusChip, and Breadcrumb", () => {
    render(
      <div>
        <Alert tone="success" title="Request recorded">
          Ref 123
        </Alert>
        <StatusChip tone="crimson">Guard Division</StatusChip>
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guard" }]} />
      </div>
    );
    expect(screen.getByRole("status")).toHaveTextContent("Request recorded");
    expect(screen.getByText("Guard Division")).toBeInTheDocument();
    expect(screen.getByLabelText("Breadcrumb")).toBeInTheDocument();
  });

  it("closes Dialog on Escape key", () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Confirm action">
        <p>Body</p>
      </Dialog>
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
