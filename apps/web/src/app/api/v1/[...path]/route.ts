import { NextRequest, NextResponse } from "next/server";
import { apiOrigin } from "@/lib/intake";

const targets = new Set(["leads", "academy/waitlist", "shield/early-access"]);
const headers = { "Cache-Control": "private, no-store" };
function error(status: number, message: string) {
  return NextResponse.json({ message }, { status, headers });
}
async function handle(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const path = (await params).path.join("/");
  const submit = req.method === "POST";
  if (submit ? !targets.has(path) : !/^academy\/certificates\/[A-Za-z0-9_-]{1,32}$/.test(path))
    return error(404, "Unknown service.");
  const unavailable = () => error(503, "Service unavailable. Please try again later.");
  const origin = apiOrigin();
  if (!origin) return unavailable();
  const options: RequestInit = {
    method: req.method,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  };
  if (submit) {
    const source = req.headers.get("origin");
    if (source && source !== req.nextUrl.origin && source !== process.env.NEXT_PUBLIC_SITE_URL)
      return error(403, "Invalid origin.");
    const key = req.headers.get("idempotency-key") || "";
    if (
      !/^[a-zA-Z0-9_-]{12,128}$/.test(key) ||
      req.headers.get("content-type")?.split(";")[0] !== "application/json"
    )
      return error(400, "Invalid request.");
    const limit = 16384;
    const reader = req.body?.getReader();
    if (!reader) return error(400, "Missing form.");
    const bytes = new Uint8Array(limit);
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.length > limit) {
        await reader.cancel();
        return error(413, "Please shorten your message.");
      }
      bytes.set(value, size);
      size += value.length;
    }
    options.body = bytes.slice(0, size);
    options.headers = { "Content-Type": "application/json", "Idempotency-Key": key };
  }
  try {
    const upstream = await fetch(origin + "/api/v1/" + path, options);
    if (
      upstream.status >= 500 ||
      !upstream.headers.get("content-type")?.includes("application/json")
    )
      return unavailable();
    const data = await upstream.json();
    if (!upstream.ok) {
      if (!submit && upstream.status === 404 && data.message === "Certificate not found.")
        return error(404, "Certificate not found.");
      if (upstream.status === 429) return error(429, "Please wait a minute before trying again.");
      if (submit && [400, 409, 422].includes(upstream.status))
        return error(400, "Check your name, business email, organisation and enquiry details.");
      return unavailable();
    }
    if (submit) {
      if (upstream.status !== 202 || typeof data.receipt_id !== "string" || !data.receipt_id)
        return unavailable();
      return NextResponse.json(
        {
          receipt_id: data.receipt_id,
          message: "Request recorded. Keep this reference for follow-up.",
        },
        { status: 202, headers },
      );
    }
    const { public_code, holder_initials, program_title, issued_at, valid } = data;
    if (typeof valid !== "boolean" || public_code !== path.split("/").pop()) return unavailable();
    return NextResponse.json(
      { public_code, holder_initials, program_title, issued_at, valid },
      { headers },
    );
  } catch {
    return unavailable();
  }
}
export { handle as GET, handle as POST };
