import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AdminLeadsClient } from "./AdminLeadsClient";

export const metadata: Metadata = {
  title: "Admin Lead Inbox | CYFRA",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLeadsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <AdminLeadsClient />;
}
