import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-sm font-bold text-[#B51235]">404</p>
      <h1 className="mt-3 text-3xl font-extrabold text-[#091426]">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#475569]">
        This page is unavailable. Search for a service or return to the homepage.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#B51235] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#960E2B]"
        >
          Return home
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#091426] hover:bg-[#F5F7FA]"
        >
          Contact sales
        </Link>
      </div>
    </section>
  );
}
