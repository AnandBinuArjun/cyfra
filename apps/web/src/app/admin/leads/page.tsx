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
  return <AdminLeadsClient />;
}
